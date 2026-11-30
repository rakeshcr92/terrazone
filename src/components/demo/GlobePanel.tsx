import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ArrowRight } from "lucide-react";
import { C } from "@/config/theme";

/**
 * Phase one of the landing demo: a slowly rotating wireframe globe with New
 * Jersey marked, and a button that hands off to the map demo.
 *
 * Deliberately plain three.js rather than react-three-fiber. The repo's
 * vite-plugin-enter-dev injects data-source-* props into EVERY JSX element,
 * including three.js ones (<sphereGeometry data-source-location=... />). R3F's
 * reconciler tries to apply those to the three.js object and throws, and
 * main.tsx's global handler swallows the error -- so an R3F scene renders as a
 * silently blank canvas in dev. Building the scene imperatively gives the
 * plugin no JSX to instrument. See also src/components/LegalGhost3D.tsx, which
 * uses R3F JSX and is affected by the same bug.
 */

const NJ = { lat: 40.06, lng: -74.4 };

function toVec3(lat: number, lng: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

export default function GlobePanel({ onStart }: { onStart: () => void }) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 4.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const globe = new THREE.Group();
    globe.rotation.set(0.32, 1.4, 0.06);
    scene.add(globe);

    // Opaque core, so the far half of the graticule reads as hidden.
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(1.54, 48, 32),
      new THREE.MeshBasicMaterial({ color: 0x1a1008 }),
    );
    globe.add(core);

    // Graticule
    const grat = new THREE.Mesh(
      new THREE.SphereGeometry(1.58, 36, 24),
      new THREE.MeshBasicMaterial({ color: 0xf08228, wireframe: true, transparent: true, opacity: 0.3 }),
    );
    globe.add(grat);

    // Rim: a back-facing shell picks out the limb.
    const rim = new THREE.Mesh(
      new THREE.SphereGeometry(1.7, 48, 32),
      new THREE.MeshBasicMaterial({ color: 0xf08228, transparent: true, opacity: 0.1, side: THREE.BackSide }),
    );
    globe.add(rim);

    // Deterministic scatter, for a landmass-ish texture.
    const pts: THREE.Vector3[] = [];
    let seed = 7;
    const rnd = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    for (let i = 0; i < 1100; i++) {
      const lat = Math.acos(2 * rnd() - 1) * (180 / Math.PI) - 90;
      pts.push(toVec3(lat, rnd() * 360 - 180, 1.6));
    }
    const dotGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const dots = new THREE.Points(
      dotGeo,
      new THREE.PointsMaterial({ color: 0xf5a055, size: 0.032, transparent: true, opacity: 0.9, sizeAttenuation: true }),
    );
    globe.add(dots);

    // New Jersey marker + pulse ring
    const markerPos = toVec3(NJ.lat, NJ.lng, 1.62);
    const marker = new THREE.Mesh(
      new THREE.SphereGeometry(0.038, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0xf08228 }),
    );
    marker.position.copy(markerPos);
    globe.add(marker);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0xf08228, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.064, 28), ringMat);
    ring.position.copy(markerPos);
    ring.lookAt(markerPos.clone().multiplyScalar(2));
    globe.add(ring);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      // updateStyle defaults to true: the canvas needs a CSS size matching the
      // host, or it renders at its intrinsic pixel size and overflows.
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduce) {
        globe.rotation.y += dt * 0.11;
        const t = (now % 2200) / 2200;
        const s = 1 + t * 1.7;
        ring.scale.set(s, s, s);
        ringMat.opacity = 0.55 * (1 - t);
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose?.();
      });
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div style={{ position: "relative", height: "100%", minHeight: 520, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div ref={mount} style={{ position: "absolute", inset: 0 }} aria-hidden />

      <div
        style={{
          position: "relative",
          textAlign: "center",
          padding: 24,
          pointerEvents: "none",
          background: "radial-gradient(ellipse at center, rgba(10,7,5,0.88) 0%, rgba(10,7,5,0.6) 55%, rgba(10,7,5,0) 78%)",
          borderRadius: 24,
        }}
      >
        <div style={{ fontFamily: C.mono, fontSize: 11, letterSpacing: "0.18em", color: C.brand, textTransform: "uppercase" }}>
          Coverage: New Jersey
        </div>
        <h3
          style={{
            marginTop: 14,
            fontFamily: C.serif,
            fontSize: "clamp(24px, 3vw, 34px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: C.text,
          }}
        >
          Pick a parcel. Get a verdict.
        </h3>
        <p style={{ marginTop: 12, fontSize: 14, color: C.muted, maxWidth: 380, marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>
          A simplified walkthrough of the real screening flow, running on simulated data.
        </p>
        <button
          type="button"
          onClick={onStart}
          style={{
            marginTop: 24,
            pointerEvents: "auto",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: C.brand,
            color: C.bg,
            fontWeight: 700,
            fontSize: 14,
            padding: "12px 24px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = C.brandHover)}
          onMouseLeave={(e) => (e.currentTarget.style.background = C.brand)}
        >
          Start the demo <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
