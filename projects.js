const projects = {
  robot: {
    name: "Bio-inspired robot",
    category: "Robotics",
    tools: "SolidWorks, Python, 3D printing",
    summary: "I rebuilt the chassis, wired the drive system and wrote the Python controls for a six-legged robot.",
    intro: "At Johns Hopkins’ Terradynamics Lab, I worked from a graduate student’s earlier Omni-Roach design. Our goal was to study how a robot can get back on its feet on uneven terrain.",
    cover: "robot",
    contributions: [
      ["Chassis", "I revised the SolidWorks assembly, machined the metal components and 3D-printed plastic parts. I used rough-terrain tests to guide the next chassis changes."],
      ["Controls", "I wired the six motors and power supply, then wrote Python controls for keyboard input and repeatable movement sequences."],
      ["Sensing", "I led the mechanical integration of force sensors and helped set up and calibrate 12 cameras. I used MATLAB to compare frame timing across cameras."]
    ],
    media: [
      ["robot-demo", "Rollover test on grass. The robot rises onto its side, swings its weighted tail and rolls upright.", "robot-demo.mp4"],
      ["robot", "I wired the six drive motors to the onboard power supply and wrote the controls for their movement."],
      ["robot-cad", "The drive assembly I revised in SolidWorks, based on the lab’s earlier design."],
      ["robot-legs", "The curved legs and motors beneath the raised shell."],
      ["robot-rocks", "Testing the robot against a rock on uneven ground."]
    ],
    heading: "How the robot rights itself",
    body: [
      "In the grass test, the robot opens its shells and rocks onto its side. A swing of the weighted tail carries it back onto its feet. The video shows one successful recovery. To study repeatability, I’d compare trials across different surfaces and starting orientations."
    ]
  },
  crane: {
    name: "Geared crane",
    category: "Design",
    tools: "SolidWorks · ANSYS Mechanical · Machining",
    summary: "I designed the gear train, machined the shafts and brackets, then modeled boom deflection in ANSYS.",
    intro: "Our three-person team built a motorized crane to lift 10 lb. The acrylic boom bent nearly twice as far as our hand calculation predicted.",
    cover: "boom-cover",
    views: ["Deflection", "Mesh", "Stress", "Assembly"],
    contributions: [
      ["Drivetrain", "I calculated the gear ratio and proposed a parallel layout that reduced the shaft count. I built the initial CAD assembly and laser-cut both the test gears and the final set."],
      ["Fabrication", "I redesigned the mounting brackets and machined all the metal parts. A teammate and I shimmed the brackets with washers until the shafts turned freely."],
      ["Analysis", "After the team test, I revisited the boom in ANSYS and compared vertical displacement across two meshes with our hand calculation and measured deflection."]
    ],
    media: [
      ["boom-deflection", "I applied 10 lbf at the center of the outer shaft. The free end dropped 4.12 mm in the model. The plot magnifies vertical motion 20 times."],
      ["boom-mesh", "The refined mesh follows the shaft holes in the acrylic rails. I kept the finer 1.5 mm sizing on the shafts in both runs."],
      ["boom-stress", "The highest tensile stress in the acrylic appeared at a shaft hole. The local peak of 5.67 MPa depends on how the model connects the shaft to the rail."],
      ["crane", "I built the initial SolidWorks assembly and designed the gears and brackets. A teammate updated the final assembly and produced this exploded view."]
    ],
    heading: "Why the lift took longer",
    body: [
      "The two gear stages gave a theoretical torque multiplication of 10.56. We predicted a one-inch lift in 23 seconds. The crane took almost 86 seconds, and the nylon line stretched for at least 50 seconds before the weight moved. I’d test a lower-stretch line before changing the gear ratio."
    ]
  },
  wind: {
    name: "Savonius wind turbine",
    cover: "rotor",
    category: "Energy",
    tools: "SolidWorks, 3D printing, wind tunnel testing",
    summary: "I developed rotor concepts, built CAD models and tested my 3D-printed turbines in a wind tunnel.",
    intro: "Our five-person senior design team took inspiration from the way birds spread their feathers. Could openings in a turbine blade let air through on the return stroke while still catching wind on the driving stroke?",
    contributions: [
      ["Concepts", "I led rotor and baffle design. I developed blade concepts that varied the openings and the shape of the baffles directing air through them."],
      ["Prototypes", "I modeled the rotors in CAD and 3D-printed the test pieces. Slotted end caps let us swap blades and baffles without rebuilding the whole rotor."],
      ["Testing", "I tested the printed designs against a conventional Savonius rotor in the wind tunnel. I compared rotational speed at the same wind speeds to see which designs performed best."]
    ],
    media: [
      ["flow", "Our team’s simulated airflow around a blade with 20 semicircular baffles."],
      ["turbine", "One of the rotors I modeled and 3D-printed for the wind tunnel."],
      ["rotor", "I tested my printed rotors in the wind tunnel on a platform a teammate developed."]
    ],
    heading: "What the team measured",
    body: [
      "At a wind speed of 10.2 m/s, the conventional rotor reached 678 rpm. Our two baffled designs reached 273 and 294 rpm. The conventional rotor spun faster at every wind speed we tested.",
      "I’d measure torque under load next. Speed alone can’t tell us how much power each design delivers."
    ]
  },
  wood: {
    name: "Custom woodwork",
    cover: "turned-bowls",
    category: "Design",
    tools: "SolidWorks, carpentry, woodturning",
    summary: "I modeled client designs in SolidWorks, prepared cut lists and helped build four custom pieces.",
    intro: "At Amy’s Custom Woodwork in Rhode Island, I worked directly with clients and the shop owner. I introduced SolidWorks to help clients compare designs before we cut material.",
    contributions: [
      ["Cabinetry", "I worked through several layouts with a client, then modeled the two finalists so the client could compare shelf, drawer and hanging space."],
      ["Carpentry", "I designed the porch steps around the site dimensions, load and code requirements. For the outdoor shower, I developed several ways to attach the slats to the walls."],
      ["Shop drawings", "I turned my models into cut lists, dimensions and reference views for the woodworkers and helped build the pieces."]
    ],
    media: [
      ["steps", "Finished porch steps and railing in Rhode Island."],
      ["stair-cad", "My SolidWorks model of the steps and railing."],
      ["shower", "The completed outdoor shower enclosure with a curved gate."],
      ["cabinet", "My corner cabinet model shows the shelving, hanging space and drawers."],
      ["cabinet-shop", "An unfinished cabinet in the shop. The open front shows how the divider and shelves create storage spaces of different heights."],
      ["turned-bowls", "Four bowls I turned on a lathe. The profiles are similar, but the grain gives each rim a different pattern."]
    ],
    heading: "Personal work on the lathe",
    body: [
      "I turned the four bowls in the gallery myself. The profiles are similar, but the grain gives each rim a different pattern."
    ]
  },
  radio: {
    name: "FM radio receiver",
    category: "Electronics",
    tools: "Circuit design, prototyping, instrumentation",
    summary: "I designed, built and tested the receiver, from the hand-wound coil to the speaker output.",
    intro: "I handled the radio build from circuit design through troubleshooting. The goal was to tune a station using components I could make and adjust by hand.",
    contributions: [
      ["Circuit", "I assembled the receiver on a breadboard, built the antenna and wound the copper coil for the tuning circuit."],
      ["Tuning", "I built two versions of the variable capacitor. For the second, I used screws to adjust the spacing between two metal plates."],
      ["Debugging", "I changed the potentiometer setting, measured resistance with a multimeter and compared the output on an oscilloscope. I also laid out a two-layer circuit board."]
    ],
    media: [
      ["circuit", "Testing the breadboard circuit with the speaker and homemade tuning components."],
      ["capacitor", "My second capacitor design used screws to adjust the gap between the metal plates."],
      ["radio", "My two-layer circuit board layout, shown as a rendering."]
    ],
    heading: "What I could hear",
    body: [
      "I measured an audio-frequency signal and heard static from the speaker, but I couldn’t isolate a clear FM station. Touching the coil changed the sound. I’d start the next round of testing by fixing the coil in place and measuring how the tuning frequency changes as I adjust the plate spacing."
    ]
  },
  grid: {
    name: "New York grid model",
    category: "Energy",
    tools: "MATLAB, MATPOWER, optimal power flow",
    summary: "I built and ran the full MATLAB model, from hourly grid inputs to scenario comparisons and plots.",
    intro: "I modeled how adding data centers and offshore wind could affect New York’s 11 electricity load zones. I handled the modeling, code, scenario design and analysis myself.",
    contributions: [
      ["Network", "I adapted Cornell’s NYgrid network in MATPOWER, reduced it from 140 buses to 57 and prepared 2026 NYISO data for the baseline case."],
      ["Scenarios", "I wrote the MATLAB code to run hourly optimal power flow for four representative days in 2026, 2030 and 2035. I varied demand and offshore wind while keeping transmission capacity fixed."],
      ["Analysis", "I generated the plots and compared generation, production cost and unmet demand. I used the data center scenario as a baseline to isolate the effect of adding offshore wind."]
    ],
    media: [
      ["grid", "My plot of generation and imports over a July peak day in the 2026 case."],
      ["demand", "Energy demand left unmet across the 96 hours modeled for each year."],
      ["cost", "Modeled production costs over the same hours, excluding penalties for unmet demand."]
    ],
    heading: "What adding wind changed",
    body: [
      "In my 2035 data center scenario, offshore wind reduced unmet demand from 47.3 to 26.2 GWh over the 96 hours I modeled. Transmission congestion limited how much additional generation could reach the areas that needed it.",
      "The four days capture a sample of grid conditions. I’d run a full year of hourly data before using the result to estimate annual energy shortfalls."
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
    <section class="contributions" aria-labelledby="my-work">
      <div class="work-heading"><h3 id="my-work">My contributions</h3>
      <button type="button" class="jump-media">${p.media[0][2] ? 'View video' : crane ? 'View plots' : 'View gallery'} <svg aria-hidden="true"><use href="#down"/></svg></button></div>
      <dl>${p.contributions.map(([task,description])=>`<div><dt>${task}</dt><dd>${description}</dd></div>`).join('')}</dl>
    </section>
    <div class="gallery">
      ${p.views ? `<div class="plot-views" role="group" aria-label="Crane views">${thumbnails}</div>` : ''}
      <figure aria-live="polite"></figure>
      ${p.views ? '' : `<div class="thumbs">${thumbnails}</div>`}
    </div>
    ${crane ? craneComparison() : ''}
    <h3 class="story-label">${p.heading}</h3>${p.body.map(t => '<p>'+t+'</p>').join('')}`;
  const gallery = story.querySelector('.gallery');
  function goToMedia() {
    gallery.querySelector('video, .expand').focus({preventScroll:true});
    gallery.scrollIntoView({block:'start',behavior:'instant'});
  }
  story.querySelector('.jump-media').onclick = goToMedia;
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
  if (view && p.media.some(([src]) => src === view)) goToMedia();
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
