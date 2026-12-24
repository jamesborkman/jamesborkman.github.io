const projects = {
  robot: {
    name: "Bio-inspired robot",
    category: "Robotics",
    tools: "SolidWorks, Python, 3D printing",
    summary: "Rebuilding a six-legged robot that can right itself on uneven ground.",
    intro: "A cockroach can use its wings to get back on its feet. At the Johns Hopkins Terradynamics Lab, I helped rebuild Omni-Roach, a six-legged robot with a pair of moving shells. We started from a graduate student’s earlier design.",
    cover: "robot",
    media: [
      ["robot-demo", "Rollover test on grass. The robot rises onto its side, swings its weighted tail and rolls upright.", "robot-demo.mp4"],
      ["robot", "The drive base with six motors, curved legs and onboard batteries."],
      ["robot-cad", "SolidWorks model of the drive base. The homepage illustration is based on this assembly."],
      ["robot-legs", "The curved legs and motors beneath the raised shell."],
      ["robot-rocks", "Testing the robot against a rock on uneven ground."]
    ],
    heading: "From chassis to controls",
    body: [
      "I revised the chassis in SolidWorks, machined metal components and 3D printed plastic parts. I wired the motors and power supply, then wrote Python controls for both keyboard input and programmed movements.",
      "Testing on uneven terrain informed the next chassis changes. I also led the mechanical work to integrate force sensing and helped synchronize 12 cameras so our team could study motion from multiple angles."
    ]
  },
  crane: {
    name: "Geared crane",
    category: "Design",
    tools: "SolidWorks · ANSYS Mechanical · Machining",
    summary: "Why did our crane boom bend nearly twice as far as we predicted?",
    intro: "Our crane lifted 10 lb, but the acrylic boom bent nearly twice as far as our hand calculation predicted. I took the assembly back into ANSYS to see how closely I could reproduce the test.",
    cover: "boom-cover",
    views: ["Deflection", "Mesh", "Stress", "Assembly"],
    media: [
      ["boom-deflection", "I applied 10 lbf at the center of the outer shaft. The free end dropped 4.12 mm in the model. The plot magnifies vertical motion 20 times."],
      ["boom-mesh", "The refined mesh follows the shaft holes in the acrylic rails. I kept the finer 1.5 mm sizing on the shafts in both runs."],
      ["boom-stress", "The highest tensile stress in the acrylic appeared at a shaft hole. The local peak of 5.67 MPa depends on how the model connects the shaft to the rail."],
      ["crane", "My exploded SolidWorks drawing shows the two acrylic rails, four shafts, gears, brackets and motor."]
    ],
    heading: "Building the drivetrain",
    body: [
      "I designed the two-stage gearbox and mounting brackets, assembled the crane in SolidWorks, laser-cut the gears and machined the brackets and shafts. The gear train multiplied motor torque by a factor of 10.56 before losses.",
      "We expected the load to rise one inch in 23 seconds. It took almost 86. For at least the first 50 seconds, the nylon line stretched while the weight stayed still. I’d try a lower-stretch line before changing the gear ratio."
    ]
  },
  wind: {
    name: "Savonius wind turbine",
    cover: "rotor",
    category: "Energy",
    tools: "Fluid dynamics, 3D printing, wind tunnel testing",
    summary: "Testing whether a blade inspired by bird feathers can reduce drag.",
    intro: "Birds spread their feathers on the upstroke to let air through. Our senior design team explored whether the same idea could help a vertical-axis wind turbine. We wanted a blade that catches air as it advances and lets air through as it returns.",
    media: [
      ["flow", "Our team’s simulated airflow around a blade with 20 semicircular baffles."],
      ["turbine", "A perforated test rotor with rows of small baffles."],
      ["rotor", "The test fixture holds the rotor in the wind tunnel."]
    ],
    heading: "What happened in the tunnel",
    body: [
      "We compared modular, 3D-printed rotors against a conventional Savonius rotor. The conventional rotor spun faster across the wind speeds we tested. At 10.2 m/s it reached about 678 rpm, compared with 273 and 294 rpm for the two baffled designs.",
      "Rotational speed tells only part of the story. Measuring torque under load is the next step toward comparing power output."
    ]
  },
  wood: {
    name: "Custom woodwork",
    cover: "turned-bowls",
    category: "Design",
    tools: "SolidWorks, carpentry, woodturning",
    summary: "Custom carpentry for clients and a set of four bowls I turned on a lathe.",
    intro: "At Amy’s Custom Woodwork, I used SolidWorks to show clients how a piece would look and to give the shop a cut list and reference dimensions. I also helped build the pieces.",
    media: [
      ["steps", "Finished porch steps and railing in Rhode Island."],
      ["stair-cad", "My SolidWorks model of the steps and railing."],
      ["shower", "The completed outdoor shower enclosure with a curved gate."],
      ["cabinet", "My corner cabinet model shows the shelving, hanging space and drawers."],
      ["cabinet-shop", "An unfinished cabinet in the shop. The open front shows how the divider and shelves create storage spaces of different heights."],
      ["turned-bowls", "Four bowls I turned on a lathe. The profiles are similar, but the grain gives each rim a different pattern."]
    ],
    heading: "Design decisions before the first cut",
    body: [
      "For the porch, I had to account for the weight of a person on the steps, the available space and code requirements. For an outdoor shower, I tried several ways to attach the slats to the walls.",
      "A custom cabinet gave me a different problem. The client needed to compare storage layouts. Showing the inside and outside of two designs made those choices visible before fabrication."
    ]
  },
  radio: {
    name: "FM radio receiver",
    category: "Electronics",
    tools: "Circuit design, prototyping, instrumentation",
    summary: "Building a tuning circuit with a hand-wound coil and a homemade capacitor.",
    intro: "Our electronics team built a receiver to turn a weak radio signal into sound. We made the antenna, wound a copper coil and built a variable capacitor from metal plates.",
    media: [
      ["circuit", "Testing the breadboard circuit with the speaker and homemade tuning components."],
      ["capacitor", "Metal plates and screws let us adjust the capacitor spacing."],
      ["radio", "A rendering of the circuit board layout."]
    ],
    heading: "What we could hear",
    body: [
      "We measured an audio-frequency signal on the oscilloscope and heard static from the speaker. We couldn’t tune in a clear station. Even touching the inductor changed the output, which showed us how sensitive the circuit was to small changes in its components."
    ]
  },
  grid: {
    name: "New York grid model",
    category: "Energy",
    tools: "MATLAB, MATPOWER, optimal power flow",
    summary: "Modeling new data center demand and offshore wind across 11 load zones.",
    intro: "A teammate and I used MATPOWER to explore how data center growth and offshore wind could affect New York’s electrical grid. We adapted Cornell’s NYgrid test system and modeled four representative days each for 2026, 2030 and 2035.",
    media: [
      ["grid", "Modeled generation and imports over a July peak day in the 2026 case."],
      ["demand", "Energy demand left unmet across the 96 hours modeled for each year."],
      ["cost", "Modeled production costs over the same hours, excluding penalties for unmet demand."]
    ],
    heading: "Where wind helped",
    body: [
      "In our 2035 data center scenario, adding offshore wind reduced unmet demand from 47.3 to 26.2 GWh across the four modeled days.",
      "We held the transmission network fixed, which limited how much of the extra generation could reach areas of high demand. A full-year study would need a wider range of weather and demand conditions."
    ]
  }
};

const tiles = document.querySelector('#tiles');
const dialog = document.querySelector('dialog');
const viewer = document.querySelector('#viewer');
const story = document.querySelector('#story');
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const filters = document.querySelector('.filters');
const asset = name => 'assets/' + name + '.webp';

function render(category) {
  const entries = Object.entries(projects).filter(([,p]) => category === 'All' || category === p.category);
  tiles.innerHTML = entries.map(([id,p]) => `
    <a href="#project/${id}" class="tile" data-project="${id}" aria-haspopup="dialog">
      <span class="cover"><img src="${asset(p.cover || p.media[0][0])}" alt="" width="600" height="400" loading="lazy">${p.media[0][2] ? '<span class="video-label">Video</span>' : ''}</span>
      <span class="tag">${p.category}</span>
      <span class="title">${p.name}<svg class="open" aria-hidden="true"><use href="#arrow"/></svg></span>
      <span class="summary">${p.summary}</span>
    </a>`).join('');
  document.querySelector('#count').textContent = entries.length + (entries.length === 1 ? ' project' : ' projects');
}
render('All');
filters.addEventListener('click', e => {
  if (!e.target.matches('button')) return;
  for (const btn of filters.children) btn.setAttribute('aria-pressed',btn === e.target);
  render(e.target.textContent);
});

function craneComparison() {
  const results = [
    ['Hand calculation', 4.826, 'hand'],
    ['ANSYS model', 4.123562, 'model'],
    ['Physical test', 9.525, 'test']
  ];
  return `<section class="comparison" aria-labelledby="drop-title">
    <div class="drop-head"><h3 id="drop-title">Vertical deflection</h3>
      <div class="units" role="group" aria-label="Chart units">
        <button data-unit="in" aria-label="Inches" aria-pressed="true">in</button>
        <button data-unit="mm" aria-label="Millimeters" aria-pressed="false">mm</button>
      </div>
    </div>
    <div class="drop-chart" aria-live="polite" aria-atomic="true">
      ${results.map(([label,mm,key]) => `<div class="drop-row ${key}"><span>${label}</span>
        <span class="track" aria-hidden="true"><i style="width:${100*mm/12.7}%"></i></span>
        <b data-mm="${mm}"></b></div>`).join('')}
      <div class="drop-axis"><span>0</span><span>Design limit · <span data-mm="12.7"></span></span></div>
    </div>
    <p>The boom stayed within the half-inch limit. The simulation predicted <strong>57% less deflection</strong> than we measured, even after I refined the mesh.</p>
  </section>
  <h3 class="story-label">Where could the extra movement come from?</h3>
  <p>We shimmed four brackets on the crane so the shafts could turn freely. My model fixes three bracket feet to the ground and bonds the shafts to the rails. Those assumptions could make the assembly too stiff.</p>
  <p>I’d repeat the lift with a gauge at each rail tip and track rotation at the mounts. That would help separate bending in the acrylic from movement at the base.</p>
  <details class="study-notes">
    <summary>Model assumptions and mesh check</summary>
    <p><strong>Hand calculation.</strong> We treated each rail as a simply supported beam with an overhang. We split the load equally and neglected the holes, the boom’s weight and the lifting mechanism’s weight.</p>
    <p><strong>Static model.</strong> I used two 24 × 2 × ¼ in acrylic rails (E = 3.3 GPa), four steel shafts and three steel brackets. The drawing specifies aluminum brackets. The ground supports the rear 5 in of each rail in compression and allows lift-off.</p>
    <p><strong>Mesh check.</strong> Increasing the mesh from 2,725 to 11,362 elements reduced peak downward displacement from 4.28 to 4.12 mm (3.7%). Two runs show sensitivity to mesh size but do not establish convergence.</p>
    <p><strong>Test comparison.</strong> Our team recorded a maximum deflection of ⅜ in. The report doesn’t specify the exact gauge location, so I compared that reading with the largest downward displacement in the model.</p>
  </details>
  <a class="btn resume brief" href="assets/Crane-Boom-Study.pdf" download>Download study (PDF) <svg aria-hidden="true"><use href="#download"/></svg></a>`;
}

function showProject(id, view) {
  const p = projects[id];
  const crane = id === 'crane';
  dialog.classList.toggle('crane-study',crane);
  const thumbnails = p.views ? p.views.map((label,i) =>
    `<button type="button" data-item="${i}">${label}</button>`).join('') : p.media.length === 1 ? '' : p.media.map(([src,alt,video],i) =>
    `<button type="button" class="${video ? 'video-thumb' : ''}" aria-label="View ${video ? 'video' : 'image'}. ${alt}" data-item="${i}"><img width="69" height="49" alt="" src="${asset(src)}"></button>`).join('');
  story.innerHTML = `<div class="tools">${p.tools}</div>
    <h2 id="project-title">${p.name}</h2><p>${p.intro}</p>
    <div class="gallery">
      ${p.views ? `<div class="plot-views" role="group" aria-label="Crane views">${thumbnails}</div>` : ''}
      <figure aria-live="polite"></figure>
      ${p.views ? '' : `<div class="thumbs">${thumbnails}</div>`}
    </div>
    ${crane ? craneComparison() : ''}
    <h3 class="story-label">${p.heading}</h3>${p.body.map(t => '<p>'+t+'</p>').join('')}`;
  if (crane) {
    function setUnit(unit) {
      story.querySelectorAll('[data-unit]').forEach(btn => btn.setAttribute('aria-pressed',btn.dataset.unit === unit));
      story.querySelectorAll('[data-mm]').forEach(el => {
        const mm = Number(el.dataset.mm);
        el.textContent = unit === 'in' ? (mm/25.4).toFixed(3)+' in' : mm.toFixed(2)+' mm';
      });
    }
    story.querySelectorAll('[data-unit]').forEach(btn => btn.onclick = () => setUnit(btn.dataset.unit));
    setUnit('in');
  }
  function select(i) {
    const [src,caption,video] = p.media[i];
    story.querySelector('figure').innerHTML = video
      ? `<video aria-label="${caption}" controls playsinline muted preload="metadata" poster="${asset(src)}" src="assets/${video}"></video><figcaption>${caption}</figcaption>`
      : `<button class="expand" aria-label="View full size"><img width="1200" height="680" alt="${caption}" src="${asset(src)}"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/></svg></span></button><figcaption>${caption}</figcaption>`;
    story.querySelectorAll('[data-item]').forEach(el => el.setAttribute('aria-pressed', Number(el.dataset.item) === i));
  }
  story.querySelectorAll('[data-item]').forEach(el => el.onclick = () => {
    const i = Number(el.dataset.item);
    select(i);
    const suffix = i ? '/' + p.media[i][0] : '';
    history.replaceState(history.state, '', '#project/' + id + suffix);
  });
  select(Math.max(0, p.media.findIndex(([src]) => src === view)));
  dialog.showModal();
  dialog.scrollTop = 0;
}
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',open);
  nav.classList.toggle('shown',open);
}
document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-project]');
  if (trigger && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    history.pushState({project:true},'',trigger.hash);
    const [,id,view] = trigger.hash.split('/');
    showProject(id,view);
  }
  if (e.target.closest('.menu')) toggleMenu(!nav.classList.contains('shown'));
  else toggleMenu(false);
  if (viewer.open) {
    viewer.close();
  } else if (e.target.closest('.expand')) {
    const picture = story.querySelector('.expand img');
    const enlarged = viewer.querySelector('img') || viewer.appendChild(new Image());
    enlarged.src = picture.src;
    enlarged.alt = picture.alt;
    viewer.showModal();
  } else if (e.target === dialog || e.target.closest('.close')) dialog.close();
});
dialog.addEventListener('close', () => {
  story.replaceChildren();
  if (!location.hash.startsWith('#project/')) return;
  if (history.state?.project) history.back();
  else history.replaceState(null, '', '#projects');
});
function followLink() {
  if (viewer.open) viewer.close();
  const [,id,view] = location.hash.split('/');
  if (location.hash.startsWith('#project/') && Object.hasOwn(projects,id)) {
    if (!history.state?.project) document.querySelector('#projects').scrollIntoView({behavior:'instant'});
    showProject(id,view);
  } else if (dialog.open) dialog.close();
}
document.addEventListener('focusin', e => {
  if (nav.classList.contains('shown') && !nav.contains(e.target) && e.target !== menu) toggleMenu(false);
});
window.addEventListener('popstate',followLink);
followLink();
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('shown')) {
    toggleMenu(false);
    menu.focus();
  }
});
function currentSection() {
  const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const links = [...nav.children];
  const current = end ? links.at(-1) : links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top < 130).pop();
  links.forEach(link => {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
let sectionFrame;
window.addEventListener('scroll',() => {
  if (!sectionFrame) sectionFrame = requestAnimationFrame(() => {
    currentSection();
    sectionFrame = null;
  });
},{passive:true});
window.addEventListener('resize',currentSection);
currentSection();
