/**
 * Curated Visual Gallery for RAJ RUDRA ENTERPRISES
 */
import galGoldFaucetVanityImg from '../assets/images/gal_gold_faucet_vanity_1796979165590.jpg';
import galFlutedVesselTapImg from '../assets/images/gal_fluted_vessel_tap_1796979168027.jpg';
import galTrackCobLightingImg from '../assets/images/gal_track_cob_lighting_1796979177126.jpg';
import galDesignerGlassSwitchesImg from '../assets/images/gal_designer_glass_switches_1796979164494.jpg';
import galPlumbingManifoldValvesImg from '../assets/images/gal_plumbing_manifold_valves_1796979628751.jpg';
import galThermostaticRainShowerImg from '../assets/images/gal_thermostatic_rain_shower_1796979628500.jpg';
import galWallHungCisternPlateImg from '../assets/images/gal_wall_hung_cistern_plate_1796979638921.jpg';
import galVanityMirrorLightingImg from '../assets/images/gal_vanity_mirror_lighting_1796979651179.jpg';

export interface GalleryItem {
  id: string;
  title: string;
  category: "Bathrooms" | "Sanitaryware" | "Lighting" | "Electrical" | "Plumbing";
  description: string;
  image: string;
  aspectRatio: string;
}

export const GALLERY_CATEGORIES = [
  "All",
  "Bathrooms",
  "Sanitaryware",
  "Lighting",
  "Electrical",
  "Plumbing"
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Minimalist Master Bath with Brushed Gold Fixtures",
    category: "Bathrooms",
    description: "Monolithic charcoal stone vanity with concealed wall-mount basin faucet and warm cove perimeter lighting.",
    image: galGoldFaucetVanityImg,
    aspectRatio: "16/9"
  },
  {
    id: "gal-02",
    title: "Architectural Vessel Basin & Matte Tapware",
    category: "Sanitaryware",
    description: "Countertop fluted vessel wash basin paired with minimalist matte black mixer on polished terrazzo.",
    image: galFlutedVesselTapImg,
    aspectRatio: "4/3"
  },
  {
    id: "gal-03",
    title: "Concealed Magnetic Track & Recessed COB Ceiling",
    category: "Lighting",
    description: "Modern linear ceiling profile track lighting with warm 3000K accent downlights highlighting interior textures.",
    image: galTrackCobLightingImg,
    aspectRatio: "4/3"
  },
  {
    id: "gal-04",
    title: "Designer Glass Modular Switches & Faceplates",
    category: "Electrical",
    description: "Refined tempered glass plates and brushed gold tactile rocker switches installed in contemporary living area.",
    image: galDesignerGlassSwitchesImg,
    aspectRatio: "16/9"
  },
  {
    id: "gal-05",
    title: "Precision CPVC & Brass Plumbing Distribution",
    category: "Plumbing",
    description: "Neat vertical plumbing manifold lines with heavy-duty forged brass isolation valves and CPVC connections.",
    image: galPlumbingManifoldValvesImg,
    aspectRatio: "4/3"
  },
  {
    id: "gal-06",
    title: "Spa Shower Enclosure with Thermostatic Column",
    category: "Bathrooms",
    description: "Frameless glass walk-in shower featuring overhead rain spray and handheld multi-jet body wand.",
    image: galThermostaticRainShowerImg,
    aspectRatio: "16/9"
  },
  {
    id: "gal-07",
    title: "Rimless Wall-Hung Sanitary Suite with Hidden Cistern",
    category: "Sanitaryware",
    description: "Hygienic rimless ceramic wall-hung toilet paired with pneumatic dual-flush actuator plate.",
    image: galWallHungCisternPlateImg,
    aspectRatio: "4/3"
  },
  {
    id: "gal-08",
    title: "Warm Ambient Architectural Vanity Illumination",
    category: "Lighting",
    description: "High CRI backlit LED vanity mirror combined with recessed micro-spotlights for true color rendition.",
    image: galVanityMirrorLightingImg,
    aspectRatio: "4/3"
  }
];
