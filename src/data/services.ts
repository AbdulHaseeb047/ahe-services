export interface ServiceVariant {
  name: string;
  description: string;
  price: string;
}

export interface ServiceData {
  slug: string;
  name: string;
  icon: string;
  category: string;
  description: string;
  subServices: string[];
  variants: ServiceVariant[];
  duration: string;
  coverage: string;
  materials: string;
  guarantee: string;
  included: string[];
}

export const services: ServiceData[] = [
  {
    slug: "ac-maintenance",
    name: "AC Maintenance",
    icon: "Snowflake",
    category: "Maintenance",
    description: "Full cleaning, gas check and performance restoration for all AC types",
    subServices: ["General Service", "Gas Recharge", "Master Service"],
    variants: [
      { name: "General Service", description: "Routine cleaning and checkup", price: "From PKR 2,500" },
      { name: "Gas Recharge", description: "Refrigerant top-up and leak fix", price: "From PKR 3,500" },
      { name: "Master Service", description: "Full deep clean + parts check", price: "From PKR 5,500" },
      { name: "Consultancy", description: "Expert diagnosis and report", price: "From PKR 1,500" },
    ],
    duration: "1–3 hours",
    coverage: "All Karachi",
    materials: "With or without",
    guarantee: "30-day warranty",
    included: ["Filter deep cleaning", "Coil wash & chemical treatment", "Gas pressure check", "Drainage cleaning", "Thermostat calibration", "Performance report"],
  },
  {
    slug: "electrician",
    name: "Electrician Services",
    icon: "Plug",
    category: "Maintenance",
    description: "Wiring, fault detection, panel work and all electrical repairs",
    subServices: ["Fault Repair", "New Wiring", "Panel Upgrade"],
    variants: [
      { name: "Quick Fix", description: "Minor electrical repairs", price: "From PKR 1,500" },
      { name: "Full Service", description: "Complete electrical servicing", price: "From PKR 4,000" },
      { name: "Safety Audit", description: "Full property inspection", price: "From PKR 3,000" },
      { name: "Consultancy", description: "Expert electrical advice", price: "From PKR 1,500" },
    ],
    duration: "1–4 hours",
    coverage: "All Karachi",
    materials: "With or without",
    guarantee: "30-day warranty",
    included: ["Wiring inspection", "Switch & socket repair", "Circuit breaker check", "Earthing verification", "Load balancing", "Safety report"],
  },
  {
    slug: "solar-installation",
    name: "Solar Installation",
    icon: "Sun",
    category: "Installation",
    description: "Partial and complete solar setups for homes and businesses",
    subServices: ["Panels Only", "Full Setup", "Net Metering"],
    variants: [
      { name: "Basic Setup", description: "Panel + inverter installation", price: "From PKR 150,000" },
      { name: "Premium Setup", description: "Full system with battery backup", price: "From PKR 350,000" },
      { name: "Maintenance Plan", description: "Annual cleaning and inspection", price: "From PKR 8,000" },
      { name: "Consultancy", description: "Solar feasibility assessment", price: "From PKR 3,000" },
    ],
    duration: "1–3 days",
    coverage: "All Karachi",
    materials: "Included",
    guarantee: "1-year warranty",
    included: ["Site survey", "Panel installation", "Inverter setup", "Wiring & connections", "Net metering application", "System testing"],
  },
  {
    slug: "chiller-installation",
    name: "Chiller Installation",
    icon: "Thermometer",
    category: "Installation",
    description: "Large scale cooling systems for offices malls and commercial spaces",
    subServices: ["Supply & Install", "Maintenance", "Consulting"],
    variants: [
      { name: "Installation", description: "Complete chiller setup", price: "From PKR 50,000" },
      { name: "Annual Contract", description: "Regular maintenance plan", price: "From PKR 25,000" },
      { name: "Emergency Repair", description: "Urgent repair service", price: "From PKR 8,000" },
      { name: "Consultancy", description: "System assessment", price: "From PKR 5,000" },
    ],
    duration: "2–5 days",
    coverage: "All Karachi",
    materials: "With or without",
    guarantee: "90-day warranty",
    included: ["System assessment", "Equipment installation", "Piping & connections", "Electrical wiring", "Commissioning", "Performance report"],
  },
  {
    slug: "house-wiring",
    name: "House Wiring",
    icon: "Cable",
    category: "Installation",
    description: "Complete new wiring contracts for under construction and existing homes",
    subServices: ["New Construction", "Rewiring", "Inspection"],
    variants: [
      { name: "Basic Wiring", description: "Standard residential wiring", price: "From PKR 25,000" },
      { name: "Premium Wiring", description: "Concealed wiring with smart features", price: "From PKR 60,000" },
      { name: "Partial Rewiring", description: "Section-specific upgrades", price: "From PKR 10,000" },
      { name: "Consultancy", description: "Wiring plan and estimate", price: "From PKR 2,000" },
    ],
    duration: "2–7 days",
    coverage: "All Karachi",
    materials: "With or without",
    guarantee: "1-year warranty",
    included: ["Wiring plan design", "Material procurement", "Conduit installation", "Switch & socket fitting", "MCB panel setup", "Testing & certification"],
  },
  {
    slug: "profile-lighting",
    name: "Profile Lighting Setup",
    icon: "Lightbulb",
    category: "Installation",
    description: "Architectural and decorative lighting for homes and commercial spaces",
    subServices: ["Design", "Supply", "Installation"],
    variants: [
      { name: "Basic Package", description: "Standard LED profile installation", price: "From PKR 15,000" },
      { name: "Premium Package", description: "Custom design with RGB options", price: "From PKR 40,000" },
      { name: "Commercial Package", description: "Large-scale lighting projects", price: "From PKR 80,000" },
      { name: "Consultancy", description: "Lighting design consultation", price: "From PKR 3,000" },
    ],
    duration: "1–3 days",
    coverage: "All Karachi",
    materials: "Included",
    guarantee: "1-year warranty",
    included: ["Design consultation", "Profile selection", "Installation", "Wiring & connections", "Dimmer setup", "Final adjustment"],
  },
  {
    slug: "office-ac-contracts",
    name: "Office AC Contracts",
    icon: "Building2",
    category: "Contracts",
    description: "Annual maintenance contracts for office and commercial AC systems",
    subServices: ["AMC", "Seasonal", "Emergency"],
    variants: [
      { name: "Basic Contract", description: "Quarterly servicing", price: "From PKR 20,000/yr" },
      { name: "Standard Contract", description: "Monthly servicing + priority support", price: "From PKR 45,000/yr" },
      { name: "Premium Contract", description: "Weekly checks + emergency response", price: "From PKR 80,000/yr" },
      { name: "Custom Contract", description: "Tailored to your needs", price: "Get a Quote" },
    ],
    duration: "Ongoing",
    coverage: "All Karachi",
    materials: "Included",
    guarantee: "Contract period",
    included: ["Regular servicing", "Filter replacement", "Gas level monitoring", "Emergency support", "Performance reports", "Priority scheduling"],
  },
  {
    slug: "consultancy",
    name: "Consultancy",
    icon: "ClipboardCheck",
    category: "Consultancy",
    description: "Expert technical advice and project planning for any electrical or cooling project",
    subServices: ["Site Visit", "Project Report", "Cost Estimation"],
    variants: [
      { name: "Quick Consult", description: "30-minute phone/video consultation", price: "From PKR 1,500" },
      { name: "Site Visit", description: "On-site assessment and report", price: "From PKR 5,000" },
      { name: "Full Report", description: "Comprehensive analysis and recommendations", price: "From PKR 12,000" },
      { name: "Project Planning", description: "End-to-end project consultation", price: "From PKR 25,000" },
    ],
    duration: "1–3 hours",
    coverage: "All Karachi",
    materials: "N/A",
    guarantee: "Satisfaction guaranteed",
    included: ["Needs assessment", "Technical analysis", "Cost estimation", "Vendor recommendations", "Implementation plan", "Follow-up support"],
  },
];

export const karachiAreas = [
  "DHA", "Clifton", "Gulshan-e-Iqbal", "Nazimabad", "PECHS",
  "Bahadurabad", "Saddar", "Malir", "Korangi", "FB Area",
  "North Nazimabad", "Gulistan-e-Johar", "Scheme 33", "Bahria Town",
  "North Karachi", "Surjani Town", "Landhi", "Shah Faisal",
];
