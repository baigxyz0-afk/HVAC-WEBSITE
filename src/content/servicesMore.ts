import type { Service } from "./types";

// Add new service records here. They're merged in services.ts.
export const servicesMore: Service[] = [
  {
    slug: "duct-cleaning",
    name: "Air Duct Cleaning",
    shortName: "Duct cleaning",
    category: "ductwork",
    status: "PUBLISHED",
    seoTitle: "Air Duct Cleaning Near You | When It Helps & What Affects Cost",
    metaDescription:
      "Air duct cleaning near you: when it helps, when it doesn't, how a proper cleaning is done and what affects the cost. Connect with an independent local contractor.",
    h1: "Air duct cleaning",
    answer:
      "Duct cleaning removes dust and debris from supply and return ducts using negative-pressure vacuums and agitation tools. It's worth doing after renovation, pest problems, visible mold or heavy debris, but it isn't a routine yearly need. It's different from duct sealing, which fixes leaks.",
    intro: [
      "Duct cleaning is most useful when there's a specific reason, rather than as routine maintenance: drywall dust after remodeling, rodent or insect debris in the ductwork, visible mold growth, registers that puff visible dust when the system starts, or a home you've just moved into with an unknown maintenance history. If none of those apply, a better filter and sealed return ducts usually do more for dust and allergies than cleaning does.",
      "A thorough cleaning puts the duct system under negative pressure with a powerful vacuum while brushes or air whips loosen debris from the inside of each run. The blower, coil and drain pan should also be inspected and cleaned, because cleaning ducts while leaving a dirty blower simply re-contaminates them. Be cautious of very low-priced 'whole house' duct cleaning offers, which may be a quick vacuum of registers rather than a full cleaning.",
    ],
    signs: [
      "Visible dust blowing from registers when the system starts",
      "Debris or pest droppings visible in the ducts",
      "Recent renovation or drywall work in the home",
      "Musty smell when the system runs",
      "Dust returns quickly after cleaning the house",
    ],
    process: [
      { title: "Inspect", body: "The contractor looks inside supply and return runs, checks the blower and coil, and confirms cleaning is actually warranted before quoting." },
      { title: "Quote", body: "You get a written quote based on the number of runs and access. Contractors set their own prices, so ask what is included: returns, blower and coil, or registers only." },
      { title: "Clean", body: "The system is put under negative pressure while each run is agitated with brushes or air whips so loosened debris is pulled to the vacuum, not into the house." },
      { title: "Verify", body: "Registers are reinstalled, the filter is checked, and the system is run to confirm airflow. If mold was present, the moisture source still has to be fixed or it will return." },
    ],
    costFactors: [
      "Number of supply and return runs",
      "Accessibility of the ducts (attic, crawlspace or finished ceilings)",
      "Cleaning the blower and coil at the same time",
      "Remediation if mold or pests are present",
      "Duct material and condition (fragile flex duct takes more care)",
    ],
    diy: {
      safe: ["Vacuum register covers and the first few inches of duct you can reach", "Replace filters on schedule", "Seal obvious gaps at register boots with mastic"],
      stop: ["Spraying chemicals or foggers into ducts yourself", "Disconnecting duct runs to clean them", "Paying for cleaning before anyone has looked inside the ducts"],
    },
    faqs: [
      { q: "How often should air ducts be cleaned?", a: "Only when there's a reason, such as renovation dust, pests, mold or visible debris. Many homes never need it, and it isn't a routine yearly service." },
      { q: "Does duct cleaning lower energy bills?", a: "Not much on its own. Sealing leaky ducts usually has a bigger effect on bills and comfort, because leaky returns in attics and crawlspaces pull in dust and hot or cold air." },
      { q: "Will duct cleaning help my allergies?", a: "It can help if ducts are heavily contaminated, but a better filter and sealed returns usually matter more. If allergies are the main concern, start with filtration." },
      { q: "How do I avoid duct cleaning scams?", a: "Be wary of very low 'whole house' prices advertised without an inspection. Ask what equipment they use, whether returns, blower and coil are included, and get the full price in writing before work starts. Our duct cleaning cost factors guide has a checklist." },
    ],
    related: ["duct-sealing", "air-filtration", "ac-tune-up", "furnace-tune-up"],
    isEmergencyCapable: false,
    glance: [
      { term: "Worth it when", detail: "Renovation dust, pests, mold or visible debris" },
      { term: "Not the same as", detail: "Duct sealing, which fixes leaks" },
      { term: "Ask first", detail: "What is included: returns, blower and coil?" },
    ],
    updated: "2026-12-30",
  },
];
