const content = {
  "about": [
    "HOW WE",
    "WORK WITH YOU.",
    "Good detailing starts with listening. We look at how you use your car before suggesting anything.",
    {
      "Before we start": [
        "Walk-around inspection with you",
        "Existing scratches and dents noted",
        "Clear quotation before work begins"
      ],
      "While we work": [
        "Right product for each surface",
        "Panel-by-panel checks",
        "We ask before adding any extra work"
      ],
      "At handover": [
        "Final inspection under proper light",
        "Aftercare advice for your finish",
        "Easy follow-up if something needs attention"
      ]
    }
  ],
  "services": [
    "CHOOSE THE",
    "RIGHT CARE.",
    "Not sure where to begin? Start with what bothers you most about your car today.",
    {
      "Dull or swirled paint": [
        "Paint correction removes light defects",
        "Ceramic or graphene coating helps keep the gloss"
      ],
      "Chips and road damage": [
        "PPF protects exposed panels",
        "Bumper, bonnet and mirrors are common choices"
      ],
      "Tired cabin": [
        "Interior detailing for seats, carpets and trim",
        "Sound damping for a quieter drive"
      ]
    }
  ],
  "process": [
    "WHAT WE",
    "NEED FROM YOU.",
    "A little preparation helps us give you an accurate quote and finish on time.",
    {
      "Before your visit": [
        "Remove valuables and loose items",
        "Tell us about repaints or earlier coatings",
        "Share any problem areas"
      ],
      "During the job": [
        "Timelines depend on paint condition and package",
        "Curing time should not be rushed"
      ],
      "After delivery": [
        "Follow the wash instructions we give",
        "Avoid automatic brush washes",
        "Remove bird droppings quickly"
      ]
    }
  ],
  "contact": [
    "PLAN YOUR",
    "STUDIO VISIT.",
    "Send a few details first and the conversation gets much more useful.",
    {
      "Tell us": [
        "Car make, model and year",
        "Service you are considering",
        "Preferred date"
      ],
      "Bring along": [
        "Earlier service or coating details",
        "Photos of damage, if the car is not with you"
      ],
      "Ask us": [
        "What is included in the price",
        "How long we need your car",
        "How to maintain the result"
      ]
    }
  ],
  "gallery": [
    "LOOK CLOSER",
    "AT THE FINISH.",
    "Photos tell you a lot when you know what to check.",
    {
      "Gloss": [
        "Sharp, clean reflections",
        "Even depth across panels"
      ],
      "Edges": [
        "Clean gaps and badges",
        "No polish residue on trim"
      ],
      "Cabin": [
        "Fresh stitching and vents",
        "Natural finish without greasy shine"
      ]
    }
  ],
  "before-after": [
    "WHAT CHANGES",
    "AND WHAT DOESN'T.",
    "Honest expectations matter as much as the finish.",
    {
      "Usually improves": [
        "Light swirls and water marks",
        "Oxidised, flat-looking paint",
        "Stained interiors"
      ],
      "May need body work": [
        "Deep scratches down to primer",
        "Dents and cracked panels"
      ],
      "Depends on": [
        "Paint thickness",
        "Age of the damage",
        "Earlier repairs"
      ]
    }
  ],
  "our-work": [
    "EVERY CAR",
    "IS DIFFERENT.",
    "We plan each project around the vehicle, not a fixed template.",
    {
      "Daily drivers": [
        "Easy-to-maintain protection",
        "Practical interior care"
      ],
      "New cars": [
        "Early protection with PPF or coating",
        "Delivery-stage decontamination"
      ],
      "Older cars": [
        "Correction and restoration first",
        "Protection once the surface is ready"
      ]
    }
  ],
  "book-appointment": [
    "AFTER YOU",
    "BOOK.",
    "Here is what to expect once your request is in.",
    {
      "Confirmation": [
        "Our team confirms the slot",
        "Package and price are discussed"
      ],
      "Drop-off": [
        "Joint inspection of the car",
        "Expected delivery time shared"
      ],
      "Changes": [
        "Call us to reschedule",
        "See the refund policy for cancellations"
      ]
    }
  ],
  "service": [
    "GET THE",
    "BEST RESULT.",
    "A few simple habits help your investment last.",
    {
      "Before your visit": [
        "Remove personal items",
        "Mention earlier paint or coating work",
        "Share the problems you want solved"
      ],
      "At the studio": [
        "Inspection before work starts",
        "Scope and price confirmed with you",
        "Final check together"
      ],
      "Aftercare": [
        "Use pH-neutral shampoo",
        "Dry with clean microfibre",
        "Ask us before using new chemicals"
      ]
    }
  ]
};

export default function PageInfo({ page }) {
  const [title, accent, desc, groups] = content[page];
  return (
    <section className="pinfo">
      <div className="container">
        <span className="eyebrow">Studio Guide</span>
        <h2 className="section-title">{title} <span className="t-accent">{accent}</span></h2>
        <p className="section-desc">{desc}</p>
        <div className="pinfo-grid">
          {Object.entries(groups).map(([heading, points], i) => (
            <div key={heading} className="pinfo-item reveal">
              <div className="pinfo-item-head">
                <span className="pinfo-num">0{i + 1}</span>
                <h3>{heading}</h3>
              </div>
              <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
