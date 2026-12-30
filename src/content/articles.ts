import type { Article } from "./types";

const P = "2026-09-28";

export const articles: Article[] = [
  {
    slug: "ac-running-but-not-cooling",
    title: "AC running but not cooling? Check these six things first",
    seoTitle: "AC Running but Not Cooling? 6 Things to Check",
    metaDescription:
      "Your AC runs but the house stays warm. Six checks you can do in 15 minutes, what each result means, and when to shut it off and call.",
    category: "Cooling",
    status: "PUBLISHED",
    answer:
      "When an air conditioner runs but doesn't cool, check the thermostat setting, the filter, the outdoor unit's fan, the breaker, the coil for ice and the condensate drain. If the outdoor fan isn't spinning or the lines are iced, shut the cooling off to protect the compressor and call a technician.",
    sections: [
      {
        heading: "1. Thermostat and filter",
        body: ["Most \"broken\" air conditioners are set to heat, set to fan \"on\" instead of \"auto\", or starved of air by a clogged filter."],
        list: [
          "Confirm the mode is Cool and the setpoint is below room temperature.",
          "Set the fan to Auto. With the fan on, it blows room-temperature air between cycles.",
          "Pull the filter. If light can't pass through it, replace it.",
        ],
      },
      {
        heading: "2. The outdoor unit",
        body: ["Go outside while the system is calling for cooling."],
        list: [
          "The top fan should be spinning and warm air blowing up.",
          "If it hums without the fan turning, shut the system off. That's often a failed capacitor, and running it can overheat the compressor.",
          "If it's completely silent, check the breaker and the disconnect switch by the unit.",
          "Look for cottonwood fluff or grass matted on the fins. Rinse gently with a hose after switching power off.",
        ],
      },
      {
        heading: "3. Ice on the lines or coil",
        body: [
          "Frost on the large copper line or ice on the indoor coil means too little airflow or low refrigerant. Switch the cooling off, run the fan for a few hours to thaw it, and replace the filter. If it freezes again, low refrigerant from a leak is likely, and that needs a technician.",
        ],
      },
      {
        heading: "4. The condensate drain",
        body: [
          "Many systems have a safety float switch that shuts the AC down when the condensate drain backs up. Look for water in the pan under the coil or around the furnace. Clearing the drain line can bring cooling back.",
        ],
      },
      {
        heading: "When it's just too hot outside",
        body: [
          "On a 100°F afternoon, most systems are designed to hold about 75°F indoors, not 68°F. If the air at the vents is 15 to 20 degrees cooler than the air at the return, the system is probably working and simply at capacity.",
        ],
      },
    ],
    whenToCall: [
      "The outdoor fan doesn't spin or the unit hums without starting.",
      "The coil ices again after thawing and a new filter.",
      "A breaker trips when the AC starts.",
    ],
    faqs: [
      { q: "How cold should the air from my vents be?", a: "Typically 15 to 20°F cooler than the air going into the return. Less than that points to an airflow, charge or component problem." },
      { q: "Can I add refrigerant myself?", a: "No. Refrigerant handling requires EPA 608 certification, and low refrigerant means a leak that should be found." },
    ],
    services: ["ac-repair", "ac-tune-up"],
    relatedArticles: ["ac-frozen-coil", "repair-or-replace-hvac"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "ac-frozen-coil",
    title: "Why is there ice on my air conditioner?",
    seoTitle: "Ice on Your Air Conditioner? Causes and Fixes",
    metaDescription:
      "Ice on the AC lines or indoor coil means low airflow or low refrigerant. How to thaw it safely, what causes it, and when to call.",
    category: "Cooling",
    status: "PUBLISHED",
    answer:
      "Ice on an air conditioner's refrigerant lines or indoor coil comes from too little airflow (a dirty filter, closed vents or a failing blower) or low refrigerant from a leak. Turn cooling off, run the fan to thaw it, fix the airflow, and call if it refreezes.",
    sections: [
      {
        heading: "How to thaw it",
        body: ["Thawing takes two to four hours with the fan running."],
        list: [
          "Set the thermostat to Off and the fan to On.",
          "Place towels near the furnace; a lot of water drains as the ice melts.",
          "Replace the filter while you wait.",
          "Don't chip at the ice. The coil fins are easily damaged.",
        ],
      },
      {
        heading: "Airflow causes",
        body: [
          "A clogged filter is the most common cause. Closing too many vents to push air upstairs, crushed return ducts and a blower motor that's slowing down all do the same thing. Less air across the coil lets it drop below freezing.",
        ],
      },
      {
        heading: "Refrigerant causes",
        body: [
          "Low refrigerant lowers coil pressure and temperature, so the coil freezes even with good airflow. Refrigerant doesn't get used up, so low charge means a leak. A technician finds and repairs the leak before recharging, especially on older R-22 systems where refrigerant is expensive.",
        ],
      },
      {
        heading: "Cool night operation",
        body: [
          "Running the AC on a cool night in late spring or early fall, with outdoor temperatures in the 50s, can also ice some systems. If it only happens then, raise the setpoint or open windows.",
        ],
      },
    ],
    whenToCall: ["The coil refreezes within a day of thawing with a clean filter.", "You see oily spots on refrigerant lines or fittings.", "The blower sounds weak or makes noise."],
    faqs: [
      { q: "Will a frozen AC damage the compressor?", a: "It can, if liquid refrigerant returns to the compressor. Turning cooling off until it thaws protects it." },
    ],
    services: ["ac-repair", "duct-sealing"],
    relatedArticles: ["ac-running-but-not-cooling", "how-often-change-furnace-filter"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "furnace-not-turning-on",
    title: "Furnace not turning on? A step-by-step check",
    seoTitle: "Furnace Not Turning On? Step-by-Step Checks",
    metaDescription:
      "No heat from your gas furnace? Check the thermostat, switch, filter, door, vent pipes and error code before calling a technician.",
    category: "Heating",
    status: "PUBLISHED",
    answer:
      "When a gas furnace won't turn on, check that the thermostat is calling for heat, the furnace switch and breaker are on, the front door is seated, the filter isn't clogged and the outdoor PVC vent pipes aren't blocked by snow. Then read the blinking light code and call a technician with it.",
    sections: [
      {
        heading: "Quick checks",
        body: ["Most no-heat calls in the first cold week of the year have a simple cause."],
        list: [
          "Thermostat set to Heat, setpoint above room temperature, fresh batteries.",
          "The light-switch-style furnace switch near the unit is on.",
          "The breaker is on.",
          "The blower door is fully closed; a safety switch keeps the furnace off if it isn't.",
          "The filter is clean.",
        ],
      },
      {
        heading: "Outdoor vent pipes",
        body: [
          "High-efficiency furnaces have two white PVC pipes on an outside wall or the roof. Drifting snow and ice can block them after a winter storm. Clear them gently, then reset the furnace by turning the switch off for 30 seconds and back on.",
        ],
      },
      {
        heading: "Read the error code",
        body: [
          "Most furnaces have a small window where an LED blinks a code. The code chart is usually on the inside of the door. Write it down; it tells the technician whether it's an ignition, pressure switch or limit problem before they arrive.",
        ],
      },
      {
        heading: "Common failed parts",
        body: [
          "A dirty flame sensor makes the burners light, then shut off within seconds. A cracked hot-surface ignitor means clicking with no glow. A clogged condensate trap trips the pressure switch. These are routine repairs for a technician.",
        ],
      },
    ],
    whenToCall: ["The reset doesn't help or the furnace locks out again.", "You smell gas or a CO alarm sounds: leave first and call the gas utility.", "Temperatures are below freezing and the house is cooling fast."],
    faqs: [
      { q: "Can I clean the flame sensor myself?", a: "Many handy homeowners do with fine steel wool, but it means removing a part near the gas burners. If you aren't comfortable, have a technician do it." },
      { q: "Is it safe to keep resetting my furnace?", a: "A reset or two is fine. Repeated lockouts mean a safety device is doing its job, and the cause needs diagnosis." },
    ],
    services: ["furnace-repair", "emergency-hvac-repair", "furnace-tune-up"],
    relatedArticles: ["furnace-short-cycling", "carbon-monoxide-alarm-what-to-do"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "furnace-short-cycling",
    title: "Why does my furnace turn on and off so often?",
    seoTitle: "Furnace Short Cycling: Causes and Fixes",
    metaDescription:
      "A furnace that runs a few minutes and shuts off is short cycling. The common causes, from a dirty flame sensor to an oversized furnace.",
    category: "Heating",
    status: "PUBLISHED",
    answer:
      "Short cycling, where a furnace runs briefly and shuts off repeatedly, is usually caused by a dirty flame sensor, a clogged filter tripping the high-limit switch, a poorly placed thermostat, or an oversized furnace. The first two are quick fixes; the last is a design problem.",
    sections: [
      {
        heading: "Burners shut off within seconds",
        body: ["If the burners light and go out within a few seconds, the flame sensor isn't detecting flame. Cleaning it is a common, inexpensive repair."],
      },
      {
        heading: "Runs a few minutes, then stops",
        body: ["If it heats for a few minutes and shuts off while the blower keeps running, the furnace is overheating and the limit switch is protecting it."],
        list: ["Replace the filter.", "Open closed supply registers.", "Check that return grilles aren't blocked by furniture.", "Have the blower and heat exchanger checked if it continues."],
      },
      {
        heading: "Thermostat placement",
        body: ["A thermostat near a supply register, above a lamp or on a sunny wall satisfies too quickly. Moving it or adjusting cycle settings helps."],
      },
      {
        heading: "Oversized equipment",
        body: ["Many furnaces are larger than the home needs. Oversized furnaces heat quickly and shut off, wearing parts and leaving rooms uneven. The fix comes at replacement: a load calculation and a two-stage or modulating furnace."],
      },
    ],
    whenToCall: ["Short cycling continues with a new filter.", "You hear booming at ignition.", "The furnace is locking out."],
    faqs: [{ q: "Does short cycling waste gas?", a: "Yes. Each start-up is less efficient, and it wears the ignitor and blower faster." }],
    services: ["furnace-repair", "furnace-tune-up", "smart-thermostats"],
    relatedArticles: ["furnace-not-turning-on", "how-often-change-furnace-filter"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "carbon-monoxide-alarm-what-to-do",
    title: "Carbon monoxide alarm going off? What to do right now",
    seoTitle: "Carbon Monoxide Alarm Going Off? What to Do",
    metaDescription:
      "If your CO alarm sounds, get everyone outside and call 911 or your gas utility. Then have the furnace, water heater and venting checked.",
    category: "Emergencies",
    status: "PUBLISHED",
    answer:
      "If a carbon monoxide alarm sounds, get everyone, including pets, outside into fresh air and call 911 or your gas utility's emergency line. Don't go back in until responders say it's safe. Then have a licensed technician inspect the furnace, water heater and venting before using them.",
    sections: [
      {
        heading: "Right now",
        body: ["Carbon monoxide is odorless, and symptoms such as headache, dizziness and nausea feel like the flu."],
        list: ["Leave the house and leave the door open behind you.", "Call 911 or your gas utility's emergency line from outside.", "Get medical help for anyone with symptoms."],
      },
      {
        heading: "Common sources",
        body: ["In most homes, the most common sources are a cracked furnace heat exchanger, a blocked or disconnected flue, a water heater backdrafting into a shared chimney, a car running in an attached garage, and generators or grills used too close to the house."],
      },
      {
        heading: "Before using the furnace again",
        body: ["A technician should inspect the heat exchanger, test combustion, check the flue and draft, and confirm the water heater vents properly."],
      },
    ],
    whenToCall: ["Any time the alarm sounds, after the home has been cleared.", "The alarm chirps with low battery or is past its replacement date."],
    faqs: [
      { q: "Where should CO alarms be installed?", a: "On every level and outside sleeping areas, following the manufacturer's instructions." },
      { q: "How long do CO alarms last?", a: "Usually 5 to 10 years. Check the date on the back." },
    ],
    services: ["furnace-tune-up", "furnace-repair", "emergency-hvac-repair"],
    relatedArticles: ["furnace-not-turning-on", "furnace-short-cycling"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "heat-pump-vs-furnace-kansas-city",
    title: "Heat pump or furnace? How climate decides",
    seoTitle: "Heat Pump vs. Furnace: Which Fits Your Climate?",
    metaDescription:
      "Comparing heat pumps, gas furnaces and dual-fuel systems across U.S. climates: comfort, operating cost and when each makes sense.",
    category: "Heat pumps",
    status: "PUBLISHED",
    answer:
      "In mild and hot climates, a heat pump alone usually wins. In four-season climates, a dual-fuel system, with a heat pump plus a gas furnace for the coldest days, is often the best balance of comfort and operating cost. Cold-climate heat pumps can heat alone in homes without gas, while a furnace with AC remains the simplest choice when budgets are tight.",
    sections: [
      {
        heading: "How each one heats",
        body: ["A furnace burns natural gas to heat air. A heat pump moves heat from outdoor air into the house using electricity, which is very efficient in mild weather and less so as it gets colder."],
      },
      {
        heading: "The dual-fuel option",
        body: ["Dual-fuel pairs a heat pump with a gas furnace. The heat pump handles fall, spring and most winter days; the furnace takes over below a set balance point, often around 25 to 35°F. It makes sense when you're replacing the AC anyway."],
      },
      {
        heading: "Cold-climate heat pumps",
        body: ["Newer cold-climate models keep producing useful heat well below zero. They suit all-electric homes and owners who want to drop gas service, but backup heat is still wise for the rare arctic outbreak."],
      },
      {
        heading: "What drives the decision",
        list: ["Electric and gas rates at your address", "Whether gas service already exists", "Age of the furnace and AC", "Available federal tax credits and utility rebates"],
        body: ["A contractor can model operating costs for your home."],
      },
    ],
    whenToCall: ["Your AC or furnace is due for replacement.", "You want a written comparison with operating cost estimates."],
    faqs: [{ q: "Are heat pumps noisy in winter?", a: "Defrost cycles make a whoosh and some steam, which is normal. Modern units are quiet otherwise." }],
    services: ["heat-pump-installation", "furnace-installation", "ac-installation"],
    relatedArticles: ["repair-or-replace-hvac", "heat-pump-iced-over"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "heat-pump-iced-over",
    title: "Heat pump covered in ice? When it's normal and when it isn't",
    seoTitle: "Heat Pump Covered in Ice? Normal vs. Problem",
    metaDescription:
      "Light frost on a heat pump in winter is normal. A unit encased in ice isn't. How defrost works and what to check.",
    category: "Heat pumps",
    status: "PUBLISHED",
    answer:
      "Light frost on a heat pump's outdoor coil in winter is normal, and the unit clears it with periodic defrost cycles. A unit encased in solid ice, or ice that never clears, points to a defrost control problem, low refrigerant, a failed fan or water dripping onto it from above.",
    sections: [
      {
        heading: "Normal defrost",
        body: ["Every 30 to 90 minutes in frosty weather, a heat pump reverses briefly to warm the outdoor coil. You'll see steam and hear a whoosh. That's normal."],
      },
      {
        heading: "Signs of a problem",
        list: ["The coil and top of the unit are solid ice.", "The fan is blocked by ice.", "Ice builds after freezing rain and never clears.", "Backup heat runs constantly."],
        body: [],
      },
      {
        heading: "What you can do",
        body: ["Make sure the unit sits above snow level, clear snow away from the base, and check that a gutter isn't dripping on it. Don't chip at the ice. Warm water poured gently over the coil can clear it after an ice storm."],
      },
    ],
    whenToCall: ["The unit stays encased in ice for more than a few hours.", "Heating output drops and emergency heat runs constantly."],
    faqs: [{ q: "Should I switch to emergency heat?", a: "Only temporarily while you wait for service. Emergency heat is expensive to run." }],
    services: ["heat-pump-repair", "heat-pump-installation"],
    relatedArticles: ["heat-pump-vs-furnace-kansas-city"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "repair-or-replace-hvac",
    title: "Repair or replace your furnace or AC?",
    seoTitle: "Repair or Replace Your Furnace or AC?",
    metaDescription:
      "How to decide between repairing and replacing a furnace or air conditioner: age, repair cost, refrigerant, safety and efficiency.",
    category: "Energy & cost",
    status: "PUBLISHED",
    answer:
      "Repair when the system is under about 10 to 12 years old and the fix is modest. Consider replacement when the equipment is near the end of its life (roughly 12 to 15 years for AC, 15 to 20 for a furnace), the repair is large, the AC uses R-22, or there's a safety issue like a cracked heat exchanger.",
    sections: [
      {
        heading: "Rules of thumb",
        list: ["Weigh the repair cost against the system's age and remaining life. A major repair on a system near the end of its expected life usually favors pricing replacement.", "Compressor failures on older ACs usually favor replacement.", "R-22 systems are expensive to recharge.", "A cracked heat exchanger is a safety issue, not a repair."],
        body: [],
      },
      {
        heading: "Replace as a pair?",
        body: ["If the furnace and AC are both over 15 years old, replacing them together saves labor and ensures matched equipment. A new AC on a very old furnace can be limited by the old blower."],
      },
      {
        heading: "Get the right quote",
        body: ["Ask for a load calculation, model numbers, efficiency ratings, warranty terms and whether permits are included. Compare two or three written quotes."],
      },
    ],
    whenToCall: ["You've had two or more repairs in two years.", "Your system uses R-22 and needs refrigerant."],
    faqs: [{ q: "How long do HVAC systems last?", a: "Air conditioners typically 12 to 15 years and furnaces 15 to 20, depending on maintenance." }],
    services: ["ac-installation", "furnace-installation", "heat-pump-installation"],
    relatedArticles: ["heat-pump-vs-furnace-kansas-city", "ac-running-but-not-cooling"],
    published: P,
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "how-often-change-furnace-filter",
    title: "How often should you change your furnace filter?",
    seoTitle: "How Often to Change Your Furnace Filter",
    metaDescription:
      "1-inch filters every 1 to 3 months, 4-inch media filters every 6 to 12. How MERV ratings, pets and allergies change the schedule.",
    category: "Air quality",
    status: "PUBLISHED",
    answer:
      "Change a 1-inch furnace filter every one to three months and a 4- or 5-inch media filter every six to twelve months. Change more often with pets, allergies, construction dust or heavy summer and winter use.",
    sections: [
      {
        heading: "Why it matters",
        body: ["A clogged filter restricts airflow, which can freeze the AC coil in summer and trip the furnace's high-limit switch in winter. It also raises energy use."],
      },
      {
        heading: "Choosing a MERV rating",
        list: ["MERV 8: good basic protection for equipment.", "MERV 11–13: better for allergies; best in a 4-inch media cabinet.", "Very restrictive 1-inch filters can choke airflow."],
        body: [],
      },
      {
        heading: "Seasonal pollen and smoke",
        body: ["Tree pollen in spring, grass in early summer and ragweed into fall make filter changes at the start of each season a good habit."],
      },
    ],
    whenToCall: ["You want to upgrade to a media filter cabinet.", "The filter gets dirty within weeks."],
    faqs: [{ q: "Which way does the arrow go?", a: "The airflow arrow points toward the furnace, away from the return." }],
    services: ["air-filtration", "ac-tune-up", "furnace-tune-up"],
    relatedArticles: ["ac-frozen-coil", "furnace-short-cycling"],
    published: P,
    updated: P,
    reviewedBy: null,
  },
  {
    slug: "hvac-replacement-cost-factors",
    title: "What affects HVAC replacement cost? A factor-by-factor guide",
    seoTitle: "HVAC Replacement Cost Factors: What Drives Your Quote",
    metaDescription:
      "No two HVAC replacement quotes match because no two homes match. The factors that move the price: system type and size, efficiency, ductwork, electrical, permits and access.",
    category: "Energy & cost",
    status: "PUBLISHED",
    answer:
      "HVAC replacement cost is driven by what you replace (air conditioner only, furnace only, both, or a heat pump), the size and efficiency of the new equipment, the condition of your ductwork and electrical system, permit and code requirements, and how hard the equipment is to reach. Contractors set their own prices, so the same home can get noticeably different quotes. This guide explains each factor so you can compare quotes on equal terms.",
    sections: [
      {
        heading: "First, what are you actually replacing?",
        body: [
          "The single biggest factor is scope. Replacing only the outdoor air conditioner and indoor coil is one job. Replacing the furnace at the same time is a larger job with more equipment and labor, but usually less than doing the two separately in different years, because the crew, the permit and the setup happen once. Switching from an air conditioner to a [heat pump](/hvac-services/heat-pump-installation/) adds heating capability and different controls. Adding ductless zones or a whole new duct system is a different project again.",
          "When quotes differ a lot, scope is usually why. One contractor may quote equipment only, another may include a new line set, pad, thermostat, duct repairs and disposal. Ask each bidder to itemize what is included so you are comparing the same job.",
        ],
        list: [
          "AC only: outdoor unit plus matched indoor coil.",
          "Furnace only: furnace, venting changes and condensate drain for high-efficiency models.",
          "Full system: AC or heat pump plus furnace or air handler, often the best value when both are old.",
          "Conversion: AC to heat pump, oil or electric heat to gas, or ductless additions.",
        ],
      },
      {
        heading: "System size: tonnage and heating capacity",
        body: [
          "Equipment is sized by capacity, and bigger equipment costs more to buy and install. The right size comes from a [load calculation](/hvac-services/ac-installation/) (Manual J) that accounts for your home's insulation, windows, orientation, ceiling height and climate, not from square footage alone and not from the size of the old unit. Oversized systems cost more upfront, short-cycle, leave humidity behind in summer and wear out sooner, so a quote that simply matches the old tonnage without measuring is a warning sign.",
          "Climate matters too. A home in Phoenix needs far more cooling capacity per square foot than a home in Seattle, and a home in Minneapolis needs heating capacity that a Gulf Coast home never will. That is one reason national price tables are unreliable: the equipment itself is different.",
        ],
      },
      {
        heading: "Efficiency tier: SEER2, AFUE and staging",
        body: [
          "For cooling, efficiency is rated in SEER2; for gas furnaces, in AFUE. Entry-level equipment that just meets the federal minimum costs less to buy. Higher-efficiency models cost more upfront and save on energy bills over time, with the payback depending on how many hours a year the system runs and what you pay for electricity and gas. In a mild climate, a top-tier system may never pay back its premium. In a hot or cold climate with long run times, it often does.",
          "Staging is the other half of the tier decision. Single-stage equipment is either fully on or off. Two-stage and variable-speed (inverter) systems run longer at lower output, which usually means steadier temperatures, better humidity removal and quieter operation. They also cost more and can cost more to repair. A good quote shows at least two tiers so you can decide with real numbers from your own home rather than a brochure.",
        ],
        list: [
          "Minimum-efficiency single-stage: lowest purchase price, highest running cost.",
          "Mid-tier two-stage: a common balance of comfort and price.",
          "Variable-speed/inverter: best comfort and efficiency, highest purchase price.",
          "Cold-climate heat pump models: built to keep heating well below freezing, priced above standard heat pumps.",
        ],
      },
      {
        heading: "Ductwork: the hidden half of the job",
        body: [
          "New equipment connected to leaky, undersized or poorly insulated ducts will not deliver its rated comfort or efficiency. Contractors who inspect the duct system may include [duct sealing](/hvac-services/duct-sealing/), return-air upgrades, insulation or replacement of crushed flex runs. That raises the quote compared with a competitor who never looked in the attic, but it is often where the comfort problem actually lives, especially the upstairs bedroom that never cools.",
          "Homes with no ducts at all, or with additions the ducts never reached, may be quoted [ductless mini-splits](/hvac-services/ductless-mini-splits/) instead of or alongside a central system. Each indoor head adds equipment and labor, so the number of zones is a direct cost factor.",
        ],
      },
      {
        heading: "Electrical, gas, venting and condensate",
        body: [
          "Replacement is rarely just swapping boxes. A heat pump or electric backup heat may need a larger electrical circuit or panel work. A high-efficiency condensing furnace vents through PVC pipe instead of the chimney and produces condensate that needs a drain, and the water heater left alone on an old masonry chimney may need a liner. Gas line sizing, refrigerant line set replacement, a new equipment pad and a thermostat upgrade all appear as line items on thorough quotes.",
          "Refrigerant type matters on the repair-versus-replace decision too. Older systems using R-22 refrigerant are expensive to recharge because R-22 is phased out, which pushes many owners toward replacement when a leak appears. Our [repair or replace guide](/resources/repair-or-replace-hvac/) walks through that decision.",
        ],
      },
      {
        heading: "Permits, code and disposal",
        body: [
          "Most cities require a mechanical permit for system replacement, and some require electrical or gas permits as well. Permit fees vary by city and are usually a small part of the total, but the inspection they trigger protects you: it verifies venting, gas connections, condensate handling and clearances. A quote with no permit mentioned is not cheaper, it is incomplete. Ask who pulls the permit and schedules the inspection.",
          "Old equipment has to go somewhere. Refrigerant must be recovered by a certified technician, and the old furnace and coil hauled away. Disposal is normally included in a full quote; confirm it rather than assuming.",
        ],
      },
      {
        heading: "Access and installation difficulty",
        body: [
          "Where the equipment lives changes labor time. A furnace in an open basement with a wide stairway is a straightforward swap. An air handler in a tight attic in July, a rooftop unit, a closet install in a condo with building rules and elevator reservations, or an outdoor unit that has to be craned over a fence all take longer and cost more. Homes that need duct modifications, new returns or structural pads add time as well.",
          "Season affects scheduling more than price, but not entirely. During the first heat wave or cold snap, contractors are booked out and emergency replacements happen at whatever terms are available. Replacing a system that is near end of life in the shoulder season, before it fails, usually means more choice of equipment, more time to compare quotes and a calmer install day.",
        ],
      },
      {
        heading: "Incentives: check what is current, in writing",
        body: [
          "Incentive status changes, so date-check anything you read, including this guide. The federal 25C tax credit for heat pumps and other efficiency equipment ended for installations after December 31, 2025. Some states and utilities still offer rebates or credits for qualifying high-efficiency equipment, usually with specific efficiency thresholds, approved contractor lists and paperwork deadlines. A rebate that requires a model you would not otherwise buy, or that expires before your install date, is not a saving.",
          "Ask the contractor which programs apply at your address, what equipment qualifies, who files the paperwork and when the money actually arrives. Get the answer in writing on the quote, and treat any incentive as a bonus on top of a system that already makes sense without it.",
        ],
      },
      {
        heading: "How to compare quotes fairly",
        body: [
          "Get at least two or three written quotes for the same scope. Compare equipment model numbers, not just brand names, because every major brand sells entry-level and premium lines. Confirm the load calculation, the efficiency ratings, what duct and electrical work is included, the permit, the thermostat, disposal, and the labor warranty length. Manufacturer parts warranties are commonly ten years with registration; labor warranties are set by the contractor and vary widely.",
          "Finally, remember who you are hiring. HVAC Services Hub is a referral service: we connect you with independent, licensed local contractors who set their own prices and are responsible for their own work. Verify the contractor's license with your state or local licensing authority, and get the final price and scope in writing before work begins.",
        ],
        list: [
          "Same scope in every quote: equipment, coil, line set, pad, thermostat, disposal.",
          "Model numbers and efficiency ratings (SEER2 / AFUE / HSPF2) in writing.",
          "Load calculation done, not tonnage copied from the old unit.",
          "Ductwork inspected, with sealing or return work itemized separately.",
          "Permit, inspection and who schedules them.",
          "Parts warranty, labor warranty and registration responsibility.",
          "Incentives named specifically, with deadlines, or not counted at all.",
        ],
      },
    ],
    whenToCall: [
      "Your system is 12 to 15 years old or older and needs a major repair.",
      "The system uses R-22 refrigerant and has a leak.",
      "Rooms never reach temperature even when the system runs constantly.",
      "You want written quotes for two efficiency tiers before deciding.",
    ],
    faqs: [
      { q: "Why do HVAC replacement quotes vary so much for the same house?", a: "Scope, equipment tier, duct and electrical work, permits and warranty length differ between bids. Itemized quotes for the same scope usually land much closer together than headline numbers suggest." },
      { q: "Is it cheaper to replace the AC and furnace together?", a: "Usually yes, compared with two separate projects, because labor, permit and setup happen once and the equipment is matched. It makes the most sense when both are old; a newer furnace can often stay." },
      { q: "Does a bigger system cool or heat better?", a: "No. Oversized equipment short-cycles, controls humidity poorly and wears faster. Correct sizing from a load calculation matters more than extra capacity." },
      { q: "Are there still federal tax credits for a new system?", a: "The federal 25C credit ended for installations after December 31, 2025. Some state and utility programs remain. Check what is current at your address before counting on any incentive." },
    ],
    services: ["ac-installation", "furnace-installation", "heat-pump-installation"],
    relatedArticles: ["heat-pump-installation-cost-factors", "repair-or-replace-hvac", "ac-repair-cost-factors"],
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "heat-pump-installation-cost-factors",
    title: "What affects heat pump installation cost? Factors and rebate status",
    seoTitle: "Heat Pump Installation Cost Factors & Rebate Status",
    metaDescription:
      "Heat pump quotes depend on cold-climate capability, dual-fuel design, electrical work and duct condition. Includes dated rebate status: the federal 25C credit ended after Dec 31, 2025.",
    category: "Energy & cost",
    status: "PUBLISHED",
    answer:
      "Heat pump installation cost depends on whether the model is a standard or cold-climate unit, whether it pairs with a gas furnace in a dual-fuel setup, the size your home needs, electrical upgrades, duct condition and controls. Incentives have changed: the federal 25C tax credit ended for installations after December 31, 2025, so any rebate now has to come from a state or utility program. This guide explains each factor and how to check current programs.",
    sections: [
      {
        heading: "Standard vs. cold-climate heat pump",
        body: [
          "A standard heat pump heats efficiently in mild weather and loses capacity as outdoor temperatures fall. A cold-climate model uses a variable-speed inverter compressor and enhanced vapor injection to keep producing heat well below freezing. That capability costs more to buy, and in a cold state it is often the difference between a heat pump that carries the house and one that leans on expensive electric backup heat all winter.",
          "In warm climates, a standard model is usually enough and the cold-climate premium buys little. In mixed and cold climates, compare quotes for both, and ask at what outdoor temperature each model still meets your home's heating load. That balance point, not the brochure headline, decides your winter bills.",
        ],
      },
      {
        heading: "Dual-fuel, all-electric or AC replacement swap",
        body: [
          "How the heat pump fits your existing system is a major scope factor. The simplest job swaps a dead air conditioner for a heat pump on top of an existing gas furnace: a dual-fuel system where the heat pump handles mild weather and the furnace takes over in deep cold. The most involved job removes gas equipment entirely, adds an air handler with electric backup strips, and may need electrical panel work to support them.",
          "Ductless heat pumps are a third path. A single-zone [mini-split](/hvac-services/ductless-mini-splits/) for an addition is a contained project; a multi-zone whole-home ductless conversion replaces the duct system entirely and is priced like it. Compare like with like when you collect quotes.",
        ],
        list: [
          "AC-to-heat-pump swap on an existing furnace: smallest scope change.",
          "Dual-fuel with new furnace: full system replacement, gas backup kept.",
          "All-electric with air handler and backup strips: electrical work likely.",
          "Ductless zones: cost scales with the number of indoor heads.",
        ],
      },
      {
        heading: "Sizing for heating and cooling at once",
        body: [
          "A heat pump has to be sized for both seasons. In cold climates the heating load is much larger than the cooling load, so a unit sized only for summer will fall short in January, while one sized only for winter may short-cycle in July unless it is variable-speed. A proper quote includes a [load calculation](/hvac-services/heat-pump-installation/) for both, plus the balance point where backup heat takes over.",
          "Oversizing is not a safety margin here. It raises the purchase price, hurts humidity control and can increase defrost and cycling problems. If a quote copies the old AC tonnage without measuring the house, ask why.",
        ],
      },
      {
        heading: "Electrical work and backup heat",
        body: [
          "Electric backup heat strips draw a lot of current. Homes converting from gas may need a larger circuit, a subpanel or a full panel upgrade before the heat pump can go in, and that electrical work is sometimes the line item that surprises people. Dual-fuel systems avoid most of it because the gas furnace is the backup.",
          "Ask whether the quote includes the electrical scope or assumes it, who does that work, and whether a separate electrical permit and inspection apply. A low quote that excludes needed panel work is not low.",
        ],
      },
      {
        heading: "Ductwork, line set and controls",
        body: [
          "Heat pumps move a larger volume of air at lower temperatures than furnaces, so undersized or leaky ducts show up as lukewarm rooms and high bills. [Duct sealing](/hvac-services/duct-sealing/), return-air upgrades or insulation may be included in a thorough quote and missing from a cheap one. The refrigerant line set may need replacement if the old one is the wrong size or contaminated, and the outdoor unit needs a level pad with clearance for defrost drainage and snow.",
          "Controls matter more than people expect. A dual-fuel system needs a thermostat or control board that knows when to switch between heat pump and furnace, and incorrect staging settings are a classic cause of high winter bills. Confirm the thermostat in the quote supports your system type and that staging will be configured and tested at commissioning.",
        ],
      },
      {
        heading: "Rebate and tax credit status (dated December 30, 2026)",
        body: [
          "This section is dated because incentive programs change and old articles keep promising money that no longer exists. The federal 25C energy efficient home improvement credit, which covered qualifying heat pumps, ended for installations after December 31, 2025. If a quote or website still builds a federal credit into your price for a 2026 or later install, ask them to show you the current program rules.",
          "State and utility programs are now the main source of incentives. Some states run heat pump rebates through energy offices or utilities, often with income tiers, efficiency thresholds, approved equipment lists and pre-approval requirements. Programs open, close and change funding during the year. Check your state energy office and your electric and gas utilities directly, and ask the contractor which programs they have actually filed successfully at addresses like yours.",
        ],
        list: [
          "Federal 25C credit: ended for installs after December 31, 2025.",
          "State rebates: vary by state, income and equipment; pre-approval is common.",
          "Utility rebates: check both electric and gas utilities; dual-fuel rules differ.",
          "Paperwork: model numbers, efficiency ratings and invoices usually required.",
          "Timing: confirm the program will still be funded on your install date.",
        ],
      },
      {
        heading: "Running cost is part of the decision",
        body: [
          "Purchase price is only half the comparison. A heat pump's winter running cost depends on your electricity and gas rates, how cold your winters get, and how often backup heat runs. In areas with moderate electricity prices and mild winters, heat pumps are usually cheaper to run than gas. Where electricity is expensive and winters are severe, a dual-fuel system that switches to gas in deep cold often wins. Ask the contractor to estimate seasonal running cost for your rates, not national averages.",
          "Efficiency ratings help compare models: SEER2 for cooling, HSPF2 for heating, and cold-climate performance data for low-temperature capacity. Higher ratings cost more upfront. The right tier depends on your climate and rates, which is why two honest quotes for two different homes can recommend different equipment.",
        ],
      },
      {
        heading: "Comparing heat pump quotes",
        body: [
          "Ask each bidder for model numbers, heating capacity at low outdoor temperatures, the balance point, backup heat type, electrical scope, duct work included, thermostat and staging setup, permit, and parts and labor warranties. Confirm who registers the equipment for the manufacturer warranty and who files any rebate paperwork.",
          "HVAC Services Hub is a referral service. We connect you with independent, licensed local contractors who set their own prices and terms and are responsible for their own work. Verify any contractor's license with your state or local licensing authority, and get the final scope and price in writing before work begins. For the broader replacement picture, see our [HVAC replacement cost factors guide](/resources/hvac-replacement-cost-factors/).",
        ],
      },
    ],
    whenToCall: [
      "Your air conditioner needs replacing and you want heating from the same unit.",
      "You heat with oil, propane or electric resistance and want lower running costs.",
      "Your furnace and AC are both near end of life and you are weighing dual-fuel.",
      "A quote mentions rebates and you want the current program rules checked.",
    ],
    faqs: [
      { q: "Is the federal heat pump tax credit still available?", a: "No. The federal 25C credit ended for installations after December 31, 2025. State and utility rebates may still apply depending on where you live and what equipment you install." },
      { q: "Do heat pumps work in cold climates?", a: "Yes. Cold-climate models keep heating well below freezing, and dual-fuel systems use a gas furnace for the coldest hours. Sizing and the balance point decide how well it works in your home." },
      { q: "Why is one heat pump quote much higher than another?", a: "Cold-climate capability, backup heat type, electrical work, duct repairs and controls differ between bids. Itemized quotes with model numbers make the difference visible." },
      { q: "Will a heat pump lower my heating bill?", a: "It depends on your electricity and gas rates and your winter temperatures. Ask for a seasonal estimate using your actual utility rates before deciding." },
    ],
    services: ["heat-pump-installation", "ac-installation", "ductless-mini-splits"],
    relatedArticles: ["hvac-replacement-cost-factors", "heat-pump-vs-furnace-kansas-city", "repair-or-replace-hvac"],
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "ac-repair-cost-factors",
    title: "What affects AC repair cost? Parts, refrigerant and timing",
    seoTitle: "AC Repair Cost Factors: What Drives Your Repair Quote",
    metaDescription:
      "AC repair quotes depend on the failed part, refrigerant type and leak repair, access and after-hours timing. How to read a repair quote and decide repair vs. replace.",
    category: "Energy & cost",
    status: "PUBLISHED",
    answer:
      "AC repair cost is driven mainly by which part failed, whether refrigerant is involved, how hard the equipment is to reach and when the visit happens. A capacitor or contactor is among the least expensive repairs; a compressor or refrigerant leak repair is among the most. Contractors set their own prices, so this guide explains the factors and the questions that make a quote fair to judge.",
    sections: [
      {
        heading: "The failed part is the biggest factor",
        body: [
          "Air conditioners fail in predictable ways, and the part decides the bill. Capacitors and contactors are inexpensive components and quick to replace. Condenser fan motors and blower motors cost more. Control boards, evaporator coils and compressors sit at the expensive end, and a compressor failure on an older system often triggers the repair-or-replace conversation rather than a repair.",
          "Diagnosis quality matters as much as the part. A technician who tests the capacitor, contactor, motors and refrigerant pressures before quoting is less likely to sell you a part you did not need. If a quote names a major part, ask what test showed it failed. Our guide to [AC running but not cooling](/resources/ac-running-but-not-cooling/) covers the common failure patterns.",
        ],
        list: [
          "Usually least expensive: capacitor, contactor, condensate drain clearing, filter-related shutdowns.",
          "Mid-range: fan motors, blower motors, control boards, refrigerant leak search.",
          "Most expensive: compressor, evaporator coil, extensive leak repair and recharge.",
          "Warranty check: parts may be covered even when labor is not.",
        ],
      },
      {
        heading: "Refrigerant: type, amount and the leak behind it",
        body: [
          "Refrigerant does not get used up. If your system is low, it has a leak, and simply adding refrigerant without finding the leak buys a temporary fix. Leak search and repair add labor, and the refrigerant itself is priced by type and amount. Older systems using R-22 face the steepest costs because R-22 production ended and remaining supply is reclaimed and expensive. Newer refrigerants cost less per pound but a large charge still adds up.",
          "Only EPA 608-certified technicians may handle refrigerant, and venting it is illegal. A quote that includes refrigerant should say how much, what type, and whether leak repair is included or the system is just being topped off. On an R-22 system with a significant leak, compare the repair quote against replacement before paying for a recharge. Our [repair or replace guide](/resources/repair-or-replace-hvac/) explains the trade-off.",
        ],
      },
      {
        heading: "Labor, access and equipment location",
        body: [
          "Two identical repairs can price differently based on access. A ground-level outdoor unit beside a driveway is quick work. An air handler in a hot attic, a rooftop unit, a coil buried above a finished ceiling or a condo with building access rules all take longer. Multi-system homes, tight closets and equipment that has to be partially disassembled to reach the failed part add labor time.",
          "Parts availability matters too. Common capacitors, contactors and motors are often replaced on the first visit when the part is in stock. Brand-specific boards, coils and compressors may need ordering, which can mean a second visit and a longer wait during a heat wave.",
        ],
      },
      {
        heading: "Timing: after-hours and peak-season demand",
        body: [
          "Many contractors charge more for nights, weekends and holidays, and during the first major heat wave appointment slots fill quickly. That premium is set by each contractor, not by us, so ask what the visit and diagnostic terms are when you call. If the house is tolerable and the failure is not damaging the system, a scheduled daytime visit can cost less than an emergency call.",
          "Some failures should not wait, though. An outdoor unit that hums without the fan spinning can overheat the compressor if left running. Ice on the refrigerant lines means airflow or charge problems that get worse. In those cases, shut the cooling off and call rather than letting it run.",
        ],
      },
      {
        heading: "Diagnostic fees and how quotes are structured",
        body: [
          "Contractors structure pricing differently. Some charge a diagnostic or trip fee that is separate from the repair. Some use flat-rate pricing per repair. Some quote time and materials. None of these is automatically fair or unfair; what matters is that you know the structure before work starts and approve the repair price before the part goes in.",
          "Ask three questions: What does the visit cost if I decline the repair? Is the repair price fixed or an estimate? Is the part under manufacturer warranty, and does the labor carry its own warranty? A written quote with the part name and price protects both sides.",
        ],
      },
      {
        heading: "Age of the system changes the math",
        body: [
          "The same repair can be sensible on a six-year-old system and poor value on a sixteen-year-old one. If the system is older, uses R-22, has needed repeated repairs or struggles to keep up on hot days, get a replacement quote alongside the repair quote. Comparing the two in writing is the only way to judge. Our [HVAC replacement cost factors guide](/resources/hvac-replacement-cost-factors/) explains what drives the replacement side.",
          "Maintenance history plays a role as well. A neglected system with a matted condenser coil and clogged drain may need cleaning work before the real failure can even be confirmed. A spring [AC tune-up](/hvac-services/ac-tune-up/) catches weak capacitors and contactors before they fail in July, which is usually the cheapest time to replace them.",
        ],
      },
      {
        heading: "Getting a fair AC repair quote",
        body: [
          "Describe the symptoms when you call: warm air, ice, humming, breaker trips, water around the furnace. That helps the contractor bring likely parts. Before approving work, get the diagnosis, the part, the price and the warranty in writing, and ask what happens if the repair does not fix the problem.",
          "HVAC Services Hub is a referral service. We connect you with independent, licensed local contractors who set their own prices and are responsible for their own work. Same-day service is available when a technician is available in your area; it is not guaranteed. Verify any contractor's license with your state or local licensing authority before work begins.",
        ],
        list: [
          "Diagnosis named, with the test that confirmed it.",
          "Part name and whether it is under warranty.",
          "Refrigerant type and amount, and whether the leak is being repaired.",
          "Fixed price or estimate, and the cost if you decline.",
          "Labor warranty length in writing.",
        ],
      },
    
      {
        heading: "Repair now, or plan replacement?",
        body: [
          "A useful way to decide is to weigh the repair against the system's remaining life. A modest repair that restores a younger system with a good maintenance history is usually money well spent. A major repair on a system that is already past its expected life, struggles on hot afternoons and has needed work repeatedly is often money spent delaying an inevitable replacement, and the next failure tends to arrive during the next heat wave, when choices are fewest.",
          "Efficiency belongs in the comparison too. An older air conditioner may use far more electricity than a current model to deliver the same cooling, so part of a replacement quote is recovered through lower summer bills. Ask the contractor to show the efficiency ratings of your current system and the proposed one side by side, and to separate the repair quote from the replacement quote so you can decide without pressure. If you do replace, the factors in our [HVAC replacement cost factors guide](/resources/hvac-replacement-cost-factors/) explain where the money goes.",
        ],
      },
    ],
    whenToCall: [
      "The outdoor fan does not spin or the unit hums without starting.",
      "Ice forms on the refrigerant lines or indoor coil.",
      "A breaker trips when the AC starts.",
      "Water pools around the furnace or air handler.",
    ],
    faqs: [
      { q: "What is the most common AC repair?", a: "Capacitor and contactor failures are among the most common, especially during the first heat wave. They are also among the least expensive repairs when caught before they damage the compressor." },
      { q: "Why is refrigerant so expensive on older systems?", a: "Older systems use R-22, which is phased out. Remaining supply is reclaimed and costly, so a leak on an R-22 system often makes replacement worth comparing." },
      { q: "Should I pay for a refrigerant top-off without leak repair?", a: "Usually not as a long-term fix. Low refrigerant means a leak, and the charge will fall again. Ask for leak search and repair pricing, or a replacement comparison on older systems." },
      { q: "Does the diagnostic fee count toward the repair?", a: "It depends on the contractor. Some apply it to the repair, some charge it separately. Ask when you book the visit." },
    ],
    services: ["ac-repair", "ac-tune-up", "emergency-hvac-repair"],
    relatedArticles: ["ac-running-but-not-cooling", "ac-frozen-coil", "hvac-replacement-cost-factors"],
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "furnace-repair-cost-factors",
    title: "What affects furnace repair cost? Parts, safety and timing",
    seoTitle: "Furnace Repair Cost Factors: What Drives Your Quote",
    metaDescription:
      "Furnace repair quotes depend on the failed part, heat exchanger condition, parts availability and after-hours timing. How to read a quote and when replacement beats repair.",
    category: "Energy & cost",
    status: "PUBLISHED",
    answer:
      "Furnace repair cost is driven by which part failed, the age and condition of the furnace, parts availability and when the visit happens. A flame sensor cleaning or ignitor replacement is among the least expensive repairs; an inducer motor, control board or heat exchanger problem costs far more and may point to replacement. Contractors set their own prices, so this guide explains the factors behind the quote.",
    sections: [
      {
        heading: "The failed part decides most of the bill",
        body: [
          "Gas furnaces fail in familiar patterns. A dirty flame sensor lets the burners light and then shut off within seconds. A cracked hot-surface ignitor means the burners never light at all. Those two repairs are quick and comparatively inexpensive. Pressure switches, limit switches and condensate problems on high-efficiency furnaces sit in the middle. Inducer motors, blower motors and control boards cost more, and a cracked heat exchanger usually ends the repair conversation entirely.",
          "A good diagnosis reads the control board's fault code and tests the parts rather than guessing. If you can see a blinking light code through the furnace window, note the pattern before you call; it helps the technician bring likely parts. Our [furnace not turning on guide](/resources/furnace-not-turning-on/) walks through the checks you can do safely first.",
        ],
        list: [
          "Usually least expensive: flame sensor cleaning, ignitor, filter and airflow shutdowns.",
          "Mid-range: pressure switch, limit switch, condensate drain and trap work.",
          "More expensive: inducer motor, blower motor, control board, gas valve.",
          "Usually replacement territory: cracked heat exchanger on an older furnace.",
        ],
      },
      {
        heading: "Heat exchanger condition and safety findings",
        body: [
          "The heat exchanger separates combustion gases from the air you breathe. If it cracks, carbon monoxide can enter the air stream, and a technician who finds a crack will usually shut the furnace off. That is the correct call, not a sales tactic. Heat exchanger replacement is major work that rarely makes sense on an older furnace, so the quote conversation becomes replacement, and comparing two written replacement quotes matters more than negotiating the repair.",
          "Safety findings can add scope to any repair: gas leaks, venting problems, a shared chimney that needs a liner, or missing carbon monoxide alarms. Ask which findings are safety requirements and which are recommendations, and get both in writing.",
        ],
      },
      {
        heading: "Furnace age, brand and parts availability",
        body: [
          "Common parts for major brands are widely stocked. Older or discontinued models may need special-order boards, motors or ignitors, which adds waiting time and sometimes a second visit. Warranty status matters too: many furnaces carry long manufacturer parts warranties, sometimes lifetime on the heat exchanger for the original owner, but labor is usually separate and registration requirements apply. Ask the technician to check warranty coverage before you approve a major part.",
          "Age changes the value calculation. A mid-range repair on a seven-year-old furnace is routine. The same repair on a nineteen-year-old furnace that has needed work two winters in a row deserves a replacement quote beside it. Our [HVAC replacement cost factors guide](/resources/hvac-replacement-cost-factors/) covers the replacement side of that comparison.",
        ],
      },
      {
        heading: "Access and installation conditions",
        body: [
          "A basement furnace with room to work is straightforward. A furnace in a tight closet, a crawlspace, an attic or behind finished walls takes longer for the same part. High-efficiency condensing furnaces add condensate lines that can freeze where they exit the house, shutting the furnace down in the coldest weather; thawing and rerouting that line is labor that a standard-efficiency furnace never needs.",
          "Duct and airflow problems can masquerade as furnace failures. A clogged filter or undersized return trips the high-limit switch and short-cycles the furnace. Fixing airflow may be part of the quote, and it protects the new part from the same stress. Our [furnace short cycling guide](/resources/furnace-short-cycling/) explains the pattern.",
        ],
      },
      {
        heading: "Timing: cold snaps and after-hours visits",
        body: [
          "The first hard freeze of the year is the busiest week in heating. Contractors set their own after-hours, weekend and holiday terms, and emergency no-heat calls during a cold snap are priced accordingly. Ask what the visit costs and what the diagnostic terms are when you call. If the house can stay safely warm with space heaters used carefully, a scheduled daytime visit may cost less.",
          "Some situations cannot wait. If you smell gas or a carbon monoxide alarm sounds, leave the house and call the gas utility or 911 from outside first; an HVAC technician comes after the home is safe. If the house is dropping toward freezing and pipes are at risk, treat it as urgent and say so when you call.",
        ],
      },
      {
        heading: "How furnace repair quotes are structured",
        body: [
          "Contractors price repairs in different ways: a diagnostic fee plus a flat repair price, time and materials, or a service call fee applied toward the repair. What matters is knowing the structure before work starts, approving the price before the part goes in, and getting the part name, price and labor warranty in writing.",
          "Maintenance plans change the math for some households. A fall [furnace tune-up and safety check](/hvac-services/furnace-tune-up/) catches a weak ignitor or dirty flame sensor in October instead of January, and some plans discount repairs. Compare the plan terms against what you would actually use rather than buying it under pressure during a no-heat call.",
        ],
      },
      {
        heading: "Getting a fair furnace repair quote",
        body: [
          "Tell the contractor what the furnace does: clicks but never lights, lights then shuts off, blower runs cold, error code pattern. That narrows the likely parts before arrival. Before approving work, confirm the diagnosis, whether the part is under warranty, the fixed price or estimate, and what happens if the repair does not restore heat.",
          "HVAC Services Hub is a referral service. We connect you with independent, licensed local contractors who set their own prices and are responsible for their own work. Same-day service is available when a technician is available in your area; it is not guaranteed. Verify any contractor's license with your state or local licensing authority before work begins.",
        ],
        list: [
          "Fault code and failed part named, with the test that confirmed it.",
          "Warranty check on parts, especially heat exchanger and control board.",
          "Safety findings separated from optional recommendations.",
          "Fixed price or estimate, and the cost if you decline the repair.",
          "Labor warranty length in writing.",
        ],
      },
    
      {
        heading: "Repair now, or plan replacement?",
        body: [
          "Weigh the repair against the furnace's remaining life. A modest repair on a younger furnace with a clean safety check is routine ownership. A major repair on a furnace approaching twenty years, especially with a suspect heat exchanger, repeated breakdowns or rising gas bills, is often money spent postponing replacement, and the next failure usually arrives during the coldest week of the year.",
          "Efficiency belongs in the comparison. An older furnace may convert only part of its fuel into heat while a current high-efficiency model converts nearly all of it, so some of a replacement quote returns through lower winter gas bills. Ask for the efficiency rating of your current furnace and the proposed models in writing, with the repair and replacement quotes separated so you can decide calmly. Our [HVAC replacement cost factors guide](/resources/hvac-replacement-cost-factors/) explains what drives the replacement side.",
        ],
      },
    ],
    whenToCall: [
      "The furnace starts, then shuts off within a minute, repeatedly.",
      "The blower runs but the air stays cold.",
      "You hear booming, squealing or grinding at startup.",
      "The house has no heat and temperatures are dropping toward freezing.",
    ],
    faqs: [
      { q: "What is the most common furnace repair?", a: "Flame sensor cleaning and ignitor replacement are among the most common, especially at the first cold snap. Both are comparatively quick and inexpensive when nothing else is wrong." },
      { q: "Is a cracked heat exchanger worth repairing?", a: "Usually not on an older furnace. It is a safety issue, the part and labor are major, and replacement quotes are the better comparison. A technician may shut the furnace off, which is the correct safety call." },
      { q: "Why does the same repair cost more at night or on a holiday?", a: "Contractors set their own after-hours terms, and no-heat calls during cold snaps are in high demand. Ask about visit pricing when you call." },
      { q: "Should I repair or replace a 15-year-old furnace?", a: "Compare the repair quote with written replacement quotes. If the repair is major, the heat exchanger is suspect or breakdowns are repeating, replacement usually wins." },
    ],
    services: ["furnace-repair", "furnace-tune-up", "emergency-hvac-repair"],
    relatedArticles: ["furnace-not-turning-on", "furnace-short-cycling", "hvac-replacement-cost-factors"],
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
  {
    slug: "duct-cleaning-cost-factors",
    title: "What affects duct cleaning cost? Factors and an anti-scam checklist",
    seoTitle: "Duct Cleaning Cost Factors & Anti-Scam Checklist",
    metaDescription:
      "Duct cleaning quotes depend on the number of runs, access, blower and coil cleaning, and mold or pest remediation. Plus how to spot bait-and-switch duct cleaning offers.",
    category: "Energy & cost",
    status: "PUBLISHED",
    answer:
      "Duct cleaning cost depends on how many supply and return runs your home has, how accessible the ducts are, whether the blower and coil are cleaned at the same time, and whether mold or pest remediation is needed. It is also a service with well-known bait-and-switch pricing, so this guide covers both the real cost factors and a checklist for avoiding scams. Contractors set their own prices; get the scope in writing before work starts.",
    sections: [
      {
        heading: "Number of runs and system size",
        body: [
          "Duct cleaning is priced around the size of the duct system. A small home with one system and a handful of registers is a shorter job than a large two-story home with two systems, long runs and many returns. Quotes are often structured per system, per vent or as a whole-home price with a stated number of vents included. The structure matters less than the scope: ask exactly how many supply and return runs are included and what happens if your home has more than the advertised count.",
          "Returns deserve specific attention. Return ducts pull air back to the furnace, and leaky or dirty returns are a major source of dust. A cleaning that covers supply registers only and skips the returns is half a job at a whole-job price.",
        ],
      },
      {
        heading: "Access: attic, crawlspace, basement or finished ceilings",
        body: [
          "Where the ducts run changes labor time. Basement ductwork with open joists is easy to reach. Attic ducts in summer heat, crawlspace runs, and ducts buried above finished ceilings take longer and sometimes need access openings that must be sealed afterward. Fragile older flex duct needs gentler tools and more care than sheet metal, which a careful contractor will mention during the inspection.",
          "A legitimate quote follows an inspection, or at minimum a detailed conversation about your home. A firm whole-home price quoted sight unseen, with no questions about system count or access, is a sign the price will change at the door.",
        ],
      },
      {
        heading: "Blower, coil and drain pan: included or not?",
        body: [
          "Cleaning ducts while leaving a dirty blower wheel and coil in place re-contaminates the system the first time it runs. A thorough job inspects and cleans the blower, evaporator coil and drain pan, and checks the filter. That work adds time and is a real cost factor, and it is one of the clearest differences between a full cleaning and a register vacuum.",
          "Ask directly: does the price include the blower and coil? Will you show me before-and-after photos inside the ducts and at the blower? A contractor doing thorough work can answer both without hesitation.",
        ],
        list: [
          "Supply runs cleaned under negative pressure, not just vacuumed at the register.",
          "Return runs included and counted.",
          "Blower wheel and coil inspected and cleaned.",
          "Drain pan checked, filter replaced or confirmed.",
          "Access openings sealed when the job is done.",
        ],
      },
      {
        heading: "Mold, pests and heavy contamination",
        body: [
          "Renovation dust is one job; mold growth, rodent droppings or a dead animal in the ductwork is another. Remediation adds protective equipment, disposal, sometimes duct section replacement, and fixing the moisture source that let mold grow in the first place. Cleaning moldy ducts without fixing the moisture problem guarantees the mold returns.",
          "Be skeptical of chemical foggers and sanitizer sprays sold as essential add-ons. If a contractor recommends a treatment, ask what product, why your ducts need it, and whether it is approved for use in duct systems. Pressure to buy treatments on the spot is a classic upsell pattern.",
        ],
      },
      {
        heading: "Do you need duct cleaning at all?",
        body: [
          "Duct cleaning is worth doing after renovation or drywall work, after pest problems, when mold is visible, when registers puff visible debris, or when you move into a home with an unknown history. It is not a routine yearly need, and many homes never need it. It also does little for energy bills on its own; [duct sealing](/hvac-services/duct-sealing/) usually does more for comfort and bills, and a better filter usually does more for allergies.",
          "An honest contractor will say so. If your ducts look clean on inspection and there is no specific reason, being told you do not need the service is a sign you found a good company. Our [duct cleaning service page](/hvac-services/duct-cleaning/) covers when it helps in more detail.",
        ],
      },
      {
        heading: "Anti-scam checklist: bait-and-switch warning signs",
        body: [
          "Duct cleaning has a long history of too-good-to-be-true advertising: a very low whole-home price that balloons once the crew is inside, with per-vent charges, mandatory sanitizers and alarming claims about mold. The checklist below catches most of it before anyone enters your home.",
        ],
        list: [
          "Very low advertised whole-home price with no inspection and no vent count stated.",
          "Price quoted by phone without asking about systems, runs or access.",
          "Refusal to put the full price and scope in writing before starting.",
          "Sudden mold or contamination claims with no photos to show you.",
          "Mandatory chemical treatments or foggers presented as required.",
          "Pressure to decide immediately, or a price that expires when they leave.",
          "No business name, address or license information you can verify.",
          "Payment demanded in full before work begins.",
        ],
      },
      {
        heading: "Questions to ask before you book",
        body: [
          "Ask what equipment they use: a proper cleaning puts the system under negative pressure with a powerful vacuum while brushes or air whips agitate each run. Ask whether returns, blower and coil are included, how many vents the price covers, how long the job takes for a home like yours, and whether they will show before-and-after photos. Get the answers and the total price in writing.",
          "HVAC Services Hub is a referral service. We connect you with independent, licensed local contractors who set their own prices and are responsible for their own work. Verify any contractor's license with your state or local licensing authority, and do not pay in full before the work is done.",
        ],
        list: [
          "How many supply and return runs are included in this price?",
          "Are the blower, coil and drain pan cleaned and inspected?",
          "What equipment do you use, and will the system be under negative pressure?",
          "Will you show me inside the ducts before and after?",
          "What is the total price in writing, and what could change it?",
        ],
      },
    
      {
        heading: "Cleaning, sealing or filtration: spending in the right order",
        body: [
          "Homeowners often buy duct cleaning to solve problems it cannot fix. Dust that returns quickly is frequently caused by leaky return ducts pulling attic or crawlspace air into the system, and cleaning the ducts does nothing about the leaks. High bills and weak rooms point the same way. In those cases, [duct sealing](/hvac-services/duct-sealing/) and return-air repairs address the cause, and cleaning afterward, if debris remains, finishes the job.",
          "Allergy symptoms usually respond more to filtration than to cleaning. A deep media filter cabinet at the furnace catches far more pollen and dust than a thin one-inch filter, without choking airflow. A sensible order for most homes is: fix obvious duct leaks, upgrade filtration, then clean only if inspection shows actual contamination. A contractor who recommends that order, even when it reduces today's invoice, is showing you how they work.",
        ],
      },
    ],
    whenToCall: [
      "Registers puff visible dust or debris when the system starts.",
      "You have finished renovation or drywall work.",
      "You see mold, droppings or debris inside the ducts.",
      "You moved into a home with an unknown maintenance history.",
    ],
    faqs: [
      { q: "How often should ducts be cleaned?", a: "Only when there is a reason: renovation dust, pests, mold or visible debris. It is not a routine yearly service, and many homes never need it." },
      { q: "Why are some duct cleaning offers so cheap?", a: "Very low whole-home prices often cover only a quick vacuum of registers, with per-vent charges and add-ons added at the door. Ask what is included and get the total in writing first." },
      { q: "Does duct cleaning help allergies or energy bills?", a: "It can help when ducts are heavily contaminated. For most homes, a better filter helps allergies more and duct sealing helps bills and comfort more." },
      { q: "What should a proper duct cleaning include?", a: "Supply and return runs cleaned under negative pressure with agitation tools, plus blower and coil inspection and cleaning, drain pan check and sealed access openings." },
    ],
    services: ["duct-cleaning", "duct-sealing", "air-filtration"],
    relatedArticles: ["hvac-replacement-cost-factors", "how-often-change-furnace-filter", "repair-or-replace-hvac"],
    published: "2026-12-30",
    updated: "2026-12-30",
    reviewedBy: null,
  },
];

export const publishedArticles = articles.filter((a) => a.status === "PUBLISHED");
export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
