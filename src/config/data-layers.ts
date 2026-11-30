import { Droplets, Layers, Mountain, Waves, Map as MapIcon } from "lucide-react";

/**
 * The five public data layers Geozane screens against. Single source of truth
 * for the hero cards, the Data page, and anywhere else the set is listed.
 */
export const DATA_LAYERS = [
  {
    icon: Droplets,
    label: "Groundwater (USGS)",
    name: "Groundwater",
    source: "(USGS)",
    body: "Aquifer presence, well depth, and groundwater risk data.",
  },
  {
    icon: Layers,
    label: "Soil (SSURGO)",
    name: "Soil",
    source: "(USDA SSURGO)",
    body: "Soil type, drainage, capability, and limitations for development.",
  },
  {
    icon: Mountain,
    label: "Elevation & Slope",
    name: "Elevation & Slope",
    source: "(NOAA/SRTM)",
    body: "Terrain, elevation, and slope analysis for buildability and grading needs.",
  },
  {
    icon: Waves,
    label: "Flood Exposure (FEMA)",
    name: "Flood Exposure",
    source: "(FEMA)",
    body: "Flood zones, risk ratings, and historical flood information.",
  },
  {
    icon: MapIcon,
    label: "Zoning (Municipal)",
    name: "Zoning",
    source: "(Municipal)",
    body: "Land use, zoning districts, setbacks, and municipal requirements.",
  },
] as const;

/** Row shape the hero's Parcel Analysis card expects. */
export const ANALYSIS_ROWS = DATA_LAYERS.map((l) => ({ icon: l.icon, label: l.label, value: "Pass" }));
