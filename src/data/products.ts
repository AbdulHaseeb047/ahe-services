export interface Product {
  slug: string;
  name: string;
  category: string;
  price: number;
  description: string;
  freeInstall: boolean;
  openBox: boolean;
  specs: { label: string; value: string }[];
  included: string[];
}

export const products: Product[] = [
  {
    slug: "inverter-split-ac-1-5ton",
    name: "Inverter Split AC 1.5 Ton",
    category: "AC Units",
    price: 89000,
    description: "Energy-efficient inverter split AC with copper condenser and WiFi control. Perfect for medium-sized rooms.",
    freeInstall: true,
    openBox: true,
    specs: [
      { label: "Capacity", value: "1.5 Ton" },
      { label: "Type", value: "Inverter Split" },
      { label: "Energy Rating", value: "5 Star" },
      { label: "Coverage", value: "180 sq ft" },
    ],
    included: ["Open box verification", "Wall mounting", "Copper piping (3ft)", "Electrical connection", "Gas charging", "Warranty card"],
  },
  {
    slug: "solar-panel-550w",
    name: "Solar Panel 550W Mono",
    category: "Solar Panels",
    price: 32000,
    description: "High-efficiency monocrystalline solar panel with 25-year performance warranty. Ideal for residential installations.",
    freeInstall: true,
    openBox: true,
    specs: [
      { label: "Wattage", value: "550W" },
      { label: "Type", value: "Monocrystalline" },
      { label: "Efficiency", value: "21.3%" },
      { label: "Warranty", value: "25 years" },
    ],
    included: ["Open box verification", "Roof mounting", "Wiring to inverter", "System testing", "Performance check", "Warranty registration"],
  },
  {
    slug: "led-profile-light-set",
    name: "LED Profile Light Set",
    category: "Lighting",
    price: 12500,
    description: "Premium aluminum LED profile light set with diffuser. RGB color options with remote control.",
    freeInstall: true,
    openBox: true,
    specs: [
      { label: "Length", value: "5 meters" },
      { label: "Type", value: "Aluminum Profile" },
      { label: "Colors", value: "RGB + Warm White" },
      { label: "Control", value: "Remote + App" },
    ],
    included: ["Open box verification", "Profile mounting", "Wiring & connections", "Controller setup", "App pairing", "Cleanup"],
  },
  {
    slug: "smart-security-camera-4pack",
    name: "Smart Security Camera 4-Pack",
    category: "Security",
    price: 45000,
    description: "4-camera HD security system with night vision, motion detection, and mobile app monitoring.",
    freeInstall: true,
    openBox: true,
    specs: [
      { label: "Resolution", value: "2K HD" },
      { label: "Night Vision", value: "30m range" },
      { label: "Storage", value: "1TB HDD included" },
      { label: "Connectivity", value: "WiFi + Ethernet" },
    ],
    included: ["Open box verification", "Camera mounting", "DVR setup", "Network configuration", "App setup", "Testing"],
  },
  {
    slug: "smart-thermostat",
    name: "Smart Thermostat",
    category: "Smart Home",
    price: 18500,
    description: "WiFi-enabled smart thermostat with learning capabilities and energy usage reports.",
    freeInstall: true,
    openBox: true,
    specs: [
      { label: "Compatibility", value: "All AC types" },
      { label: "Control", value: "App + Voice" },
      { label: "Display", value: "Color touchscreen" },
      { label: "Features", value: "Scheduling, Geofencing" },
    ],
    included: ["Open box verification", "Wall mounting", "AC integration", "WiFi setup", "App configuration", "Demo"],
  },
  {
    slug: "window-ac-1ton",
    name: "Window AC 1 Ton",
    category: "AC Units",
    price: 52000,
    description: "Reliable window air conditioner with copper condenser. Easy to install and maintain.",
    freeInstall: true,
    openBox: true,
    specs: [
      { label: "Capacity", value: "1 Ton" },
      { label: "Type", value: "Window" },
      { label: "Energy Rating", value: "3 Star" },
      { label: "Coverage", value: "120 sq ft" },
    ],
    included: ["Open box verification", "Window fitting", "Electrical connection", "Testing", "Cleanup", "Warranty card"],
  },
];

export const productCategories = ["All", "AC Units", "Solar Panels", "Lighting", "Smart Home", "Security"];
