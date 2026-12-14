export const services = [
  { name: "Residential Cleaning", description: "A beautifully clean home, without lifting a finger.", bestFor: "Apartments, duplexes & family homes", icon: "home" },
  { name: "Commercial Cleaning", description: "Make a great impression in a workspace that shines.", bestFor: "Offices, retail spaces & facilities", icon: "building" },
  { name: "Post-Construction Cleaning", description: "From construction dust to a space ready to enjoy.", bestFor: "New builds, renovations & handovers", icon: "construction" },
  { name: "Deep Cleaning", description: "A detailed, top-to-bottom refresh for every corner.", bestFor: "Kitchens, bathrooms & hard-to-reach areas", icon: "sparkles" },
  { name: "Turnover", description: "A fresh start for every guest, tenant, or new chapter.", bestFor: "Short-lets, rentals & move-ins", icon: "key" },
  { name: "Carpets & Upholstery", description: "Give your favourite fabrics the care they deserve.", bestFor: "Rugs, sofas & fabric furnishings", icon: "sofa" },
  { name: "Fumigation Service", description: "Thoughtful pest control for more comfortable spaces.", bestFor: "Residential & commercial properties", icon: "shield" }
];

const clean = (value) => typeof value === "string" ? value.trim() : "";

export function validateInquiry(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { error: "Please provide your inquiry details." };
  const data = {
    name: clean(input.name),
    phone: clean(input.phone),
    email: clean(input.email),
    services: Array.isArray(input.services) ? input.services : [],
    property: clean(input.property),
    location: clean(input.location),
    date: clean(input.date),
    notes: clean(input.notes)
  };
  if (!data.name || data.name.length > 100) return { error: "Please enter your name (up to 100 characters)." };
  if (!/^[+\d\s()-]{7,25}$/.test(data.phone)) return { error: "Please enter a valid phone or WhatsApp number." };
  if (data.email && (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))) return { error: "Please enter a valid email address." };
  const allowed = new Set(services.map((service) => service.name));
  if (!data.services.length || data.services.length > services.length || new Set(data.services).size !== data.services.length || data.services.some((service) => !allowed.has(service))) return { error: "Please select at least one valid service." };
  if (!data.property || data.property.length > 150) return { error: "Please enter your property type or size." };
  if (!data.location || data.location.length > 150) return { error: "Please enter your location or estate." };
  if (!data.date || data.date.length > 100) return { error: "Please enter your preferred date or urgency." };
  if (data.notes.length > 2000) return { error: "Notes must be 2000 characters or fewer." };
  return { data };
}

export function inquirySummary(data) {
  return [
    "Hello Waypave Signature Cleaning! I'd like to request a quote.",
    "",
    `Name: ${data.name}`,
    `Phone / WhatsApp: ${data.phone}`,
    `Email: ${data.email || "Not provided"}`,
    `Services: ${data.services.join(", ")}`,
    `Property: ${data.property}`,
    `Location: ${data.location}`,
    `Preferred date / urgency: ${data.date}`,
    `Notes: ${data.notes || "None"}`
  ].join("\n");
}
