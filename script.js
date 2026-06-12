const services = [
  {
    title: "Home Remodeling",
    summary: "Whole-home updates with structured planning and clean execution.",
    description: "IronPeak manages interior remodeling projects that modernize layout, finishes, systems, and function while protecting the home during construction.",
    process: "Site consultation, scope review, estimate, materials planning, demolition, rough work, finish installation, walkthrough.",
    included: ["Layout updates", "Demo and disposal", "Carpentry and trim", "Finish coordination", "Daily site cleanup"],
    timeline: "6-14 weeks depending on scope",
    price: "Starting range: $45,000-$180,000+"
  },
  {
    title: "Kitchen Remodeling",
    summary: "Cabinets, surfaces, lighting, and layout improvements built for daily use.",
    description: "We remodel kitchens with a focus on workflow, durable finishes, precise installations, and strong coordination between trades.",
    process: "Design review, cabinet and fixture planning, utility coordination, demolition, rough-in, surfaces, finishes.",
    included: ["Cabinet installation", "Countertop coordination", "Lighting upgrades", "Backsplash and trim", "Appliance setting"],
    timeline: "5-10 weeks",
    price: "Starting range: $38,000-$95,000+"
  },
  {
    title: "Bathroom Remodeling",
    summary: "Waterproof, clean, high-detail bathrooms with durable finish work.",
    description: "Bathroom projects are built around proper waterproofing, efficient layouts, tile precision, ventilation, and finish detail.",
    process: "Fixture planning, demolition, plumbing and electrical coordination, waterproofing, tile, fixtures, final detail.",
    included: ["Showers and tubs", "Tile systems", "Vanities", "Lighting and ventilation", "Waterproofing"],
    timeline: "3-7 weeks",
    price: "Starting range: $24,000-$68,000+"
  },
  {
    title: "Home Additions",
    summary: "Added square footage with careful tie-ins and structural coordination.",
    description: "IronPeak builds additions that expand living space while respecting the existing home, structure, utilities, and exterior envelope.",
    process: "Feasibility review, estimating, permit coordination, foundation, framing, envelope, systems, finish work.",
    included: ["Foundation coordination", "Framing", "Roof and siding tie-ins", "Insulation and drywall", "Interior finishes"],
    timeline: "12-28 weeks",
    price: "Starting range: $150,000-$420,000+"
  },
  {
    title: "Framing",
    summary: "Straight, efficient framing for remodels, additions, and build packages.",
    description: "Our framing work emphasizes accuracy, structural details, inspection readiness, and coordination with engineers and general scopes.",
    process: "Plan review, material takeoff, layout, structural framing, hardware installation, inspection support.",
    included: ["Wall framing", "Floor systems", "Roof framing", "Structural hardware", "Engineer detail coordination"],
    timeline: "1-5 weeks",
    price: "Starting range: $12,000-$85,000+"
  },
  {
    title: "Commercial Buildouts",
    summary: "Office, retail, and tenant improvements with schedule discipline.",
    description: "We build commercial interiors that support opening dates, landlord requirements, inspections, and business operations.",
    process: "Scope alignment, schedule planning, demolition, framing, rough systems, finishes, punch list, turnover.",
    included: ["Partition framing", "Doors and hardware", "Finish carpentry", "Coordination with trades", "Punch-list completion"],
    timeline: "6-16 weeks",
    price: "Starting range: $65,000-$260,000+"
  },
  {
    title: "Exterior Renovations",
    summary: "Siding, entries, trim, and weather-focused exterior upgrades.",
    description: "Exterior renovation work improves curb appeal, weather protection, and long-term durability through proper detailing.",
    process: "Envelope inspection, material planning, prep, siding or trim installation, paint coordination, final inspection.",
    included: ["Siding repairs", "Entry upgrades", "Exterior trim", "Deck and stair details", "Paint-ready prep"],
    timeline: "3-10 weeks",
    price: "Starting range: $28,000-$135,000+"
  }
];

const projects = [
  {
    title: "Modern Kitchen Remodel",
    type: "Residential",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1000&q=82",
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=82"
    ],
    description: "A dark, closed-off kitchen was rebuilt into a brighter work zone with improved storage, stronger lighting, and durable surfaces.",
    scope: "Cabinet replacement, island build, lighting, tile, flooring tie-ins, finish carpentry.",
    timeline: "8 weeks",
    result: "A cleaner layout with more prep space, better traffic flow, and high-detail finish work."
  },
  {
    title: "Full Bathroom Renovation",
    type: "Residential",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1000&q=82",
    images: [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=900&q=82"
    ],
    description: "A compact bath received a full waterproofing and finish upgrade with custom tile and improved ventilation.",
    scope: "Demolition, waterproof shower system, tile, vanity, fixtures, ventilation, trim.",
    timeline: "5 weeks",
    result: "A durable, clean bathroom with better storage and a more open feel."
  },
  {
    title: "Home Addition",
    type: "Addition",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=82"
    ],
    description: "A rear addition created a larger family room and improved indoor-outdoor connection.",
    scope: "Foundation coordination, framing, roof tie-in, windows, insulation, drywall, finish work.",
    timeline: "18 weeks",
    result: "Expanded living space that feels integrated with the existing home."
  },
  {
    title: "Commercial Office Buildout",
    type: "Commercial",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82",
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=82"
    ],
    description: "A tenant suite was transformed into a practical office with private rooms, open work areas, and durable finishes.",
    scope: "Interior partitions, doors, finish carpentry, coordination with electrical and mechanical trades.",
    timeline: "10 weeks",
    result: "A polished workplace delivered on a firm move-in schedule."
  },
  {
    title: "Exterior Upgrade",
    type: "Exterior",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=82",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=900&q=82"
    ],
    description: "A weathered exterior received siding repairs, entry upgrades, trim replacement, and paint-ready prep.",
    scope: "Siding detail, entry improvements, exterior trim, water-management corrections.",
    timeline: "7 weeks",
    result: "Sharper curb appeal and stronger exterior protection for Seattle weather."
  },
  {
    title: "Framing Project",
    type: "Structural",
    image: "https://images.unsplash.com/photo-1605152276897-4f618f831968?auto=format&fit=crop&w=1000&q=82",
    images: [
      "https://images.unsplash.com/photo-1605152276897-4f618f831968?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=82",
      "https://images.unsplash.com/photo-1581091870622-1e7e7f719aa4?auto=format&fit=crop&w=900&q=82"
    ],
    description: "A framing package for a major remodel required accurate layout, structural hardware, and inspection-ready assemblies.",
    scope: "Wall framing, floor reinforcement, roof framing, hardware, engineer coordination.",
    timeline: "4 weeks",
    result: "Straight, efficient framing that set up the following trades for a cleaner build."
  }
];

const serviceGrid = document.querySelector("#serviceGrid");
const projectGrid = document.querySelector("#projectGrid");
const modal = document.querySelector("#modal");
const modalContent = document.querySelector("#modalContent");
const modalCard = document.querySelector(".modal-card");
const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");

function renderServices() {
  serviceGrid.innerHTML = services.map((service, index) => `
    <button class="service-card reveal" type="button" data-service="${index}">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <h3>${service.title}</h3>
      <p>${service.summary}</p>
    </button>
  `).join("");
}

function renderProjects() {
  projectGrid.innerHTML = projects.map((project, index) => `
    <button class="project-card reveal" type="button" data-project="${index}">
      <div class="project-image" style="background-image:url('${project.image}')"></div>
      <div class="project-card-content">
        <span>${project.type}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      </div>
    </button>
  `).join("");
}

function openModal(markup) {
  modalContent.innerHTML = markup;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalCard.focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function serviceModal(service) {
  return `
    <div class="modal-body">
      <span class="modal-kicker">Construction Service</span>
      <h2 id="modalTitle">${service.title}</h2>
      <p>${service.description}</p>
      <div class="modal-details">
        <div><strong>Project Process</strong><p>${service.process}</p></div>
        <div><strong>Estimated Timeline</strong><p>${service.timeline}</p></div>
        <div><strong>What Is Included</strong><ul>${service.included.map(item => `<li>${item}</li>`).join("")}</ul></div>
        <div><strong>Estimate Range</strong><p>${service.price}</p></div>
      </div>
      <a class="btn btn-primary" href="#contact" data-close-modal>Request Estimate</a>
    </div>
  `;
}

function projectModal(project) {
  return `
    <div class="modal-body">
      <span class="modal-kicker">${project.type} Project</span>
      <h2 id="modalTitle">${project.title}</h2>
      <div class="modal-gallery">
        ${project.images.map(src => `<img src="${src}" alt="${project.title} demonstration image">`).join("")}
      </div>
      <p>${project.description}</p>
      <div class="modal-details">
        <div><strong>Scope of Work</strong><p>${project.scope}</p></div>
        <div><strong>Timeline</strong><p>${project.timeline}</p></div>
        <div><strong>Result</strong><p>${project.result}</p></div>
        <div><strong>Next Step</strong><p>Schedule a consultation to review a similar project for your property.</p></div>
      </div>
      <a class="btn btn-primary" href="#contact" data-close-modal>Request Estimate</a>
    </div>
  `;
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

renderServices();
renderProjects();
setupRevealAnimations();

serviceGrid.addEventListener("click", event => {
  const card = event.target.closest("[data-service]");
  if (!card) return;
  openModal(serviceModal(services[Number(card.dataset.service)]));
});

projectGrid.addEventListener("click", event => {
  const card = event.target.closest("[data-project]");
  if (!card) return;
  openModal(projectModal(projects[Number(card.dataset.project)]));
});

modal.addEventListener("click", event => {
  if (event.target.closest("[data-close-modal]")) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

navToggle.addEventListener("click", () => {
  const isOpen = navPanel.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-panel a").forEach(link => {
  link.addEventListener("click", () => {
    navPanel.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#estimateForm").addEventListener("submit", event => {
  event.preventDefault();
  const status = document.querySelector("#formStatus");
  status.textContent = "Estimate request captured for this static demo. IronPeak would follow up within one business day.";
  event.currentTarget.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
