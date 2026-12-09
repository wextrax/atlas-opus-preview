
(function(){
"use strict";

/* ---------------------------------------------------------------------
   Content (synthetic / provisional where labeled)
--------------------------------------------------------------------- */
var ICON={
  drive:'<rect x="4" y="7" width="16" height="10" rx="1"/><path d="M7 14h4M16 14h1"/>',
  hash:'<path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16"/>',
  seal:'<path d="M5 4h9l5 5v11H5zM14 4v5h5M8 14h8M8 17h5"/>',
  truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
  phone:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
  laptop:'<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M3 18h18"/>',
  graph:'<path d="M4 4v16h16"/><path d="M7 15l4-5 3 3 5-6"/>',
  code:'<path d="M9 8 5 12l4 4M15 8l4 4-4 4"/>',
  wand:'<path d="M4 20 13 11"/><rect x="13" y="5" width="6" height="6" rx="1"/>',
  spectrum:'<path d="M3 19h18M4 16l2-3 2 2 2-7 2 9 2-5 2 3 2-2 2 3"/>',
  thermal:'<rect x="4" y="6" width="12" height="10" rx="1"/><circle cx="10" cy="11" r="2.5"/><path d="M16 9h4v4h-4M8 16v4"/>',
  probe:'<path d="M12 3v8M9 11h6l-1 6h-4zM12 17v4"/>',
  bag:'<path d="M6 7h12l1 13H5zM9 7V5h6v2"/><path d="M9 15v2M11 15v2M12.5 15v2M14.5 15v2"/>',
  vault:'<rect x="4" y="5" width="16" height="14" rx="1"/><circle cx="12" cy="12" r="3"/><path d="M12 9v1M15 12h-1"/>',
  key:'<circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21M18 12v3M15 12v2"/>',
  calendar:'<rect x="4" y="5" width="16" height="15" rx="1"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  block:'<rect x="4" y="8" width="16" height="8" rx="1"/><path d="M8 12h3M14 11l2 2M16 11l-2 2"/>',
  chain:'<path d="M10 14 14 10"/><path d="M9 7l1-1a4 4 0 0 1 6 6l-1 1M15 17l-1 1a4 4 0 0 1-6-6l1-1"/>',
  pouch:'<path d="M6 4h12v16H6z"/><path d="M6 8h12M9 4v4"/>'
};
function icon(n){return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+ICON[n]+'</svg>'}

/* Five services — plain-English titles, classical division as emblem.
   Z/X: world position in the Parthenon (statues alternate LEFT / RIGHT). */
var DIVS=[
  {id:"atlas",track:"DF",title:"Digital Evidence & Acquisition",emblem:"Atlas · Digital Forensics",short:"Evidence",plaque:"Digital Evidence · Atlas",status:"Core practice",
   img:"assets/atlas-museum.webp",cut:"assets/atlas-cut.webp",side:"L",Z:1400,X:-.50,home:true,face:[.62,.46],
   alt:"Draped marble statue of Atlas bearing a bronze and marble celestial armillary sphere",
   body:"Read-only, write-blocked preservation for phones, Mac & Windows computers (HDDs, SSDs, M.2 NVMe & external hard drives), cloud accounts, and vehicle infotainment — plus effortless intake of large discovery productions, courier pickup, and property-room coordination handled end to end.",
   caveat:"Fast intake; thorough acquisition takes the time the evidence requires. Decryption requires lawful authority and keys.",cta:"Schedule Evidence Pickup",obj:"acquire",
   load:[["drive","Mac & Windows","HDD · SSD · M.2 · External"],["hash","Discovery intake","Large productions · hashed"],["seal","Evidence seals","Logged chain of custody"],["truck","Logistics handled","Pickup · property room"]]},
  {id:"argus",track:"DF",title:"Forensic Intelligence & Analysis",emblem:"ARGUS · Custom Platform & Analysis",short:"Analysis",plaque:"Forensic Intelligence · ARGUS",status:"Internal platform",
   img:"assets/argus-museum.webp",cut:"assets/argus-cut.webp",side:"R",Z:1460,X:.50,home:false,face:[.52,.175],
   alt:"Draped marble statue of Argus holding a smartphone and laptop etched with the stylized Atlas globe-A mark",
   body:"Mobile device extraction & analysis (including deleted artifact recovery), Mac & Windows computer examination, and cloud review powered by ARGUS. When given access, we study your discovery first so every artifact is tested against dates and competing hypotheses, not just dumped from push-button tools.",
   caveat:"Tool outputs are observations; qualified examiners draw and defend conclusions. Portal & MCP connections require role-scoped authorization.",cta:"Request Discovery Analysis",obj:"analyze",
   load:[["phone","Pre-analysis discovery","Read & briefed first"],["laptop","ARGUS software","Custom case workflows"],["graph","Attorney portal","Versioned · OAuth & MCP"],["code","Manual verification","Beyond push-button exports"]]},
  {id:"talos",track:"TSCM",title:"TSCM & Counter-Surveillance",emblem:"Counter-Surveillance · TSCM Division",short:"TSCM",plaque:"TSCM Inspections",status:"Core division",
   img:"assets/talos-v2-statue.webp",cut:"assets/talos-v2-cut.webp",side:"L",Z:2600,X:-.44,face:[.54,.145],
   alt:"Right-facing Carrara marble statue of Talos wearing monitoring headphones, holding an unbranded carbon-fiber NLJD wand and a ruggedized dual-antenna RF spectrum transceiver",
   body:"Physical and electronic counter-surveillance covering three dedicated environments right inside our TSCM track: Vehicle TSCM (trackers, OBD-II, harness), Residential TSCM (private homes & living areas), and Corporate TSCM (boardrooms, offices & chambers) — combining RF spectrum baselining, NLJD, thermal, and optical inspection.",
   caveat:"No inspection guarantees detection of every device. Reports state scope, method, and documented observations.",cta:"Request TSCM Consultation",obj:"tscm",
   load:[["probe","Vehicle TSCM","GPS, harness & cavities"],["spectrum","Residential TSCM","Homes & private rooms"],["wand","Corporate TSCM","Offices & boardrooms"],["thermal","NLJD & optical","Dormant hardware & lenses"]]},
  {id:"themis",track:"DF",title:"Chain of Custody & Preservation",emblem:"Evidence Handling · Digital Forensics",short:"Custody",plaque:"Chain of Custody & Preservation",status:"Standard protocol",
   img:"assets/themis-statue.webp",cut:"assets/themis-cut.webp",side:"R",Z:3800,X:.44,face:[.49,.135],
   alt:"Draped marble statue of Themis holding a sealed metallic Faraday evidence bag with a barcode-only tag, a write-blocker and a brushed-titanium encrypted vault",
   body:"Every physical handoff and cryptographic hash verified from pickup through return. Designed to support courtroom defensibility, barcode-only intake tags, restricted encrypted vaults, and planned cross-organization custody acknowledgments.",
   caveat:"Planned network. Integrations require written agreements; nothing shares automatically.",cta:"Set Up a Custody Transfer",obj:"custody",
   load:[["bag","Faraday bag","Barcode-only tag"],["block","Write-blocker","Read-only intake"],["vault","Encrypted vault","Restricted access"],["chain","Transfer log","Every hand-off signed"]]},
  {id:"soteria",track:"ALL",title:"Discreet & Safety-Sensitive Matters",emblem:"Discreet Handling · Both Practices",short:"Discreet",plaque:"Discreet & Safety-Sensitive Matters",status:"Confidential intake",
   img:"assets/soteria-statue.webp",cut:"assets/soteria-cut.webp",side:"L",Z:5000,X:-.44,face:[.52,.19],
   alt:"Draped marble statue of Soteria with sculpted braided crown holding an unbranded matte-black smartphone, an RF Faraday pouch and a USB hardware security key",
   body:"Applies across both Digital Forensics and TSCM when personal safety or sensitivity is paramount: client-controlled contact windows, neutral billing descriptors, advocate coordination, minimized identifiers, and hardened loaner-phone concepts.",
   caveat:"Proposed protocol. Safety planning stays with advocates; survivor matters are never publicized.",cta:"Request Discreet Contact",obj:"discreet",
   load:[["phone","Loaner handset","Concept · planned"],["pouch","Faraday pouch","RF isolation"],["key","Security key","Account hygiene"],["calendar","Controlled contact","You set the window"]]}
];
var ROM=["I","II","III","IV","V","VI","VII","VIII"];

var PILLARS=[
  ["Effortless Engagement","We manage scheduling, correspondence with authorized parties, evidence transport and case coordination."],
  ["Defensible Findings","Documented, reproducible methods and traceable findings, built to withstand adversarial scrutiny."],
  ["Beyond Conventional Tools","Custom tooling, manual artifact analysis and hypothesis testing — past the limits of push-button output."]
];
var PARITY=[
  ["Industry-recognized forensic toolkits","Custom ARGUS software & bespoke forensic tooling"],
  ["Accepting exported case files","Pre-analysis discovery intake & case-file briefing (or blinded review on request)"],
  ["Documented chain of custody","Full-service evidence pickup & property-room scheduling"],
  ["Email status attachments","Role-scoped attorney portal · versioned views, OAuth & optional MCP server"],
  ["Technical reporting","Litigation-ready visual demonstratives"],
  ["Secure evidence handling","Streamlined, never-ask-twice attorney experience"],
  ["Expert testimony capabilities","Flexible in-person or Zoom trial prep + independent preparation for tenacious cross-examination"],
  ["Documented forensic procedures","Investigation beyond automated tool output"]
];
var CYCLE=[
  ["Intake & coordination","Authorization, scope, scheduling and transport."],
  ["Identification & cataloging","Identifiers, photographs, condition and custody records."],
  ["Forensic acquisition","Documented methods, tool versions, integrity checks, limits."],
  ["Secure preservation","Restricted storage, encrypted copies, protected masters."],
  ["Examination & research","Commercial platforms, manual analysis, custom scripts."],
  ["Quality assurance","Source verification, corroboration, alternative explanations."],
  ["Reporting & testimony","Traceable findings, accessible exhibits, testimony."],
  ["Authorized disposition","Documented return, retention, legal hold or destruction."]
];

var TSCM_MODES={
  armory:{
    title:"Equipment & Capabilities.",
    sub:"Unbranded counter-surveillance instruments racked inside recessed obsidian alcoves. Inspect each bay, switch to the active room team, or view Vehicle TSCM.",
    img:"assets/sanctuary-nave-real.webp",
    alt:"Classical cool white Carrara marble colonnade sanctuary (equipment & armory showcase now featured exclusively on Why Atlas)",
    hasImg:true,
    stations:[
      {x:13.6,y:53.5,side:"r",id:"nljd",short:"Bay I · NLJD & Acoustic",t:"Non-linear junction & acoustic kit",tool:"Telescopic carbon-fiber NLJD wand · wired acoustic headphones",
       d:"Detects semiconductor junctions inside walls, masonry, fixtures and furnishings — whether powered on, dormant or unpowered — paired with direct wired acoustic monitoring.",
       lim:"NLJD responses require physical verification; ordinary electronics and corroded metal can also respond.",peaks:[[.18,.5],[.62,.32]]},
      {x:37.8,y:60.0,side:"r",id:"nearfield",short:"Bay II · Near-Field RF",t:"Broadband near-field receiver & probe rack",tool:"Handheld near-field RF probe · loop & log-periodic antennas",
       d:"Precision short-range antennas arrayed for sweeping desks, seating, cabling and vehicle interiors to localize emissions with directional selectivity.",
       lim:"Near-field probing detects emitters active during inspection; store-and-forward or dormant transmitters may remain silent.",peaks:[[.34,.82],[.37,.44]]},
      {x:61.6,y:45.5,side:"r",id:"spectrum",short:"Bay III · Spectrum Array",t:"Portable RF spectrum analyzer & directional array",tool:"Ruggedized spectrum analyzer · folding Yagi/directional antenna",
       d:"Captures, baselines and compares the ambient RF spectrum across inspected bands so anomalous carriers are logged and correlated rather than guessed at.",
       lim:"Spectral baselines describe signals present during the inspection window and frequency band only.",peaks:[[.22,.56],[.48,.76],[.77,.46]]},
      {x:85.6,y:62.5,side:"l",id:"optical",short:"Bay IV · Optical & Thermal",t:"Optical, thermal, line & Faraday field kit",tool:"Pinhole lens detector · thermal imager · line probe · Faraday case",
       d:"Identifies camera-lens optical reflections, subtle heat signatures from concealed hardware, power/telecom line anomalies, and secures recovered items inside a shielded case.",
       lim:"Thermal and optical indicators depend on device state and line of sight; every anomaly is verified physically.",peaks:[[.14,.38],[.86,.62]]}
    ]
  },
  room:{
    title:"Corporate TSCM.",
    sub:"Four specialists inspecting conference rooms, executive suites and boardrooms. Select any lit point in the scene to examine each method and limit.",
    img:"assets/tscm-sweep-scene.webp",
    alt:"Four draped marble statues conducting a counter-surveillance inspection of a colonnaded conference room with unbranded equipment (illustrative render)",
    hasImg:true,
    stations:[
      {x:5.8,y:45,side:"r",id:"nljd",short:"NLJD & acoustic",t:"Non-linear junction & acoustic inspection",tool:"NLJD wand · wired acoustic headphones",
       d:"Inspects column faces and fixtures for semiconductor junctions — electronics inside concealed devices, powered or not — while listening for audio leakage.",
       lim:"NLJD responses need physical verification; many ordinary objects contain junctions.",peaks:[[.18,.5],[.62,.3]]},
      {x:40.6,y:71.8,side:"r",id:"nearfield",short:"Near-field probe",t:"Near-field RF probe — furniture",tool:"Broadband near-field RF probe",
       d:"Close-range inspection of the table underside, chairs and cable runs for active transmitters where privileged conversations actually happen.",
       lim:"Near-field probing finds emitters active during inspection; dormant or burst devices may not transmit.",peaks:[[.34,.82],[.36,.4]]},
      {x:55.8,y:60.5,side:"r",id:"spectrum",short:"Spectrum analysis",t:"RF spectrum analysis",tool:"Portable spectrum analyzer · antenna array",
       d:"Baselines the room’s RF environment and logs signals for correlation, rather than guessing at them.",
       lim:"Analysis covers signals present at the time and band inspected; it cannot prove absence.",peaks:[[.22,.55],[.48,.72],[.77,.45]]},
      {x:93.5,y:63.5,side:"l",id:"optical",short:"Thermal & line",t:"Optical, thermal & line inspection",tool:"Thermal / optical imager · outlet probe",
       d:"Thermal anomalies, lens reflections, and wall-outlet and line conduction checks on fixtures and power.",
       lim:"Thermal signatures depend on device state and room conditions; anomalies are verified physically.",peaks:[[.12,.35],[.88,.6]]}
    ]
  },
  residence:{
    title:"Residential TSCM.",
    sub:"Discreet residential counter-surveillance for private living spaces and household fixtures. Select any lit point in the scene to focus and inspect.",
    img:"assets/tscm-residence-sweep.webp",
    alt:"Asymmetric cool overcast classical-modern residence interior with neutral stone walls, dark slate flooring, a cold unlit stone fireplace set off-axis in the background, and a muted plum slate-purple tufted sofa along the camera sightline: a kneeling far-left Carrara marble TSCM specialist sweeps built-in shelving with an unbranded NLJD wand, a poised resident sits on the muted plum sofa with a discrete matte-black capsule tucked under its lower front rail, a single crouched marble observer with a notebook peers between cool slate background drapes, and a standing far-right marble TSCM specialist beside a fluted column aims a cool optical detector beam and holds a compact unbranded RF analyzer (illustrative render)",
    hasImg:true,
    stations:[
      {x:6.8,y:63.0,side:"r",id:"nljd",short:"Bookcase & sconce NLJD",t:"Built-in shelving, wall sconces & trim",tool:"Non-linear junction detector wand · physical inspection",
        d:"Sweeps built-in bookshelves, decor, wall sconces and masonry cavities for concealed electronic junctions — powered or dormant — with sightlines toward private seating.",
        lim:"Many household fixtures contain benign electronics; every NLJD response requires physical verification.",peaks:[[.16,.44],[.58,.32]]},
      {x:36.8,y:78.6,side:"r",id:"upholstery",short:"Sofa underside capsule",t:"Furnishings & covert audio devices",tool:"Broadband near-field RF probe · inspection mirror",
        d:"Close-range examination along the underside rails, upholstery cavities and base trim of seating, desks and beds for standalone audio recorders or wireless transmitters.",
        lim:"Dormant or voice-activated offline recorders do not transmit RF continuously during an inspection window.",peaks:[[.32,.74],[.48,.38]]},
      {x:73.6,y:60.2,side:"l",id:"covert",short:"Concealed observation",t:"Hidden sightlines, alcoves & disguised optics",tool:"Retro-reflective optical lens finder · physical check",
        d:"Allegory of surreptitious residential monitoring — checking drapery seams, adjoining alcoves, shelving partitions and household objects for disguised optics.",
        lim:"Optical checks depend on line of sight and aperture angle; suspected reflections are verified physically.",peaks:[[.24,.52],[.68,.64]]},
      {x:82.8,y:49.4,side:"l",id:"rootout",short:"Optical & RF sweep",t:"Directional RF, thermal & optical confirmation",tool:"Handheld optical/thermal detector · directional RF antenna",
        d:"Combines thermal imaging, optical reflection detection and directional wideband RF baselining to localize anomalous emitters observed during the sweep.",
        lim:"Documents signals and conditions observed during the agreed window; no sweep proves interception or guarantees detection of every device.",peaks:[[.19,.60],[.52,.78],[.83,.48]]}
    ]
  },
  vehicle:{
    title:"Vehicle TSCM.",
    sub:"Undercarriage, wheel-well, wiring harness and cellular/GNSS tracker inspections. Select any lit point in the scene to focus and inspect.",
    img:"assets/tscm-chariot-sweep.webp",
    alt:"Cool white Carrara marble Greek chariot and two marble horses in a colonnaded hall; a crouching draped marble examiner holds an unbranded handheld spectrum analyzer showing a cyan trace and extends an unbranded near-field RF probe toward a concealed matte-black tracker puck under the chariot shaft (illustrative render)",
    hasImg:true,
    stations:[
      {x:49.1,y:64.8,side:"r",id:"gps",short:"GPS tracker puck",t:"Concealed magnetic GPS / cellular tracker",tool:"Inspection mirror · borescope · lighted undercarriage search",
       d:"Physical and optical search of the undercarriage, frame rails, bumpers, wheel wells and magnetic attachment points for standalone battery-powered GPS or cellular tracking pucks.",
       lim:"Deep body cavities may require lift access and the owner’s authorization before any disassembly.",peaks:[[.26,.78],[.52,.36]]},
      {x:59.5,y:70.3,side:"r",id:"probe",short:"Near-field RF probe",t:"Near-field RF probing of the chassis",tool:"Unbranded near-field RF probe wand",
       d:"Close-range probing along the chassis, cabin trim and cable runs to localize active emitters by proximity rather than inference.",
       lim:"Near-field probing finds emitters active during the inspection window; dormant or motion-triggered trackers may stay silent.",peaks:[[.34,.82],[.62,.40]]},
      {x:70.9,y:63.4,side:"r",id:"analyzer",short:"Spectrum analyzer",t:"Passive RF & cellular/BLE burst baseline",tool:"Handheld spectrum analyzer · Bluetooth/UWB scanner",
       d:"Baselines the vehicle’s RF environment in stationary and ignition-cycled states to log periodic cellular uploads, Bluetooth/UWB tag beacons or live cabin audio transmitters.",
       lim:"Scheduled or motion-triggered burst trackers may not transmit during a stationary window; analysis cannot prove absence.",peaks:[[.19,.62],[.46,.84],[.81,.52]]},
      {x:35.8,y:67.4,side:"l",id:"harness",short:"Wheel, axle & harness",t:"Thermal, Optical & Harness Check",tool:"Thermal imager · optical lens detector · DC line probe",
       d:"Wheel wells, axle housings, body cavities and the wiring harness — diagnostic port, fuse panel, battery taps and aftermarket splices — checked for heat signatures, lenses and parasitic hardwired modules. Recovered devices are preserved under chain of custody when requested.",
       lim:"Modern vehicles carry factory telematics; findings distinguish OEM modules from unauthorized additions and state scope, method and observations only.",peaks:[[.15,.34],[.42,.66],[.71,.42]]}
    ]
  }
};
var curMode="vehicle",STATIONS=TSCM_MODES.vehicle.stations;

var BUNDLES=[
  {t:"Appoint & Fund Expert",items:["Motion for appointment & funding","Proposed order(s)","Scope & justification memorandum","Examiner CV","Cost estimate","Applicable practices & procedures"]},
  {t:"Request Supplemental Funds",items:["Supplemental funding motion","Proposed supplemental order","Revised scope","Justification addendum","Revised estimate"]},
  {t:"Retain Atlas Privately",items:["Engagement agreement","Scope of work","Fee schedule","Examiner CV","Conflict-check confirmation"]},
  {t:"Transfer & Submit Evidence",items:["Evidence submission guide","Preservation guidance","Custody transfer instructions","Consent / authorization form","Courier scheduling"]},
  {t:"Designate Expert Witness",items:["Current CV","Qualifications & areas of expertise","Verified testimony history","Rate schedule","Draft designation language"]},
  {t:"Establish Method Reliability",items:["Evidence stewardship statement","Methodology summary","Quality-assurance process","Tool validation statement","Laboratory profile"]},
  {t:"Draft Single Document",items:["Motion, order, scope, justification, CV or credentials — choose one","Prefilled only from authorized details","Uncertain fields flagged for counsel"]}
];

var CODES={AC:"Attorney–client privileged communication",WP:"Attorney work product",PII:"Personal identifying information — minimized",CID:"Case identifier withheld",VIC:"Protected-person identity (discreet)",LOC:"Security-sensitive location detail",SER:"Device serial — minimized"};
var SPECIMENS={
  "sp-report":{k:"Specimen A-01 · Examination report",t:"Mobile Device Examination Report (excerpt)",d:"Findings stated as observations, with limits.",bars:[0,1,0,1,0],
    head:["Atlas Forensics · Examination Report","Matter [[CID:9]] · Synthetic"],
    body:[["h","1. Scope"],["p","At the request of [[AC:16]], counsel for [[PII:12]], the examiner acquired and examined one handset, serial [[SER:11]], to determine whether messages in a disputed period were deleted by a user."],
      ["h","2. Acquisition"],["p","Full file-system acquisition using a validated tool; integrity verified by SHA-256 at acquisition and on delivery (values in Appendix B, synthetic)."],
      ["h","3. Observations"],["p","Records in the messaging database and its write-ahead log are consistent with removal during a re-synchronization following an operating-system update. User deletion fits the observed data less well, for the reasons in §4. Counsel’s theory of the case, discussed in [[WP:18]], was not provided to the examiner."],
      ["h","4. Limits"],["p","The assessment could change with server-side records or a second device. Tool output is treated as observation; conclusions are the examiner’s and were peer reviewed."]]},
  "sp-custody":{k:"Specimen A-02 · Custody & integrity",t:"Chain-of-Custody Record & Hash Log",d:"Every hand-off acknowledged; every copy verified.",bars:[1,0,0,1,0],
    head:["Chain-of-Custody Record","Item AF-[[CID:6]]-01 · Synthetic"],
    body:[["table",["Date (UTC)","From","To","Purpose","Seal"],[
      ["2027-03-02 AD 14:10","[[PII:10]]","Atlas courier","Pickup","Intact"],
      ["2027-03-02 AD 16:42","Atlas courier","Evidence room","Intake","Intact"],
      ["2027-03-03 AD 09:05","Evidence room","Examiner","Acquisition","Opened · logged"],
      ["2027-03-03 AD 13:30","Examiner","Evidence room","Return","Resealed"]]],
      ["h","Integrity verification (synthetic values)"],["pre","acquisition  sha256  9c1e…synthetic…04ab\nworking copy sha256  9c1e…synthetic…04ab   match\ndelivery     sha256  9c1e…synthetic…04ab   match"],
      ["p","Storage location: [[LOC:20]]. Access restricted to named personnel; every access logged."]]},
  "sp-decl":{k:"Specimen A-03 · Declaration template",t:"Declaration of Forensic Examiner (draft)",d:"Prefilled fields flagged; filing choices stay with counsel.",bars:[0,0,1,0,1],
    head:["Declaration of Forensic Examiner","Draft for counsel review · Synthetic"],
    body:[["p","I, [[PII:14]], declare as follows:"],
      ["p","1. I am a digital forensic examiner retained by [[AC:14]]. My qualifications are stated in the attached curriculum vitae, verified before filing."],
      ["p","2. I examined the item described in the chain-of-custody record dated [[CID:10]]. The methods, tools and versions used are documented in my report."],
      ["p","3. My findings are observations based on the data examined, stated with their limits. Matters requiring legal judgment are outside this declaration."],
      ["p","Fields marked for confirmation: case caption, court, date of execution. Nothing here is filed without counsel’s decision and the examiner’s signature."]]},
  "sp-tscm":{k:"Specimen A-04 · TSCM inspection summary",t:"TSCM Inspection Summary — Scope & Observations",d:"What was examined, how, when — and what wasn’t.",bars:[0,1,1,0,0],
    head:["Talos Inspection Summary (proposed division)","Site [[LOC:12]] · Synthetic"],
    body:[["h","Scope"],["p","Conference room and adjoining office at [[LOC:16]], inspected on a weekday evening at the request of [[VIC:12]]. Vehicles and personal devices were out of scope."],
      ["h","Methods"],["ul",["Non-linear junction sweep of walls, fixtures and furniture","Near-field RF probing of furniture and cable runs","Spectrum baseline and comparison across the inspected band","Thermal and optical inspection; outlet and line checks"]],
      ["h","Observations"],["p","No transmitting devices were observed in scope during the inspection window. One NLJD response near the credenza was physically verified as a power adapter."],
      ["h","Limits"],["p","No inspection can guarantee the absence of every device. Dormant, out-of-band or out-of-scope devices may not be detected."]]}
};

/* Journal & Cases data removed for now per framework scope */

/* Easy-to-swap portrait assignment map (dev helper: call window.__swapFounders16() to swap #1/#6) */
var FOUNDER_PORTRAIT_MAP={
  "nathan-goldman":{stone:"assets/founders/nathan-stone.webp",color:"assets/founders/nathan.webp",code:"nathan"},
  "phillip-jones":{stone:"assets/founders/phillip-s1-stone.webp",color:"assets/founders/phillip-s1.webp",code:"shortlist #1"},
  "seth-wechsler":{stone:"assets/founders/seth-s6-stone.webp",color:"assets/founders/seth-s6.webp",code:"shortlist #6"}
};
/* Interim paraphrases sourced from public professional profiles (provenance logged in studio notes;
   Atlas titles remain pending formal approval — prior organization roles are NOT presented as Atlas titles). */
var FOUNDERS=[
  {slug:"nathan-goldman",name:"Nathan Goldman",short:"Nathan",box:[10.3,39.6,16.9,35.6],plaque:[10.6,78.6,16.0,6.85],
   titleStatus:"Atlas title pending approval · Interim public-source bio",
   lead:"Digital forensic investigations — mobile devices, computers, and cloud accounts",
   bio:"Nathan leads digital forensic investigations involving mobile devices, computers, and cloud accounts. He earned a master’s in digital forensics and cybersecurity from Sam Houston State University and holds CCO, MCFE, and MCVK certifications as listed in his public profile.",
   bioDetail:"Public-fact scope covers acquisition planning, device and cloud artifact examination, and documentation prepared for counsel review. Exact Atlas Forensics role title and full CV link await formal approval before publication.",
   credentials:[
     "M.S., Digital Forensics and Cybersecurity — Sam Houston State University",
     "CCO (Cellebrite Certified Operator)",
     "MCFE & MCVK (Magnet Forensics certifications)"
   ]},
  {slug:"phillip-jones",name:"Phillip Jones",short:"Phillip",box:[41.5,39.6,16.9,35.6],plaque:[42.0,78.6,16.0,6.85],
   titleStatus:"Atlas title pending approval · Interim public-source bio",
   lead:"Surveillance, OSINT, geospatial intelligence, and TSCM",
   bio:"Phillip works across surveillance, open-source and geospatial intelligence, and technical surveillance countermeasures. Public profile entries list him as a Certified Criminal Defense Specialist with Research Electronics International certification in TSCM equipment and methods, with experience examining homes, businesses, and vehicles.",
   bioDetail:"Public-fact scope encompasses field inspection methods across residential, commercial, and vehicle environments alongside open-source and geospatial corroboration. Exact Atlas Forensics role title and verified CV remain pending approval.",
   credentials:[
     "Certified Criminal Defense Specialist (public profile listing)",
     "Research Electronics International (REI) certification in TSCM equipment & methods",
     "Experience examining homes, businesses, and vehicles; OSINT & geospatial intelligence"
   ]},
  {slug:"seth-wechsler",name:"Seth Wechsler",short:"Seth",box:[73.0,39.6,16.9,35.6],plaque:[73.6,78.6,16.0,6.85],
   titleStatus:"Atlas title pending approval · Interim public-source bio",
   lead:"Digital evidence for criminal defense, attribution & audio/video clarification",
   bio:"Seth examines digital evidence for criminal defense matters, including device records, metadata, and network activity. His work includes checking digital attribution and chain of custody, and applying his audio and video engineering background to clarify recordings.",
   bioDetail:"Public-fact scope covers independent review of device records, metadata consistency, chain-of-custody verification, and recording clarification. Exact Atlas Forensics role title and verified CV await founder approval before publication.",
   credentials:[
     "Criminal defense digital evidence — device records, metadata & network activity",
     "Digital attribution & chain-of-custody verification",
     "Audio and video engineering background applied to recording clarification"
   ]}
];
var OBJECTIVES=[
  {id:"acquire",t:"Preserve and acquire a device or account",d:"Pickup, evidence room or on-site."},
  {id:"analyze",t:"Analyze discovery I already have",d:"Review a production; test competing explanations."},
  {id:"counsel",t:"Prepare counsel documents",d:"Funding, retention, designation or reliability packet."},
  {id:"tscm",t:"Technical surveillance countermeasures (TSCM)",d:"Residence, office, vehicle, line or local network inspections."},
  {id:"custody",t:"Set up a custody transfer",d:"Acknowledged hand-off between organizations."},
  {id:"discreet",t:"Discreet, safety-sensitive contact",d:"Careful scheduling, neutral billing & no unsolicited follow-up emails."},
  {id:"unsure",t:"Not sure yet — talk to an examiner",d:"No case facts needed here."}
];

/* the sixteen stops of the walk — plain-English names for the plaque (12=ARGUS, 13=Coin, 14=Mount Olympus, 15=Why Atlas Evidence & Exhibits) */
var LAST=15;
var STOPNAME=["Home","Services · Acquisition","Services · Analysis","Services · TSCM","Services · Custody","Services · Discreet","Atlas Advantage","Atlas Advantage · Logistics","TSCM Inspections","Attorney Resources","Services","Strategic Partners","ARGUS Client Portal","Got an Atlas Coin?","Mount Olympus","Atlas Advantage · Details"];
var STOPROUTE=["home","services","services","services","services","services","why","conveniences","sweeps","counsel","services","partners","argus","coin","olympus","why-proof"];
/* camera path through the Parthenon (z = depth, x = gentle truck toward each statue) */
var CAM=[{z:300,x:0},{z:1000,x:-.2},{z:1060,x:.2},{z:2200,x:-.2},{z:3400,x:.2},{z:4600,x:-.2},{z:5900,x:0},{z:6500,x:0},{z:7200,x:0},{z:8400,x:0},{z:9600,x:0},{z:10800,x:0},{z:12000,x:0},{z:13200,x:0},{z:14400,x:0},{z:15600,x:0}];

/* ---------------------------------------------------------------------
   Helpers
--------------------------------------------------------------------- */
var doc=document,root=doc.documentElement,body=doc.body;
function $(s,r){return (r||doc).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||doc).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function clamp(v,a,b){return v<a?a:v>b?b:v}
var mqDesk=window.matchMedia("(min-width: 840px)");
var mqRM=window.matchMedia("(prefers-reduced-motion: reduce)");
var optInMotion=true,motionPref="motion";
function desk(){return mqDesk.matches}
function reduced(){return motionPref==="static"?true:motionPref==="motion"?false:(mqRM.matches&&!optInMotion)}
var toastT;
function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove("show")},4800)}
var FOCUSABLE='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';
function redact(s){
  return esc(s).replace(/\[\[([A-Z]+):(\d+)\]\]/g,function(_,c,w){
    var basis=CODES[c]||"Withheld";
    return '<span class="rd" tabindex="0" role="img" data-code="'+c+'" aria-label="Redacted: '+esc(basis)+'" style="--w:'+w+'ch"><span class="tip">'+c+' · '+esc(basis)+'</span></span>';
  });
}
function plaqueFor(k){
  if(k>=1&&k<=5){var g=DIVS[k-1];return 'Services · '+k+' of 5 <em>—</em> '+esc(g.plaque)}
  return esc(STOPNAME[k]);
}

/* ---------------------------------------------------------------------
   Services — panels, medallions, walk sprites
--------------------------------------------------------------------- */
var medalsEl=$("#medallions"),spritesEl=$("#sprites");
/* Snake-pattern service walk: start Left (TSCM -> Vehicle/Residential/Corporate -> DF -> Why Atlas)
   or start Right (DF -> TSCM -> Vehicle/Residential/Corporate -> Why Atlas) */
var snakeTrack="df";
var SNAKE_ORDER={
  df:[
    {k:0},{k:10},{k:1},{k:2},{k:4},{k:5},
    {k:3},{k:8,tm:"vehicle"},{k:8,tm:"residence"},{k:8,tm:"room"},
    {k:6},{k:15},{k:7},{k:12},{k:9},{k:11},{k:13},{k:14}
  ],
  tscm:[
    {k:0},{k:10},
    {k:3},{k:8,tm:"vehicle"},{k:8,tm:"residence"},{k:8,tm:"room"},
    {k:1},{k:2},{k:4},{k:5},
    {k:6},{k:15},{k:7},{k:12},{k:9},{k:11},{k:13},{k:14}
  ]
};
function snakeIdxFor(k,tm){
  var seq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;
  var mode=tm||(typeof curMode!=="undefined"?curMode:"vehicle");
  for(var i=0;i<seq.length;i++){
    if(seq[i].k===k&&(!seq[i].tm||seq[i].tm===mode))return i;
  }
  for(var j=0;j<seq.length;j++){if(seq[j].k===k)return j}
  return 0;
}
function syncSnakePills(){
  var lbl=snakeTrack==="tscm"?"TSCM → DF":"DF → TSCM";
  $$("[data-snake-flip]").forEach(function(b){
    b.textContent=lbl;
    b.title="Snake scroll order: "+lbl+" → Why Atlas (click to reverse starting side)";
  });
  var tr=$("#tscmSvcRail");
  if(tr)tr.innerHTML=svcRailHtml(8,typeof curMode!=="undefined"?curMode:"vehicle");
}
function setSnakeTrack(tr){
  if(tr!=="df"&&tr!=="tscm")return;
  snakeTrack=tr;
  syncSnakePills();
}
function goSnakeNode(node,dur,forceAnim){
  if(!node)return Promise.resolve();
  var kNow=Math.round(A.c.v);
  if(node.k===8&&node.tm){
    setTscmMode(node.tm);
    pushRouteHash("#services/tscm-"+(node.tm==="room"?"corporate":node.tm==="residence"?"residential":node.tm));
    if(kNow===8&&A.asc.v<.02){syncSnakePills();return Promise.resolve()}
  }else{
    if(node.k===10&&typeof window.__resetServicesToAgora==="function")window.__resetServicesToAgora();
    pushRouteHash(hashForStop(node.k,false));
  }
  return goStop(node.k,dur,forceAnim).then(function(){syncSnakePills()});
}
function svcRailHtml(curK,activeTm){
  var tm=curK===8?(activeTm||(typeof curMode!=="undefined"?curMode:"vehicle")):"";
  var sLbl=snakeTrack==="tscm"?"TSCM → DF":"DF → TSCM";
  var dfGrp='<span class="sr-grp"><span class="sr-lbl">DF</span>'+
      '<button type="button" data-stop-jump="1" data-set-track="df"'+(curK===1?' aria-current="step"':'')+'>Evidence</button>'+
      '<button type="button" data-stop-jump="2" data-set-track="df"'+(curK===2?' aria-current="step"':'')+'>Analysis</button>'+
      '<button type="button" data-stop-jump="4" data-set-track="df"'+(curK===4?' aria-current="step"':'')+'>Custody</button>'+
    '</span>';
  var tscmGrp='<span class="sr-grp"><span class="sr-lbl">TSCM</span>'+
      '<button type="button" data-stop-jump="3" data-set-track="tscm"'+(curK===3?' aria-current="step"':'')+'>Overview</button>'+
      '<button type="button" data-tmode-jump="vehicle"'+(tm==="vehicle"?' aria-current="step"':'')+'>Vehicle</button>'+
      '<button type="button" data-tmode-jump="residence"'+(tm==="residence"?' aria-current="step"':'')+'>Residential</button>'+
      '<button type="button" data-tmode-jump="room"'+(tm==="room"?' aria-current="step"':'')+'>Corporate</button>'+
    '</span>';
  return '<nav class="svc-rail" aria-label="Segmented service tracks (snake walk)">'+
    (snakeTrack==="tscm"?tscmGrp+dfGrp:dfGrp+tscmGrp)+
    '<span class="sr-grp"><span class="sr-lbl">Both</span>'+
      '<button type="button" data-stop-jump="5"'+(curK===5?' aria-current="step"':'')+'>Discreet</button>'+
    '</span>'+
    '<button type="button" class="sr-snake" data-snake-flip="1" title="Snake scroll order: '+sLbl+' → Why Atlas (click to reverse starting side)">'+sLbl+'</button>'+
  '</nav>';
}
var SVC_SAMPLE={
  atlas:[["sp-custody","Sample: Custody Log ↗"]],
  argus:[["sp-report","Sample: Exam Report ↗"],["sp-decl","Sample: Declaration ↗"]],
  talos:[["sp-tscm","Sample: TSCM Summary ↗"]],
  themis:[["sp-custody","Sample: Custody & Hash Log ↗"]],
  soteria:[["sp-custody","Sample: Barcode-Only Log ↗"]]
};
var SPR=[];
DIVS.forEach(function(g,i){
  var k=i+1,sec=$("#s"+k);
  var tscmExtra=g.id==="talos"
    ?'<button class="u-btn-sec" type="button" data-tmode-jump="vehicle">Vehicle TSCM →</button>'+
     '<button class="u-btn-sec" type="button" data-tmode-jump="residence">Residential TSCM →</button>'+
     '<button class="u-btn-sec" type="button" data-tmode-jump="room">Corporate TSCM →</button>'+
     '<button class="u-btn-sec" type="button" data-open-ff="empty">Field findings ↗</button>'
    :"";
  var sampleBtns=(SVC_SAMPLE[g.id]||[]).map(function(sp){return '<button class="svc-sample-btn" type="button" data-read="'+sp[0]+'">'+esc(sp[1])+'</button>'}).join("");
  sec.innerHTML='<img class="m-statue" '+(desk()?'data-lazy-src':'src')+'="'+g.cut+'" data-fb="'+g.img+'" alt="'+esc(g.alt)+' (illustrative render)" width="896" height="1200" decoding="async">'+
    '<div class="panel">'+
      svcRailHtml(k)+
      '<div class="kick">'+(g.track==="DF"?"Digital Forensics":g.track==="TSCM"?"TSCM · Counter-Surveillance":"Cross-Practice Protocol")+' · '+esc(g.status)+'</div>'+
      '<h2 id="svcT'+k+'">'+esc(g.title)+'</h2>'+
      '<p class="emb">'+esc(g.emblem)+'</p>'+
      '<p class="body">'+esc(g.body)+'</p>'+
      '<div class="loadout"><div class="lo-h"><span class="kick">What You Receive</span><span class="n">deliverables</span></div><ul>'+
        g.load.map(function(l){return '<li><span class="ico">'+icon(l[0])+'</span><b>'+esc(l[1])+'</b><small>'+esc(l[2])+'</small></li>'}).join("")+'</ul></div>'+
      '<p class="caveat">'+esc(g.caveat)+'</p>'+
      '<div class="acts"><button class="act" type="button" data-go="retain" data-obj="'+g.obj+'">'+esc(g.cta)+'</button>'+tscmExtra+'</div>'+
    '</div>';

  var s=doc.createElement("div");
  s.className="spr st";
  /* Only fetch the 2 visible Home statues eagerly (Atlas left + Lady Justice right); defer off-screen cutouts until approached! */
  var initImgHtml=k===1
    ?'<img src="'+g.cut+'" data-fb="'+g.img+'" alt="" width="896" height="1200" fetchpriority="high" decoding="async"><img class="atlas-ring-glow" data-lazy-src="assets/atlas-ring-glow.webp" alt="" aria-hidden="true" width="896" height="1200" decoding="async">'
    :(k===2
      ?'<img src="assets/justice-body-cut.webp" data-argus-src="'+g.cut+'" data-fb="'+g.img+'" alt="Blindfolded marble statue of Lady Justice holding precision balance scales and a case portfolio" width="896" height="1200" fetchpriority="high" decoding="async"><div class="home-scale-rig js-rig" data-balance-rig="home" aria-hidden="true"><img class="js-rig-pan is-l" src="assets/justice-pan-cut.webp" alt="" width="180" height="336" decoding="async"><img class="js-rig-pan is-r" src="assets/justice-pan-cut.webp" alt="" width="180" height="336" decoding="async"><img class="js-rig-beam" src="assets/justice-beam-cut.webp" alt="" width="368" height="68" decoding="async"><img class="js-rig-pin" src="assets/justice-pin-cut.webp" alt="" width="44" height="44" decoding="async"></div>'
      :'<img data-lazy-src="'+g.cut+'" data-fb="'+g.img+'" alt="" width="896" height="1200" decoding="async">');
  s.innerHTML=initImgHtml;
  spritesEl.appendChild(s);
  SPR.push({el:s,img:s.firstChild,kind:"st",stop:k,side:g.side,Z:g.Z,X:g.X,home:!!g.home,vis:false,w:0,h:0});
});
/* Full BlackOps Service Catalog & Strategic Partner Bottom Icon Bar (replaces 5 narrow sub-page portrait circles) */
var BO_IC={
  phone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  laptop:'<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
  hdd:'<line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>',
  car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  gavel:'<path d="m14 13-7.5 7.5a2.12 2.12 0 0 1-3-3L11 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/>',
  fp:'<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
  radio:'<path d="M16.247 7.761a6 6 0 0 1 0 8.478"/><path d="M19.075 4.933a10 10 0 0 1 0 14.134"/><path d="M4.925 19.067a10 10 0 0 1 0-14.134"/><path d="M7.753 16.239a6 6 0 0 1 0-8.478"/><circle cx="12" cy="12" r="2"/>',
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9z"/>',
  scale:'<path d="M12 3v18M5 8h14M8 21h8M5 8l-2 5h4l-2-5zM19 8l-2 5h4l-2-5z"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  eye:'<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M2 12h20M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
};
var ALL_SVCS=[
  {grp:"DF"},
  {k:2,ic:"phone",lbl:"Mobile Forensics"},
  {k:2,ic:"phone",sub:"lock",lbl:"Mobile Unlock"},
  {k:1,ic:"laptop",lbl:"Computers & Cloud"},
  {k:1,ic:"hdd",lbl:"Storage Media"},
  {k:1,ic:"car",lbl:"Vehicle Forensics"},
  {k:4,ic:"shield",lbl:"Chain of Custody"},
  {k:4,ic:"gavel",lbl:"Expert Testimony"},
  {k:5,ic:"fp",lbl:"Discreet Handling"},
  {sep:1},{grp:"TSCM"},
  {k:3,ic:"radio",lbl:"TSCM Overview"},
  {k:8,tm:"vehicle",ic:"car",sub:"radio",lbl:"Vehicle TSCM"},
  {k:8,tm:"residence",ic:"home",lbl:"Residential TSCM"},
  {k:8,tm:"room",ic:"radio",lbl:"Corporate TSCM"},
  {sep:1},{grp:"Partners"},
  {k:11,logo:"assets/partner-guardian-icon.webp",lbl:"Guardian Legal Solutions",cls:"is-partner"},
  {k:11,ic:"scale",tag:"GLS",lbl:"Criminal Defense · GLS",cls:"is-partner"},
  {k:11,ic:"users",tag:"GLS",lbl:"Civil & Family · GLS",cls:"is-partner"},
  {k:11,logo:"assets/partner-principled-icon.webp",lbl:"Principled Investigations Group",cls:"is-partner"},
  {k:11,ic:"eye",tag:"PIG",lbl:"Surveillance · PIG",cls:"is-partner"},
  {k:11,ic:"globe",tag:"PIG",lbl:"OSINT Research · PIG",cls:"is-partner"},
  {k:11,ic:"search",tag:"PIG",lbl:"Backgrounds & Locates · PIG",cls:"is-partner"},
  {k:11,ic:"lock",tag:"HRM",lbl:"Hermes · Reserved Slot",cls:"is-partner is-sealed"}
];
medalsEl.classList.add("svc-allbar");
medalsEl.setAttribute("aria-label","Jump to any Atlas or Strategic Partner service");
medalsEl.innerHTML=ALL_SVCS.map(function(it){
  if(it.sep)return '<span class="sb-div" aria-hidden="true"></span>';
  if(it.grp)return '<span class="sb-grp-lbl">'+esc(it.grp)+'</span>';
  var inner=it.logo
    ?'<img class="sb-logo" data-lazy-src="'+it.logo+'" alt="" width="19" height="19" decoding="async">'
    :'<svg viewBox="0 0 24 24" aria-hidden="true">'+BO_IC[it.ic]+'</svg>'
      +(it.sub?'<svg class="sb-sub" viewBox="0 0 24 24" aria-hidden="true">'+BO_IC[it.sub]+'</svg>':'')
      +(it.tag?'<span class="sb-tag" aria-hidden="true">'+it.tag+'</span>':'');
  return '<button type="button" class="medal sb-ico'+(it.cls?' '+it.cls:'')+'" role="radio" aria-checked="false" data-k="'+it.k+'"'+(it.tm?' data-tm="'+it.tm+'"':'')+' data-lbl="'+esc(it.lbl)+'" title="'+esc(it.lbl)+'" aria-label="'+esc(it.lbl)+'">'+inner+'</button>';
}).join("")+'<span class="sb-hint" id="sbHint" aria-hidden="true">All Services</span>';
var sbHintEl=$("#sbHint");
medalsEl.addEventListener("pointerover",function(e){var m=e.target.closest(".sb-ico");if(m&&sbHintEl)sbHintEl.textContent=m.getAttribute("data-lbl")});
medalsEl.addEventListener("pointerleave",function(){if(sbHintEl)sbHintEl.textContent="All Services"});
medalsEl.addEventListener("click",function(e){
  var m=e.target.closest(".sb-ico");if(!m)return;
  stopTour();
  var tm=m.getAttribute("data-tm");
  if(tm&&typeof setTscmMode==="function")setTscmMode(tm);
  goStop(+m.getAttribute("data-k"));
});
medalsEl.addEventListener("keydown",function(e){
  var keys={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};
  if(!(e.key in keys))return;
  e.preventDefault();e.stopPropagation();stopTour();
  var ms=$$(".sb-ico",medalsEl),cur=ms.indexOf(doc.activeElement);if(cur<0)cur=0;
  var n=(cur+keys[e.key]+ms.length)%ms.length;ms[n].focus({preventScroll:true});
  if(sbHintEl)sbHintEl.textContent=ms[n].getAttribute("data-lbl");
});

/* ---------------------------------------------------------------------
   Why Atlas — 3 Live Switchable Variations + 3-DF / 3-TSCM Fork Bridge
--------------------------------------------------------------------- */
var WICO={
  brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
  shield:'<path d="M12 3l7 3v5c0 4.6-2.9 8.4-7 10-4.1-1.6-7-5.4-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  cpu:'<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  phone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  cloud:'<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
  scale:'<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
  room:'<path d="M16.247 7.761a6 6 0 0 1 0 8.478"/><path d="M19.075 4.933a10 10 0 0 1 0 14.134"/><path d="M4.925 19.067a10 10 0 0 1 0-14.134"/><path d="M7.753 16.239a6 6 0 0 1 0-8.478"/><circle cx="12" cy="12" r="2"/>',
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9z"/>',
  car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  eye:'<path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.6"/>',
  chart:'<path d="M4 19h16M7 15v-4M12 15V7M17 15v-6"/>'
};
function wIcon(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+WICO[k]+'</svg>'}
var LIFE4=[
  {n:"01–02",t:"Intake & Catalog",s:"Scope, custody & condition",d:"Authorization, conflict check, courier/pickup scheduling, device photos and unique evidence IDs recorded up front."},
  {n:"03–04",t:"Acquire & Seal",s:"Write-blocked & hash-verified",d:"Documented acquisition methods with tool versions logged; protected master copies sealed in restricted storage."},
  {n:"05–06",t:"Examine & QA",s:"Hypotheses & peer review",d:"Commercial platforms plus manual artifact analysis and custom validated parsers; findings corroborated against competing explanations."},
  {n:"07–08",t:"Report & Close",s:"Court exhibits & disposition",d:"Plain-English traceable reports, litigation-ready visuals, testimony support and authorized return, hold or destruction."}
];
var VC_GROUPS=[
  {id:"log",ic:"brief",lbl:"Logistics",par:["Documented chain of custody","Secure evidence handling"],adv:["Full-service pickup, courier & on-site logistics","Attorney-facing case coordination end to end"]},
  {id:"tool",ic:"cpu",lbl:"Tooling",par:["Industry-recognized forensic toolkits","Established acquisition methodologies"],adv:["Custom validated parser & tool development","Emerging intrusion-detection research"]},
  {id:"qa",ic:"shield",lbl:"Evidence & QA",par:["Evidence integrity verification","Documented forensic procedures"],adv:["Rapid, disciplined examination workflows","Manual review beyond push-button tool output"]},
  {id:"court",ic:"scale",lbl:"Courtroom",par:["Technical reporting","Expert testimony capabilities"],adv:["Litigation-ready visual demonstratives","Streamlined attorney experience from intake to trial"]}
];
var whyVar="a",whyLife=0,vcIdx=0;
function openParitySheet(opener){
  var rows=PARITY.map(function(r){return '<tr><td style="padding:9px 12px;border-bottom:1px solid #d4d1ca;color:#4a4945">'+esc(r[0])+'</td><td style="padding:9px 12px;border-bottom:1px solid #d4d1ca;font-weight:600;color:#1b1c1e">'+esc(r[1])+'</td></tr>'}).join("");
  openSheet($("#folio"),opener,
    '<div class="docpage"><div class="r-tools"><button type="button" data-close>Close</button></div>'+
    '<div class="k2">Why Atlas · Full 8×8 Comparison</div>'+
    '<h2 id="folT" style="margin:6px 0 8px;font-size:28px">Parity vs. Atlas Advantage</h2>'+
    '<p style="color:#4a4945;margin:0 0 18px">Baseline practices shared with reputable laboratories alongside what counsel switches to Atlas for.</p>'+
    '<table style="width:100%;border-collapse:collapse;font-size:14.5px"><thead><tr><th style="text-align:left;padding:8px 12px;border-bottom:2px solid #1b1c1e">Lab Baseline (Parity)</th><th style="text-align:left;padding:8px 12px;border-bottom:2px solid #1b1c1e">Why Counsel Selects Atlas</th></tr></thead><tbody>'+rows+'</tbody></table>'+
    '<p style="margin-top:18px;font-size:12.5px;color:#5a5853">Written procedures reference published guidance (SWGDE; NIST CFTT). Atlas claims no accreditation, certification or formal compliance.</p></div>'
  );
}
function renderWhyAtlas(){
  var stage=$("#whyStage");if(!stage)return;
  var isCiv=(root.getAttribute("data-audience")==="civilian");
  var rows=[
    {
      n:"01",t:"Intake & Logistics",sub:"Engagement, authority & evidence receipt",
      std:isCiv
        ?["Written intake terms confirming scope, permission, and expectations","Reliable shipping or scheduled in-person device drop-off","Clear receipt recording each submitted item and condition","Routine communication confirming intake and key milestones"]
        :["Formal engagement letter, conflict screening, and documented legal or owner authority","Reliable courier shipping or scheduled physical drop-off with receipt confirmation","Clear intake records logging item counts, visible condition, identifiers, and scope instructions","Routine matter correspondence at engagement milestones"],
      adv:isCiv
        ?["<b>Expedited retrieval via Hermes courier service</b> (reserved sister offering; direct Atlas pickup &amp; scheduling coordinated today)","<b>Document-first intake:</b> Share an existing document to prefill basic details locally instead of re-entering information twice","<b>Flexible consultation format:</b> Schedule a phone call, Zoom meeting, or in-person conference"]
        :["<b>Expedited retrieval via Hermes courier service</b> (reserved sister offering — direct Atlas pickup &amp; property-room coordination handled today)","<b>Document-first local prefill:</b> Extracts caption and matter details from existing orders or discovery in browser memory to reduce duplicate entry","<b>Ready-to-file draft templates &amp; flexible scheduling:</b> Starting motion, funding, and transfer drafts paired with phone, Zoom, or in-person coordination"],
      note:"Hermes Process Service & Evidence Retrieval is a reserved sister entry point — not yet active independently.",
      act:"Logistics →",go:"conveniences"
    },
    {
      n:"02",t:"Preservation & Chain of Custody",sub:"Protecting evidentiary integrity through return",
      std:isCiv
        ?["Standardized labeling, serial capture, and intake documentation","Unbroken, signed chain-of-custody records across transfers","Working from protected copies rather than altering original devices","Secure, access-controlled physical storage until authorized return"]
        :["Standardized evidence labeling, serial capture, and contemporaneous physical description","Unbroken, signed chain-of-custody documentation recording each transfer","Read-only preservation practices and cryptographic integrity checks consistent with published guidance","Access-controlled physical evidence storage maintained through authorized return or disposition"],
      adv:isCiv
        ?["<b>Multi-stage SHA-256 verification:</b> Checks recorded at acquisition, working-copy load, and delivery to confirm identical copies","<b>Protective handling controls:</b> Tamper-evident seals, RF-shielding pouches, and dry/wet storage options when appropriate","<b>Sealed handoff log in Themis</b> <em>(tentative name)</em>: Photograph-backed transfer records available to review on request"]
        :["<b>Multi-stage SHA-256 verification:</b> Cryptographic digests logged at acquisition, working-copy load, and production","<b>Protective storage protocol:</b> Tamper-evident seals, Faraday/RF isolation, nitrile handling where warranted &amp; controlled dry/wet storage","<b>Auditable handoff trail in Themis</b> <em>(tentative internal name)</em>: Timestamped physical and courier logs prepared for stipulation or foundation"],
      act:"Evidence Handling →",go:"why-evidence"
    },
    {
      n:"03",t:"Analysis & Methodology",sub:"Mobile, computer media, cloud, network & TSCM",
      std:isCiv
        ?["Recognized, licensed forensic software suitable for the device or record type","Methodical review focused on the dates, accounts, or questions authorized","Attention to metadata, time zones, and indicators of deleted items","Organized examiner notes supporting how observations were reached"]
        :["Recognized, validated forensic acquisition and parsing tools with documented versions","Methodical, scope-aligned examination of relevant artifacts, logs, accounts, and communications","Objective evaluation of timestamps, metadata, and deleted-record indicators","Contemporaneous examination notes allowing another qualified practitioner to follow the work"],
      adv:isCiv
        ?["<b>Manual verification beneath automated flags:</b> Checks deeper database structures to clarify whether items were removed by a user, cleared by an app, or altered by an update","<b>Broad computer &amp; drive coverage:</b> Mac and Windows HDDs, SSDs, M.2 NVMe &amp; external drives reviewed alongside phones, accounts, and carrier logs","<b>Alternative-explanation checks:</b> Evaluates other realistic technical causes so findings stay grounded in full context"]
        :["<b>Manual raw artifact verification:</b> SQLite WAL and freelist inspection paired with targeted scripts to help distinguish user deletion from retention cleanup or OS re-sync","<b>Unified Mac &amp; Windows media coverage:</b> APFS/NTFS examination across HDDs, SSDs, M.2 NVMe &amp; external drives alongside mobile, cloud, network &amp; CSLI","<b>Competing-hypothesis review:</b> Pre-analysis discovery context (or blinded review on request); tool outputs documented strictly as observations"],
      act:"Methodology →",go:"why-methodology"
    },
    {
      n:"04",t:"Reports, Exhibits & Demonstratives",sub:"Written findings & courtroom visual records",
      std:isCiv
        ?["Clear, objective written report summarizing what was reviewed and found","Supporting tables, copies, or lists tied to the examined records","Honest discussion of technical limits and what could not be examined"]
        :["Objective written technical examination report documenting scope, methods, tools, observations, and limitations","Structured artifact appendices, tables, or native export schedules traceable to the examined source","Supporting excerpts or summary visuals where appropriate to clarify technical records for non-technical readers"],
      adv:isCiv
        ?["<b>Plain-English modular format:</b> Separates verified observations from gaps and states limits clearly without unnecessary technical filler","<b>Tailored visual timelines &amp; exhibits:</b> Clear chronological sequences built strictly around the factual questions in your matter"]
        :["<b>Source-linked modular reports:</b> Traceable artifact citations, explicit methodological limits, and scoped sections tailored to the issues in dispute","<b>Custom court &amp; jury demonstratives:</b> Source-backed visual timelines, CSLI sector-coverage maps, message threads &amp; comparison graphics"],
      note:'Separate from formal deliverables, routine logged case status and opt-in correspondence live in the <a href="#why/portal" data-go="why-portal" class="aa-jump-chip">ARGUS Case Management Portal ↗</a>',
      act:"Reports & Exhibits →",go:"why-reports"
    },
    {
      n:"05",t:"Expert Testimony & Trial Prep",sub:"Broad duties supporting effective assistance of counsel",cls:"is-testimony",
      std:isCiv
        ?["Availability for hearings, depositions, and trial proceedings","Preparation with your attorney covering scope, methods, and expected questions","Impartial, factual testimony grounded strictly in verified records","Clear explanation of technical concepts and their limits for judges and juries"]
        :["Availability and responsiveness for hearings, depositions, and trial testimony","Pre-testimony preparation with retaining counsel covering scope, qualifications, methodology, and direct examination","Objective, impartial, non-advocacy testimony grounded strictly in verified examination records and stated limitations","Readiness to explain technical findings, methodology, and uncertainty accurately to judges and juries"],
      adv:isCiv
        ?["<b>Flexible trial-prep scheduling:</b> Dedicated sessions held in person or via Zoom for both direct and cross-examination","<b>Independent cross-examination preparation:</b> We independently anticipate and prepare for the most tenacious cross-examination from opposing counsel ahead of court","<b>Aligned courtroom exhibits:</b> Plain, source-backed visual handouts organized in advance of your hearing date"]
        :["<b>Flexible in-person or Zoom trial prep:</b> Direct- and cross-examination preparation sessions scheduled around counsel’s calendar","<b>Independent cross-examination preparation:</b> We publicly commit to independently anticipating and preparing for the most tenacious cross-examination from opposing counsel — testing assumptions, tool boundaries, and alternative explanations ahead of testimony","<b>Foundation &amp; qualification alignment:</b> Source-cited timelines, qualification materials, and foundation checklists prepared in advance"],
      act:"Attorney Resources →",go:"counsel"
    }
  ];
  var libVols=[
    {key:"sp-report",num:"I",code:"A-01",spine:"Examination Report",disc:"Digital Forensics",tone:"is-df",h:350,w:84,
      meta:"Digital Forensics · Format 01",
      tags:["AC","PII","SER","WP"],
      points:["Full file-system acquisition verified by SHA-256 at intake & delivery","Messaging database & WAL records distinguishing OS sync vs. deletion","Observations stated clearly with explicit methodological limits"]},
    {key:"sp-custody",num:"II",code:"A-02",spine:"Chain-of-Custody Log",disc:"Custody & Integrity",tone:"is-custody",h:324,w:78,
      meta:"Custody & Preservation · Format 02",
      tags:["CID","PII","LOC"],
      points:["UTC handoff log covering pickup, intake, lab examination & return","Tamper-evident seal condition captured at every recorded transfer","Acquisition, working-copy & delivery SHA-256 verification match log"]},
    {key:"sp-decl",num:"III",code:"A-03",spine:"Expert Declaration",disc:"Court Filing Draft",tone:"is-court",h:362,w:82,
      meta:"Court Filing · Format 03",
      tags:["PII","AC","CID"],
      points:["Structured qualifications, item reference & tool-version framework","Prefilled fields flagged clearly for independent counsel review","Filing choices stay strictly with retaining counsel & examiner signature"]},
    {key:"sp-tscm",num:"IV",code:"A-04",spine:"TSCM Observations",disc:"Counter-Surveillance",tone:"is-tscm",h:316,w:86,
      meta:"TSCM · Format 04",
      tags:["LOC","VIC"],
      points:["Exact inspected spaces, weekday window & out-of-scope boundaries","NLJD, near-field RF, spectrum baseline, thermal, optical & line checks","Anomalies physically verified; honest no-guarantee limitation stated"]}
  ];
  if(!window.__atlasLibSpec||!SPECIMENS[window.__atlasLibSpec])window.__atlasLibSpec="sp-report";
  window.__atlasLibVols=libVols;
  function buildLecternHtml(key){
    var v=libVols.filter(function(x){return x.key===key})[0]||libVols[0];
    var sp=SPECIMENS[v.key];
    var vi=libVols.indexOf(v);
    var prevV=libVols[(vi-1+libVols.length)%libVols.length];
    var nextV=libVols[(vi+1)%libVols.length];
    var firstPara="";
    for(var bi=0;bi<sp.body.length;bi++){
      if(sp.body[bi][0]==="p"){firstPara=redact(sp.body[bi][1]);break}
      if(sp.body[bi][0]==="pre"){firstPara='<code>'+esc(sp.body[bi][1]).replace(/\n/g,"<br>")+'</code>';break}
    }
    if(!firstPara)firstPara=esc(sp.d);
    return '<div class="lib-lec-in" data-tone="'+v.tone+'">'+
      '<div class="lib-lec-top">'+
        '<span class="lib-lec-k">Volume '+v.num+' · Specimen '+v.code+' · '+esc(v.meta)+'</span>'+
        '<span class="lib-lec-idx">'+(vi+1)+' of '+libVols.length+'</span>'+
      '</div>'+
      '<h4 class="lib-lec-t">'+esc(sp.t)+'</h4>'+
      '<p class="lib-lec-d">'+esc(sp.d)+'</p>'+
      '<div class="lib-lec-sheet" aria-label="Synthetic redacted excerpt preview">'+
        '<div class="lib-lec-sh-hd"><span>'+redact(sp.head[0])+'</span><span>'+redact(sp.head[1])+'</span></div>'+
        '<p class="lib-lec-sh-p">'+firstPara+'</p>'+
      '</div>'+
      '<ul class="lib-lec-pts">'+v.points.map(function(pt){return '<li>'+esc(pt)+'</li>'}).join("")+'</ul>'+
      '<div class="lib-lec-tags" aria-label="Redaction codes appearing in this specimen">'+
        '<span class="llt-lbl">Redaction tags:</span>'+
        v.tags.map(function(c){return '<span class="llt-code" title="'+esc(CODES[c]||"")+'"><b>'+c+'</b> '+esc((CODES[c]||"").split("—")[0].split("(")[0].trim())+'</span>'}).join("")+
      '</div>'+
      '<div class="lib-lec-acts">'+
        '<button type="button" class="lib-open-btn" data-read="'+v.key+'">Inspect Full Redacted Specimen ▾</button>'+
        '<div class="lib-lec-step">'+
          '<button type="button" class="lib-step-btn" data-lib-pick="'+prevV.key+'" aria-label="Previous volume: '+esc(prevV.spine)+'">← Vol. '+prevV.num+'</button>'+
          '<span class="lib-step-sep" aria-hidden="true"></span>'+
          '<button type="button" class="lib-step-btn" data-lib-pick="'+nextV.key+'" aria-label="Next volume: '+esc(nextV.spine)+'">Vol. '+nextV.num+' →</button>'+
        '</div>'+
      '</div>'+
    '</div>';
  }
  window.__buildLibLectern=buildLecternHtml;
  stage.innerHTML=
    '<div class="aa-shell">'+
      '<div class="aa-zone is-sop-table" id="aaParityZone" role="region" aria-label="Atlas Operating Procedures: Industry Standard compared with the Atlas Advantage">'+
        '<div class="aa-tbl-bar">'+
          '<span class="aa-tbl-cap">Industry Standard &amp; the Atlas Advantage · Five Engagement Stages</span>'+
        '</div>'+
        '<div class="aa-tbl-head" id="aaTblHead" role="row" aria-label="Comparison column headings">'+
          '<div class="aa-th is-stage" role="columnheader">Stage</div>'+
          '<div class="aa-th is-std" role="columnheader"><span>Industry Standard</span><small>Expected professional duties · upheld at Atlas</small></div>'+
          '<div class="aa-th is-adv" role="columnheader"><span>Atlas Advantage</span><small>Where Atlas adds additional depth</small></div>'+
        '</div>'+
        '<div class="aa-cards is-3col" role="rowgroup">'+
          rows.map(function(r){
            return '<article class="aa-pcard is-3col'+(r.cls?" "+r.cls:"")+'" role="row">'+
              '<div class="aa-stage" role="rowheader"><span>Stage '+esc(r.n)+'</span><b>'+esc(r.t)+'</b><small>'+esc(r.sub)+'</small><button type="button" class="aa-stage-lnk" data-go="'+r.go+'">'+esc(r.act)+'</button></div>'+
              '<div class="aa-std" role="cell"><span class="aa-mob-lbl">Industry Standard</span><ul>'+r.std.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul></div>'+
              '<div class="aa-adv" role="cell"><span class="aa-mob-lbl is-adv">Atlas Advantage</span><ul>'+r.adv.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>'+
                (r.note?'<p class="aa-adv-note">'+r.note+'</p>':"")+
              '</div>'+
            '</article>';
          }).join("")+
        '</div>'+
      '</div>'+
      '<div class="aa-zone" id="aaLibraryZone" role="region" aria-label="Standardized redacted work product library">'+
        '<div class="aa-zone-hd">'+
          '<div>'+
            '<div class="kick">Sample Work Product · Reference Shelf</div>'+
            '<h3>Anonymized &amp; Redacted Work Product Library</h3>'+
            '<p>Select any bound volume from the shelf to preview its synthetic redacted format on the reading lectern. Hover any redaction bar for its basis.</p>'+
          '</div>'+
          '<button type="button" class="aa-ledger-btn" data-open-exhibits="all">Visual Exhibit Samples ↗</button>'+
        '</div>'+
        '<div class="aa-lib">'+
          '<div class="lib-alcove">'+
            '<div class="lib-shelf-wrap" role="region" aria-label="Reference folio bookshelf">'+
              '<div class="lib-shelf-row" id="libShelfRow" role="listbox" aria-label="Redacted work product volumes">'+
                '<span class="lib-filler is-f1" aria-hidden="true"><span>SWGDE</span></span>'+
                '<span class="lib-filler is-f2" aria-hidden="true"><span>NIST</span></span>'+
                libVols.map(function(v){
                  var on=(v.key===window.__atlasLibSpec);
                  return '<button type="button" class="lib-spine '+v.tone+(on?" is-active":"")+'" role="option" aria-selected="'+(on?"true":"false")+'" data-lib-pick="'+v.key+'" style="--bh:'+v.h+'px;--bw:'+v.w+'px" title="Volume '+v.num+': '+esc(v.spine)+' ('+esc(v.meta)+')">'+
                    '<span class="ls-bands is-top" aria-hidden="true"><i></i><i></i></span>'+
                    '<span class="ls-num">'+v.num+'</span>'+
                    '<span class="ls-mid">'+
                      '<span class="ls-title">'+esc(v.spine)+'</span>'+
                      '<span class="ls-disc">'+esc(v.disc)+'</span>'+
                    '</span>'+
                    '<span class="ls-code">'+v.code+'</span>'+
                    '<span class="ls-bands is-bot" aria-hidden="true"><i></i><i></i></span>'+
                  '</button>';
                }).join("")+
                '<span class="lib-filler is-f3" aria-hidden="true"><span>REF · V</span></span>'+
                '<span class="lib-bookend" aria-hidden="true"></span>'+
              '</div>'+
              '<div class="lib-ledge" aria-hidden="true"><span class="lib-plaque">Atlas Archival Folios · Synthetic Redacted Specimens</span></div>'+
            '</div>'+
            '<div class="lib-lectern" id="libLectern" aria-live="polite">'+buildLecternHtml(window.__atlasLibSpec)+'</div>'+
          '</div>'+
          '<div class="md-unravel" id="aaInlineDossier" aria-live="polite"><div class="md-unravel-in"></div></div>'+
        '</div>'+
        '<div class="aa-cav">'+
          '<span>Disciplined methodology — not a guarantee of outcome or detection. Written procedures reference SWGDE &amp; NIST CFTT published guidance; no accreditation claimed.</span>'+
          '<span><button type="button" class="why-chip" data-go="services">Explore Divisions →</button></span>'+
        '</div>'+
      '</div>'+
    '</div>';
}
function setWhyVar(v){
  if(["a","b","c"].indexOf(v)<0)return;
  whyVar=v;
  $$(".why-vars button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-wvar")===v?"true":"false")});
  renderWhyAtlas();
}
$$(".why-vars button").forEach(function(b){b.addEventListener("click",function(){setWhyVar(b.getAttribute("data-wvar"))})});
function selectLibVolume(key,focusSpine){
  if(!SPECIMENS[key])return;
  window.__atlasLibSpec=key;
  $$("#libShelfRow .lib-spine").forEach(function(sp){
    var on=sp.getAttribute("data-lib-pick")===key;
    sp.classList.toggle("is-active",on);
    sp.setAttribute("aria-selected",on?"true":"false");
    if(on){
      try{sp.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"nearest",inline:"nearest"})}catch(e){}
      if(focusSpine)try{sp.focus({preventScroll:true})}catch(e){}
    }
  });
  var lec=$("#libLectern");
  if(lec&&typeof window.__buildLibLectern==="function"){
    lec.innerHTML=window.__buildLibLectern(key);
  }
  var dos=$("#aaInlineDossier");
  if(dos&&dos.classList.contains("is-open")&&dos.getAttribute("data-md-key")!==("spec:"+key)){
    unravelSpecimenInline(key,$('#libLectern [data-read="'+key+'"]'));
  }
}
$("#whyStage").addEventListener("click",function(e){
  var lf=e.target.closest("[data-wlife]");if(lf){whyLife=+lf.getAttribute("data-wlife");renderWhyAtlas();return}
  var vt=e.target.closest("[data-vct]");if(vt){vcIdx=+vt.getAttribute("data-vct");renderWhyAtlas();return}
  var lp=e.target.closest("[data-lib-pick]");if(lp){e.preventDefault();selectLibVolume(lp.getAttribute("data-lib-pick"),false);return}
});
$("#whyStage").addEventListener("keydown",function(e){
  var sp=e.target.closest&&e.target.closest("#libShelfRow .lib-spine");
  if(!sp||(e.key!=="ArrowLeft"&&e.key!=="ArrowRight"))return;
  var vols=window.__atlasLibVols||[];if(!vols.length)return;
  e.preventDefault();e.stopPropagation();
  var cur=sp.getAttribute("data-lib-pick"),ci=0;
  vols.forEach(function(v,i){if(v.key===cur)ci=i});
  var ni=(ci+(e.key==="ArrowRight"?1:-1)+vols.length)%vols.length;
  selectLibVolume(vols[ni].key,true);
});
/* Sync opaque sealed sticky table header on Why Atlas (#s6): collapse sub-lines while stuck; seal flush beneath #ent; clear when leaving table */
(function initWhySopStickySeal(){
  var s6=$("#s6");if(!s6)return;
  var sync=function(kArg,upArg){
    var kk=(typeof kArg==="number")?kArg:(typeof A!=="undefined"&&A.c?Math.round(A.c.v):0);
    var uu=(typeof upArg==="boolean")?upArg:(typeof A!=="undefined"&&A.asc?A.asc.v>=.5:false);
    var onWhy=desk()&&kk===6&&!uu;
    body.classList.toggle("on-why-sop",onWhy);
    var zone=$("#aaParityZone",s6),hd=$("#aaTblHead",s6);
    if(!zone||!hd||!onWhy){
      s6.classList.remove("is-sop-stuck");
      body.classList.remove("why-sop-stuck");
      return;
    }
    var sr=s6.getBoundingClientRect(),zr=zone.getBoundingClientRect(),hr=hd.getBoundingClientRect();
    var topEdge=Math.max(sr.top,(typeof ENT==="number"&&ENT>0)?ENT:118);
    var bar=$(".aa-tbl-bar",zone);
    var triggerY=bar?bar.getBoundingClientRect().bottom:zr.top;
    var stuck=(triggerY<=topEdge+14)&&(zr.bottom>topEdge+hr.height+12);
    s6.classList.toggle("is-sop-stuck",stuck);
    body.classList.toggle("why-sop-stuck",stuck);
  };
  s6.addEventListener("scroll",sync,{passive:true});
  window.addEventListener("resize",sync,{passive:true});
  window.__syncWhySopSticky=sync;
  sync();
})();
renderWhyAtlas();

/* ---------------------------------------------------------------------
   TSCM — 3-mode gallery (Armory Stockade · Room Sweep · Vehicle Chariot)
--------------------------------------------------------------------- */
var sweepPlate=$("#sweepPlate"),sweepImg=$("#sweepImg"),stationEl=$("#station"),sweepSpot=$("#sweepSpot"),sweepPop=$("#sweepPop"),curSt=0,popOpen=false;
function setSpotCoords(xPct,yPct,on){
  if(!sweepPlate)return;
  if(on){
    sweepPlate.style.setProperty("--sx",xPct+"%");
    sweepPlate.style.setProperty("--sy",yPct+"%");
    sweepPlate.classList.add("has-spot");
  }else if(!popOpen){
    sweepPlate.classList.remove("has-spot");
  }
}
function closeSweepPop(){
  popOpen=false;
  if(sweepPop){sweepPop.hidden=true;sweepPop.innerHTML=""}
  if(sweepPlate)sweepPlate.classList.remove("pop-open","has-spot");
  $$(".pin",sweepPlate).forEach(function(p){p.setAttribute("aria-pressed","false")});
  $$(".callout",sweepPlate).forEach(function(c){c.classList.remove("on")});
}
function buildPins(){
  $$(".pin,.callout",sweepPlate).forEach(function(n){n.remove()});
  STATIONS.forEach(function(s,i){
    var p=doc.createElement("button");
    p.type="button";p.className="pin";p.setAttribute("data-st",i);p.setAttribute("data-pin",s.id);
    p.setAttribute("aria-label","Point "+(i+1)+" — "+s.t);
    p.style.left=s.x+"%";p.style.top=s.y+"%";
    p.innerHTML='<span class="ring" aria-hidden="true"></span>';
    sweepPlate.appendChild(p);
    var c=doc.createElement("span");
    c.className="callout"+(s.side==="l"?" lft":"");c.setAttribute("aria-hidden","true");c.setAttribute("data-co",i);
    c.style.left=s.x+"%";c.style.top=s.y+"%";
    c.innerHTML='<span>'+(i+1)+' · '+esc(s.short)+'</span>';
    sweepPlate.appendChild(c);
  });
}
function setTscmMode(mode){
  if(!TSCM_MODES[mode])return;
  curMode=mode;
  if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
  var m=TSCM_MODES[mode];
  STATIONS=m.stations;
  sweepPlate.setAttribute("data-mode",mode);
  sweepPlate.classList.toggle("no-img",!m.hasImg);
  var s7Sec=$("#s7");if(s7Sec)s7Sec.classList.toggle("is-res-mode",mode==="residence");
  var nextSrc=m.img;
  if(sweepImg.getAttribute("src")!==nextSrc){
    var swapTok=(sweepImg.__awTok||0)+1;sweepImg.__awTok=swapTok;
    var label="Loading "+m.title.replace(/\.$/,"")+" scene…";
    if(window.AtlasWait)window.AtlasWait.begin(sweepPlate,label);
    if(!reduced())sweepImg.classList.add("is-swapping");
    sweepImg.onload=function(){
      if(sweepImg.__awTok!==swapTok)return;
      sweepImg.classList.remove("is-swapping");
      if(window.AtlasWait)window.AtlasWait.end(sweepPlate);
    };
    sweepImg.onerror=function(){
      if(sweepImg.__awTok!==swapTok)return;
      sweepImg.classList.remove("is-swapping");
      if(window.AtlasWait)window.AtlasWait.error(sweepPlate,"Scene image unavailable locally. Check assets folder and retry.");
    };
    sweepImg.src=nextSrc;sweepImg.alt=m.alt;
    if(sweepImg.complete&&sweepImg.naturalWidth>0){
      sweepImg.classList.remove("is-swapping");
      if(window.AtlasWait)window.AtlasWait.end(sweepPlate);
    }
  }else{sweepImg.alt=m.alt}
  $("#tscmT").textContent=m.title;
  $("#tscmSub").textContent=m.sub;
  $$(".tscm-modes button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-tmode")===mode?"true":"false")});
  closeSweepPop();
  buildPins();
  curSt=0;
  /* Softly draw eye toward primary focal point on mode load without bulky footer box */
  if(STATIONS[0]){
    sweepPlate.style.setProperty("--sx",STATIONS[0].x+"%");
    sweepPlate.style.setProperty("--sy",STATIONS[0].y+"%");
  }
  if(typeof varPrefs!=="undefined"){varPrefs.sweeps=mode;if(typeof syncVariantBar==="function")syncVariantBar()}
  if(typeof syncSnakePills==="function")syncSnakePills();
  drawSpectrum(performance.now());
}
function showStation(i,focusTab,openCard){
  curSt=(i+STATIONS.length)%STATIONS.length;var s=STATIONS[curSt];
  var doOpen=(openCard!==false);
  $$(".pin",sweepPlate).forEach(function(p){p.setAttribute("aria-pressed",(doOpen&&+p.getAttribute("data-st")===curSt)?"true":"false")});
  $$(".callout",sweepPlate).forEach(function(c){c.classList.toggle("on",+c.getAttribute("data-co")===curSt)});
  if(doOpen&&sweepPop){
    popOpen=true;
    setSpotCoords(s.x,s.y,true);
    sweepPlate.classList.add("pop-open");
    var prefix=curMode==="armory"?"Bay ":"Point ";
    var ctaLabel=curMode==="vehicle"?"Request Vehicle TSCM":curMode==="residence"?"Request Residential TSCM":curMode==="room"?"Request Corporate TSCM":"Request TSCM";
    sweepPop.innerHTML=
      '<div class="sp-top"><span class="sp-k">'+prefix+(curSt+1)+' of '+STATIONS.length+' · '+esc(s.short)+'</span>'+
        '<span class="sp-ctrls">'+
          '<button type="button" data-sp-step="-1" aria-label="Previous focal point">‹</button>'+
          '<button type="button" data-sp-step="1" aria-label="Next focal point">›</button>'+
          '<button type="button" data-sp-close="1" aria-label="Close focal card">×</button>'+
        '</span></div>'+
      '<h3>'+esc(s.t)+'</h3>'+
      '<div class="sp-tool">'+esc(s.tool)+'</div>'+
      '<p>'+esc(s.d)+'</p>'+
      '<p class="sp-lim">Limit: '+esc(s.lim)+'</p>'+
      '<div class="sp-acts"><button type="button" class="u-btn-pri" data-go="retain" data-obj="tscm">'+ctaLabel+'</button><button type="button" class="u-btn-sec" data-read="sp-tscm">Sample ↗</button></div>';
    /* Smart pin-anchored placement: keep focal subject inside spotlight clear & inside viewport bounds! */
    var openLeft=(s.x>54);
    if(openLeft){
      sweepPop.style.left="auto";
      sweepPop.style.right=Math.max(2.5,Math.min(62,(100-s.x)+4.2)).toFixed(1)+"%";
    }else{
      sweepPop.style.right="auto";
      sweepPop.style.left=Math.max(2.5,Math.min(62,s.x+4.2)).toFixed(1)+"%";
    }
    var topPct=Math.max(30,Math.min(58,s.y-14));
    sweepPop.style.top=topPct.toFixed(1)+"%";
    sweepPop.hidden=false;
    if(focusTab){var cb=$("[data-sp-close]",sweepPop);cb&&cb.focus({preventScroll:true})}
  }
  drawSpectrum(performance.now());
}
buildPins();
$(".tscm-modes").addEventListener("click",function(e){var b=e.target.closest("[data-tmode]");if(b)setTscmMode(b.getAttribute("data-tmode"))});
sweepPlate.addEventListener("click",function(e){
  if(e.target.closest("#sweepPop")){
    var stp=e.target.closest("[data-sp-step]");
    if(stp){showStation(curSt+(+stp.getAttribute("data-sp-step")),false,true);return}
    if(e.target.closest("[data-sp-close]")){closeSweepPop();return}
    return;
  }
  var p=e.target.closest(".pin");
  if(p){
    var idx=+p.getAttribute("data-st");
    if(popOpen&&idx===curSt){closeSweepPop()}else{showStation(idx,false,true)}
    return;
  }
  if(popOpen)closeSweepPop();
});
sweepPlate.addEventListener("mouseover",function(e){
  var p=e.target.closest(".pin");
  if(p){
    var i=+p.getAttribute("data-st"),s=STATIONS[i];
    if(s&&!popOpen)setSpotCoords(s.x,s.y,true);
    $$(".callout",sweepPlate).forEach(function(c){c.classList.toggle("is-hover",+c.getAttribute("data-co")===i)});
  }
});
sweepPlate.addEventListener("mouseout",function(e){
  if(e.target.closest(".pin")){
    if(!popOpen)setSpotCoords(50,50,false);
    $$(".callout",sweepPlate).forEach(function(c){c.classList.remove("is-hover")});
  }
});

var cv=$("#spectrum"),ctx=cv.getContext("2d"),specRaf=0,specLast=0;
var noise=[];for(var q=0;q<160;q++)noise.push(Math.random());
function drawSpectrum(t){
  var w=cv.width,h=cv.height,s=STATIONS[curSt];
  ctx.clearRect(0,0,w,h);
  var isPent=root.getAttribute("data-stone")==="pentelic";
  ctx.strokeStyle=isPent?"rgba(207,175,117,.16)":"rgba(120,175,232,.18)";ctx.lineWidth=1;
  for(var gx=0;gx<=6;gx++){var x=Math.round(gx*w/6)+.5;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}
  for(var gy=0;gy<=3;gy++){var y=Math.round(gy*h/3)+.5;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
  var still=reduced(),ph=still?0:t/900;
  ctx.beginPath();
  for(var i=0;i<noise.length;i++){
    var f=i/(noise.length-1),v=.1+.08*noise[i]+(still?0:.04*Math.sin(ph*3+i*1.7));
    s.peaks.forEach(function(p){var d=(f-p[0])/.022;v+=p[1]*Math.exp(-d*d)*(still?1:.9+.1*Math.sin(ph+p[0]*9))});
    var X=f*w,Y=h-v*h*.92;if(i===0)ctx.moveTo(X,Y);else ctx.lineTo(X,Y);
  }
  ctx.strokeStyle=isPent?"rgba(222,182,108,.94)":"rgba(104,196,255,.92)";ctx.lineWidth=2;ctx.stroke();
  ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fillStyle=isPent?"rgba(207,164,84,.16)":"rgba(0,140,255,.12)";ctx.fill();
  s.peaks.forEach(function(p){var X=p[0]*w;ctx.fillStyle=isPent?"rgba(245,232,202,.92)":"rgba(236,244,252,.9)";ctx.fillRect(X-1,4,2,8)});
}
function specLoop(t){
  specRaf=0;
  if(!specActive()||reduced())return;
  if(t-specLast>80){specLast=t;drawSpectrum(t)}
  specRaf=requestAnimationFrame(specLoop);
}
var specVisible=false;
function specActive(){return desk()?(Math.round(A.c.v)===8&&A.asc.v<.5):specVisible}
function specKick(){if(!specRaf&&specActive()&&!reduced())specRaf=requestAnimationFrame(specLoop)}
if("IntersectionObserver" in window){new IntersectionObserver(function(en){specVisible=en[0].isIntersecting;specKick()}).observe($(".spec"))}

/* ---------------------------------------------------------------------
   Attorney Resources
--------------------------------------------------------------------- */
var objsEl=$("#objs"),packetEl=$("#packet"),s8El=$("#s8"),docPreviewEl=$("#docPreview");
var curBundleIdx=0,bundleChecks={},ocrState=null,previewTab=0;
function getChecks(i){
  var len=BUNDLES[i].items.length;
  if(!bundleChecks[i]||bundleChecks[i].length!==len){
    bundleChecks[i]=BUNDLES[i].items.map(function(){return true}); /* default: EVERYTHING selected! */
  }
  return bundleChecks[i];
}
var BUNDLE_GROUPS=[
  {label:"Appointment & Engagement",meta:"01–03",ids:[0,1,2]},
  {label:"Evidence & Testimony",meta:"04–06",ids:[3,4,5]},
  {label:"Targeted Draft",meta:"07",ids:[6]}
];
objsEl.innerHTML=BUNDLE_GROUPS.map(function(grp){
  var rows=grp.ids.map(function(i){
    var b=BUNDLES[i];
    if(!b)return "";
    return '<li data-b-row="'+i+'"><button type="button" class="ed-row-btn" aria-pressed="'+(i===0)+'" data-b="'+i+'"><span class="ed-ic n">0'+(i+1)+'</span><span class="ed-row-txt"><b>'+esc(b.t)+'</b><small>'+b.items.length+' items in bundle</small></span><span class="ed-arr" aria-hidden="true">→</span></button></li>';
  }).join("");
  return '<li class="objs-grp-hd" aria-hidden="true"><span>'+esc(grp.label)+'</span><i>'+esc(grp.meta)+'</i></li>'+rows;
}).join("");
function showBundle(i){
  curBundleIdx=i;
  $$("button",objsEl).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-b")==String(i)?"true":"false")});
  if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
  var b=BUNDLES[i],chk=getChecks(i);
  var selCount=chk.filter(Boolean).length;
  packetEl.innerHTML=
    '<div class="pk-h"><span>Candidate Packet · '+esc(b.t)+'</span>'+
      '<span class="pk-meta"><b>'+selCount+' of '+b.items.length+' selected</b> · '+
        '<button type="button" class="pk-mini" data-pk-all="1">All</button> / '+
        '<button type="button" class="pk-mini" data-pk-all="0">None</button>'+
      '</span>'+
    '</div>'+
    '<ul class="pk-list">'+b.items.map(function(x,idx){
      var on=!!chk[idx];
      return '<li><label class="pk-chk'+(on?"":" is-off")+'"><input type="checkbox" data-pk-idx="'+idx+'"'+(on?" checked":"")+'><span>'+esc(x)+'</span></label></li>';
    }).join("")+'</ul>'+
    '<div class="pk-acts">'+
      '<button class="pk-btn" type="button" data-go="retain" data-obj="counsel">Request Selected ('+selCount+')</button>'+
      '<button class="pk-btn is-ed-sec" type="button" id="pkPreviewBtn">'+(s8El&&s8El.classList.contains("has-preview")?"Hide Preview":"Show Preview")+'</button>'+
      '<span>Drafts are optional starting templates — edit as little or as much as you like before export or filing.</span>'+
    '</div>';
  if(typeof renderOcrFieldsForBundle==="function")renderOcrFieldsForBundle();
  if(s8El&&s8El.classList.contains("has-preview"))renderDocPreview();
}
packetEl.addEventListener("change",function(e){
  var cb=e.target.closest("input[data-pk-idx]");
  if(!cb)return;
  var chk=getChecks(curBundleIdx);
  chk[+cb.getAttribute("data-pk-idx")]=!!cb.checked;
  showBundle(curBundleIdx);
});
packetEl.addEventListener("click",function(e){
  var all=e.target.closest("[data-pk-all]");
  if(all){
    var v=all.getAttribute("data-pk-all")==="1";
    bundleChecks[curBundleIdx]=BUNDLES[curBundleIdx].items.map(function(){return v});
    showBundle(curBundleIdx);return;
  }
  if(e.target.closest("#pkPreviewBtn")){
    if(s8El.classList.contains("has-preview")){
      s8El.classList.remove("has-preview");showBundle(curBundleIdx);
    }else{
      if(!ocrState)ocrState={label:"Blank draft template",sourceBadge:"Blank template",reviewed:true,modeNote:"No document uploaded yet — drop a file above or click Try Fictional Demo to prefill.",fields:{attorney:(briefState&&briefState.attorney)||"",court:"",caseNo:"",docDate:"",trialDate:""},rawText:"",imgUrl:null};
      previewTab=0;s8El.classList.add("has-preview");renderDocPreview();showBundle(curBundleIdx);
    }
  }
});
showBundle(0);
objsEl.addEventListener("click",function(e){var b=e.target.closest("button[data-b]");if(b){previewTab=0;showBundle(+b.getAttribute("data-b"))}});
function renderDocPreview(){
  if(!docPreviewEl||!ocrState)return;
  var b=BUNDLES[curBundleIdx],chk=getChecks(curBundleIdx);
  var selItems=b.items.filter(function(_,idx){return !!chk[idx]});
  var hasSource=!!(ocrState.rawText||ocrState.imgUrl);
  var totalTabs=selItems.length+(hasSource?1:0);
  if(previewTab>=totalTabs)previewTab=0;
  var f=ocrState.fields||{court:"",caseNo:"",docDate:"",trialDate:""};
  var prov=ocrState.provenance||{};
  var conf=ocrState.conflict||null;
  var hasUnresolved=!!(conf&&!conf.resolved);
  var briefBanner="";
  if(typeof briefState!=="undefined"&&briefState&&(briefState.track||briefState.scopes.length||briefState.timing)){
    var bParts=[];
    if(briefState.track==="appointed")bParts.push("Funding: Court-Appointed");
    else if(briefState.track==="retained")bParts.push("Funding: Privately Retained");
    if(briefState.scopes.length)bParts.push("Scope: "+briefState.scopes.join(", "));
    if(briefState.timing)bParts.push("Timing: "+briefState.timing);
    if(bParts.length)briefBanner='<div class="dp-brief-strip">'+esc(bParts.join(" · "))+'</div>';
  }
  function hl(val,ph){return val?'<span class="dp-hl">'+esc(val)+'</span>':'<span class="dp-hl is-empty">['+esc(ph)+' — enter or confirm]</span>'}
  var tabHtml=selItems.map(function(name,idx){
    var shortN=name.length>22?name.slice(0,20)+"…":name;
    return '<button type="button" role="tab" data-dpt="'+idx+'" aria-selected="'+(previewTab===idx)+'">'+esc(shortN)+'</button>';
  }).join("")+(hasSource?'<button type="button" role="tab" data-dpt="'+selItems.length+'" aria-selected="'+(previewTab===selItems.length)+'">Source Text</button>':"");
  var bodyHtml="";
  if(hasSource&&previewTab===selItems.length){
    bodyHtml='<h4>Local Source Preview · RAM Only</h4>'+
      '<p style="text-align:center;font-family:var(--sans);font-size:10.5px;color:#5a564f">Held strictly in browser memory. Revoked when you click Wipe Memory.</p>'+
      (ocrState.imgUrl?'<img class="dp-src-img" src="'+ocrState.imgUrl+'" alt="Local uploaded image preview">':'<pre class="dp-src-pre">'+esc(ocrState.rawText.slice(0,2400))+'</pre>');
  }else if(selItems.length===0){
    bodyHtml='<p style="text-align:center;padding:40px 12px;color:#5a564f;font-family:var(--sans)">Check one or more items in the Candidate Packet on the left to preview the draft.</p>';
  }else{
    var docName=selItems[previewTab];
    var warnHtml=hasUnresolved?'<div class="dp-warn">Action required before export: conflicting Cause No. detected across pages ('+esc(conf.options[0].val)+' vs. '+esc(conf.options[1].val)+'). Select the verified value on the left.</div>':"";
    bodyHtml=
      warnHtml+
      '<div class="dp-court">'+hl(f.court,"COURT / JURISDICTION")+'</div>'+briefBanner+
      '<div class="dp-cap">'+
        '<div><strong>IN RE / MATTER CAPTION</strong><br>Counsel: '+((f.attorney||(briefState&&briefState.attorney))?'<span class="dp-hl">'+esc(f.attorney||briefState.attorney)+'</span>':'<span class="dp-hl is-empty">[Confirm filing attorney]</span>')+'<br>Outcome: '+esc(b.t)+'</div>'+
        '<div class="dp-case"><strong>Docket / Case No.</strong><br>'+hl(f.caseNo,"CASE NO.")+'<br><strong>Filing Date:</strong> '+hl(f.docDate,"YYYY-MM-DD AD")+'<br><strong>Trial Setting:</strong> '+hl(f.trialDate,"MISSING — NOT INVENTED")+'</div>'+
      '</div>'+
      '<h4>DRAFT (NOT FILED) · '+esc(docName)+'</h4>'+
      '<p>COMES NOW counsel of record, requesting independent technical forensic assistance from <strong>Atlas Forensics</strong> in connection with '+hl(f.caseNo,"CASE NO.")+'. This template is a starting draft adapted from prior matters — not a court-approved form and not a guarantee of funding. Highlighted or blank fields require counsel verification prior to signing or filing.</p>'+
      '<p><strong>Included in this packet ('+selItems.length+' of '+b.items.length+' checked):</strong></p>'+
      '<ul>'+selItems.map(function(nm){return '<li>'+esc(nm)+(nm===docName?' <strong>(viewing)</strong>':'')+'</li>'}).join("")+'</ul>'+
      '<p><strong>Extraction &amp; Provenance:</strong> '+esc(ocrState.sourceBadge||"Manual entry")+(prov.caseNo?' · Cause No. source: '+esc(prov.caseNo):'')+'</p>'+
      '<p><strong>Method &amp; Scope Notice:</strong> Written procedures reference published guidance (SWGDE; NIST CFTT). Atlas Forensics outputs are documented observations subject to examiner review and counsel’s independent legal judgment.</p>'+
      '<p style="margin-top:16px;border-top:1px solid #cbc5ba;padding-top:8px;font-family:var(--sans);font-size:10.5px;color:#5a564f">Respectfully submitted, ____________________________ &nbsp;·&nbsp; Date: '+hl(f.docDate,"CONFIRM DATE")+'</p>';
  }
  docPreviewEl.innerHTML=
    '<div class="dp-bar"><span class="dp-tag">Local Draft · '+esc(ocrState.label||ocrState.name||"Draft")+'</span><span style="display:inline-flex;gap:6px;align-items:center"><button type="button" class="dp-export-btn" id="dpExport" title="Save draft packet locally to your own computer — never filed or uploaded">Export Draft (.html)</button><button type="button" id="dpWipe" title="Clear local preview and fields from memory">✕ Wipe</button><button type="button" id="dpClose">Close ✕</button></span></div>'+
    '<div class="dp-tabs" role="tablist">'+tabHtml+'</div>'+
    '<div class="dp-sheet">'+bodyHtml+'</div>'+
    '<div class="dp-foot"><span>Local saved copy only · never auto-filed · preview draft</span><span>'+selItems.length+' checked</span></div>';
}
function exportLocalDraftHtml(){
  if(!ocrState)return;
  var b=BUNDLES[curBundleIdx],chk=getChecks(curBundleIdx),sel=b.items.filter(function(_,i){return !!chk[i]});
  var f=ocrState.fields||{};
  var out='<!doctype html><html lang="en"><head><meta charset="utf-8"><title>DRAFT Packet - '+esc(b.t)+'</title>'+
    '<style>body{font-family:Georgia,serif;max-width:760px;margin:40px auto;padding:0 20px;color:#111;line-height:1.55}.warn{border:2px solid #900;background:#fff4f4;padding:10px 14px;font-family:system-ui,sans-serif;font-size:12px;margin-bottom:20px}h1,h2{font-family:system-ui,sans-serif}.meta{display:flex;justify-content:space-between;border-top:1px solid #444;border-bottom:1px solid #444;padding:10px 0;margin:16px 0;font-size:14px}</style></head><body>'+
    '<div class="warn"><strong>DRAFT — NOT FILED · COUNSEL REVIEW REQUIRED.</strong> Local user-saved copy exported in browser memory. Never auto-filed or transmitted by Atlas Forensics. Verify every field before signing.</div>'+
    '<h1>'+esc(b.t)+'</h1>'+
    '<div class="meta"><div><strong>Court:</strong> '+esc(f.court||"[CONFIRM COURT]")+'<br><strong>Filing Counsel:</strong> [CONFIRM COUNSEL]</div>'+
    '<div><strong>Cause / Docket No.:</strong> '+esc(f.caseNo||"[CONFIRM CAUSE NO.]")+'<br><strong>Filing Date:</strong> '+esc(f.docDate||"[CONFIRM DATE]")+'<br><strong>Trial Setting:</strong> '+esc(f.trialDate||"[MISSING — ENTER MANUALLY]")+'</div></div>'+
    '<h2>Selected Packet Documents ('+sel.length+')</h2><ul>'+sel.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>'+
    '<p><strong>Extraction status:</strong> '+esc(ocrState.sourceBadge||"Manual entry")+'</p>'+
    '<p style="font-size:12px;color:#444;margin-top:28px">Template adapted from prior matters; not a court-approved form and no guarantee of funding. Atlas Forensics · Est. 2027 AD.</p></body></html>';
  try{
    var blob=new Blob([out],{type:"text/html;charset=utf-8"});
    var u=URL.createObjectURL(blob);
    var a=doc.createElement("a");a.href=u;a.download="atlas-draft-packet.html";doc.body.appendChild(a);a.click();doc.body.removeChild(a);
    setTimeout(function(){try{URL.revokeObjectURL(u)}catch(e){}},1500);
    toast("Saved local draft copy (atlas-draft-packet.html). Nothing was uploaded or filed.");
  }catch(err){toast("Local export blocked in this viewer; print preview remains available.")}
}
if(docPreviewEl){
  docPreviewEl.addEventListener("click",function(e){
    var tb=e.target.closest("[data-dpt]");if(tb){previewTab=+tb.getAttribute("data-dpt");renderDocPreview();return}
    if(e.target.closest("#dpExport")){exportLocalDraftHtml();return}
    if(e.target.closest("#dpClose")){s8El.classList.remove("has-preview");showBundle(curBundleIdx);return}
    if(e.target.closest("#dpWipe")){wipeOcrState()}
  });
}
function wipeOcrState(){
  if(ocrState&&ocrState.imgUrl){try{URL.revokeObjectURL(ocrState.imgUrl)}catch(e){}}
  ocrState=null;previewTab=0;
  if(ocrOut){ocrOut.innerHTML="";ocrOut.className="ocr-out"}
  if(ocrInput)ocrInput.value="";
  if(s8El)s8El.classList.remove("has-preview");
  if(docPreviewEl)docPreviewEl.innerHTML="";
  var wt=$("#ocrWipeTop");if(wt)wt.disabled=true;
  showBundle(curBundleIdx);
}
/* Redacted samples drawer (also linked per-service directly on Stops 1–5 & 7) */
function openSamplesDrawer(opener){
  var cards=Object.keys(SPECIMENS).map(function(k){
    var s=SPECIMENS[k];
    return '<button type="button" data-read="'+k+'" style="display:flex;flex-direction:column;gap:4px;text-align:left;padding:14px 16px;border:1px solid #c9c4bb;background:#f4f2ee;border-radius:2px;cursor:pointer">'+
      '<span style="font:700 10.5px/1.2 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:#6a5a3c">'+esc(s.k)+'</span>'+
      '<strong style="font:700 16px/1.25 var(--sans);color:#1b1c1e">'+esc(s.t)+'</strong>'+
      '<span style="font:400 13.5px/1.38 var(--serif);color:#4a4945">'+esc(s.d)+'</span>'+
    '</button>';
  }).join("");
  openSheet($("#folio"),opener,
    '<div class="docpage"><div class="r-tools"><button type="button" data-close>Close</button></div>'+
    '<div class="k2">Exhibition · Redacted Work Product</div>'+
    '<h2 id="folT" style="margin:6px 0 8px;font-size:28px">See the work before you retain it.</h2>'+
    '<p style="color:#4a4945;margin:0 0 18px">Four synthetic specimens — also embedded directly on each corresponding Service page. Black bars mark withheld material; hover or focus one for its basis.</p>'+
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px">'+cards+'</div>'+
    '<p style="margin-top:16px;font-size:12.5px;color:#5a5853">Synthetic specimens. No real matter, person or client is depicted.</p></div>'
  );
}
var openSamplesBtn=$("#openSamplesBtn");
if(openSamplesBtn)openSamplesBtn.addEventListener("click",function(){openSamplesDrawer(openSamplesBtn)});

/* Local browser-only drag-and-drop Document & OCR Prefill (zero upload, zero persistence, zero external scripts) */
var ocrDrop=$("#ocrDrop"),ocrInput=$("#ocrInput"),ocrOut=$("#ocrOut");
function extractLocalFields(text){
  var mCase=text.match(/\b(?:Case|Cause|Docket|No\.?)\s*(?:No\.?|#|:)?\s*([A-Z0-9]{1,6}[-:][A-Z0-9-]{2,18})\b/i);
  var mCourt=text.match(/(?:IN THE\s+|SUPERIOR|DISTRICT|CIRCUIT|COUNTY|MUNICIPAL)[^\r\n]{4,64}/i);
  var mDate=text.match(/\b(?:\d{4}-\d{2}-\d{2}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2},?\s+\d{4})\b/i);
  return {
    court:mCourt?mCourt[0].trim():"",
    caseNo:mCase?mCase[1].trim():"",
    docDate:mDate?mDate[0].trim():""
  };
}
var BUNDLE_OCR_FIELDS={
  0:["attorney","court","caseNo","docDate","trialDate"],
  1:["attorney","court","caseNo","docDate","trialDate"],
  2:["attorney","caseNo","docDate"],
  3:["attorney","court","caseNo","docDate"],
  4:["attorney","court","caseNo","trialDate"],
  5:["attorney","court","caseNo","trialDate"],
  6:["attorney","court","caseNo","docDate","trialDate"]
};
var OCR_FIELD_META={
  attorney:{lbl:"Filing Attorney",ph:"Enter or confirm counsel",emptyTag:"missing"},
  court:{lbl:"Court / Venue",ph:"Enter or confirm",emptyTag:"missing"},
  caseNo:{lbl:"Cause / Docket No.",ph:"Enter or confirm",emptyTag:"missing"},
  docDate:{lbl:"Filing Date",ph:"YYYY-MM-DD",emptyTag:"missing"},
  trialDate:{lbl:"Trial Setting Date",ph:"Not found — never invented",emptyTag:"missing · left blank"}
};
var BUNDLE_SUGGESTED_FILES={
  0:"Helpful files to drop in from discovery: indictment or charging instrument, appointment order, scheduling order, or discovery cover sheet.",
  1:"Helpful files to drop in from discovery: prior funding order, supplemental discovery transmittal log, exhibit list, or revised scheduling order.",
  2:"Helpful files to drop in: notice of appearance, complaint or petition header, or internal matter intake memo.",
  3:"Helpful files to drop in from discovery: property-room voucher/inventory, search-warrant return, or prior chain-of-custody receipt.",
  4:"Helpful files to drop in from discovery: docket control / trial scheduling order, caption page, or expert-disclosure deadline notice.",
  5:"Helpful files to drop in from discovery: opposing report cover sheet, reliability hearing notice, or motion-deadline order.",
  6:"Helpful files to drop in: any court order, caption page, or discovery cover sheet with court, cause number, and dates."
};
function ensureOcrState(){
  if(!ocrState){
    ocrState={label:"Packet Fields",sourceBadge:"Local memory",badgeCls:"is-manual",provenance:{},conflict:null,seen:{},reviewed:true,modeNote:"Zero upload, storage, or logging.",fields:{attorney:(briefState&&briefState.attorney)||"",court:"",caseNo:"",docDate:"",trialDate:""},rawText:"",imgUrl:null};
  }
  if(!ocrState.seen)ocrState.seen={};
  return ocrState;
}
function syncPacketGenButtons(){/* Non-blocking: counsel may print, preview, and take drafts anytime without forced gates */}
function renderOcrFieldsForBundle(){
  if(!ocrOut)return;
  ensureOcrState();
  var keys=BUNDLE_OCR_FIELDS[curBundleIdx]||["attorney","court","caseNo","docDate","trialDate"];
  var bTitle=(BUNDLES[curBundleIdx]&&BUNDLES[curBundleIdx].t)||"Selected Packet";
  var fields=ocrState.fields||{},prov=ocrState.provenance||{},conf=ocrState.conflict||null,seen=ocrState.seen||{};
  if(!fields.attorney&&briefState&&briefState.attorney){
    fields.attorney=briefState.attorney;
    if(!prov.attorney)prov.attorney="Reused from Step 3";
  }
  var sfEl=$("#ocrSuggFiles");
  if(sfEl)sfEl.textContent=BUNDLE_SUGGESTED_FILES[curBundleIdx]||BUNDLE_SUGGESTED_FILES[6];
  var anyVal=keys.some(function(k){return !!(fields[k]&&String(fields[k]).trim())});
  var hasDoc=!!(anyVal||ocrState.rawText||ocrState.imgUrl||ocrState.sourceBadge!=="Local memory");
  var confRelevant=!!(conf&&keys.indexOf(conf.field)>=0);
  var confHtml="";
  if(confRelevant){
    confHtml='<div class="ocr-conflict'+(conf.resolved?" is-resolved":"")+'" id="ocrConfBox">'+
      '<strong>'+(conf.resolved?"Selected value (optional check): ":"Two values detected (optional pick): ")+'</strong>'+esc(conf.prompt)+
      '<div class="ocr-conf-btns">'+conf.options.map(function(op,idx){
        return '<button type="button" data-conf-pick="'+idx+'" aria-pressed="'+(conf.resolved&&conf.chosen===op.val?"true":"false")+'">'+esc(op.val)+' <span style="opacity:.74">('+esc(op.src)+')</span></button>';
      }).join("")+'</div></div>';
  }
  var fieldsHtml=keys.map(function(k){
    var m=OCR_FIELD_META[k]||{lbl:k,ph:"Optional — leave blank or enter value",emptyTag:""};
    var val=fields[k]||"";
    var src=prov[k]||"";
    var isOcr=!!(val&&src&&src.indexOf("Step 3")<0);
    var needsLook=!seen[k];
    var badge=(confRelevant&&conf.field===k&&!conf.resolved)?"2 values found":(isOcr?"OCR pre-filled":(val&&src?"reused":(needsLook?"review":"")));
    return '<label class="ed-pf-row'+(needsLook?' is-needs-look':' is-seen')+(isOcr?' is-ocr-fill':'')+'" data-pf-key="'+k+'">'+
      '<span class="ed-pf-top"><b>'+esc(m.lbl)+'</b>'+(badge?'<i>'+esc(badge)+'</i>':'')+'</span>'+
      '<input type="text" data-ocr-f="'+k+'" value="'+esc(val)+'" placeholder="'+esc(m.ph)+'" autocomplete="off">'+
      (src?'<small>'+esc(src)+'</small>':'')+
    '</label>';
  }).join("");
  ocrOut.className="ocr-out is-on is-ed-fields";
  ocrOut.innerHTML=
    '<div class="ed-pf-hd">'+
      '<div><span class="ed-pf-k">Fields · '+esc(bTitle)+'</span><p>Highlighted rows haven’t been checked yet — hover, Tab through, or edit anytime. Nothing blocks preview or printing.</p></div>'+
      (hasDoc?'<button type="button" class="ed-pf-clr" id="ocrClear">Clear All</button>':'')+
    '</div>'+
    confHtml+
    '<div class="ed-pf-stack">'+fieldsHtml+'</div>';
  $$(".ed-pf-row[data-pf-key]",ocrOut).forEach(function(row){
    var rk=row.getAttribute("data-pf-key");
    var markSeen=function(){
      if(!ocrState||ocrState.seen[rk])return;
      ocrState.seen[rk]=true;
      row.classList.remove("is-needs-look");
      row.classList.add("is-seen");
    };
    row.addEventListener("pointerenter",markSeen,{once:true});
    row.addEventListener("focusin",markSeen,{once:true});
  });
  $$("input[data-ocr-f]",ocrOut).forEach(function(inp){
    inp.addEventListener("input",function(){
      ensureOcrState();
      var k=inp.getAttribute("data-ocr-f");
      ocrState.fields[k]=inp.value;
      ocrState.seen[k]=true;
      var rw=inp.closest(".ed-pf-row");
      if(rw){rw.classList.remove("is-needs-look");rw.classList.add("is-seen")}
      if(k==="attorney"&&briefState)briefState.attorney=inp.value.trim();
      if(ocrState.conflict&&ocrState.conflict.field===k&&inp.value.trim()){
        ocrState.conflict.resolved=true;ocrState.conflict.chosen=inp.value.trim();
        var cb=$("#ocrConfBox");if(cb)cb.classList.add("is-resolved");
      }
      renderDocPreview();
    });
  });
  $$("[data-conf-pick]",ocrOut).forEach(function(btn){
    btn.addEventListener("click",function(){
      if(!ocrState||!ocrState.conflict)return;
      var op=ocrState.conflict.options[+btn.getAttribute("data-conf-pick")];if(!op)return;
      ocrState.fields[ocrState.conflict.field]=op.val;
      ocrState.provenance[ocrState.conflict.field]=op.src;
      ocrState.seen[ocrState.conflict.field]=true;
      ocrState.conflict.resolved=true;ocrState.conflict.chosen=op.val;
      renderOcrFieldsForBundle();
      renderDocPreview();
    });
  });
  var clr=$("#ocrClear",ocrOut);
  if(clr)clr.addEventListener("click",function(){
    if(briefState)briefState.attorney="";
    wipeOcrState();
    ensureOcrState();
    renderOcrFieldsForBundle();
    renderDocPreview();
  });
}
function renderOcrResult(label,modeNote,fields,rawText,imgUrl,meta){
  if(ocrState&&ocrState.imgUrl&&ocrState.imgUrl!==imgUrl){try{URL.revokeObjectURL(ocrState.imgUrl)}catch(e){}}
  meta=meta||{};
  var prov=Object.assign({},meta.provenance||{});
  var attVal=fields.attorney||(briefState&&briefState.attorney)||"";
  if(attVal&&!prov.attorney)prov.attorney=(briefState&&briefState.attorney===attVal)?"Reused from Step 3":"Matched in local document";
  var badgeCls=meta.badgeCls||"is-manual";
  var sourceBadge=meta.sourceBadge||"Local OCR";
  var conf=meta.conflict?{field:meta.conflict.field,prompt:meta.conflict.prompt,options:meta.conflict.options,resolved:!!meta.conflict.resolved,chosen:meta.conflict.chosen||""}:null;
  ocrState={label:label,modeNote:modeNote,badgeCls:badgeCls,sourceBadge:sourceBadge,provenance:prov,conflict:conf,reviewed:true,fields:{attorney:attVal,court:fields.court||"",caseNo:fields.caseNo||"",docDate:fields.docDate||"",trialDate:fields.trialDate||""},rawText:rawText||"",imgUrl:imgUrl||null};
  var wt=$("#ocrWipeTop");if(wt)wt.disabled=false;
  previewTab=0;
  if(s8El)s8El.classList.add("has-preview");
  showBundle(curBundleIdx);
  renderDocPreview();
}
function runFictionalPacketDemo(){
  var sample=
    "=== PAGE 1 · NATIVE TEXT LAYER (SYNTHETIC INDICTMENT COVER) ===\n"+
    "IN THE 292ND JUDICIAL DISTRICT COURT, DALLAS COUNTY, TEXAS\n"+
    "STATE OF TEXAS v. MARCUS HOLLOWAY (Fictional Matter)\n"+
    "Cause No. F-2027-04182\n"+
    "Filed: 2027-03-14\n"+
    "Request: Motion & Proposed Order to Appoint and Fund Independent Digital Forensic Examiner.\n\n"+
    "=== PAGE 3 · EXHIBIT COVER SHEET (INTENTIONAL DEMO CONFLICT) ===\n"+
    "Transposition typo in exhibit header: Cause No. F-2027-04128 (transposed digits).\n"+
    "Note: Trial setting date is NOT listed in this filing — left blank intentionally.\n\n"+
    "[Synthetic demonstration fixture — no real case, court filing, or person.]";
  renderOcrResult(
    "State v. Holloway (fictional demo)",
    "Verified native text read from built-in fictional fixture. One conflict (Cause No.) and one missing field (Trial Setting) are staged for manual counsel review.",
    {court:"292nd Judicial District Court, Dallas County, Texas",caseNo:"F-2027-04182",docDate:"2027-03-14",trialDate:""},
    sample,null,
    {
      badgeCls:"is-native",
      sourceBadge:"Verified native text",
      provenance:{
        court:'Page 1 · "IN THE 292ND JUDICIAL DISTRICT COURT..."',
        caseNo:'Page 1: F-2027-04182 vs. Page 3: F-2027-04128',
        docDate:'Page 1 · "Filed: 2027-03-14"',
        trialDate:'Not present in document — enter manually'
      },
      conflict:{
        field:"caseNo",
        prompt:"Indictment header and Exhibit cover disagree on Cause No. Choose which verified value to insert:",
        options:[
          {val:"F-2027-04182",src:"Page 1 · Indictment header"},
          {val:"F-2027-04128",src:"Page 3 · Exhibit cover sheet"}
        ],
        resolved:false
      }
    }
  );
}
function handleLocalFile(file){
  if(!file)return;
  var name=(file.name||"document").toLowerCase();
  var sizeKb=Math.max(1,Math.round(file.size/1024));
  if(/\.(txt|md|csv|json|rtf)$/i.test(name)){
    if(window.AtlasWait&&ocrDrop)window.AtlasWait.begin(ocrDrop,"Reading local text in browser memory…");
    var fr=new FileReader();
    fr.onload=function(){
      if(window.AtlasWait&&ocrDrop)window.AtlasWait.end(ocrDrop);
      var txt=String(fr.result||"").slice(0,250000);
      renderOcrResult("Local text parsed ("+sizeKb+" KB)","Read from plain native text bytes in browser memory. Confirm every extracted value.",extractLocalFields(txt),txt,null,{badgeCls:"is-native",sourceBadge:"Verified native text"});
    };
    fr.onerror=function(){
      if(window.AtlasWait&&ocrDrop)window.AtlasWait.error(ocrDrop,"Could not read that local text file. Enter fields manually or choose another file.");
    };
    fr.readAsText(file);
  }else if(/\.pdf$/i.test(name)){
    if(window.AtlasWait&&ocrDrop)window.AtlasWait.begin(ocrDrop,"Inspecting local PDF text layer…");
    var pfr=new FileReader();
    pfr.onload=function(){
      if(window.AtlasWait&&ocrDrop)window.AtlasWait.end(ocrDrop);
      var bytes=new Uint8Array(pfr.result||new ArrayBuffer(0));
      var raw="",lim=Math.min(bytes.length,400000);
      for(var i=0;i<lim;i++){var ch=bytes[i];raw+=(ch>=32&&ch<=126)||ch===10||ch===13?String.fromCharCode(ch):" "}
      var fields=extractLocalFields(raw);
      var any=fields.court||fields.caseNo||fields.docDate;
      renderOcrResult("Local PDF inspected ("+sizeKb+" KB)",
        any?"Read uncompressed native PDF text layer locally. Image-only scanned pages require unverified offline OCR (W7)."
           :"Scanned or compressed PDF — no native text layer extracted. Offline WASM OCR ships in W7; fields left blank for manual entry.",
        fields,raw.replace(/\s{3,}/g,"\n").slice(0,2400),null,
        {badgeCls:any?"is-native":"is-unverified",sourceBadge:any?"Verified native text":"Unverified OCR pending"});
    };
    pfr.onerror=function(){
      if(window.AtlasWait&&ocrDrop)window.AtlasWait.error(ocrDrop,"Could not read that local PDF. Nothing was uploaded; enter details manually instead.");
    };
    pfr.readAsArrayBuffer(file);
  }else if(/\.(png|jpg|jpeg|webp|gif)$/i.test(name)){
    var objUrl=URL.createObjectURL(file);
    renderOcrResult("Local image held in RAM ("+sizeKb+" KB)","Image requires offline OCR (ships in W7 — no cloud OCR). Fields left blank for manual entry.",{court:"",caseNo:"",docDate:"",trialDate:""},"",objUrl,{badgeCls:"is-unverified",sourceBadge:"Unverified OCR · image"});
  }else{
    renderOcrResult("Unsupported format ("+sizeKb+" KB)","Unsupported binary format — fields are never invented. Enter details manually to build a local draft.",{court:"",caseNo:"",docDate:"",trialDate:""},"",null,{badgeCls:"is-manual",sourceBadge:"Unsupported · manual fallback"});
  }
}
if(ocrDrop&&ocrInput){
  $("#ocrPick").addEventListener("click",function(){ocrInput.click()});
  $("#ocrDemo").addEventListener("click",runFictionalPacketDemo);
  var wtBtn=$("#ocrWipeTop");
  if(wtBtn)wtBtn.addEventListener("click",function(){wipeOcrState();toast("Local document memory wiped.")});
  ocrInput.addEventListener("change",function(){if(ocrInput.files&&ocrInput.files[0])handleLocalFile(ocrInput.files[0])});
  ["dragenter","dragover"].forEach(function(ev){ocrDrop.addEventListener(ev,function(e){e.preventDefault();ocrDrop.classList.add("is-drag")})});
  ["dragleave","drop"].forEach(function(ev){ocrDrop.addEventListener(ev,function(e){e.preventDefault();ocrDrop.classList.remove("is-drag")})});
  ocrDrop.addEventListener("drop",function(e){var f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(f)handleLocalFile(f)});
}

/* Journal & Cases UI renderer removed for now per framework scope */

/* ---------------------------------------------------------------------
   Our Team — Founders' Recess niches (sculpted Carrara stone bust at rest ->
   illuminated full-color waist-up portrait fade-in on click/keyboard only!)
--------------------------------------------------------------------- */
var plate=$("#plate");
function applyFounderPortraits(){
  FOUNDERS.forEach(function(f){
    var m=FOUNDER_PORTRAIT_MAP[f.slug];if(!m)return;
    var st=$('.niche-stage[data-f="'+f.slug+'"]',plate);if(!st)return;
    var imgS=$(".fb-stone",st),imgC=$(".fb-color",st);
    if(imgS){imgS.setAttribute("data-lazy-src",m.stone);if(imgS.getAttribute("src"))imgS.src=m.stone}
    if(imgC){
      imgC.setAttribute("data-src",m.color);
      if(imgC.getAttribute("src"))imgC.src=m.color;
      imgC.alt=f.name+" — founder portrait";
    }
  });
}
function ensureFounderColorLoaded(slug){
  var st=$('.niche-stage[data-f="'+slug+'"]',plate);
  var imgC=st&&$(".fb-color",st);
  if(!imgC)return Promise.resolve();
  var ds=imgC.getAttribute("data-src");
  if(ds&&imgC.getAttribute("src")!==ds){
    return new Promise(function(res){
      var done=function(){if(window.AtlasWait)window.AtlasWait.end(st);res()};
      if(window.AtlasWait)window.AtlasWait.begin(st,"Loading portrait…");
      imgC.onload=done;imgC.onerror=done;
      imgC.src=ds;
      if(imgC.complete&&imgC.naturalWidth>0)done();
    });
  }
  return Promise.resolve();
}
function swapFounders16(){
  var tmp=FOUNDER_PORTRAIT_MAP["phillip-jones"];
  FOUNDER_PORTRAIT_MAP["phillip-jones"]=FOUNDER_PORTRAIT_MAP["seth-wechsler"];
  FOUNDER_PORTRAIT_MAP["seth-wechsler"]=tmp;
  applyFounderPortraits();
  if(curFounderSlug&&!$("#dossier").hidden)openDossier(curFounderSlug,openers.get($("#dossier")),true);
  toast("Swapped preview portraits: Phillip = "+FOUNDER_PORTRAIT_MAP["phillip-jones"].code+", Seth = "+FOUNDER_PORTRAIT_MAP["seth-wechsler"].code+" (RAM only).");
}
window.__swapFounders16=swapFounders16;

FOUNDERS.forEach(function(f){
  var m=FOUNDER_PORTRAIT_MAP[f.slug]||{};
  var st=doc.createElement("div");
  st.className="niche-stage";st.setAttribute("data-f",f.slug);
  st.style.cssText="left:"+f.box[0]+"%;top:"+f.box[1]+"%;width:"+f.box[2]+"%;height:"+f.box[3]+"%";
  st.innerHTML=
    '<span class="niche-beam" aria-hidden="true"></span>'+
    '<span class="niche-bust-clip">'+
      '<span class="niche-bust-wrap">'+
        '<img class="fb-stone" data-lazy-src="'+(m.stone||"")+'" alt="" width="672" height="900" decoding="async">'+
        '<img class="fb-color" data-src="'+(m.color||"")+'" alt="'+esc(f.name)+'" width="672" height="900" decoding="async">'+
      '</span>'+
    '</span>'+
    '<span class="niche-plinth" aria-hidden="true"><i></i></span>';
  plate.appendChild(st);

  var b=doc.createElement("button");
  b.type="button";b.className="niche";b.setAttribute("data-f",f.slug);
  b.setAttribute("aria-label","Open "+f.name+"’s portrait and draft founder profile");
  b.setAttribute("aria-controls","dossier");
  b.style.cssText="left:"+f.box[0]+"%;top:"+f.box[1]+"%;width:"+f.box[2]+"%;height:"+f.box[3]+"%";
  plate.appendChild(b);

  var p=doc.createElement("button");
  p.type="button";p.className="niche-plate";p.setAttribute("data-f",f.slug);
  p.setAttribute("aria-label","Open "+f.name+"’s portrait and draft founder profile");
  p.setAttribute("aria-controls","dossier");
  p.textContent=f.name;
  var pq=f.plaque||[f.box[0]+.5,78.6,f.box[2]-1,6.85];
  p.style.cssText="left:"+pq[0]+"%;top:"+pq[1]+"%;width:"+pq[2]+"%;height:"+pq[3]+"%";
  plate.appendChild(p);
  /* Hover illuminates niche & raised stone lettering ONLY — strictly NO color reveal on hover! */
  function pairH(on){b.classList.toggle("is-pair-hover",on);p.classList.toggle("is-pair-hover",on);st.classList.toggle("is-pair-hover",on)}
  b.addEventListener("pointerenter",function(){pairH(true)});
  b.addEventListener("pointerleave",function(){pairH(false)});
  p.addEventListener("pointerenter",function(){pairH(true)});
  p.addEventListener("pointerleave",function(){pairH(false)});
});
$(".m-founders").innerHTML=FOUNDERS.map(function(f){return '<li><button type="button" class="niche-m" data-f="'+f.slug+'">'+esc(f.name)+' <span class="arrow" aria-hidden="true" style="display:inline-block;margin-left:10px;vertical-align:middle"></span></button></li>'}).join("");
syncSnakePills();

/* ---------------------------------------------------------------------
   Camera — asc (0 gallery → 1 Founders' Recess, +Y) and c (stop 0..10, +Z)
   Slow, weighted Steadicam: heavy damping, ±1 stop per gesture.
--------------------------------------------------------------------- */
var A={asc:{v:0,to:0,mode:null},c:{v:0,to:0,mode:null}};
var H=innerHeight,W=innerWidth,ENT=118;
var rig=$("#rig"),stops=$$(".stop"),ent=$("#ent"),bgNave=$("#bgNave"),bgArc=$("#bgArc"),veil=$("#veil"),plaqueT=$("#plaqueT"),stopN=$("#stopN"),footCue=$("#footCue");
var F=1400,D0=400,K=F+D0;
function measure(){
  var sb=0;
  H=innerHeight-sb;W=innerWidth;root.style.setProperty("--H",H+"px");ENT=ent.offsetHeight||118;
  var WH=H-ENT;
  SPR.forEach(function(o){
    if(o.kind==="st"){o.h=WH*1.04;o.w=o.h*(896/1200)}
    else{o.h=WH;o.w=clamp(WH*(373/1325)*.82,110,188)}
    o.el.style.width=o.w.toFixed(1)+"px";o.el.style.height=o.h.toFixed(1)+"px";
  });
}
var easeIO=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
var raf=0,last=0;
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
function tween(p,to,dur){
  if(p.res){var r0=p.res;p.res=null;r0()}
  return new Promise(function(res){
    if(reduced()||dur<=0){p.v=to;p.to=to;p.mode=null;render();res();return}
    p.mode="tw";p.from=p.v;p.to=to;p.t0=performance.now();p.dur=dur;p.res=res;kick();
  });
}
var STEADY=.036; /* per-frame Steadicam interpolation at 60fps */
function follow(p,to){
  if(p.res){var r0=p.res;p.res=null;r0()}
  if(reduced()){p.v=to;p.to=to;p.mode=null;render();return}
  p.mode="fo";p.to=to;kick();
}
var gBase=null,cT=0;
function loop(now){
  var dt=Math.min(.05,(now-last)/1000);last=now;var active=false;
  ["asc","c"].forEach(function(k){
    var p=A[k];
    if(p.mode==="tw"){var t=Math.min(1,(now-p.t0)/p.dur);p.v=p.from+(p.to-p.from)*easeIO(t);
      if(t>=1){p.v=p.to;p.mode=null;if(p.res){var r=p.res;p.res=null;r()}}else active=true}
    else if(p.mode==="fo"){p.v+=(p.to-p.v)*(1-Math.pow(1-STEADY,dt*60));
      if(Math.abs(p.to-p.v)<.0008){p.v=p.to;p.mode=null}else active=true}
  });
  /* rebase a wheel gesture once the camera has actually arrived at the next stop */
  if(gBase!==null){
    if(cT>=gBase+1-1e-6&&Math.abs(A.c.v-(gBase+1))<.03)gBase=gBase+1;
    else if(cT<=gBase-1+1e-6&&Math.abs(A.c.v-(gBase-1))<.03)gBase=gBase-1;
  }
  render();
  raf=active?requestAnimationFrame(loop):0;
}
function camAt(c){c=clamp(c,0,LAST);var i=Math.min(LAST-1,Math.floor(c)),f=c-i,a=CAM[i],b=CAM[i+1];return {z:a.z+(b.z-a.z)*f,x:a.x+(b.x-a.x)*f}}

var inertState={};
function setInert(el,key,on){if(inertState[key]===on)return;inertState[key]=on;if(on){el.setAttribute("inert","");el.setAttribute("aria-hidden","true")}else{el.removeAttribute("inert");el.removeAttribute("aria-hidden")}}
function clearDesk(){
  rig.style.transform="";
  stops.forEach(function(st){var k=+st.getAttribute("data-k");st.style.transform="";st.style.opacity="";st.style.visibility="";setInert(st,"st"+k,false)});
  setInert($("#recess"),"recess",false);
  inertState={};
}
var lastK=-1,rotScrollP=0,rotActiveBay="df",rotFocusDepth=0;
/* Continuous Home <-> About Us Tenets slide (live Atlas stays LEFT, Lady Justice glides away off RIGHT, 7 tenets enter RIGHT — zero scene cut!) */
var aboutTenets=false,aboutAnim={v:0,to:0,raf:0};
function animateAboutTenets(targetVal,durMs){
  var tv=targetVal?1:0;
  aboutTenets=!!targetVal;
  aboutAnim.to=tv;
  if(aboutAnim.raf){cancelAnimationFrame(aboutAnim.raf);aboutAnim.raf=0}
  var apEl=$("#aboutPillarStage");
  if(aboutTenets&&apEl)apEl.removeAttribute("aria-hidden");
  var dur=(reduced()||durMs===0)?0:(durMs||760);
  if(dur<=0||Math.abs(aboutAnim.v-tv)<.001){
    aboutAnim.v=tv;
    root.style.setProperty("--ab",tv.toFixed(4));
    body.classList.toggle("in-about-tenets",aboutTenets);
    if(!aboutTenets&&apEl)apEl.setAttribute("aria-hidden","true");
    render();
    updateNav(Math.round(A.c.v),A.asc.v>.5);
    return Promise.resolve();
  }
  var startV=aboutAnim.v,t0=performance.now();
  body.classList.add("is-about-glide");
  body.classList.toggle("in-about-tenets",aboutTenets);
  updateNav(0,aboutTenets||A.asc.v>.5);
  return new Promise(function(res){
    function step(now){
      var f=clamp((now-t0)/dur,0,1);
      aboutAnim.v=startV+(tv-startV)*easeIO(f);
      root.style.setProperty("--ab",aboutAnim.v.toFixed(4));
      render();
      if(f<1){aboutAnim.raf=requestAnimationFrame(step)}
      else{
        aboutAnim.raf=0;aboutAnim.v=tv;
        root.style.setProperty("--ab",tv.toFixed(4));
        body.classList.remove("is-about-glide");
        body.classList.toggle("in-about-tenets",aboutTenets);
        if(!aboutTenets&&apEl)apEl.setAttribute("aria-hidden","true");
        render();
        updateNav(Math.round(A.c.v),A.asc.v>.5);
        res();
      }
    }
    aboutAnim.raf=requestAnimationFrame(step);
  });
}
function hydrateLazyImgs(scope){
  var imgs=$$("img[data-lazy-src]",scope||doc);
  for(var i=0;i<imgs.length;i++){
    var ds=imgs[i].getAttribute("data-lazy-src");
    if(ds){imgs[i].setAttribute("src",ds);imgs[i].removeAttribute("data-lazy-src")}
  }
}
function hydrateForStop(k){
  var st=$('.stop[data-k="'+k+'"]');
  if(st)hydrateLazyImgs(st);
  if(k>=1&&k<=5){
    hydrateLazyImgs(medalsEl);
    for(var i=0;i<SPR.length;i++){if(SPR[i].stop===k)hydrateLazyImgs(SPR[i].el)}
  }
  if(k===10)hydrateLazyImgs($("#sServices"));
}
window.__hydrateLazyImgs=hydrateLazyImgs;
/* On-demand warm-up when hovering primary nav links so clicking feels instant without slowing initial paint */
doc.addEventListener("pointerenter",function(e){
  var el=e.target&&e.target.closest&&e.target.closest('#navSvcLi,#homeExploreLink,#homeEdgeR,#navTeamLi,#homeEdgeL,[data-go="services"],[data-go="team"],[data-go="partners"]');
  if(!el)return;
  if(el.matches('#navSvcLi,#homeExploreLink,#homeEdgeR,[data-go="services"]'))hydrateLazyImgs($("#sServices"));
  else if(el.matches('#navTeamLi,#homeEdgeL,[data-go="team"]'))hydrateLazyImgs($("#recess"));
  else if(el.matches('[data-go="partners"]'))hydrateLazyImgs($("#s10"));
},true);
function enterAboutTenets(instant){
  hydrateLazyImgs($("#recess"));
  stopGesture();
  setHomeFocus("none",true);
  var apEl=$("#aboutPillarStage");
  if(apEl&&!aboutTenets)apEl.scrollTop=0;
  /* Descending from Founders' Frieze straight back into Tenets beside live Atlas (one unbroken scene!) */
  if(A.asc.v>.01||A.asc.to>.01){
    if(typeof closeDossier==="function"&&!$("#dossier").hidden)closeDossier();
    aboutTenets=true;aboutAnim.v=1;aboutAnim.to=1;
    root.style.setProperty("--ab","1");
    body.classList.add("in-about-tenets");
    if(apEl)apEl.removeAttribute("aria-hidden");
    cT=0;A.c.v=0;A.c.to=0;A.c.mode=null;
    render();
    return tween(A.asc,0,instant?0:1060).then(function(){updateNav(0,false)});
  }
  if(Math.abs(A.c.v)>.05){
    return goStop(0,instant?0:620).then(function(){return animateAboutTenets(true,instant?0:740)});
  }
  return animateAboutTenets(true,instant?0:780);
}
function exitAboutTenets(instant){
  if(!aboutTenets&&aboutAnim.v<.005)return Promise.resolve();
  return animateAboutTenets(false,instant?0:700);
}
function ascendToFrieze(dur){
  hydrateLazyImgs($("#recess"));
  stopGesture();
  pushRouteHash("#team/frieze");
  /* Keep Atlas + Tenets visibly seated right beneath #ent during the entire upward tilt -> ZERO jump/break! */
  aboutTenets=true;aboutAnim.v=1;aboutAnim.to=1;
  root.style.setProperty("--ab","1");
  body.classList.add("in-about-tenets");
  var apEl=$("#aboutPillarStage");if(apEl)apEl.removeAttribute("aria-hidden");
  var rec=$("#recess");if(rec)rec.classList.add("is-frieze");
  if(Math.abs(A.c.v)>.005){cT=0;A.c.v=0;A.c.to=0;A.c.mode=null}
  render();
  return tween(A.asc,1,dur!==undefined?dur:1100).then(function(){
    updateNav(0,true);
    var h=$("#recessT");
    if(h&&A.asc.v>.99&&!doc.querySelector(".sheet[aria-modal='true']:not([hidden])")){
      h.setAttribute("tabindex","-1");h.focus({preventScroll:true});
    }
  });
}
window.__aboutState=function(){
  return {
    aboutTenets:aboutTenets,
    abV:+aboutAnim.v.toFixed(3),
    asc:+A.asc.v.toFixed(3),
    inFrieze:body.classList.contains("in-frieze"),
    dossierOpen:!$("#dossier").hidden,
    founderSlug:typeof curFounderSlug!=="undefined"?curFounderSlug:null,
    founderIdx:typeof curFounderIdx!=="undefined"?curFounderIdx:-1
  };
};
/* Shared deterministic backdrop pose so render(), runAgoraWalk(), and runPageGlide() land on the EXACT same frame with ZERO post-animation reshift! */
function navePoseFor(cVal,up){
  var cam=camAt(cVal);
  var rotW=up?0:clamp(1-Math.abs(cVal-10)*1.35,0,1);
  var abW=(cVal<.5)?aboutAnim.v*(1-clamp(cVal*2,0,1)):0;
  var zN=cam.z/CAM[LAST].z;
  var baseScale=1.03+zN*.46-abW*0.035;
  var rotScale=1.22+rotFocusDepth*(0.06+rotScrollP*0.20);
  var scale=baseScale*(1-rotW)+rotScale*rotW;
  var rotPanX=rotFocusDepth*(rotActiveBay==="df"?W*0.018:rotActiveBay==="tscm"?-W*0.018:0)*(0.35+rotScrollP*0.65);
  var x=(-cam.x*W*.06-abW*W*0.022)*(1-rotW)+rotPanX*rotW;
  var y=(-H*(0.018+rotFocusDepth*(0.012+rotScrollP*0.036)))*rotW;
  var baseVeil=clamp((cVal-5.35)*1.5,0,1);
  var veilOp=Math.max(baseVeil*(1-rotW*(0.86-rotFocusDepth*rotScrollP*0.18)),abW*0.22);
  return {scale:scale,x:x,y:y,veil:veilOp,rotW:rotW};
}
function ensureHomeRightJustice(o){
  if(!o||o.stop!==2)return;
  var curImgEl=$("img:not(.atlas-ring-glow)",o.el);
  if(!curImgEl)return;
  if(!curImgEl.getAttribute("data-argus-src"))curImgEl.setAttribute("data-argus-src",curImgEl.getAttribute("src")||"assets/argus-cut.webp");
  if((curImgEl.getAttribute("src")||"").indexOf("justice-body-cut")<0){
    curImgEl.setAttribute("src","assets/justice-body-cut.webp");
    curImgEl.setAttribute("alt","Blindfolded marble statue of Lady Justice holding precision balance scales and a case portfolio");
  }
}
var agoraWalk={on:false,t:0,dir:1,raf:0};
function applyAgoraWalkFrame(p){
  /* Continuous forward-advance dolly between Home (k=0, p=0) and 3-Statue Forum (k=10, p=1) — mathematically bit-identical endpoints to render()! */
  var e=easeIO(clamp(p,0,1));
  var s0=$("#s0"),sSvc=$("#sServices");
  var p0=navePoseFor(0,false),p1=navePoseFor(10,false);
  var sc=p0.scale+(p1.scale-p0.scale)*e;
  var nx=p0.x+(p1.x-p0.x)*e;
  var ny=p0.y+(p1.y-p0.y)*e;
  var vo=p0.veil+(p1.veil-p0.veil)*e;
  bgNave.style.transform="translate3d("+nx.toFixed(1)+"px,"+ny.toFixed(1)+"px,0) scale("+sc.toFixed(4)+")";
  veil.style.opacity=vo.toFixed(3);
  /* Hide all intermediate stops; cross-advance only Home (#s0) and Forum (#sServices) */
  stops.forEach(function(st){
    var sk=+st.getAttribute("data-k");
    if(sk!==0&&sk!==10){st.style.opacity="0";st.style.visibility="hidden"}
  });
  if(s0){
    var op0=clamp(1-e*2.05,0,1);
    s0.style.visibility=op0<.01?"hidden":"visible";
    s0.style.opacity=op0.toFixed(3);
    s0.style.transform=e<0.0005?"none":"scale("+(1+e*0.055).toFixed(4)+")";
  }
  if(sSvc){
    var op1=clamp((e-0.30)/0.70,0,1);
    sSvc.style.visibility=op1<.01?"hidden":"visible";
    sSvc.style.opacity=op1.toFixed(3);
    sSvc.style.transform=e>0.9995?"none":"scale("+(0.88+e*0.12).toFixed(4)+")";
  }
  /* Part Home's foreground Atlas (left) & Lady Justice (right) outward using exact render() rest coordinates */
  for(var i=0;i<SPR.length;i++){
    var o=SPR[i];
    if(o.kind==="st"&&(o.stop===1||o.stop===2)){
      if(o.stop===2)ensureHomeRightJustice(o);
      var isL=(o.stop===1);
      var sop=clamp(1-e*1.72,0,1);
      if(sop<.01){if(o.vis){o.el.style.visibility="hidden";o.vis=false}continue}
      var curImgEl=$("img:not(.atlas-ring-glow)",o.el),curSrc=curImgEl?(curImgEl.getAttribute("src")||""):"";
      var isAtlasFig=curSrc.indexOf("atlas-cut")>=0;
      var isJustFig=curSrc.indexOf("justice-")>=0;
      var baseSc=isAtlasFig?1.07:(isJustFig?.88:.79);
      var baseX=isL?W*.146:(isJustFig?W*.845:W*.868);
      var outX=baseX+(isL?-1:1)*W*0.24*e;
      var hYb=isAtlasFig?H*1.004:(isJustFig?H*1.024:H*1.014);
      if(!o.vis){o.el.style.visibility="visible";o.vis=true}
      o.el.style.transform="translate3d("+(outX-o.w/2).toFixed(1)+"px,"+(hYb-o.h).toFixed(1)+"px,0) scale("+(baseSc*(1+e*0.16)).toFixed(4)+")";
      o.el.style.setProperty("--sop",sop.toFixed(3));
      o.el.style.setProperty("--sblur",(e*2.4).toFixed(1)+"px");
    }else if(o.vis){
      o.el.style.visibility="hidden";o.vis=false;
    }
  }
}
function runAgoraWalk(toForum,durMs){
  cancelPageGlide();
  if(agoraWalk.raf){cancelAnimationFrame(agoraWalk.raf);agoraWalk.raf=0}
  var dur=durMs||860;
  var fromP=toForum?0:1,toP=toForum?1:0;
  agoraWalk.on=true;
  body.classList.add("is-agora-walk");
  body.classList.toggle("on-rotunda",toForum);
  body.classList.toggle("on-home",!toForum);
  var t0=performance.now();
  return new Promise(function(res){
    function step(now){
      var f=clamp((now-t0)/dur,0,1);
      var p=fromP+(toP-fromP)*f;
      agoraWalk.t=p;
      applyAgoraWalkFrame(p);
      if(f<1){agoraWalk.raf=requestAnimationFrame(step)}
      else{
        agoraWalk.on=false;agoraWalk.raf=0;
        body.classList.remove("is-agora-walk");
        var dest=toForum?10:0;
        A.c.v=dest;A.c.to=dest;A.c.mode=null;cT=dest;
        render();
        res();
      }
    }
    agoraWalk.raf=requestAnimationFrame(step);
  });
}
var pageGlide={on:false,raf:0};
function cancelPageGlide(){
  if(pageGlide.raf){cancelAnimationFrame(pageGlide.raf);pageGlide.raf=0}
  pageGlide.on=false;
  body.classList.remove("is-page-glide");
}
function runPageGlide(fromK,toK,durMs){
  cancelPageGlide();
  if(agoraWalk.raf){cancelAnimationFrame(agoraWalk.raf);agoraWalk.raf=0;agoraWalk.on=false;body.classList.remove("is-agora-walk")}
  var dur=durMs||660;
  var fromEl=stops.filter(function(st){return +st.getAttribute("data-k")===fromK})[0];
  var toEl=stops.filter(function(st){return +st.getAttribute("data-k")===toK})[0];
  if(!fromEl||!toEl||fromK===toK){A.c.v=toK;A.c.to=toK;cT=toK;render();return Promise.resolve()}
  var dir=toK>fromK?1:-1;
  var pFrom=navePoseFor(fromK,false),pTo=navePoseFor(toK,false);
  pageGlide.on=true;
  body.classList.add("is-page-glide");
  var t0=performance.now();
  /* Update nav highlights & bottom page node immediately so UI feels responsive */
  updateNav(toK,false);
  return new Promise(function(res){
    function step(now){
      var f=clamp((now-t0)/dur,0,1);
      var e=easeIO(f);
      /* Exact start/end nave & veil interpolation matching navePoseFor() => ZERO post-animation frame reshift! */
      var midArc=Math.sin(e*Math.PI);
      var sc=pFrom.scale+(pTo.scale-pFrom.scale)*e+midArc*0.022*dir;
      var nx=pFrom.x+(pTo.x-pFrom.x)*e+(-dir*midArc*W*0.012);
      var ny=pFrom.y+(pTo.y-pFrom.y)*e;
      var vo=pFrom.veil+(pTo.veil-pFrom.veil)*e;
      bgNave.style.transform="translate3d("+nx.toFixed(1)+"px,"+ny.toFixed(1)+"px,0) scale("+sc.toFixed(4)+")";
      veil.style.opacity=vo.toFixed(3);
      /* Hide all unrelated intermediate stops cleanly */
      for(var i=0;i<stops.length;i++){
        var st=stops[i],sk=+st.getAttribute("data-k");
        if(sk!==fromK&&sk!==toK){st.style.opacity="0";st.style.visibility="hidden"}
      }
      /* Outgoing page glides subtly away; incoming page settles into exact rest ("none") at f=1 */
      var opOut=clamp(1-e*1.65,0,1);
      var opIn=clamp((e-0.24)/0.76,0,1);
      fromEl.style.visibility=opOut<.01?"hidden":"visible";
      fromEl.style.opacity=opOut.toFixed(3);
      fromEl.style.transform=e<0.0005?"none":"translate3d("+(-dir*24*e).toFixed(1)+"px,0,0) scale("+(1-0.018*e).toFixed(4)+")";
      toEl.style.visibility=opIn<.01?"hidden":"visible";
      toEl.style.opacity=opIn.toFixed(3);
      toEl.style.transform=e>0.9995?"none":"translate3d("+(dir*24*(1-e)).toFixed(1)+"px,0,0) scale("+(1.018-0.018*e).toFixed(4)+")";
      /* Gracefully fade Home foreground Atlas + Lady Justice at their exact resting coords when entering/leaving Home */
      if(fromK===0||toK===0){
        var homeOp=(fromK===0)?clamp(1-e*1.85,0,1):clamp((e-0.25)/0.75,0,1);
        for(var j=0;j<SPR.length;j++){
          var o=SPR[j];
          if(o.kind==="st"&&(o.stop===1||o.stop===2)){
            if(o.stop===2)ensureHomeRightJustice(o);
            var isL=(o.stop===1);
            var cImg=$("img:not(.atlas-ring-glow)",o.el),cSrc=cImg?(cImg.getAttribute("src")||""):"";
            var isAt=cSrc.indexOf("atlas-cut")>=0,isJu=cSrc.indexOf("justice-")>=0;
            var hSc=isAt?1.07:(isJu?.88:.79);
            var hX=isL?W*.146:(isJu?W*.845:W*.868);
            var hYb=isAt?H*1.004:(isJu?H*1.024:H*1.014);
            o.el.style.visibility=homeOp<.01?"hidden":"visible";
            o.vis=homeOp>=.01;
            o.el.style.transform="translate3d("+(hX-o.w/2).toFixed(1)+"px,"+(hYb-o.h).toFixed(1)+"px,0) scale("+hSc.toFixed(4)+")";
            o.el.style.setProperty("--sop",homeOp.toFixed(3));
            o.el.style.setProperty("--sblur","0px");
          }
        }
      }
      if(f<1){pageGlide.raf=requestAnimationFrame(step)}
      else{
        cancelPageGlide();
        A.c.v=toK;A.c.to=toK;A.c.mode=null;cT=toK;
        render();
        res();
      }
    }
    pageGlide.raf=requestAnimationFrame(step);
  });
}
function render(){
  if(!desk()){clearDesk();updateNav(curStopMobile,false);return}
  if(agoraWalk.on||pageGlide.on)return;
  var asc=A.asc.v,c=A.c.v,cam=camAt(c),up=asc>.5,k0=Math.round(c);
  root.style.setProperty("--asc",asc.toFixed(4));
  rig.style.transform="translate3d(0,"+((asc-1)*(H-ENT)).toFixed(2)+"px,0)";

  /* background nave: identical math via navePoseFor() so transitions settle with zero jump */
  var np=navePoseFor(c,up),rotW=np.rotW;
  bgNave.style.transform="translate3d("+np.x.toFixed(1)+"px,"+np.y.toFixed(1)+"px,0) scale("+np.scale.toFixed(4)+")";
  var wfBgEl=$("#wfBgOverlay");if(wfBgEl)wfBgEl.style.transform=bgNave.style.transform;
  if(bgArc)bgArc.style.opacity="0";
  veil.style.opacity=np.veil.toFixed(3);
  var isOnRot=(!up&&rotW>.55);
  body.classList.toggle("on-rotunda",isOnRot);
  if(typeof window.__syncDockBubblesVis==="function")window.__syncDockBubblesVis(isOnRot);
  if(typeof window.__syncEdgeQuads==="function")window.__syncEdgeQuads(k0,up);

  /* Home (#s0) subtle volumetric lighting stage (RESTORED UNMIRRORED POSES):
     LEFT  = Atlas (stop 1, armillary sphere) -> TSCM ("tscm")
     RIGHT = Argus (stop 2, phone & laptop)   -> Digital Forensics ("df")
     Balanced identical scale on both sides — ZERO hover growth, ZERO head clipping under #ent! */
  var onHomeStage=(c<.49&&asc<.35);
  body.classList.toggle("on-home",onHomeStage&&aboutAnim.v<.25);
  body.classList.toggle("in-frieze",asc>.08);
  root.style.setProperty("--ab",aboutAnim.v.toFixed(4));
  if(c>=.45&&(homeFocus!=="none"||homeHover!=="none")){setHomeFocus("none",true);setHomeHover("none",true)}
  if(homeRaysEl)homeRaysEl.setAttribute("data-ray",homeFocus!=="none"?homeFocus:homeHover);
  var WH=H-ENT,yh=ENT+WH*.42,fl=H*1.015,content=clamp(c-5.4,0,1);
  for(var i=0;i<SPR.length;i++){
    var o=SPR[i],d=o.Z-cam.z;
    if(o.kind==="st"){
      var isHomePair=(c<.49&&(o.stop===1||o.stop===2));
      if(isHomePair){
        var isLeftTSCM=(o.stop===1); /* Atlas (unmirrored, armillary sphere) LEFT = TSCM; Argus (phone/laptop) RIGHT = Digital Forensics */
        var key=isLeftTSCM?"tscm":"df";
        var focused=(homeFocus===key);
        var dismissed=(homeFocus!=="none"&&!focused);
        var lit=(homeFocus==="none"&&homeHover===key);
        var dim=(homeFocus==="none"&&homeHover!=="none"&&homeHover!==key);
        o.el.classList.toggle("is-lit",lit);
        o.el.classList.toggle("is-dim",dim);
        if(dismissed){
          var exitX=isLeftTSCM?-o.w*.75:W+o.w*.75;
          o.el.style.transform="translate3d("+(exitX-o.w/2).toFixed(1)+"px,"+(H*1.01-o.h).toFixed(1)+"px,0) scale(.91)";
          if(o.vis){o.el.style.visibility="hidden";o.vis=false}
          continue;
        }
        /* Home pair: LEFT = Atlas (armillary sphere), RIGHT = Lady Justice (scales & portfolio)!
           Argus (phone & laptop) makes his debut inside Services (#sServices), never on Home. */
        var curImgEl=$("img:not(.atlas-ring-glow)",o.el);
        if(curImgEl&&o.stop===2){
          if(!curImgEl.getAttribute("data-argus-src"))curImgEl.setAttribute("data-argus-src",curImgEl.getAttribute("src")||"assets/argus-cut.webp");
          var justSrc="assets/justice-body-cut.webp";
          if((curImgEl.getAttribute("src")||"").indexOf("justice-body-cut")<0){curImgEl.setAttribute("src",justSrc);curImgEl.setAttribute("alt","Blindfolded marble statue of Lady Justice holding precision balance scales and a case portfolio")}
        }
        var curSrc=curImgEl?(curImgEl.getAttribute("src")||""):"";
        var isAtlasFig=curSrc.indexOf("atlas-cut")>=0;
        var isJustFig=curSrc.indexOf("justice-")>=0;
        o.el.classList.remove("is-ghost");
        o.el.classList.toggle("is-atlas-home",isAtlasFig&&isLeftTSCM);
        o.el.classList.toggle("is-justice-home",isJustFig&&!isLeftTSCM);
        o.el.classList.toggle("is-focused",focused);
        var abV=aboutAnim.v;
        var hSc=isAtlasFig?(focused?1.02:(1.07-abV*0.21)):(isJustFig?(focused?.94:.88):(focused?.86:.79));
        var hX=focused?(isLeftTSCM?W*.215:W*.785):(isLeftTSCM?(W*.146-abV*W*.026):(isJustFig?(W*.845+abV*(W*.34+o.w*.45)):(W*.868+abV*(W*.34+o.w*.45))));
        var hYb=isAtlasFig?H*1.004:(isJustFig?H*1.024:H*1.014);
        var abOp=isLeftTSCM?1:clamp(1-abV*1.65,0,1);
        if(abOp<.01){if(o.vis){o.el.style.visibility="hidden";o.vis=false}continue}
        if(!o.vis){o.el.style.visibility="visible";o.vis=true}
        o.el.style.transform="translate3d("+(hX-o.w/2).toFixed(1)+"px,"+(hYb-o.h).toFixed(1)+"px,0) scale("+hSc.toFixed(4)+")";
        /* Keep Home statues evenly & calmly illuminated — volumetric spotlight hover is reserved for Atlas Agora! */
        var baseSb=isAtlasFig?.955:.935;
        o.el.style.setProperty("--sb",baseSb.toFixed(3));
        o.el.style.setProperty("--pl","0");
        o.el.style.setProperty("--sblur","0px");
        o.el.style.setProperty("--sop",abOp.toFixed(3));
        o.el.style.zIndex=String(focused?29500:(lit?28600:28000));
        continue;
      }
      if(o.stop===2&&c>=.49&&c<3.6&&cT>=1&&cT<=5){
        var rImgEl=$("img:not(.atlas-ring-glow)",o.el);
        var origArg=rImgEl&&rImgEl.getAttribute("data-argus-src");
        if(origArg&&(rImgEl.getAttribute("src")||"").indexOf("argus-cut")<0)rImgEl.setAttribute("src",origArg);
      }
      o.el.classList.remove("is-lit","is-dim","is-atlas-home","is-justice-home","is-focused");
      var activeDist=Math.abs(c-o.stop);
      var aheadDist=o.stop-c;
      /* Distant background statues start at COMPLETE ZERO opacity on Home (c <= 0.08) and fade smoothly in during transition! */
      var isFg=(activeDist<.49);
      var isHomeGhosts=(c>.08&&c<.49&&homeFocus==="none"&&(o.stop===3||o.stop===4));
      var isWalkGhosts=(c>=.49&&c<5.2&&aheadDist>=.49&&aheadDist<=2.35);
      var isBgGhost=(!isFg&&(isHomeGhosts||isWalkGhosts));
      if(c>5.45||(!isFg&&!isBgGhost)||F+d<=140||d<-280||d>4800){if(o.vis){o.el.style.visibility="hidden";o.el.style.setProperty("--sop","0");o.vis=false}continue}
      if(o.img&&o.img.getAttribute("data-lazy-src")){o.img.setAttribute("src",o.img.getAttribute("data-lazy-src"));o.img.removeAttribute("data-lazy-src")}
      var s=K/(F+d);
      if(isBgGhost){
        o.el.classList.add("is-ghost");
        var gT=isHomeGhosts?clamp((o.stop-2.5)/2.2,0,1):clamp((aheadDist-.49)/1.85,0,1);
        var homeFade=isHomeGhosts?clamp((c-.08)/.41,0,1):1;
        var gScale=isHomeGhosts?.56:clamp(s*.84,.36,.68);
        var gX=isHomeGhosts?(o.side==="L"?W*.298:W*.706):((.5+(o.X*.80-cam.x*.55)*s)*W);
        var gYb=isHomeGhosts?(H*.935):(yh+(fl-yh)*clamp(s*.94,.52,.88));
        var gBlur=isHomeGhosts?4.4:(2.2+gT*4.0);
        var gLit=isHomeGhosts?.30:(.38-.15*gT);
        var gOp=isHomeGhosts?(.42*homeFade):(clamp(.48-.24*gT,.18,.48)*(c>4.5?clamp((5.2-c)/.7,0,1):1));
        if(!o.vis){o.el.style.visibility="visible";o.vis=true}
        o.el.style.transform="translate3d("+(gX-o.w/2).toFixed(1)+"px,"+(gYb-o.h).toFixed(1)+"px,0) scale("+gScale.toFixed(4)+")";
        o.el.style.setProperty("--sb",gLit.toFixed(3));
        o.el.style.setProperty("--sblur",gBlur.toFixed(1)+"px");
        o.el.style.setProperty("--sop",gOp.toFixed(3));
        o.el.style.zIndex=String(7200-Math.round(Math.max(0,aheadDist)*900));
        continue;
      }
      o.el.classList.remove("is-ghost");
      var settleW=clamp(1-activeDist*1.6,0,1);
      var sc=s*(1-settleW*.35)+clamp(s,.88,1.02)*(settleW*.35);
      var sx=.5+(o.X-cam.x)*s;
      var cxPx=sx*W*(1-settleW)+(o.side==="L"?W*.205:W*.795)*settleW;
      var halfW=(o.w*sc)/2;
      if(cxPx+halfW<-40||cxPx-halfW>W+40){if(o.vis){o.el.style.visibility="hidden";o.vis=false}continue}
      if(!o.vis){o.el.style.visibility="visible";o.vis=true}
      var yb=(yh+(fl-yh)*s)*(1-settleW)+(H*(o.stop===1?0.996:1.016))*settleW;
      var scFinal=o.stop===1?sc*(1+settleW*.045):sc;
      var lt=clamp((d-250)/2600,0,1),le=lt*lt*(3-2*lt);
      var lit=Math.max(1.00-.44*le,settleW>.5?.93:.58);
      var fgBlur=clamp((activeDist-.14)*5.5,0,2.8);
      o.el.style.transform="translate3d("+(cxPx-o.w/2).toFixed(1)+"px,"+(yb-o.h).toFixed(1)+"px,0) scale("+scFinal.toFixed(4)+")";
      o.el.style.setProperty("--sb",lit.toFixed(3));
      o.el.style.setProperty("--sblur",fgBlur.toFixed(1)+"px");
      o.el.style.setProperty("--sop","1");
      o.el.style.zIndex=String(28000-Math.round(clamp(activeDist*1000,0,5000)));
    }else{
      /* Traditional white Carrara marble Doric columns: recessed further back in perspective BEHIND the statues, capitals seated flush into #ent */
      if(d<260||d>3800||content>.55){if(o.vis){o.el.style.visibility="hidden";o.vis=false}continue}
      var cs=clamp(1760/(1460+d),0.36,0.92);
      /* Push slightly outward toward gallery sides so central nave & foreground statues read out front */
      var colX=(.5+(o.X-cam.x*.42)*cs)*W;
      var colW=o.w*cs;
      if(colX+colW<-30||colX-colW>W+30){if(o.vis){o.el.style.visibility="hidden";o.vis=false}continue}
      if(!o.vis){o.el.style.visibility="visible";o.vis=true}
      var topY=ENT;
      var botY=H-(1-cs)*WH*.08;
      var colH=Math.max(220,botY-topY);
      /* Smoothstep column illumination (Fable rig) — stays bright white Carrara marble (never crushes black) */
      var cu=clamp((d-260)/3200,0,1),cf=cu*cu*(3-2*cu);
      var cb=(1-.38*cf)*(1-content*.35);
      o.el.style.width=colW.toFixed(1)+"px";
      o.el.style.height=colH.toFixed(1)+"px";
      o.el.style.transform="translate3d("+(colX-colW/2).toFixed(1)+"px,"+topY.toFixed(1)+"px,0)";
      o.el.style.setProperty("--cb",cb.toFixed(3));
      o.el.style.zIndex=String(8000-Math.round(d));
    }
  }

  /* copy panels: visible only near their station (keyed by data-k so removed stops never shift indices) */
  stops.forEach(function(st){
    var k=+st.getAttribute("data-k");
    var d=c-k,op=clamp(1-Math.abs(d)*2.2,0,1);
    st.style.opacity=op.toFixed(3);
    st.style.transform=Math.abs(d)<.001?"none":"translate3d(0,"+(-d*30).toFixed(1)+"px,0)";
    st.style.visibility=op<.01?"hidden":"visible";
    setInert(st,"st"+k,up||k!==k0);
  });

  /* quick-jump full BlackOps service bar on Services 1–5 (hidden cleanly on Home via body.on-home) */
  var mo=up?0:((c>.52&&c<5.45)?clamp(Math.min((c-.52)*3,(5.45-c)*3),0,1):0);
  medalsEl.style.opacity=mo.toFixed(3);medalsEl.style.visibility=mo<.01?"hidden":"visible";
  setInert(medalsEl,"medals",mo<.5);
  footCue.style.opacity=up?0:clamp(1-c*2,0,1).toFixed(3);
  $("#plaque").classList.toggle("is-home",!up&&c<.35);

  if(k0!==lastK||up!==lastUp){
    lastK=k0;lastUp=up;
    plaqueT.innerHTML=up?"About Us — Atlas Forensics":plaqueFor(k0);
    var curSeq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;
    var dispN=snakeIdxFor(k0)+1,dispTot=curSeq.length;
    stopN.innerHTML='<b>'+dispN+'</b> / '+dispTot;
    $("#prevS").title="Previous section ("+dispN+" of "+dispTot+")";
    $("#nextS").title="Next section ("+dispN+" of "+dispTot+")";
    var dLoc=$("#dockLocName");
    if(dLoc)dLoc.textContent=up?"About Us":labelForHash(hashForStop(k0,false));
    $("#prevS").disabled=k0===0&&!up;$("#nextS").disabled=k0===LAST&&!up;
    $$(".medal",medalsEl).forEach(function(m){var on=+m.getAttribute("data-k")===k0;m.setAttribute("aria-checked",on?"true":"false");m.tabIndex=on||(k0<1||k0>5)&&m.getAttribute("data-k")==="1"?0:-1});
    updateNav(k0,up);
    if(typeof syncVariantBar==="function")syncVariantBar();
    if(reduced()!==lastRM){lastRM=reduced();tourButtons()}
  }
  setInert($("#recess"),"recess",!up);
  body.classList.toggle("moved",asc>.04||c>.04);
  body.classList.toggle("in-team",asc>.35);
  specKick();
}
var lastUp=false,lastRM=null,curStopMobile=0;
function updateNav(k,up){
  var isAboutView=!!(up||(k===0&&aboutTenets));
  var rt=isAboutView?"team":STOPROUTE[k]||"home";
  /* Why Atlas owns Overview, Evidence, Reports, Packets, ARGUS & Logistics; Our Team owns Recess & Mount Olympus */
  if(rt==="conveniences"||rt==="why-proof"||rt==="argus")rt="why";
  if(rt==="sweeps")rt="services";
  if(rt==="coin"||rt==="olympus"||rt==="partners")rt="team";
  $$(".nav a").forEach(function(a){if(a.getAttribute("data-go")===rt)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  $$("#mobileNavDrawer .mnd-link").forEach(function(a){if(a.getAttribute("data-go")===rt)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  var mwr=$("#mndWhyRow");if(mwr)mwr.classList.toggle("is-active",rt==="why");
  var msr=$("#mndSvcRow");if(msr)msr.classList.toggle("is-active",rt==="services");
  var mtr=$("#mndTeamRow");if(mtr)mtr.classList.toggle("is-active",rt==="team");
  $$("[data-team-item]").forEach(function(el){
    var ti=el.getAttribute("data-team-item");
    if(up&&ti==="frieze")el.setAttribute("aria-current","page");
    else el.removeAttribute("aria-current");
  });
  var activeSvc=k===1?"evidence":k===2?"argus":k===3?"tscm":k===4?"custody":k===5?"discreet":k===8?(curMode||"room"):k===11?"partners":"";
  $$("[data-svc-item]").forEach(function(el){
    if(activeSvc&&el.getAttribute("data-svc-item")===activeSvc)el.setAttribute("aria-current","page");
    else el.removeAttribute("aria-current");
  });
  var activeChild=k===6?"overview":k===7?"conveniences":k===12?"portal":k===15?(window.__getWhyProofSec?window.__getWhyProofSec():"evidence"):"";
  if(activeChild==="jury")activeChild="reporting";
  $$("[data-why-item]").forEach(function(el){
    if(activeChild&&el.getAttribute("data-why-item")===activeChild)el.setAttribute("aria-current","page");
    else el.removeAttribute("aria-current");
  });
  var dLocEl=$("#dockLocName");
  if(dLocEl&&typeof labelForHash==="function"&&typeof hashForStop==="function"){
    var svcLoc=(k===10&&!up&&typeof window.__getServicesDockLabel==="function")?window.__getServicesDockLabel():null;
    dLocEl.textContent=up?"Founders’ Frieze":(isAboutView?"About Us":(svcLoc||labelForHash(hashForStop(k,false))));
  }
  /* Context-aware bottom location bubbles (shows locations ON the active page — never mirrors the top ribbon!) */
  if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes(k,up,isAboutView,activeChild);
  if(typeof window.__syncWhySopSticky==="function")window.__syncWhySopSticky(k,up);
  var dkKey=up?"team":k===0?"home":k===10?"services":k===1?"evidence":k===2?"argus":k===3?"tscm":k===4?"custody":k===5?"discreet":k===6?"why":k===8?(curMode||"room"):k===9?"counsel":k===11?"partners":k===12?"portal":k===15?(activeChild==="evidence"?"why-evidence":activeChild):"";
  $$("#dockJumpMenu [data-dock-item]").forEach(function(el){
    if(dkKey&&el.getAttribute("data-dock-item")===dkKey)el.setAttribute("aria-current","page");
    else el.removeAttribute("aria-current");
  });
}

function stopGesture(){gBase=null;clearTimeout(idleT)}
/* Motion stays smooth for adjacent 1-step moves; jumps > 1 step away SNAP immediately for snappy navigation! */
function goStop(k,dur,forceAnim){
  var fromK=Math.round(A.c.v);
  k=clamp(Math.round(k),0,LAST);stopGesture();
  hydrateForStop(k);
  if(k!==0&&(aboutTenets||aboutAnim.v>.01)){
    aboutTenets=false;aboutAnim.v=0;aboutAnim.to=0;
    if(aboutAnim.raf){cancelAnimationFrame(aboutAnim.raf);aboutAnim.raf=0}
    root.style.setProperty("--ab","0");
    body.classList.remove("in-about-tenets","is-about-glide");
    var apClr=$("#aboutPillarStage");if(apClr)apClr.setAttribute("aria-hidden","true");
  }
  var inRecess=(A.asc.v>.01||A.asc.to>.01);
  /* Leaving Founders' Recess: always glide smoothly downward (non-hasty, non-sickening, immediately interruptible!) */
  if(inRecess){
    if(k===0&&!(!forceAnim&&dur===0)){
      cT=0;A.c.v=0;A.c.to=0;A.c.mode=null;
      return tween(A.asc,0,dur!==undefined?dur:1040);
    }
    if(!forceAnim){
      cT=k;A.c.v=k;A.c.to=k;A.c.mode=null;
      return tween(A.asc,0,dur!==undefined?dur:880);
    }
    return tween(A.asc,0,1040).then(function(){cT=k;return tween(A.c,k,dur||1500)});
  }
  var dist=Math.abs(k-A.c.v);cT=k;
  if(dist<.005)return tween(A.c,k,0);
  var crossedAdv=(typeof triggerAtlasAdvBridge==="function")&&dur!==0&&triggerAtlasAdvBridge(fromK,k);
  var finishFocus=function(){if(typeof focusStopHeading==="function")focusStopHeading(k)};
  if(!forceAnim&&dist>1.05){
    /* Natural forward/backward walk directly between Home (0) and the 3-Statue Service Rotunda (10)! */
    if(!reduced()&&dur!==0&&((fromK===0&&k===10)||(fromK===10&&k===0))){
      return runAgoraWalk(k===10,dur!==undefined?dur:860).then(function(){finishFocus()});
    }
    /* Smooth depth/lateral glide transition between EVERY pair of non-adjacent pages (no abrupt blink!) */
    if(!reduced()&&dur!==0){
      return runPageGlide(fromK,k,dur!==undefined?dur:660).then(function(){finishFocus()});
    }
    return tween(A.c,k,0).then(function(){if(crossedAdv)finishFocus()});
  }
  var dMs=dur!==undefined?dur:(crossedAdv?620:1180);
  return tween(A.c,k,dMs).then(function(){if(crossedAdv)finishFocus()});
}
function ascend(){return ascendToFrieze(1100)}
function descend(toHome){
  stopGesture();
  if(typeof closeDossier==="function"&&!$("#dossier").hidden)closeDossier();
  if(toHome){
    pushRouteHash("#home");
    exitAboutTenets(false);
    return tween(A.asc,0,960);
  }
  pushRouteHash("#team");
  return enterAboutTenets(false);
}

/* ---------------- wheel / touch / keys (desktop) ---------------- */
var idleT=0,ascAcc=0,tenetsBotAcc=0,tenetsTopAcc=0,friezeWheelLock=0,friezeWheelAcc=0;
function modalOpen(){return !$("#dossier").hidden||!$("#folio").hidden}
var snakeWheelLock=0,snakeWheelAcc=0;
function wheelStep(s){
  if(A.asc.v>.02||A.asc.mode){ /* Centered on the Founders' Frieze: scroll DOWN cycles founders; scroll UP returns smoothly to Tenets! */
    if(A.asc.mode||A.asc.v<.90)return;
    var nowF=Date.now();
    if(nowF<friezeWheelLock)return;
    friezeWheelAcc+=s;
    if(friezeWheelAcc>.045){
      friezeWheelAcc=0;friezeWheelLock=nowF+760;
      if(FOUNDERS&&FOUNDERS.length)openDossier(FOUNDERS[0].slug,null,false,1,false);
    }else if(friezeWheelAcc<-.055){
      friezeWheelAcc=0;friezeWheelLock=nowF+860;
      descend(false);
    }
    return;
  }
  /* Prevent accidental upward-scroll climb into Founders' Recess from Home; users choose About Us or left side deliberately */
  if(s<0&&cT<=1e-4&&A.c.v<.03&&!A.c.mode){return}
  ascAcc=0;friezeWheelAcc=0;
  /* Discrete smooth snake-walk stepping across Services (DF <-> TSCM Vehicle/Residential/Corporate -> Why Atlas) */
  var kCur=Math.round(A.c.v);
  var inSnake=(kCur===0&&s>0)||(kCur>=1&&kCur<=5)||kCur===8||(kCur===6&&s<0);
  if(inSnake){
    var now=Date.now();
    if(now<snakeWheelLock)return;
    snakeWheelAcc+=s;
    if(Math.abs(snakeWheelAcc)>=.055){
      var dir=snakeWheelAcc>0?1:-1;
      snakeWheelAcc=0;snakeWheelLock=now+520;
      keyStep(dir);
    }
    return;
  }
  snakeWheelAcc=0;
  if(gBase===null){cT=A.c.v;gBase=Math.round(A.c.v)}
  cT=clamp(cT+s,Math.max(0,gBase-1),Math.min(LAST,gBase+1));
  follow(A.c,cT);
  clearTimeout(idleT);idleT=setTimeout(settle,550);
}
/* gentle magnetic settling only after ~550ms idle */
function settle(){
  if(gBase===null)return;
  var d=cT-gBase,t=d>.035?gBase+1:d<-.035?gBase-1:gBase;
  t=clamp(t,0,LAST);gBase=null;cT=t;follow(A.c,t);
  pushRouteHash(hashForStop(t,false));
}
var rmLock=0,dosWheelAcc=0,dosExitLock=0;
window.addEventListener("wheel",function(e){
  if(!desk())return;
  /* Continuous scroll inside zoomed Founder Dossier: scroll DOWN cycles Nathan -> Seth -> Phillip -> Frieze; scroll UP steps back! */
  var dosEl=$("#dossier");
  if(dosEl&&!dosEl.hidden){
    var dyD=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?H:1);
    if(!dyD)return;
    var db=$(".dos-body",dosEl);
    var inCard=e.target.closest&&e.target.closest("#dossier .dos-body");
    if(inCard&&db&&db.scrollHeight>db.clientHeight+6){
      var atTop=db.scrollTop<=2,atBot=db.scrollTop+db.clientHeight>=db.scrollHeight-2;
      if((dyD<0&&!atTop)||(dyD>0&&!atBot))return;
    }
    e.preventDefault();
    var nowD=Date.now();
    if(nowD<dosExitLock)return;
    dosWheelAcc+=dyD;
    if(dosWheelAcc>=55){
      dosWheelAcc=0;dosExitLock=nowD+820;
      if(typeof curFounderIdx==="number"&&curFounderIdx<FOUNDERS.length-1)stepFounder(1,"wheel");
      else closeDossier();
    }else if(dosWheelAcc<=-55){
      dosWheelAcc=0;dosExitLock=nowD+820;
      if(typeof curFounderIdx==="number"&&curFounderIdx>0)stepFounder(-1,"wheel");
      else closeDossier();
    }
    return;
  }
  if(Date.now()<dosExitLock){e.preventDefault();return}
  if(modalOpen())return;
  if(e.target.closest&&e.target.closest("#intake,.notes-panel"))return;
  /* Continuous About Us Tenets -> Founders' Frieze tilt when scrolling past bottom of the 7 rows (zero visible break!) */
  if(aboutTenets&&A.asc.v<.05&&Math.round(A.c.v)===0){
    var apEl=$("#aboutPillarStage");
    var dyA=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?H:1);
    if(apEl&&dyA){
      var hasSc=apEl.scrollHeight>apEl.clientHeight+6;
      var atBotA=!hasSc||(apEl.scrollTop+apEl.clientHeight>=apEl.scrollHeight-4);
      var atTopA=!hasSc||(apEl.scrollTop<=2);
      if(hasSc&&((dyA>0&&!atBotA)||(dyA<0&&!atTopA))){
        tenetsBotAcc=0;tenetsTopAcc=0;
        if(!e.target.closest("#aboutPillarStage")){e.preventDefault();apEl.scrollTop+=dyA}
        return;
      }
      e.preventDefault();
      if(dyA>0&&atBotA){
        tenetsTopAcc=0;tenetsBotAcc+=dyA;
        if(tenetsBotAcc>=75){tenetsBotAcc=0;ascendToFrieze(1100)}
      }else if(dyA<0&&atTopA){
        tenetsBotAcc=0;tenetsTopAcc+=(-dyA);
        if(tenetsTopAcc>=160){tenetsTopAcc=0;pushRouteHash("#home");exitAboutTenets(false)}
      }
      return;
    }
  }
  /* Keep natural vertical scrolling inside dense column-framed information pages without hijacking the camera! */
  var flowSec=e.target.closest&&e.target.closest("#sServices,#sArgus,#sCoin,#sOlympus,#sWhyProof,#sConv,#s6,#s8,#s10");
  if(flowSec&&flowSec.scrollHeight>flowSec.clientHeight+6){
    return;
  }
  e.preventDefault();stopTour();
  var dy=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?H:1);
  if(!dy)return;
  if(reduced()){var now=Date.now();if(now<rmLock||Math.abs(dy)<4)return;rmLock=now+420;keyStep(dy>0?1:-1);return}
  wheelStep(clamp(dy*.0005,-.14,.14));
},{passive:false});
var ty=null;
window.addEventListener("touchstart",function(e){stopTour();if(desk()&&e.touches.length===1)ty=e.touches[0].clientY},{passive:true});
window.addEventListener("touchmove",function(e){
  if(!desk()||ty===null||modalOpen())return;
  if(e.target.closest&&e.target.closest("#intake,.notes-panel"))return;
  /* Keep natural vertical scrolling inside dense column-framed information pages without hijacking the camera! */
  var flowSec=e.target.closest&&e.target.closest("#aboutPillarStage,#sServices,#sArgus,#sCoin,#sOlympus,#sWhyProof,#sConv,#s6,#s8,#s10");
  if(flowSec&&flowSec.scrollHeight>flowSec.clientHeight+6){
    return;
  }
  var y=e.touches[0].clientY,dy=(ty-y)*2.4;ty=y;e.preventDefault();
  if(reduced())return;wheelStep(clamp(dy*.0005,-.14,.14));
},{passive:false});
window.addEventListener("touchend",function(){ty=null},{passive:true});
function keyStep(dir){
  if(A.asc.v>.5||A.asc.to>.5){if(dir>0)descend();return}
  var k=Math.round(cT===A.c.v?A.c.v:cT);
  /* Keep accidental scroll/arrow-up on Home from jumping into Founders' Recess (use Our Team or left About door) */
  if(dir<0&&k===0){return}
  var seq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;
  var si=snakeIdxFor(k);
  var ni=clamp(si+dir,0,seq.length-1);
  if(ni===si)return;
  goSnakeNode(seq[ni]);
}
function handleNavKey(key,shiftKey,e,target){
  var prevent=function(){if(e&&e.preventDefault)e.preventDefault()};
  var dosEl=$("#dossier"),folEl=$("#folio"),intEl=$("#intake");
  if(key==="Escape"){
    if(!folEl.hidden){prevent();closeSheet(folEl);return}
    if(!dosEl.hidden){prevent();closeDossier();return}
    if(!intEl.hidden){prevent();closeIntake();return}
    if(s8El&&s8El.classList.contains("has-preview")){prevent();s8El.classList.remove("has-preview");return}
    if(typeof popOpen!=="undefined"&&popOpen){prevent();closeSweepPop();return}
    if(navList.classList.contains("open")){prevent();toggleMenu(false);return}
    if(tour.on){prevent();stopTour();return}
    if(desk()&&Math.round(A.c.v)===0&&A.asc.v<.5&&homeFocus!=="none"){prevent();setHomeFocus("none");return}
    if(desk()&&A.asc.v>.5){prevent();descend(false);return}
    if(desk()&&aboutTenets){prevent();pushRouteHash("#home");exitAboutTenets(false);return}
    return;
  }
  /* Full keyboard operation inside open Founder Dossier (#dossier) */
  if(!dosEl.hidden){
    var bodyEl=$(".dos-body",dosEl);
    if(key==="ArrowLeft"||key==="ArrowRight"){prevent();stepFounder(key==="ArrowRight"?1:-1);return}
    if(key==="PageDown"||key==="PageUp"){
      prevent();
      var canScroll=bodyEl&&bodyEl.scrollHeight>bodyEl.clientHeight+8;
      if(canScroll){
        var atBot=bodyEl.scrollTop+bodyEl.clientHeight>=bodyEl.scrollHeight-4;
        var atTop=bodyEl.scrollTop<=4;
        if((key==="PageDown"&&!atBot)||(key==="PageUp"&&!atTop)){
          bodyEl.scrollBy({top:(key==="PageDown"?1:-1)*Math.max(180,bodyEl.clientHeight*.75),behavior:reduced()?"auto":"smooth"});
          return;
        }
      }
      stepFounder(key==="PageDown"?1:-1);return;
    }
    if((key==="ArrowDown"||key==="ArrowUp")&&bodyEl&&bodyEl.scrollHeight>bodyEl.clientHeight+4){
      prevent();bodyEl.scrollBy({top:key==="ArrowDown"?72:-72,behavior:"auto"});return;
    }
    return;
  }
  /* Full keyboard scroll inside open Reader / Redacted Specimen (#folio) */
  if(!folEl.hidden){
    if(key==="PageDown"||key==="PageUp"){prevent();folEl.scrollBy({top:(key==="PageDown"?1:-1)*Math.max(240,folEl.clientHeight*.82),behavior:reduced()?"auto":"smooth"});return}
    if(key==="ArrowDown"||key==="ArrowUp"){prevent();folEl.scrollBy({top:key==="ArrowDown"?84:-84,behavior:"auto"});return}
    if(key==="Home"){prevent();folEl.scrollTo({top:0,behavior:reduced()?"auto":"smooth"});return}
    if(key==="End"){prevent();folEl.scrollTo({top:folEl.scrollHeight,behavior:reduced()?"auto":"smooth"});return}
    return;
  }
  var t=target||doc.activeElement;
  if(t&&t.matches&&(t.matches("input,select,textarea")||t.closest("#intake,[role=radiogroup]")))return;
  if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].indexOf(key)>=0)stopTour();
  var k=desk()?Math.round(A.c.v):-1,up=desk()&&A.asc.v>.5;
  /* Inside Our Team (zoomed out): ArrowLeft/Right cycles busts; ArrowDown/PageDown descends */
  if(desk()&&up){
    if(key==="ArrowLeft"||key==="ArrowRight"){
      prevent();
      var ns=$$("#recess .niche"),curI=ns.findIndex(function(n){return n===doc.activeElement||(doc.activeElement&&doc.activeElement.getAttribute("data-f")===n.getAttribute("data-f"))});
      if(curI<0)curI=0;
      else curI=(curI+(key==="ArrowRight"?1:-1)+ns.length)%ns.length;
      ns[curI]&&ns[curI].focus({preventScroll:true});
      return;
    }
    if(key==="ArrowDown"||key==="PageDown"){prevent();descend();return}
    if(key==="Home"){prevent();descend();return}
    if(key==="End"){prevent();goStop(LAST);return}
    return;
  }
  /* On Home (#s0): ArrowLeft enters About Us (Founding Pillars); ArrowRight advances into the 3-statue Service Agora! */
  if(desk()&&!up&&k===0){
    if(key==="ArrowLeft"){
      prevent();
      route("team");return;
    }
    if(key==="ArrowRight"){
      prevent();
      route("services");return;
    }
  }
  if(key==="ArrowRight"||key==="ArrowLeft"){
    var dir=key==="ArrowRight"?1:-1;
    if(desk()&&!up&&k>=1&&k<=5){prevent();goStop(((k-1+dir+5)%5)+1);return}
    if(desk()&&!up&&k===8){prevent();showStation(curSt+dir);return}
    if(!desk()&&t&&t.closest&&t.closest("#s7")){prevent();showStation(curSt+dir);return}
    if(desk()&&!up){prevent();keyStep(dir);return}
  }
  if(!desk())return;
  if(key==="ArrowDown"||key==="PageDown"||(key===" "&&!(t&&t.matches&&t.matches("button,a,summary")))){prevent();keyStep(1)}
  else if(key==="ArrowUp"||key==="PageUp"){prevent();keyStep(-1)}
  else if(key==="Home"){prevent();goStop(0)}
  else if(key==="End"){prevent();goStop(LAST)}
}
doc.addEventListener("keydown",function(e){handleNavKey(e.key,e.shiftKey,e,e.target)});
$("#prevS").addEventListener("click",function(){stopTour();keyStep(-1)});
$("#nextS").addEventListener("click",function(){stopTour();keyStep(1)});

/* ── Interactive Lady Justice Tipping Balance Scale + Progressive Brief Builder (RAM-only, zero storage!) ── */
var scaleTriageEl=$("#scaleTriage"),cmFilterLbl=$("#cmFilterLbl"),cmTriageBtn=$("#cmTriageBtn");
var briefState={step:1,matter:null,track:null,attorney:"",selectedNeeds:[],goalIdx:null,scopes:[],timing:"Routine",balanced:false};
var TRACK_BUNDLES={
  appointed:[0,1,3,4,5,6], /* Court-Appointed: dims private retention */
  retained:[2,3,4,5,6]     /* Privately Retained: dims court-funding motions */
};
var GOAL_OPTS={
  appointed:[
    {b:0,t:"Initial Funding Order",s:"Motion, proposed order & scope"},
    {b:1,t:"Supplemental Funds",s:"Expanded scope & revised estimate"},
    {b:3,t:"Transfer Evidence",s:"Pickup, seals & authorization"},
    {b:4,t:"Designate Expert",s:"CV, testimony list & language"},
    {b:5,t:"Establish Reliability",s:"Method, QA & validation brief"},
    {b:6,t:"Single Document",s:"Choose one targeted draft"}
  ],
  retained:[
    {b:2,t:"Retain Privately",s:"Engagement letter & fee schedule"},
    {b:3,t:"Transfer Evidence",s:"Pickup, seals & authorization"},
    {b:4,t:"Designate Expert",s:"CV, testimony list & language"},
    {b:5,t:"Establish Reliability",s:"Method, QA & validation brief"},
    {b:6,t:"Single Document",s:"Choose one targeted draft"}
  ],
  all:[
    {b:0,t:"Appoint & Fund Expert",s:"Court-appointed defense"},
    {b:2,t:"Retain Privately",s:"Retained / civil / corporate"},
    {b:3,t:"Transfer Evidence",s:"Preservation & hand-off"},
    {b:4,t:"Designate Expert",s:"CV & designation draft"}
  ]
};
var SCOPE_CHIPS=["Phones / Mobile","Computers / Cloud","Storage Media","TSCM Sweep","Custody Transfer","Discreet Handling"];
var TIMING_CHIPS=["Routine","Upcoming Hearing","Urgent"];
function computeScaleTilt(){
  if(briefState.balanced)return 0;
  var base=briefState.track==="retained"?-11:(briefState.track==="appointed"?11:0);
  if(briefState.step===2&&briefState.goalIdx!==null)base=base?(base<0?-7:7):0;
  if(briefState.step===3){
    var w=Math.min(briefState.scopes.length,3)*2.2+(briefState.timing!=="Routine"?2:0);
    if(briefState.track==="appointed")base=Math.min(-1.5,-9+w);
    else if(briefState.track==="retained")base=Math.max(1.5,9-w);
  }
  return +base.toFixed(1);
}
function applyTrackFilter(){
  var hasNeeds=(briefState.selectedNeeds&&briefState.selectedNeeds.length>0);
  var allowed=hasNeeds?briefState.selectedNeeds:(briefState.track?TRACK_BUNDLES[briefState.track]:null);
  $$("#objs li[data-b-row]").forEach(function(li){
    var btn=$("button",li),bi=btn?+btn.getAttribute("data-b"):-1;
    var ok=!allowed||allowed.indexOf(bi)>=0;
    li.classList.toggle("is-excluded",!ok);
    li.classList.toggle("is-dimmed",false);
  });
  $$("#objs li.ed-grp-li").forEach(function(gh){
    var nxt=gh.nextElementSibling,anyVis=false;
    while(nxt&&!nxt.classList.contains("ed-grp-li")){
      if(nxt.matches("[data-b-row]")&&!nxt.classList.contains("is-excluded")){anyVis=true;break}
      nxt=nxt.nextElementSibling;
    }
    gh.hidden=!anyVis;
  });
  if(cmFilterLbl){
    var parts=[];
    if(briefState.matter)parts.push(briefState.matter==="civil"?"Civil Case":"Criminal Defense");
    if(briefState.track)parts.push(briefState.track==="appointed"?"Court-Appointed":"Privately Retained");
    if(briefState.attorney)parts.push(briefState.attorney);
    var cnt=allowed?allowed.length:7;
    parts.push(cnt+(cnt===1?" Suggested Packet":" Suggested Packets"));
    cmFilterLbl.textContent=parts.join(" · ");
  }
}
function renderScaleTriage(){
  if(!scaleTriageEl)return;
  var tilt=computeScaleTilt(),st=briefState.step,trk=briefState.track||"all";
  var body="";
  if(st===1){
    body='<p class="st-q">Step 1 of 3 · How is this matter funded?</p>'+
      '<div class="st-grid">'+
        '<button type="button" class="st-opt" data-st-track="retained" aria-pressed="'+(briefState.track==="retained")+'"><b>Privately Retained</b><small>Retained counsel · Civil / family · Corporate · Private</small></button>'+
        '<button type="button" class="st-opt" data-st-track="appointed" aria-pressed="'+(briefState.track==="appointed")+'"><b>Court-Appointed</b><small>Indigent defense · Public defender · CJA / court order</small></button>'+
      '</div>'+
      '<div class="st-foot">'+
        '<button type="button" class="st-btn ghost" data-st-reset="1">Show All 7 Actions</button>'+
        '<span style="font:400 10.5px/1.2 var(--serif);color:#8EA1B6">Narrows required documents only</span>'+
      '</div>';
  }else if(st===2){
    var opts=GOAL_OPTS[trk]||GOAL_OPTS.all;
    body='<p class="st-q">Step 2 of 3 · What are you trying to do?</p>'+
      '<div class="st-grid">'+opts.map(function(o){
        return '<button type="button" class="st-opt" data-st-goal="'+o.b+'" aria-pressed="'+(briefState.goalIdx===o.b)+'"><b>'+esc(o.t)+'</b><small>'+esc(o.s)+'</small></button>';
      }).join("")+'</div>'+
      '<div class="st-foot">'+
        '<button type="button" class="st-btn ghost" data-st-step="1">← Back</button>'+
        '<button type="button" class="st-btn pri" data-st-step="3">Add Scope Details →</button>'+
      '</div>';
  }else{
    body='<p class="st-q">Step 3 of 3 · Scope &amp; urgency (optional brief)</p>'+
      '<div class="st-grid is-3">'+SCOPE_CHIPS.map(function(c){
        var on=briefState.scopes.indexOf(c)>=0;
        return '<button type="button" class="st-opt is-chip" data-st-scope="'+esc(c)+'" aria-pressed="'+on+'"><b>'+esc(c)+'</b></button>';
      }).join("")+'</div>'+
      '<p class="st-q" style="margin-top:9px">Timeline</p>'+
      '<div class="st-grid is-3">'+TIMING_CHIPS.map(function(tm){
        return '<button type="button" class="st-opt is-chip" data-st-time="'+esc(tm)+'" aria-pressed="'+(briefState.timing===tm)+'"><b>'+esc(tm)+'</b></button>';
      }).join("")+'</div>'+
      '<div class="st-foot">'+
        '<button type="button" class="st-btn ghost" data-st-step="2">← Back</button>'+
        '<button type="button" class="st-btn pri" data-st-finish="1">Balance &amp; Open Packet →</button>'+
      '</div>';
  }
  scaleTriageEl.innerHTML=
    '<div>'+
      '<div class="st-hd"><span class="st-k">Guided Matter Balance · RAM Only</span><button type="button" class="st-skip" data-st-hide="1">View Statue</button></div>'+
      '<h3 class="st-title">'+(briefState.balanced?"Balanced · Packet Ready":briefState.track==="appointed"?"Court-Appointed Track":briefState.track==="retained"?"Privately Retained Track":"Weigh the Matter")+'</h3>'+
      '<p class="st-sub">Each answer tips the beam and trims unnecessary filings — carried forward so you never enter details twice.</p>'+
    '</div>'+
    '<div class="scale-stage" data-track="'+(briefState.track||"none")+'" data-balanced="'+(briefState.balanced?"1":"0")+'" style="--tilt:'+tilt+'deg">'+
      '<svg class="scale-svg" viewBox="0 0 360 128" aria-hidden="true">'+
        '<line x1="180" y1="22" x2="180" y2="112" stroke="rgba(210,224,242,.42)" stroke-width="2.2"/>'+
        '<path d="M148 116h64l-8-6h-48z" fill="rgba(210,224,242,.26)" stroke="rgba(210,224,242,.45)" stroke-width="1"/>'+
        '<g class="scale-beam-g">'+
          '<path d="M46 36h268" stroke="#CBD7E6" stroke-width="2.8" stroke-linecap="round"/>'+
          '<path d="M110 36l70-12 70 12" fill="none" stroke="rgba(59,164,255,.55)" stroke-width="1.2"/>'+
          '<g class="scale-pan-l">'+
            '<path d="M58 36 30 82M58 36 86 82" stroke="rgba(206,220,238,.55)" stroke-width="1.2"/>'+
            '<path class="pan-l-dish" d="M20 82h76c-6 13-19 19-38 19s-32-6-38-19z" fill="rgba(255,255,255,.08)" stroke="#9FB2C8" stroke-width="1.5"/>'+
            '<text x="58" y="114" text-anchor="middle" class="pan-lbl pan-l-txt">Appointed</text>'+
            '<text x="58" y="124" text-anchor="middle" class="pan-sub">Court-funded</text>'+
          '</g>'+
          '<g class="scale-pan-r">'+
            '<path d="M302 36 274 82M302 36 330 82" stroke="rgba(206,220,238,.55)" stroke-width="1.2"/>'+
            '<path class="pan-r-dish" d="M264 82h76c-6 13-19 19-38 19s-32-6-38-19z" fill="rgba(255,255,255,.08)" stroke="#9FB2C8" stroke-width="1.5"/>'+
            '<text x="302" y="114" text-anchor="middle" class="pan-lbl pan-r-txt">Retained</text>'+
            '<text x="302" y="124" text-anchor="middle" class="pan-sub">Private · Civil</text>'+
          '</g>'+
        '</g>'+
        '<polygon class="fulcrum-core" points="180,26 188,36 180,46 172,36" fill="#3BA4FF" stroke="#F0F5FB" stroke-width="1.2"/>'+
      '</svg>'+
    '</div>'+
    '<div>'+
      '<div class="st-steps" aria-hidden="true">'+
        '<span class="st-dot '+(st>1?"is-done":"is-cur")+'"></span>'+
        '<span class="st-dot '+(st>2?"is-done":st===2?"is-cur":"")+'"></span>'+
        '<span class="st-dot '+(briefState.balanced?"is-done":st===3?"is-cur":"")+'"></span>'+
      '</div>'+
      body+
    '</div>';
}
if(scaleTriageEl){
  scaleTriageEl.addEventListener("click",function(e){
    var tr=e.target.closest("[data-st-track]");
    if(tr){
      briefState.track=tr.getAttribute("data-st-track");
      briefState.balanced=false;
      briefState.step=2;
      var defIdx=briefState.track==="retained"?2:0;
      briefState.goalIdx=defIdx;
      showBundle(defIdx);applyTrackFilter();renderScaleTriage();return;
    }
    var gl=e.target.closest("[data-st-goal]");
    if(gl){
      var bi=+gl.getAttribute("data-st-goal");
      briefState.goalIdx=bi;briefState.balanced=false;briefState.step=3;
      showBundle(bi);renderScaleTriage();return;
    }
    var sc=e.target.closest("[data-st-scope]");
    if(sc){
      var val=sc.getAttribute("data-st-scope"),i=briefState.scopes.indexOf(val);
      if(i>=0)briefState.scopes.splice(i,1);else briefState.scopes.push(val);
      briefState.balanced=false;renderScaleTriage();return;
    }
    var tm=e.target.closest("[data-st-time]");
    if(tm){briefState.timing=tm.getAttribute("data-st-time");briefState.balanced=false;renderScaleTriage();return}
    var sp=e.target.closest("[data-st-step]");
    if(sp){briefState.step=+sp.getAttribute("data-st-step");briefState.balanced=false;renderScaleTriage();return}
    if(e.target.closest("[data-st-reset]")){
      briefState={step:1,track:null,goalIdx:null,scopes:[],timing:"Routine",balanced:false};
      applyTrackFilter();showBundle(0);renderScaleTriage();return;
    }
    if(e.target.closest("[data-st-hide]")){s8El.classList.add("triage-min");return}
    if(e.target.closest("[data-st-finish]")){
      briefState.balanced=true;renderScaleTriage();
      if(!ocrState){
        ocrState={label:"Guided Brief Draft",name:"Guided Brief Draft",fields:{court:"",caseNo:"",docDate:""},note:"Prefilled locally from Balance Triage (RAM-only)."};
        var wt=$("#ocrWipeTop");if(wt)wt.disabled=false;
      }
      setTimeout(function(){
        s8El.classList.remove("triage-min");
        s8El.classList.add("has-preview");
        renderDocPreview();showBundle(curBundleIdx);
      },360);
      return;
    }
  });
  renderScaleTriage();applyTrackFilter();
}
/* ── Frontal Close-Up Lady Justice Stage 1 (Q1: Civil / Criminal -> Perspective Glide Q2: Retained / Appointed -> Packet Workspace) ── */
var justiceStageEl=$("#justiceStage"),jsBeamBar=$("#jsBeamBar"),jsGoalsEl=$("#jsGoals"),jsTitleEl=$("#jsTitle"),jsSubEl=$("#jsSub"),jsFollowupEl=$("#jsFollowup"),jsTimer=0;
var JS_IC_FOLIO='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h20l10 10v34H18V10z"/><path d="M38 10v10h10"/><line x1="24" y1="29" x2="42" y2="29"/><line x1="24" y1="36" x2="39" y2="36"/><circle cx="29" cy="45" r="3.6"/><path d="M27.3 48.2 25.8 54 29 52.3 32.2 54l-1.5-5.8"/></svg>';
var JS_IC_COURT='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="32,9 8,21 56,21"/><line x1="11" y1="25" x2="53" y2="25"/><line x1="17" y1="25" x2="17" y2="48"/><line x1="27" y1="25" x2="27" y2="48"/><line x1="37" y1="25" x2="37" y2="48"/><line x1="47" y1="25" x2="47" y2="48"/><line x1="11" y1="48" x2="53" y2="48"/><line x1="7" y1="53" x2="57" y2="53"/></svg>';
function renderJsFollowup(matter){
  if(!jsFollowupEl)return;
  var isCivil=(matter==="civil");
  var retCopy=isCivil
    ?"Family law, custody, commercial, corporate, or private civil engagement."
    :"Retained criminal defense engagement and preservation scope.";
  var appCopy=isCivil
    ?"Court-appointed counsel, guardian ad litem, or court funding authorization."
    :"Indigent defense, public defender, CJA panel, or ex parte funding order.";
  jsFollowupEl.innerHTML=
    '<button type="button" class="jsf-back" data-js-reset-matter="1">← Change Case Type</button>'+
    '<div class="jsf-k">Step 2 of 3 · <span class="jsf-matter-lbl">'+(isCivil?"Civil Case":"Criminal Defense")+'</span></div>'+
    '<h3 class="jsf-title">How is this matter funded?</h3>'+
    '<div class="jsf-grid" role="group" aria-label="Funding type, left to right">'+
      '<button type="button" class="jsf-opt is-left" data-js-track="retained" aria-pressed="'+(briefState.track==="retained"?"true":"false")+'">'+
        '<span class="jsf-ic" aria-hidden="true">'+JS_IC_FOLIO+'</span>'+
        '<span class="jsf-tag">Private Engagement</span>'+
        '<b>Privately Retained</b>'+
        '<span class="jsf-rule" aria-hidden="true"></span>'+
        '<small>'+esc(retCopy)+'</small>'+
      '</button>'+
      '<button type="button" class="jsf-opt is-right" data-js-track="appointed" aria-pressed="'+(briefState.track==="appointed"?"true":"false")+'">'+
        '<span class="jsf-ic" aria-hidden="true">'+JS_IC_COURT+'</span>'+
        '<span class="jsf-tag">Public · Court Order</span>'+
        '<b>Court-Appointed</b>'+
        '<span class="jsf-rule" aria-hidden="true"></span>'+
        '<small>'+esc(appCopy)+'</small>'+
      '</button>'+
    '</div>'+
    '<span class="js-ram jsf-ram">Held strictly in browser memory · zero upload or storage</span>';
}
function renderJsStep3(){
  if(!jsFollowupEl)return;
  var mLbl=briefState.matter==="civil"?"Civil Case":"Criminal Defense";
  var tLbl=briefState.track==="retained"?"Privately Retained":"Court-Appointed";
  var opts=(GOAL_OPTS[briefState.track]||[]);
  var sel=briefState.selectedNeeds||[];
  var rowsHtml=opts.map(function(o){
    var on=sel.indexOf(o.b)>=0;
    return '<button type="button" class="jsf-need'+(on?" is-selected":"")+'" data-js-need="'+o.b+'" aria-pressed="'+(on?"true":"false")+'">'+
      '<span class="jsf-chk" aria-hidden="true">'+(on?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.4 6.5 11.6 12.8 4.6"/></svg>':'')+'</span>'+
      '<span class="jsf-ntxt"><b>'+esc(o.t)+'</b><small>'+esc(o.s)+'</small></span>'+
    '</button>';
  }).join("");
  jsFollowupEl.innerHTML=
    '<button type="button" class="jsf-back" data-js-back-funding="1">← Change Funding Type</button>'+
    '<div class="jsf-k">Step 3 of 3 · <span class="jsf-matter-lbl">'+esc(mLbl)+'</span> · '+esc(tLbl)+'</div>'+
    '<h3 class="jsf-title">Attorney &amp; matter needs</h3>'+
    '<label class="jsf-field" for="jsfAttName">'+
      '<span>Attorney</span>'+
      '<input type="text" id="jsfAttName" value="'+esc(briefState.attorney||"")+'" placeholder="Filing attorney name (optional — prefills draft locally)" autocomplete="off">'+
    '</label>'+
    '<div class="jsf-needs-lbl">Select all needs that pertain</div>'+
    '<div class="jsf-needs" role="group" aria-label="Pertinent case resource needs">'+rowsHtml+'</div>'+
    '<div class="jsf-next-wrap" id="jsfNextWrap"'+(sel.length?"":" hidden")+'>'+
      '<button type="button" class="ed-pri-btn jsf-continue" data-js-prepare="1">Prepare '+sel.length+(sel.length===1?' Suggested Packet →':' Suggested Packets →')+'</button>'+
    '</div>'+
    '<span class="js-ram jsf-ram">Held strictly in browser memory · zero upload or storage</span>';
  var inp=$("#jsfAttName",jsFollowupEl);
  if(inp){
    inp.addEventListener("input",function(){briefState.attorney=inp.value.trim()});
  }
}
function resetJsToStep1(){
  if(!justiceStageEl)return;
  clearTimeout(jsTimer);
  briefState.matter=null;
  briefState.track=null;
  briefState.selectedNeeds=[];
  justiceStageEl.setAttribute("data-qstep","1");
  justiceStageEl.removeAttribute("data-focus-side");
  justiceStageEl.setAttribute("data-tilt","center");
  justiceStageEl.removeAttribute("data-js-lit");
  if(jsBeamBar)jsBeamBar.style.setProperty("--jtilt","0deg");
  $$("[data-js-matter]",justiceStageEl).forEach(function(b){b.setAttribute("aria-pressed","false")});
  if(jsGoalsEl){jsGoalsEl.hidden=true;jsGoalsEl.innerHTML=""}
  if(jsFollowupEl){jsFollowupEl.hidden=true;jsFollowupEl.innerHTML=""}
  if(jsTitleEl)jsTitleEl.textContent="Is this a civil case or a criminal defense case?";
  if(jsSubEl)jsSubEl.textContent="Pre-fill ready-to-file motion, order & engagement bundles from existing records (read solely in temporary browser memory via local client-side text extraction — nothing uploaded, transmitted, stored, or logged).";
  if(window.__atlasBalancePhysics)window.__atlasBalancePhysics.nudge(0);
  if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
}
function setCounselStage(stage){
  clearTimeout(jsTimer);
  if(!s8El)return;
  s8El.setAttribute("data-stage",stage==="weigh"?"weigh":"work");
  if(stage==="weigh"&&justiceStageEl){
    resetJsToStep1();
    return;
  }
  if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
}
if(justiceStageEl){
  /* Gradual photosensitivity-safe overhead downward wing lighting on hover/focus (zero flicker debounce) */
  var jsLitT=0;
  function defaultJsLitSide(){
    var qs=justiceStageEl.getAttribute("data-qstep");
    if(qs==="2"){
      return briefState.matter==="civil"?"left":(briefState.matter==="criminal"?"right":null);
    }
    if(qs==="3"){
      return briefState.track==="retained"?"left":(briefState.track==="appointed"?"right":null);
    }
    return null;
  }
  function setJsLit(side){
    if(jsLitT){clearTimeout(jsLitT);jsLitT=0}
    if(side)justiceStageEl.setAttribute("data-js-lit",side);
    else justiceStageEl.removeAttribute("data-js-lit");
    if(typeof window.__syncCounselBubLit==="function")window.__syncCounselBubLit(side);
  }
  justiceStageEl.addEventListener("pointerover",function(e){
    var mBtn=e.target.closest&&e.target.closest("[data-js-matter]");
    if(mBtn){setJsLit(mBtn.getAttribute("data-js-matter")==="civil"?"left":"right");return}
    var tBtn=e.target.closest&&e.target.closest("[data-js-track]");
    if(tBtn){setJsLit(tBtn.getAttribute("data-js-track")==="retained"?"left":"right")}
  });
  justiceStageEl.addEventListener("pointerout",function(e){
    var btn=e.target.closest&&e.target.closest("[data-js-matter],[data-js-track]");
    if(btn&&(!e.relatedTarget||!btn.contains(e.relatedTarget))){
      if(jsLitT)clearTimeout(jsLitT);
      jsLitT=setTimeout(function(){setJsLit(defaultJsLitSide())},75);
    }
  });
  justiceStageEl.addEventListener("focusin",function(e){
    var mBtn=e.target.closest&&e.target.closest("[data-js-matter]");
    if(mBtn){setJsLit(mBtn.getAttribute("data-js-matter")==="civil"?"left":"right");return}
    var tBtn=e.target.closest&&e.target.closest("[data-js-track]");
    if(tBtn){setJsLit(tBtn.getAttribute("data-js-track")==="retained"?"left":"right")}
  });
  justiceStageEl.addEventListener("focusout",function(){
    setJsLit(defaultJsLitSide());
  });
  justiceStageEl.addEventListener("click",function(e){
    var rst=e.target.closest&&e.target.closest("[data-js-reset-matter]");
    if(rst){resetJsToStep1();return}
    var bFund=e.target.closest&&e.target.closest("[data-js-back-funding]");
    if(bFund&&briefState.matter){
      briefState.track=null;briefState.selectedNeeds=[];
      justiceStageEl.setAttribute("data-qstep","2");
      renderJsFollowup(briefState.matter);
      setJsLit(briefState.matter==="civil"?"left":"right");
      if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
      return;
    }
    var mt=e.target.closest&&e.target.closest("[data-js-matter]");
    if(mt){
      clearTimeout(jsTimer);
      var matter=mt.getAttribute("data-js-matter");
      var isLeft=(matter==="civil");
      briefState.matter=matter;briefState.track=null;briefState.selectedNeeds=[];briefState.balanced=false;briefState.step=1;
      $$("[data-js-matter]",justiceStageEl).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-js-matter")===matter?"true":"false")});
      renderJsFollowup(matter);
      if(jsFollowupEl)jsFollowupEl.hidden=false;
      justiceStageEl.setAttribute("data-qstep","2");
      justiceStageEl.setAttribute("data-focus-side",isLeft?"left":"right");
      justiceStageEl.setAttribute("data-tilt",isLeft?"left":"right");
      setJsLit(isLeft?"left":"right");
      if(jsBeamBar)jsBeamBar.style.setProperty("--jtilt",isLeft?"-8deg":"8deg");
      if(window.__atlasBalancePhysics)window.__atlasBalancePhysics.nudge(isLeft?-24:24);
      if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
      return;
    }
    var tr=e.target.closest&&e.target.closest("[data-js-track]");
    if(tr){
      clearTimeout(jsTimer);
      var track=tr.getAttribute("data-js-track");
      var isRet=(track==="retained");
      briefState.track=track;briefState.selectedNeeds=[];briefState.balanced=false;briefState.step=2;
      justiceStageEl.setAttribute("data-qstep","3");
      setJsLit(isRet?"left":"right");
      if(window.__atlasBalancePhysics)window.__atlasBalancePhysics.nudge(isRet?-20:20);
      renderJsStep3();
      if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
      return;
    }
    var nd=e.target.closest&&e.target.closest("[data-js-need]");
    if(nd){
      var bi=+nd.getAttribute("data-js-need");
      var idx=briefState.selectedNeeds.indexOf(bi);
      if(idx>=0)briefState.selectedNeeds.splice(idx,1);
      else briefState.selectedNeeds.push(bi);
      var on=idx<0;
      nd.classList.toggle("is-selected",on);
      nd.setAttribute("aria-pressed",on?"true":"false");
      var chk=$(".jsf-chk",nd);
      if(chk)chk.innerHTML=on?'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.4 6.5 11.6 12.8 4.6"/></svg>':"";
      var cnt=briefState.selectedNeeds.length;
      var nw=$("#jsfNextWrap",jsFollowupEl),nb=$(".jsf-continue",jsFollowupEl);
      if(nw)nw.hidden=(cnt===0);
      if(nb&&cnt>0)nb.textContent="Prepare "+cnt+(cnt===1?" Suggested Packet →":" Suggested Packets →");
      return;
    }
    var prep=e.target.closest&&e.target.closest("[data-js-prepare]");
    if(prep&&briefState.selectedNeeds.length){
      clearTimeout(jsTimer);
      var inpEl=$("#jsfAttName",jsFollowupEl);
      if(inpEl)briefState.attorney=inpEl.value.trim();
      briefState.selectedNeeds.sort(function(a,b){return a-b});
      var firstB=briefState.selectedNeeds[0];
      briefState.goalIdx=firstB;briefState.step=3;briefState.balanced=true;
      showBundle(firstB);applyTrackFilter();renderScaleTriage();
      if(typeof renderDocPreview==="function")renderDocPreview();
      justiceStageEl.setAttribute("data-tilt","center");
      justiceStageEl.removeAttribute("data-js-lit");
      if(jsBeamBar)jsBeamBar.style.setProperty("--jtilt","0deg");
      s8El.classList.add("has-preview");
      s8El.classList.add("triage-min");
      if(typeof ensureOcrState==="function"){ensureOcrState();if(briefState.attorney){ocrState.fields.attorney=briefState.attorney;ocrState.provenance.attorney="Reused from Step 3"}}
      showBundle(firstB);
      if(typeof renderDocPreview==="function")renderDocPreview();
      if(reduced())setCounselStage("work");
      else jsTimer=setTimeout(function(){setCounselStage("work")},220);
    }
  });
}
if(cmTriageBtn){
  cmTriageBtn.addEventListener("click",function(){
    s8El.classList.remove("has-preview","triage-min");
    briefState.balanced=false;briefState.step=1;
    renderScaleTriage();
    setCounselStage("weigh");
  });
}

/* ---------------- guided tour: ~8s linger, ~4s silky glide ---------------- */
var tour={on:false,t:0};
function tourButtons(){
  $$('[data-go="tour"]').forEach(function(b){
    b.setAttribute("aria-pressed",tour.on?"true":"false");
    var hero=!!b.closest(".hero"),tl=$(".tl",b);
    b.disabled=false;
    b.title=mqRM.matches&&!optInMotion?"Opt-in smooth guided walk through the colonnade (respects reduced motion until clicked).":"";
    tl.textContent=tour.on?(hero?"Pause Guided Tour":"Pause Tour"):(hero?"Start Guided Tour":"Play Tour");
  });
}
function nextTourLeg(){
  if(!tour.on)return;
  var seq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;
  var ni=snakeIdxFor(Math.round(A.c.v))+1;
  if(ni>=seq.length){stopTour();toast("Tour complete. Retain Atlas or Attorney Resources are always one click away on the ribbon.");return}
  goSnakeNode(seq[ni],2200,false).then(function(){if(tour.on){clearTimeout(tour.t);tour.t=setTimeout(nextTourLeg,7000)}});
}
function playTour(){
  if(!desk())return;
  optInMotion=true;
  tour.on=true;tourButtons();
  if(A.asc.v>.01||Math.round(A.c.v)>=LAST){goStop(0,0,false).then(function(){if(tour.on)tour.t=setTimeout(nextTourLeg,8000)});return}
  nextTourLeg();
}
function stopTour(){if(!tour.on)return;tour.on=false;clearTimeout(tour.t);tourButtons();
  if(A.c.mode==="tw"){var v=A.c.v;cT=Math.round(v);follow(A.c,Math.round(v))}}
/* any pointer press outside the tour buttons yields the tour immediately */
doc.addEventListener("pointerdown",function(e){if(tour.on&&!(e.target.closest&&e.target.closest('[data-go="tour"]')))stopTour()},true);

/* ---------------------------------------------------------------------
   Routing + Shareable Hash History (Back / Forward support)
--------------------------------------------------------------------- */
var SECT={home:"s0",services:"sServices",why:"s6","why-advantage":"sArgus","why-themis":"sArgus","why-proof":"sWhyProof","why-methodology":"sWhyProof","why-evidence":"sWhyProof","why-reports":"sWhyProof","why-jury":"sWhyProof","why-packets":"s8","why-portal":"sArgus","why-argus":"sArgus",conveniences:"sConv",sweeps:"s7",team:"recess",counsel:"s8",partners:"s10",argus:"sArgus",coin:"sCoin",olympus:"sOlympus"};
var STOPOF={home:0,services:10,why:6,"why-advantage":12,"why-themis":12,"why-proof":15,"why-methodology":15,"why-evidence":15,"why-reports":15,"why-jury":15,"why-packets":9,"why-portal":12,"why-argus":12,conveniences:7,sweeps:8,counsel:9,partners:11,argus:12,coin:13,olympus:14};
var hashLock=0;
/* Privacy-by-Architecture aggregate telemetry stub: records ONLY opaque allowlisted page routes & feature-use attempts in RAM.
   Never reads, stores, or emits file contents, filenames, OCR output, typed input values, or PII; no persistence or network call unless configured with a first-party endpoint at deployment. */
var AtlasTelemetry=(function(){
  var cfg={endpoint:null,enabled:true};
  var counts={pages:{},features:{}};
  var recent=[];
  var ALLOW_KEYS={route:1,feature:1,slot:1,target:1};
  function cleanToken(v){return String(v||"").toLowerCase().replace(/^#\/?/,"").split("?")[0].replace(/[^a-z0-9/_-]/g,"").slice(0,48)}
  function record(kind,payload){
    if(!cfg.enabled)return;
    var ev={t:Math.floor(Date.now()/3600000)*3600000,ev:kind==="page_view"?"page_view":"feature_use"};
    if(payload&&typeof payload==="object"){
      Object.keys(payload).forEach(function(k){if(ALLOW_KEYS[k])ev[k]=cleanToken(payload[k])});
    }
    if(ev.ev==="page_view"&&ev.route)counts.pages[ev.route]=(counts.pages[ev.route]||0)+1;
    if(ev.ev==="feature_use"&&ev.feature){
      var fk=ev.slot?(ev.feature+":"+ev.slot):(ev.target?(ev.feature+":"+ev.target):ev.feature);
      counts.features[fk]=(counts.features[fk]||0)+1;
    }
    recent.push(ev);if(recent.length>80)recent.shift();
    if(cfg.endpoint&&typeof cfg.endpoint==="string"&&cfg.endpoint.charAt(0)==="/"&&navigator.sendBeacon){
      try{navigator.sendBeacon(cfg.endpoint,new Blob([JSON.stringify(ev)],{type:"application/json"}))}catch(e){}
    }
  }
  return {
    page:function(route){record("page_view",{route:route})},
    feature:function(feature,meta){var p={feature:feature};if(meta&&meta.slot)p.slot=meta.slot;if(meta&&meta.target)p.target=meta.target;record("feature_use",p)},
    configure:function(opts){if(!opts)return;if(typeof opts.enabled==="boolean")cfg.enabled=opts.enabled;if(opts.endpoint===null||(typeof opts.endpoint==="string"&&opts.endpoint.charAt(0)==="/"))cfg.endpoint=opts.endpoint},
    snapshot:function(){return {pages:Object.assign({},counts.pages),features:Object.assign({},counts.features),buffered:recent.length,endpointConfigured:!!cfg.endpoint}}
  };
})();
window.AtlasTelemetry=AtlasTelemetry;
doc.addEventListener("click",function(e){
  var el=e.target&&e.target.closest&&e.target.closest("[data-tp-idx],.div-mcard[data-thread-jump],[data-lib-pick],#s6 [data-read],#s6 .wjd-item,[data-open-exhibits],[data-go=\"retain\"],#atlasBack1Btn,#atlasBackBtn");
  if(!el)return;
  if(el.hasAttribute("data-tp-idx"))AtlasTelemetry.feature("tscm_pentagon_select",{slot:el.getAttribute("data-tp-num")});
  else if(el.classList.contains("div-mcard"))AtlasTelemetry.feature("division_tile_select",{slot:el.getAttribute("data-thread-jump")});
  else if(el.hasAttribute("data-lib-pick"))AtlasTelemetry.feature("library_volume_select",{slot:el.getAttribute("data-lib-pick")});
  else if(el.hasAttribute("data-read"))AtlasTelemetry.feature("specimen_open",{slot:el.getAttribute("data-read")});
  else if(el.classList.contains("wjd-item"))AtlasTelemetry.feature("why_jump_point",{target:el.getAttribute("href")});
  else if(el.hasAttribute("data-open-exhibits"))AtlasTelemetry.feature("exhibits_open");
  else if(el.getAttribute("data-go")==="retain")AtlasTelemetry.feature("open_case_modal");
  else if(el.id==="atlasBack1Btn"||el.id==="atlasBackBtn")AtlasTelemetry.feature("history_back");
},true);

var navStack=[],navPos=0;
var atlasBackBtn=$("#atlasBackBtn"),atlasBackLbl=$("#atlasBackLbl");
var dockHistoryEl=$("#dockHistory"),atlasBack1Btn=$("#atlasBack1Btn"),atlasBack1Lbl=$("#atlasBack1Lbl");
function labelForHash(h){
  var s=String(h||"#home").replace(/^#\/?/,"").toLowerCase().split("?")[0];
  var map={home:"Home",services:"Divisions","services/digital-forensics":"Digital Forensics","services/tscm-hub":"TSCM Services","services/express":"Express Legal","services/evidence":"Evidence","services/argus":"Analysis","services/tscm":"TSCM Services","services/custody":"Custody","services/discreet":"Discreet","services/tscm-vehicle":"Vehicle TSCM","services/tscm-residential":"Residential TSCM","services/tscm-corporate":"Corporate TSCM","services/tscm-armory":"Equipment",why:"Operating Procedures","why/sop":"Operating Procedures","why/advantage":"Atlas Advantage","why/readiness":"Research & Training","why/themis":"Themis Custody","why/methodology":"Methodology","why/evidence":"Evidence Handling","why/proof":"Evidence Handling","why/reports":"Reports & Exhibits","why/jury":"Jury Comparison","why/portal":"Atlas Advantage","why/argus":"Atlas Advantage",argus:"Atlas Advantage",conveniences:"Logistics",team:"About Us","team/frieze":"Founders’ Frieze","team/olympus":"Mount Olympus",olympus:"Mount Olympus",coin:"Coin Registry",counsel:"Attorney Resources",partners:"Strategic Partners"};
  return map[s]||"Previous";
}
function syncBackBtn(){
  var can1=navPos>=1&&navStack.length>1;
  var l1=can1?labelForHash(navStack[navPos-1]):"";
  if(atlasBackBtn){
    atlasBackBtn.hidden=false;
    atlasBackBtn.disabled=!can1;
    if(atlasBackLbl)atlasBackLbl.textContent=can1?("· "+l1):"";
    atlasBackBtn.title=can1?("Go back to "+l1):"At start of visit history";
  }
  if(dockHistoryEl){
    dockHistoryEl.hidden=!can1;
    if(atlasBack1Btn){
      atlasBack1Btn.hidden=!can1;
      atlasBack1Btn.title=can1?("Go back to "+l1+" ("+navPos+(navPos===1?" step":" steps")+" in history)"):"";
      atlasBack1Btn.setAttribute("aria-label",can1?("Go back to "+l1):"Go back");
      if(atlasBack1Lbl)atlasBack1Lbl.textContent=l1;
    }
  }
}
function stepVisitHistory(delta){
  var target=navPos+delta;
  if(target<0||target>=navStack.length)return;
  var prevPos=navPos;
  try{
    history.go(delta);
    setTimeout(function(){
      if(navPos===prevPos){
        navPos=target;
        applyHashRoute(navStack[target],false);
      }
    },180);
  }catch(e){
    navPos=target;
    applyHashRoute(navStack[target],false);
  }
}
var dockJumpBtn=$("#dockJumpBtn"),dockJumpMenu=$("#dockJumpMenu");
var motionToggleBtn=$("#motionToggleBtn"),motionToggleLbl=$("#motionToggleLbl");
function closeDockJump(returnFocus){
  if(!dockJumpMenu)return;
  dockJumpMenu.hidden=true;
  if(dockJumpBtn){
    dockJumpBtn.setAttribute("aria-expanded","false");
    if(returnFocus)dockJumpBtn.focus({preventScroll:true});
  }
}
function toggleDockJump(force){
  if(!dockJumpMenu||!dockJumpBtn)return;
  var open=(force!==undefined)?!!force:dockJumpMenu.hidden;
  if(open){
    if(typeof closeWhyMenu==="function")closeWhyMenu(false);
    if(typeof closeSvcMenu==="function")closeSvcMenu(false);
    if(typeof closeTeamMenu==="function")closeTeamMenu(false);
    dockJumpMenu.hidden=false;
    dockJumpBtn.setAttribute("aria-expanded","true");
  }else closeDockJump(false);
}
if(dockJumpBtn)dockJumpBtn.addEventListener("click",function(e){e.stopPropagation();toggleDockJump()});
doc.addEventListener("click",function(e){
  if(dockJumpMenu&&!dockJumpMenu.hidden&&!e.target.closest("#dockJumpMenu,#dockJumpBtn"))closeDockJump(false);
});
function syncMotionBtn(){
  var isStatic=reduced();
  root.classList.toggle("is-reduced-motion",isStatic);
  if(motionToggleBtn){
    motionToggleBtn.setAttribute("aria-pressed",isStatic?"true":"false");
    motionToggleBtn.title=isStatic?"No-motion static mode active — click to enable smooth gallery motion":"Smooth motion active — click to switch to static (no-motion) mode";
  }
  if(motionToggleLbl)motionToggleLbl.textContent=isStatic?"No Motion":"Motion";
}
if(motionToggleBtn){
  motionToggleBtn.addEventListener("click",function(){
    var nextStatic=!reduced();
    motionPref=nextStatic?"static":"motion";
    optInMotion=!nextStatic;
    if(nextStatic&&tour.on)stopTour();
    syncMotionBtn();
    tourButtons();
    toast(nextStatic?"Static mode (no motion) enabled.":"Smooth gallery motion enabled.");
  });
}
syncMotionBtn();
if(atlasBackBtn)atlasBackBtn.addEventListener("click",function(){stepVisitHistory(-1)});
if(atlasBack1Btn)atlasBack1Btn.addEventListener("click",function(){stopTour();stepVisitHistory(-1)});
(function seedInitialHistory(){
  var initH=(location.hash&&location.hash.length>1)?location.hash:"#home";
  navStack=[initH];navPos=0;
  try{history.replaceState({atlasHash:initH,idx:0},"",initH)}catch(e){}
  AtlasTelemetry.page(initH);
  syncBackBtn();
})();
function hashForWhySec(sec){
  if(sec==="methodology")return "#why/methodology";
  if(sec==="reporting")return "#why/reports";
  if(sec==="jury")return "#why/jury";
  return "#why/evidence";
}
function hashForStop(k,up){
  if(up)return "#team";
  if(k===1)return "#services/evidence";
  if(k===2)return "#services/argus";
  if(k===3)return "#services/tscm";
  if(k===4)return "#services/custody";
  if(k===5)return "#services/discreet";
  if(k===8)return "#services/tscm-"+(curMode==="room"?"corporate":curMode==="residence"?"residential":curMode);
  if(k===12)return "#why/portal";
  if(k===14)return "#team/olympus";
  if(k===15)return hashForWhySec(window.__getWhyProofSec?window.__getWhyProofSec():"evidence");
  return "#"+(STOPROUTE[k]||"home");
}
function pushRouteHash(hash){
  if(hashLock>0||!hash)return;
  var norm=String(hash).toLowerCase();
  if((navStack[navPos]&&String(navStack[navPos]).toLowerCase()===norm)||(location.hash||"#home").toLowerCase()===norm)return;
  navStack=navStack.slice(0,navPos+1);
  navStack.push(hash);
  navPos=navStack.length-1;
  try{history.pushState({atlasHash:hash,idx:navPos},"",hash)}catch(e){try{location.hash=hash}catch(e2){}}
  AtlasTelemetry.page(hash);
  syncBackBtn();
}
function applyHashRoute(raw,instant){
  var h=String(raw||location.hash||"").replace(/^#\/?/,"").toLowerCase().trim();
  if(!h||h==="s0"||h==="journal"||h==="s9")h="home";
  hashLock++;
  try{
    if(typeof closeWhyMenu==="function")closeWhyMenu(false);
    if(typeof closeSvcMenu==="function")closeSvcMenu(false);
    if(typeof closeTeamMenu==="function")closeTeamMenu(false);
    if(typeof closeAttMenu==="function")closeAttMenu(false);
    if(typeof closeDockJump==="function")closeDockJump(false);
    var folEl=$("#folio"),dosEl=$("#dossier"),intEl=$("#intake");
    if(folEl&&!folEl.hidden)closeSheet(folEl);
    if(dosEl&&!dosEl.hidden)closeDossier();
    if(intEl&&!intEl.hidden)closeIntake();
    var dur=instant?0:undefined;
    if(h==="team"){
      if(desk()){enterAboutTenets(!!instant)}else{scrollToId("aboutPillarStage");updateNav(0,true)}
      return;
    }
    if(h==="team/frieze"||h==="recess"){
      if(desk()){
        stopGesture();
        if(instant){hydrateLazyImgs($("#recess"));aboutTenets=true;aboutAnim.v=1;aboutAnim.to=1;root.style.setProperty("--ab","1");body.classList.add("in-about-tenets");cT=0;A.c.v=0;A.c.to=0;A.c.mode=null;A.asc.v=1;A.asc.to=1;A.asc.mode=null;render();updateNav(0,true)}
        else ascendToFrieze(1100);
      }else{scrollToId("recess");updateNav(0,true)}
      return;
    }
    if(h==="home"&&desk()&&(aboutTenets||aboutAnim.v>.01)){exitAboutTenets(!!instant)}
    /* When stepping back via popstate from Founders Recess to any gallery stop, drop asc immediately */
    if(instant&&desk()&&(A.asc.v>.01||A.asc.to>.01)){A.asc.v=0;A.asc.to=0;A.asc.mode=null}
    if(h==="team/olympus"||h==="olympus"){
      if(desk())goStop(14,dur);else{scrollToId("sOlympus");curStopMobile=14}
      updateNav(14,false);return;
    }
    if(h==="coin"||h.indexOf("coin/")===0||h.indexOf("coin?")===0){
      var codeMatch=h.match(/coin[\/?](?:code=)?([a-z0-9\-]+)/i);
      if(desk())goStop(13,dur);else{scrollToId("sCoin");curStopMobile=13}
      updateNav(13,false);
      if(codeMatch&&window.__verifyAtlasCoin)window.__verifyAtlasCoin(codeMatch[1].toUpperCase());
      return;
    }
    if(h==="why/methodology"||h==="why-methodology"){
      if(window.__setWhyProofSec)window.__setWhyProofSec("methodology");
      if(desk())goStop(15,dur);else{scrollToId("sWhyProof");curStopMobile=15}
      updateNav(15,false);return;
    }
    if(h==="why/proof"||h==="why-proof"||h==="why/evidence"||h==="why-evidence"){
      if(window.__setWhyProofSec)window.__setWhyProofSec("evidence");
      if(desk())goStop(15,dur);else{scrollToId("sWhyProof");curStopMobile=15}
      updateNav(15,false);return;
    }
    if(h==="why/reports"||h==="why-reports"||h==="why/exhibits"||h==="why/reporting"){
      if(window.__setWhyProofSec)window.__setWhyProofSec("reporting");
      if(desk())goStop(15,dur);else{scrollToId("sWhyProof");curStopMobile=15}
      updateNav(15,false);return;
    }
    if(h==="why/jury"||h==="why-jury"){
      if(window.__setWhyProofSec)window.__setWhyProofSec("jury");
      if(desk())goStop(15,dur);else{scrollToId("sWhyProof");curStopMobile=15}
      updateNav(15,false);return;
    }
    if(h==="why/packets"||h==="why-packets"){
      if(s8El)s8El.setAttribute("data-stage","work");
      var jsP=$("#justiceStage");if(jsP)jsP.hidden=true;
      if(desk())goStop(9,dur);else{scrollToId("s8");curStopMobile=9}
      updateNav(9,false);return;
    }
    if(h==="why/advantage"||h==="why-advantage"||h==="why/portal"||h==="why-portal"||h==="why/argus"||h==="why-argus"||h==="argus"){
      if(desk()){goStop(12,dur);var saTop=$("#sArgus");if(saTop)saTop.scrollTop=0}else{scrollToId("sArgus");curStopMobile=12}
      updateNav(12,false);return;
    }
    if(h==="why/themis"||h==="why-themis"){
      var jumpTh=function(){var sa=$("#sArgus"),th=$("#agThemisComp");if(sa&&th)sa.scrollTo({top:Math.max(0,sa.scrollTop+th.getBoundingClientRect().top-sa.getBoundingClientRect().top-ENT-18),behavior:instant||reduced()?"auto":"smooth"})};
      if(desk()){goStop(12,dur).then(jumpTh)}else{scrollToId("agThemisComp");curStopMobile=12}
      updateNav(12,false);return;
    }
    if(h==="why/readiness"||h==="why-readiness"){
      var jumpRd=function(){var sa=$("#sArgus"),rc=$("#agReadinessComp");if(sa&&rc)sa.scrollTo({top:Math.max(0,sa.scrollTop+rc.getBoundingClientRect().top-sa.getBoundingClientRect().top-ENT-18),behavior:instant||reduced()?"auto":"smooth"})};
      if(desk()){goStop(12,dur).then(jumpRd)}else{scrollToId("agReadinessComp");curStopMobile=12}
      updateNav(12,false);return;
    }
    if(h==="services/digital-forensics"){desk()?goStop(10,dur):scrollToId("sServices");setTimeout(function(){window.__scrollSvcSec&&window.__scrollSvcSec("df")},90);return}
    if(h==="services/tscm-hub"){desk()?goStop(10,dur):scrollToId("sServices");setTimeout(function(){window.__scrollSvcSec&&window.__scrollSvcSec("tscm")},90);return}
    if(h==="services/express"){desk()?goStop(10,dur):scrollToId("sServices");setTimeout(function(){window.__scrollSvcSec&&window.__scrollSvcSec("express")},90);return}
    if(h==="services/evidence"||h==="s1"){setSnakeTrack("df");desk()?goStop(1,dur):scrollToId("s1");return}
    if(h==="services/argus"||h==="s2"){setSnakeTrack("df");desk()?goStop(2,dur):scrollToId("s2");return}
    if(h==="services/tscm"||h==="s3"){setSnakeTrack("tscm");desk()?goStop(3,dur):scrollToId("s3");return}
    if(h==="services/custody"||h==="s4"){setSnakeTrack("df");desk()?goStop(4,dur):scrollToId("s4");return}
    if(h==="services/discreet"||h==="s5"){desk()?goStop(5,dur):scrollToId("s5");return}
    if(h==="services/tscm-vehicle"){setSnakeTrack("tscm");setTscmMode("vehicle");desk()?goStop(8,dur):scrollToId("s7");return}
    if(h==="services/tscm-residential"||h==="services/tscm-residence"){setSnakeTrack("tscm");setTscmMode("residence");desk()?goStop(8,dur):scrollToId("s7");return}
    if(h==="services/tscm-corporate"||h==="services/tscm-room"){setSnakeTrack("tscm");setTscmMode("room");desk()?goStop(8,dur):scrollToId("s7");return}
    if(h==="services/tscm-armory"){setSnakeTrack("tscm");setTscmMode("armory");desk()?goStop(8,dur):scrollToId("s7");return}
    if(STOPOF[h]!==undefined){
      var k=STOPOF[h];
      if((h==="services"||h==="home")&&typeof window.__resetServicesToAgora==="function")window.__resetServicesToAgora();
      if(!desk()){scrollToId(SECT[h]||"s0");curStopMobile=k;updateNav(k,false)}
      else{if(h==="home")setHomeFocus("none",true);goStop(k,dur);updateNav(k,false)}
    }
  }finally{
    if(instant&&desk())render();
    hashLock=Math.max(0,hashLock-1);
    syncBackBtn();
  }
}
window.addEventListener("popstate",function(e){
  if(e.state&&typeof e.state.idx==="number"){navPos=clamp(e.state.idx,0,Math.max(0,navStack.length-1))}
  else{var fi=navStack.lastIndexOf(location.hash||"#home");if(fi>=0)navPos=fi;else if(navPos>0)navPos--}
  applyHashRoute((e.state&&e.state.atlasHash)||location.hash,true);
  if(typeof focusStopHeading==="function")focusStopHeading(Math.round(A.c.v));
});
window.addEventListener("hashchange",function(){
  if(hashLock>0)return;
  applyHashRoute(location.hash,true);
  if(typeof focusStopHeading==="function")focusStopHeading(Math.round(A.c.v));
});
function scrollToId(id){var el=doc.getElementById(id);if(el)el.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"start"})}
function route(r,src){
  toggleMenu(false);
  if(typeof closeWhyMenu==="function")closeWhyMenu(false);
  if(typeof closeSvcMenu==="function")closeSvcMenu(false);
  if(typeof closeTeamMenu==="function")closeTeamMenu(false);
  if(typeof closeAttMenu==="function")closeAttMenu(false);
  if(typeof closeDockJump==="function")closeDockJump(false);
  clearTimeout(jsTimer);
  /* Top ribbon is ALWAYS a safe escape hatch — auto-clear open sample reader / dossier / intake! */
  var folEl=$("#folio"),dosEl=$("#dossier"),intEl=$("#intake");
  if(folEl&&!folEl.hidden)closeSheet(folEl);
  if(dosEl&&!dosEl.hidden)closeDossier();
  if(r==="retain"){toggleIntake(src);return}
  if(intEl&&!intEl.hidden)closeIntake();
  if(r==="tour"){if(tour.on)stopTour();else playTour();return}
  /* Canonical child routes nested inside Atlas Advantage & Our Team */
  var hashMap={
    "why-methodology":"#why/methodology",
    "why-proof":"#why/evidence","why-evidence":"#why/evidence",
    "why-reports":"#why/reports","why-jury":"#why/jury",
    "why-packets":"#counsel",
    "why-advantage":"#why/advantage","why-themis":"#why/themis",
    "why-portal":"#why/advantage","why-argus":"#why/advantage","argus":"#why/advantage",
    "olympus":"#team/olympus"
  };
  if(r==="why-methodology")window.__setWhyProofSec&&window.__setWhyProofSec("methodology");
  if(r==="why-proof"||r==="why-evidence")window.__setWhyProofSec&&window.__setWhyProofSec("evidence");
  if(r==="why-reports")window.__setWhyProofSec&&window.__setWhyProofSec("reporting");
  if(r==="why-jury")window.__setWhyProofSec&&window.__setWhyProofSec("jury");
  if(r==="why-packets"){if(s8El)s8El.setAttribute("data-stage","work");var jsp=$("#justiceStage");if(jsp)jsp.hidden=true}
  pushRouteHash(hashMap[r]||("#"+r));
  if(!desk()){scrollToId(SECT[r]||"s0");curStopMobile=STOPOF[r]||0;updateNav(curStopMobile,r==="team");return}
  if(r==="team"){
    var av=src&&src.getAttribute&&src.getAttribute("data-about-view");
    if(av==="frieze"){ascendToFrieze(1100);return}
    enterAboutTenets(false);return;
  }
  if(r==="home"){
    setHomeFocus("none",true);
    if(typeof window.__resetServicesToAgora==="function")window.__resetServicesToAgora();
    if(A.asc.v>.01||A.asc.to>.01){descend(true);return}
    if(aboutTenets||aboutAnim.v>.01){exitAboutTenets(false);return}
  }
  if(r==="services"&&typeof window.__resetServicesToAgora==="function"){
    window.__resetServicesToAgora();
  }
  if(r==="counsel"&&s8El&&(!src||!src.getAttribute||!src.getAttribute("data-open-packet"))){
    setCounselStage("weigh");
  }
  var k=STOPOF[r];if(k===undefined)return;
  updateNav(k,false);
  var pFocus=src&&src.getAttribute&&src.getAttribute("data-partner-focus");
  goStop(k).then(function(){
    if(r==="counsel"&&s8El&&s8El.getAttribute("data-stage")==="work"){
      var b=$('#objs button[aria-pressed="true"]');b&&Math.round(A.c.v)===9&&b.focus({preventScroll:true});
    }
    if(r==="partners"&&pFocus){
      var bays=$$("#s10 .q-bay");
      bays.forEach(function(b){b.classList.remove("is-focus-pulse")});
      var tb=bays[+pFocus];
      if(tb){tb.classList.add("is-focus-pulse");setTimeout(function(){tb.classList.remove("is-focus-pulse")},2200)}
    }
  });
}
/* Interactive Home organic half-screen lighting & focus state ("none" | "tscm" | "df") */
var homeFocus="none",homeHover="none",s0El=$("#s0"),homeRaysEl=$("#homeRays");
function setHomeHover(which,silent){
  if(which!=="df"&&which!=="tscm")which="none";
  if(homeHover===which)return;
  homeHover=which;
  if(s0El)s0El.setAttribute("data-hover",which);
  if(homeRaysEl&&homeFocus==="none")homeRaysEl.setAttribute("data-ray",which);
  if(!silent)render();
}
/* ── Unified Gradual Proximity Lighting & Vignette Arrow Engine (0..1 continuous, rAF-damped) ── */
var prox={pl:0,pr:0,tpl:0,tpr:0,el:0,er:0,tel:0,ter:0,ret:0,tret:0,jp:0,tjp:0,px:0,py:0,tpx:0,tpy:0,raf:0};
var recessRetEl=$("#recessReturn"),edgeTscmEl=$("#edgeTscm"),edgeDfEl=$("#edgeDf"),jEdgeEl=$("#jEdgeSwitch"),jEdgeLblEl=$("#jEdgeLbl");
function smoothstep(t){t=clamp(t,0,1);return t*t*(3-2*t)}
function applyProxVars(){
  if(s0El){
    s0El.style.setProperty("--pl",prox.pl.toFixed(3));
    s0El.style.setProperty("--pr",prox.pr.toFixed(3));
    s0El.style.setProperty("--edge-l",prox.el.toFixed(3));
    s0El.style.setProperty("--edge-r",prox.er.toFixed(3));
  }
  if(homeRaysEl){
    homeRaysEl.style.setProperty("--pl",prox.pl.toFixed(3));
    homeRaysEl.style.setProperty("--pr",prox.pr.toFixed(3));
  }
  root.style.setProperty("--hprox",Math.max(prox.pl,prox.pr).toFixed(3));
  if(recessRetEl)recessRetEl.style.setProperty("--ret-prox",prox.ret.toFixed(3));
  if(jEdgeEl)jEdgeEl.style.setProperty("--j-prox",prox.jp.toFixed(3));
  /* Exact matched marble luminance at rest (Atlas 158*.955=150.9 vs Argus 163*.930=151.6); steep lift & deep opposite dimming! */
  if(desk()&&A.c.v<.49&&A.asc.v<.35&&homeFocus==="none"&&!aboutTenets&&aboutAnim.v<.02){
    var sL=SPR[0],sR=SPR[1];
    if(sL&&sL.el){
      sL.el.style.setProperty("--sb",(.955+prox.pl*.14-prox.pr*.44).toFixed(3));
      sL.el.style.setProperty("--pl",prox.pl.toFixed(3));
    }
    if(sR&&sR.el){
      sR.el.style.setProperty("--sb",(.930+prox.pr*.14-prox.pl*.44).toFixed(3));
    }
  }
  /* Subtle restrained parallax inside Founders' Recess preserving all 4 outer pilasters! */
  if(desk()&&A.asc.v>.85&&!recessEl.classList.contains("zoomed")&&!reduced()){
    plate.style.transition="none";
    plate.style.transform="translate(calc(-50% + "+(-prox.px*4).toFixed(2)+"px),calc(-50% + "+(-prox.py*3).toFixed(2)+"px)) scale(1.006)";
  }
}
function proxStep(){
  prox.raf=0;
  var k=reduced()?1:.085;
  var keys=[["pl","tpl"],["pr","tpr"],["el","tel"],["er","ter"],["ret","tret"],["jp","tjp"],["px","tpx"],["py","tpy"]];
  var moving=false;
  for(var i=0;i<keys.length;i++){
    var a=keys[i][0],b=keys[i][1],d=prox[b]-prox[a];
    if(Math.abs(d)<.0012){prox[a]=prox[b]}
    else{prox[a]+=d*k;moving=true}
  }
  applyProxVars();
  if(moving)prox.raf=requestAnimationFrame(proxStep);
}
function kickProx(){if(!prox.raf)prox.raf=requestAnimationFrame(proxStep)}
function updateProxFromPointer(cx,cy){
  if(!desk())return;
  var up=A.asc.v>.5,k0=Math.round(A.c.v);
  prox.tpl=0;prox.tpr=0;prox.tel=0;prox.ter=0;prox.tret=0;prox.tjp=0;prox.tpx=0;prox.tpy=0;
  if(up&&!recessEl.classList.contains("zoomed")){
    var distBot=Math.max(0,innerHeight-cy);
    prox.tret=smoothstep(1-distBot/Math.max(190,H*.42));
    prox.tpx=clamp((cx/W-.5)*2,-1,1);
    prox.tpy=clamp((cy/Math.max(1,innerHeight)-.5)*2,-1,1);
  }else if(!up&&A.c.v<.49){
    if(homeFocus==="none"){
      var nx=(cx/Math.max(1,W))-.5;
      /* Wide calm 38% center zone around headline/buttons = ZERO glow or spazziness!
         Steep non-linear growth toward outer flanks as cursor deliberately approaches either statue. */
      if(nx<-.19)prox.tpl=Math.pow(smoothstep((-nx-.19)/.28),1.85);
      else if(nx>.19)prox.tpr=Math.pow(smoothstep((nx-.19)/.28),1.85);
      var hTag=prox.tpl>.35?"tscm":prox.tpr>.35?"df":"none";
      if(hTag!==homeHover){homeHover=hTag;if(s0El)s0El.setAttribute("data-hover",hTag)}
    }else if(homeFocus==="df"){
      prox.tel=smoothstep(1-cx/Math.max(210,W*.28));
    }else if(homeFocus==="tscm"){
      prox.ter=smoothstep(1-(W-cx)/Math.max(210,W*.28));
    }
  }else if(!up&&k0===10){
    prox.tjp=smoothstep(1-(W-cx)/Math.max(170,W*.24));
  }
  kickProx();
}
doc.addEventListener("pointermove",function(e){updateProxFromPointer(e.clientX,e.clientY)},{passive:true});
doc.addEventListener("pointerleave",function(){
  prox.tpl=prox.tpr=prox.tel=prox.ter=prox.tret=prox.tjp=prox.tpx=prox.tpy=0;
  if(homeHover!=="none"){homeHover="none";if(s0El)s0El.setAttribute("data-hover","none")}
  kickProx();
});
if(jEdgeEl){
  jEdgeEl.addEventListener("click",function(){
    applyPageVariant("journal",col==="journal"?"cases":"journal",true,false);
  });
}

/* ── In-Place Home Discipline Switcher (swaps statue & body copy WITHOUT changing sides!) ── */
var HOME_TABS={
  df:{
    order:["mobile","computers","custody","discreet"],
    cur:"mobile",
    spriteIdx:1, /* locked RIGHT */
    defCut:"assets/argus-cut.webp",defFb:"assets/argus-museum.webp",
    items:{
      mobile:{badge:"Digital Forensics · Mobile",kick:"Digital Forensics · Argus Intelligence",title:"Mobile device forensics.",
        body:"iOS and Android handsets, encrypted backups, messaging databases, location telemetry and app artifacts — parsed with validated tools plus manual verification.",
        chips:[["Handset extractions","FFS & advanced logical"],["App databases","SQLite, plist & WAL"],["Timeline analysis","Cross-source check"],["Custom parsers","Validated in-house"]],
        cut:"assets/argus-cut.webp",fb:"assets/argus-museum.webp",stop:2,sample:"sp-report",sampleLbl:"Sample Report ↗",obj:"analyze",
        note:"Written procedures reference SWGDE & NIST CFTT guidance; tool outputs are observations, not conclusions."},
      computers:{badge:"Digital Forensics · Acquisition",kick:"Digital Forensics · Atlas Acquisition",title:"Computers, cloud & pickup.",
        body:"Write-blocked imaging for workstations, servers, removable media and authorized cloud accounts — pickup, courier coordination and evidence-room sealing handled end to end.",
        chips:[["Forensic imaging","Write-blocked & verified"],["Cloud accounts","Scoped & hash-logged"],["Pickup logistics","Courier or on-site"],["Evidence seals","Documented from intake"]],
        cut:"assets/atlas-cut.webp",fb:"assets/atlas-museum.webp",stop:1,sample:"sp-custody",sampleLbl:"Custody Log ↗",obj:"acquire",
        note:"Fast intake; thorough write-blocked acquisition takes the time the evidence requires."},
      custody:{badge:"Digital Forensics · Custody & Defense",kick:"Digital Forensics · Evidence Stewardship",title:"Chain of custody & defense.",
        body:"Barcode-only intake tags, cryptographic hash logs at every transfer, peer-reviewed reports written in plain English and defensible courtroom testimony.",
        chips:[["Faraday isolation","Barcode-only labeling"],["Hash verification","Intake through delivery"],["Peer-reviewed QA","Hypothesis testing"],["Expert testimony","Hearing & trial support"]],
        cut:"assets/themis-cut.webp",fb:"assets/themis-statue.webp",stop:4,sample:"sp-decl",sampleLbl:"Declaration ↗",obj:"custody",
        note:"Planned cross-org custody network; nothing shares automatically without written agreement."},
      discreet:{badge:"Digital Forensics · Discreet Handling",kick:"Digital Forensics · Safety-Sensitive",title:"Discreet evidence intake.",
        body:"Careful contact windows, neutral billing descriptors and advocate coordination for survivor-facing or high-sensitivity forensic matters.",
        chips:[["Safe scheduling","Authorized windows only"],["Neutral billing","Minimized identifiers"],["Account hygiene","Security-key concepts"],["Advocate-aligned","Safety stays first"]],
        cut:"assets/soteria-cut.webp",fb:"assets/soteria-statue.webp",stop:5,sample:"sp-custody",sampleLbl:"Custody Log ↗",obj:"discreet",
        note:"Proposed protocol. Safety planning stays with advocates; survivor matters are never publicized."}
    }
  },
  tscm:{
    order:["room","armory","vehicle","discreet"],
    cur:"room",
    spriteIdx:0, /* locked LEFT */
    defCut:"assets/atlas-cut.webp",defFb:"assets/atlas-museum.webp",
    items:{
      room:{badge:"TSCM · Full Team Sweep",kick:"TSCM · Technical Surveillance Countermeasures",title:"Rooms, offices & chambers.",
        body:"Full-team physical counter-surveillance combining wideband RF spectrum baselining, non-linear junction detection, optical lens sweeps and thermal anomaly checks.",
        chips:[["RF baselining","Ambient vs. anomalous"],["NLJD sweeps","Dormant semiconductors"],["Optical & thermal","Pinholes & heat draw"],["Written findings","Scope & observations"]],
        cut:"assets/atlas-cut.webp",fb:"assets/atlas-museum.webp",tmode:"room",sample:"sp-tscm",sampleLbl:"Sample TSCM ↗",obj:"tscm",
        note:"No inspection guarantees detection of every device. Reports document scope, method and observations."},
      armory:{badge:"TSCM · Equipment & Capabilities",kick:"TSCM · Equipment & Capabilities",title:"Equipment & capabilities.",
        body:"Discreet fixture, outlet, HVAC, wiring and smart-device inspections using dedicated portable field instrumentation without disrupting the household.",
        chips:[["Dedicated kit","Portable RF & NLJD"],["Fixture checks","Lighting, power & trim"],["Network review","Rogue Wi-Fi / BLE"],["Discreet arrival","Plain-label logistics"]],
        cut:"assets/talos-v2-cut.webp",fb:"assets/talos-v2-statue.webp",tmode:"residence",sample:"sp-tscm",sampleLbl:"Sample TSCM ↗",obj:"tscm",
        note:"Instrumentation reflects baseline field TSCM workflow; exact scope stated per engagement."},
      vehicle:{badge:"TSCM · Vehicle Inspection",kick:"TSCM · Vehicle Inspection",title:"Vehicle tracker inspections.",
        body:"Systematic undercarriage, wheel-well, OBD-II, wiring harness, cabin cavity and RF/cellular emission checks for covert GPS or audio hardware.",
        chips:[["OBD-II & harness","Wired taps & draws"],["Exterior bays","Bumpers & wheel wells"],["Cellular / GPS","Active & burst checks"],["Photo log","Condition documented"]],
        cut:"assets/talos-v2-cut.webp",fb:"assets/talos-v2-statue.webp",tmode:"vehicle",sample:"sp-tscm",sampleLbl:"Sample TSCM ↗",obj:"tscm",
        note:"No inspection guarantees detection of every dormant or externally removed tracker."},
      discreet:{badge:"TSCM · Discreet Handling",kick:"TSCM · Safety-Sensitive Sweep",title:"Safety-sensitive sweeps.",
        body:"Quiet off-hours coordination, survivor-advocate communication channels and strict minimization of identifying locations or metadata.",
        chips:[["Off-hours access","Minimal visibility"],["Advocate relay","Consent-first contact"],["Minimized records","Location codes only"],["Non-publicized","Zero case promotion"]],
        cut:"assets/soteria-cut.webp",fb:"assets/soteria-statue.webp",tmode:"room",sample:"sp-tscm",sampleLbl:"Sample TSCM ↗",obj:"discreet",
        note:"Proposed protocol. Safety planning stays with advocates; survivor matters are never publicized."}
    }
  }
};
function swapHomeSprite(side,cut,fb){
  var cfg=HOME_TABS[side],sp=cfg&&SPR[cfg.spriteIdx];
  if(!sp||!sp.el)return;
  var img=$("img:not(.atlas-ring-glow)",sp.el);if(!img)return;
  if(img.getAttribute("src")===cut)return;
  if(reduced()){img.setAttribute("data-fb",fb);img.setAttribute("src",cut);return}
  img.classList.add("is-swapping");
  setTimeout(function(){
    img.setAttribute("data-fb",fb);
    img.setAttribute("src",cut);
    requestAnimationFrame(function(){img.classList.remove("is-swapping")});
  },95);
}
var hfFadeTimer={df:0,tscm:0};
function setHomeSubTab(side,key,swapNow){
  var cfg=HOME_TABS[side];if(!cfg||!cfg.items[key])return;
  var changed=(cfg.cur!==key);
  cfg.cur=key;
  var it=cfg.items[key],pfx=side==="df"?"#hfDf":"#hfTscm";
  var pan=$(pfx);
  $$(pfx+"Cards [data-htab]").forEach(function(b){
    var on=b.getAttribute("data-htab")===(side+":"+key);
    b.classList.toggle("is-active",on);
    b.setAttribute("aria-pressed",on?"true":"false");
  });
  function writeDetail(){
    var bg=$(pfx+"Badge span");if(bg)bg.textContent=it.badge;
    var kk=$(pfx+"Kick");if(kk)kk.textContent=it.kick;
    var tt=$(pfx+"Title");if(tt)tt.textContent=it.title;
    var bb=$(pfx+"Body");if(bb)bb.textContent=it.body;
    var nn=$(pfx+"Note");if(nn)nn.textContent=it.note;
    var ch=$(pfx+"Chips");
    if(ch)ch.innerHTML=it.chips.map(function(c){return '<span><b>'+esc(c[0])+'</b> <small>· '+esc(c[1])+'</small></span>'}).join("");
    var ret=$(pfx+"Retain");if(ret)ret.setAttribute("data-obj",it.obj);
    var smp=$(pfx+"Sample");if(smp){smp.setAttribute("data-read",it.sample);smp.textContent=it.sampleLbl}
    var op=$(pfx+"Open");
    if(op){
      if(side==="df")op.setAttribute("data-stop-jump",String(it.stop));
      else op.setAttribute("data-tmode-jump",it.tmode);
    }
  }
  clearTimeout(hfFadeTimer[side]);
  if(swapNow&&changed&&pan&&!reduced()){
    pan.classList.add("is-text-fade");
    hfFadeTimer[side]=setTimeout(function(){
      writeDetail();
      requestAnimationFrame(function(){pan.classList.remove("is-text-fade")});
    },95);
  }else{
    writeDetail();
    if(pan)pan.classList.remove("is-text-fade");
  }
  if(swapNow&&homeFocus===side){swapHomeSprite(side,it.cut,it.fb);render()}
}
function stepHomeSubTab(side,dir){
  var cfg=HOME_TABS[side];if(!cfg)return;
  var i=cfg.order.indexOf(cfg.cur);if(i<0)i=0;
  setHomeSubTab(side,cfg.order[(i+dir+cfg.order.length)%cfg.order.length],true);
}
function restoreNativeHomeSprites(){
  swapHomeSprite("tscm",HOME_TABS.tscm.defCut,HOME_TABS.tscm.defFb);
  swapHomeSprite("df","assets/justice-body-cut.webp","assets/justice-statue.webp");
}
setHomeSubTab("df","mobile",false);
setHomeSubTab("tscm","room",false);

function setHomeFocus(which,silent){
  if(which!=="df"&&which!=="tscm")which="none";
  homeFocus=which;homeHover="none";
  if(which==="tscm"||which==="df")setSnakeTrack(which);
  prox.tpl=prox.tpr=prox.tel=prox.ter=0;
  if(s0El){s0El.setAttribute("data-focus",which);s0El.setAttribute("data-hover","none")}
  if(homeRaysEl)homeRaysEl.setAttribute("data-ray",which);
  var hD=$("#hfDf"),hT=$("#hfTscm");
  if(hD)hD.setAttribute("aria-hidden",which==="df"?"false":"true");
  if(hT)hT.setAttribute("aria-hidden",which==="tscm"?"false":"true");
  if(which==="none")restoreNativeHomeSprites();
  else setHomeSubTab(which,HOME_TABS[which].cur,true);
  kickProx();
  if(!silent)render();
}
$$(".hd-side").forEach(function(el){
  var t=el.getAttribute("data-hfocus");
  el.addEventListener("focus",function(){if(desk()&&homeFocus==="none"&&A.c.v<.4){prox.tpl=t==="tscm"?1:0;prox.tpr=t==="df"?1:0;kickProx()}});
  el.addEventListener("blur",function(){prox.tpl=prox.tpr=0;kickProx()});
});

/* Colorway switcher: B.C.E. (default, Cool Carrara Marble = "carrara") <-> A.D. (High-Tech Obsidian & Dark Teal = "future") */
function setStone(mode,fromParent){
  if(mode==="pentelic")mode="carrara";
  if(mode!=="carrara"&&mode!=="future")return;
  root.setAttribute("data-stone",mode);
  $$("[data-stone-set]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-stone-set")===mode?"true":"false")});
  drawSpectrum(performance.now());
  if(!fromParent&&typeof saveVarCache==="function"){varPrefs.stone=mode;saveVarCache()}
  if(!fromParent&&window.parent&&window.parent!==window){
    try{window.parent.postMessage({type:"atlas-stone",mode:mode},"*")}catch(e){}
  }
}
window.__setStone=setStone;

/* Per-page independent variant controller + UI-only localStorage cache
   (Stores ONLY layout pick IDs — strictly zero document/OCR/case data!) */
var VAR_KEY="atlas_studio_variants_v1";
var VAR_DEFS={
  home:{label:"Home",opts:[["a","A · Squares & Rays"],["b","B · Minimal CTAs"],["c","C · With Lede"],["d","D · Opus Brief"]]},
  services:{label:"Services",opts:[["d","D · Editorial Ledger"]]},
  why:{label:"Why Atlas",opts:[["a","A · Fork Bridge"],["b","B · Marble Tiles"],["c","C · Matrix"]]},
  conveniences:{label:"Conveniences",opts:[["a","A · Marble Tablets"],["b","B · Obsidian Cards"]]},
  sweeps:{label:"TSCM",opts:[["vehicle","A · Vehicle TSCM"],["residence","B · Residential TSCM"],["room","C · Corporate TSCM"],["armory","D · Armory"]]},
  team:{label:"Our Team",opts:[["a","A · Tactile Plaques"],["b","B · Etched Stone"],["c","C · Obsidian Plaques"]]},
  counsel:{label:"Counsel",opts:[["a","A · Obsidian Menu"],["b","B · Marble Bench"],["c","C · Full SSD Scale"]]},
  partners:{label:"Strategic Partners",opts:[["a","A · Standard"],["b","B · Compact"]]},
  argus:{label:"ARGUS",opts:[["a","A · Gunmetal Portal"]]},
  coin:{label:"Atlas Coin",opts:[["a","A · Public Concept"]]},
  olympus:{label:"Mount Olympus",opts:[["a","A · Marble Gallery"]]},
  "why-proof":{label:"Why Atlas · Proof",opts:[["evidence","A · Evidence Handling"],["reporting","B · Reporting & Exhibits"],["jury","C · Jury Comparison"]]}
};
var VAR_DEFAULTS={home:"a",services:"d",why:"a",conveniences:"a",sweeps:"vehicle",team:"a",counsel:"a",partners:"a",argus:"a",coin:"a",olympus:"a","why-proof":"evidence",stone:"carrara"};
var COPY_OPTS=[["base","Opus Base"],["codex","Codex Sol"],["claude","Opus 5.5"]];
var varPrefs={copy:{}};
Object.keys(VAR_DEFAULTS).forEach(function(k){varPrefs[k]=VAR_DEFAULTS[k]});
try{
  var rawPref=localStorage.getItem(VAR_KEY);
  if(rawPref){
    var parsed=JSON.parse(rawPref);
    if(parsed&&typeof parsed==="object"){
      Object.keys(VAR_DEFAULTS).forEach(function(k){if(typeof parsed[k]==="string")varPrefs[k]=parsed[k]});
      if(parsed.copy&&typeof parsed.copy==="object"){
        Object.keys(VAR_DEFS).forEach(function(p){
          var cv=parsed.copy[p];
          if(cv==="base"||cv==="codex"||cv==="claude")varPrefs.copy[p]=cv;
        });
      }
    }
  }
}catch(e){}
/* Snapshot canonical Opus Base copy so multi-model per-page switching is 100% lossless & offline */
function txtOf(sel){var el=$(sel);return el?el.textContent:""}
var BASE_COPY={
  home:{
    kick:txtOf("#s0 .hero > .kick"),hl1:txtOf("#s0 .hero .hl-1"),hl2:txtOf("#s0 .hero .hl-2"),
    lede:txtOf("#s0 .home-sub-c"),
    sigTscmTitle:txtOf(".home-sig.is-l b"),sigTscmSub:txtOf(".home-sig.is-l small"),
    sigDfTitle:txtOf(".home-sig.is-r b"),sigDfSub:txtOf(".home-sig.is-r small")
  },
  services:{},
  why:{kick:txtOf("#s6 .why-head .kick"),title:txtOf("#whyT"),dfTitle:"",tscmTitle:""},
  sweeps:{title:txtOf("#tscmT"),body:txtOf("#tscmSub")},
  team:{kick:txtOf("#recess .recess-label .kick"),title:txtOf("#recessT"),cap:txtOf("#recess .recess-label .cap-it")},
  counsel:{title:txtOf("#arT"),sub:txtOf("#s8 .counsel-menu .s-sub"),triageTitle:"Is this a civil case or a criminal defense case?",triageSub:"Select a side below to continue to retention options — or skip straight to all seven bundles."},
  partners:{title:txtOf("#ptT"),sub:txtOf("#s10 .ch-head > p")}
};
[1,2,3,4,5].forEach(function(i){
  BASE_COPY.services["s"+i]={
    title:txtOf("#svcT"+i),body:txtOf("#s"+i+" .panel .body"),cta:txtOf("#s"+i+" .panel .acts .act")
  };
});
function setTxtFade(sel,val,doFade){
  var el=$(sel);if(!el||typeof val!=="string"||!val)return;
  if(el.textContent===val)return;
  el.textContent=val;
  if(doFade&&!reduced()){el.classList.remove("copy-swap-fade");void el.offsetWidth;el.classList.add("copy-swap-fade")}
}
function applyPageCopy(page,packId,persist,fromParent,doFade){
  if(packId!=="base"&&packId!=="codex"&&packId!=="claude")packId="base";
  if(!varPrefs.copy)varPrefs.copy={};
  varPrefs.copy[page]=packId;
  var ext=(window.__ATLAS_COPY_PACKS&&window.__ATLAS_COPY_PACKS[packId])||null;
  var d=(packId==="base"||!ext)?BASE_COPY[page]:(ext[page]||BASE_COPY[page]);
  if(d){
    if(page==="home"){
      setTxtFade("#s0 .hero > .kick",d.kick,doFade);
      setTxtFade("#s0 .hero .hl-1",d.hl1,doFade);
      setTxtFade("#s0 .hero .hl-2",d.hl2,doFade);
      setTxtFade("#s0 .home-sub-c",d.lede,doFade);
      setTxtFade(".home-sig.is-l b",d.sigTscmTitle,doFade);
      setTxtFade(".home-sig.is-l small",d.sigTscmSub,doFade);
      setTxtFade(".home-sig.is-r b",d.sigDfTitle,doFade);
      setTxtFade(".home-sig.is-r small",d.sigDfSub,doFade);
    }else if(page==="services"){
      [1,2,3,4,5].forEach(function(i){
        var sd=d["s"+i];if(!sd)return;
        setTxtFade("#svcT"+i,sd.title,doFade);
        setTxtFade("#s"+i+" .panel .body",sd.body,doFade);
        setTxtFade("#s"+i+" .panel .acts .act",sd.cta,doFade);
      });
    }else if(page==="why"){
      setTxtFade("#s6 .why-head .kick",d.kick,doFade);
      setTxtFade("#whyT",d.title,doFade);
      var fws=$$("#s6 .fork-wing .fw-head h3");
      if(fws[0]&&d.dfTitle)fws[0].textContent=d.dfTitle;
      if(fws[1]&&d.tscmTitle)fws[1].textContent=d.tscmTitle;
    }else if(page==="sweeps"){
      setTxtFade("#tscmT",d.title,doFade);
      setTxtFade("#tscmSub",d.body,doFade);
    }else if(page==="why-proof"){
    if(typeof window.__setWhyProofSec==="function")window.__setWhyProofSec(val);
  }else if(page==="team"){
      setTxtFade("#recess .recess-label .kick",d.kick,doFade);
      setTxtFade("#recessT",d.title,doFade);
      setTxtFade("#recess .recess-label .cap-it",d.cap,doFade);
    }else if(page==="counsel"){
      setTxtFade("#arT",d.title,doFade);
      setTxtFade("#s8 .counsel-menu .s-sub",d.sub,doFade);
      if(!briefState.track){
        setTxtFade("#jsTitle",d.triageTitle||BASE_COPY.counsel.triageTitle,doFade);
        setTxtFade("#jsSub",d.triageSub||BASE_COPY.counsel.triageSub,doFade);
      }
    }else if(page==="partners"){
      setTxtFade("#ptT",d.title,doFade);
      setTxtFade("#s10 .ch-head > p",d.sub,doFade);
    }
  }
  if(persist)saveVarCache();
  syncVariantBar();
  if(!fromParent&&window.parent&&window.parent!==window){
    try{window.parent.postMessage({type:"atlas-variant-state",page:activeRouteKey(),prefs:varPrefs},"*")}catch(e){}
  }
}
function saveVarCache(){
  try{localStorage.setItem(VAR_KEY,JSON.stringify(varPrefs))}catch(e){}
}
function activeRouteKey(){
  var up=desk()&&A.asc.v>.5;
  var k=desk()?Math.round(A.c.v):curStopMobile;
  return up?"team":(STOPROUTE[k]||"home");
}
function applyPageVariant(page,val,persist,fromParent){
  var def=VAR_DEFS[page];if(!def)return;
  if(!def.opts.some(function(o){return o[0]===val}))val=VAR_DEFAULTS[page];
  varPrefs[page]=val;
  if(page==="why"){setWhyVar(val)}
  else if(page==="sweeps"){setTscmMode(val)}
  else if(page==="why-proof"){
    if(typeof window.__setWhyProofSec==="function")window.__setWhyProofSec(val);
  }else if(page==="team"){
    root.setAttribute("data-v-team",val);
  }else if(page==="counsel"){
    var ji=$("#justiceImg");
    if(ji)ji.src="assets/justice-body-cut.webp";
    root.setAttribute("data-v-counsel",val);
  }else{
    root.setAttribute("data-v-"+page,val);
  }
  if(persist)saveVarCache();
  syncVariantBar();
  if(!fromParent&&window.parent&&window.parent!==window){
    try{window.parent.postMessage({type:"atlas-variant-state",page:activeRouteKey(),prefs:varPrefs},"*")}catch(e){}
  }
}
function cyclePageVariant(dir){
  var p=activeRouteKey(),def=VAR_DEFS[p];if(!def)return;
  var cur=varPrefs[p]||VAR_DEFAULTS[p];
  var idx=def.opts.findIndex(function(o){return o[0]===cur});if(idx<0)idx=0;
  var next=def.opts[(idx+dir+def.opts.length)%def.opts.length][0];
  applyPageVariant(p,next,true,false);
}
function resetAllVariants(fromParent){
  Object.keys(VAR_DEFAULTS).forEach(function(k){varPrefs[k]=VAR_DEFAULTS[k]});
  varPrefs.copy={};
  try{localStorage.removeItem(VAR_KEY)}catch(e){}
  setStone(VAR_DEFAULTS.stone,true);
  Object.keys(VAR_DEFS).forEach(function(p){
    applyPageVariant(p,VAR_DEFAULTS[p],false,true);
    applyPageCopy(p,"base",false,true,false);
  });
  syncVariantBar();
  if(!fromParent&&window.parent&&window.parent!==window){
    try{window.parent.postMessage({type:"atlas-variant-state",page:activeRouteKey(),prefs:varPrefs},"*")}catch(e){}
  }
}
function syncVariantBar(){
  var p=activeRouteKey(),def=VAR_DEFS[p]||VAR_DEFS.home;
  var pgEl=$("#vbPage"),plEl=$("#vbPills"),cpEl=$("#vbCopyPills");
  if(pgEl)pgEl.textContent=def.label+" ·";
  if(plEl){
    plEl.innerHTML=def.opts.map(function(o){
      return '<button type="button" data-vb-set="'+o[0]+'" aria-pressed="'+(varPrefs[p]===o[0])+'">'+esc(o[1])+'</button>';
    }).join("");
  }
  if(cpEl){
    var curC=(varPrefs.copy&&varPrefs.copy[p])||"base";
    cpEl.innerHTML=COPY_OPTS.map(function(o){
      return '<button type="button" data-vb-copy="'+o[0]+'" aria-pressed="'+(curC===o[0])+'">'+esc(o[1])+'</button>';
    }).join("");
  }
  var skyWrap=$("#vbSkyWrap");
  if(skyWrap){
    skyWrap.hidden=(p!=="team");
    if(typeof syncSkyButtons==="function")syncSkyButtons();
  }
  if(window.parent&&window.parent!==window){
    try{window.parent.postMessage({type:"atlas-variant-state",page:p,prefs:varPrefs},"*")}catch(e){}
  }
}
var vbBar=$("#variantBar"),sbarShowBtn=$("#sbarShow");
if(vbBar){
  vbBar.addEventListener("click",function(e){
    var b=e.target.closest("[data-vb-set]");if(b){applyPageVariant(activeRouteKey(),b.getAttribute("data-vb-set"),true,false);return}
    var cb=e.target.closest("[data-vb-copy]");if(cb){applyPageCopy(activeRouteKey(),cb.getAttribute("data-vb-copy"),true,false,true);return}
    var sb=e.target.closest("[data-sky-set]");if(sb&&typeof setOfficeWeather==="function"){setOfficeWeather(sb.getAttribute("data-sky-set"),"preview fixture",true);return}
    if(e.target.closest("#vbPrev")){cyclePageVariant(-1);return}
    if(e.target.closest("#vbNext")){cyclePageVariant(1);return}
    if(e.target.closest("#vbReset")){resetAllVariants(false);toast("Layout variants & model copy reset to defaults");return}
    if(e.target.closest("#vbHide")){root.classList.add("sbar-off");onResize();return}
  });
}
if(sbarShowBtn)sbarShowBtn.addEventListener("click",function(){root.classList.remove("sbar-off");onResize()});
/* Capture Why Atlas base wing titles right after initial render & hydrate cached UI picks */
var fws0=$$("#s6 .fork-wing .fw-head h3");
if(fws0[0])BASE_COPY.why.dfTitle=fws0[0].textContent;
if(fws0[1])BASE_COPY.why.tscmTitle=fws0[1].textContent;
if(varPrefs.stone&&varPrefs.stone!==root.getAttribute("data-stone"))setStone(varPrefs.stone,true);
Object.keys(VAR_DEFS).forEach(function(p){
  if(varPrefs[p]!==VAR_DEFAULTS[p])applyPageVariant(p,varPrefs[p],false,true);
  if(varPrefs.copy&&varPrefs.copy[p]&&varPrefs.copy[p]!=="base")applyPageCopy(p,varPrefs.copy[p],false,true,false);
});
syncVariantBar();

window.addEventListener("message",function(e){
  if(!e.data)return;
  if(e.data.type==="atlas-stone")setStone(e.data.mode,true);
  else if(e.data.type==="atlas-variant-set")applyPageVariant(e.data.page||activeRouteKey(),e.data.val,true,true);
  else if(e.data.type==="atlas-copy-set")applyPageCopy(e.data.page||activeRouteKey(),e.data.val,true,true,true);
  else if(e.data.type==="atlas-variant-cycle")cyclePageVariant(e.data.dir||1);
  else if(e.data.type==="atlas-variant-reset")resetAllVariants(true);
  else if(e.data.type==="atlas-variant-sync")syncVariantBar();
  else if(e.data.type==="atlas-key"&&typeof handleNavKey==="function")handleNavKey(e.data.key,!!e.data.shiftKey,null,doc.activeElement);
});
doc.addEventListener("keydown",function(e){
  var t=e.target;if(t&&(t.matches("input,select,textarea")||e.metaKey||e.ctrlKey||e.altKey))return;
  if(e.key==="c"||e.key==="C"){
    e.preventDefault();
    var curSt=root.getAttribute("data-stone")||"carrara";
    var next=curSt==="future"?"carrara":"future";
    setStone(next);
    toast(next==="future"?"Era: A.D. · High-Tech Obsidian & Dark Teal Parthenon":"Era: B.C.E. · Cool Carrara Marble");
  }else if(e.key==="["){e.preventDefault();cyclePageVariant(-1)}
  else if(e.key==="]"){e.preventDefault();cyclePageVariant(1)}
});

doc.addEventListener("click",function(e){
  var loItem=e.target.closest(".panel .loadout li");
  if(loItem){
    var pSec=loItem.closest(".svc"),pBtn=pSec&&$('[data-go="retain"]',pSec);
    if(pBtn){openIntake(pBtn);return}
  }
  var htab=e.target.closest("[data-htab]");
  if(htab){
    e.preventDefault();stopTour();
    var parts=htab.getAttribute("data-htab").split(":");
    setHomeSubTab(parts[0],parts[1],true);return;
  }
  var hfBtn=e.target.closest("[data-hfocus]");
  if(hfBtn){
    e.preventDefault();stopTour();
    var targetF=hfBtn.getAttribute("data-hfocus");
    if(!desk()){scrollToId(targetF==="tscm"?"s7":"s2");return}
    setHomeFocus(targetF);return;
  }
  var stBtn=e.target.closest("[data-stone-set]");
  if(stBtn){setStone(stBtn.getAttribute("data-stone-set"));return}
  var opk=e.target.closest("[data-open-packet]");
  if(opk){
    e.preventDefault();stopTour();
    var kind=opk.getAttribute("data-open-packet");
    if(s8El)s8El.setAttribute("data-stage","work");
    var js=$("#justiceStage");if(js)js.hidden=true;
    if(kind==="transfer"){
      briefState.track="retained";showBundle(3);
      if(cmFilterLbl)cmFilterLbl.textContent="Private Retention · Transfer Evidence";
    }else{
      briefState.track="appointed";showBundle(0);
      if(cmFilterLbl)cmFilterLbl.textContent="Court-Appointed · Demo Packet";
      runFictionalPacketDemo();
    }
    pushRouteHash("#counsel");
    if(!desk()){scrollToId("s8");curStopMobile=9;updateNav(9,false);return}
    goStop(9);return;
  }
  var sf=e.target.closest("[data-snake-flip]");
  if(sf){e.preventDefault();setSnakeTrack(snakeTrack==="tscm"?"df":"tscm");$$(".panel .svc-rail").forEach(function(nav){var sec=nav.closest(".stop");var sk=sec?+sec.getAttribute("data-k"):1;nav.outerHTML=svcRailHtml(sk)});toast("Snake scroll order set: "+(snakeTrack==="tscm"?"TSCM first → Digital Forensics → Why Atlas":"Digital Forensics first → TSCM → Why Atlas"));return}
  var ssc=e.target.closest("[data-svc-sec]");
  if(ssc){e.preventDefault();toggleMenu(false);closeSvcMenu(false);closeWhyMenu(false);closeTeamMenu(false);closeAttMenu(false);closeDockJump(false);stopTour();var secKey=ssc.getAttribute("data-svc-sec");var focusKey=ssc.getAttribute("data-svc-focus")||"";var hMap={df:"#services/digital-forensics",tscm:"#services/tscm-hub",express:"#services/express"};pushRouteHash(hMap[secKey]||"#services");if(!desk()){scrollToId("sServices");setTimeout(function(){window.__scrollSvcSec&&window.__scrollSvcSec(secKey,focusKey)},120);return}goStop(10).then(function(){setTimeout(function(){window.__scrollSvcSec&&window.__scrollSvcSec(secKey,focusKey)},80)});return}
  var avBtn=e.target.closest("[data-about-view]:not([data-go])");
  if(avBtn){e.preventDefault();if(window.__setAboutView)window.__setAboutView(avBtn.getAttribute("data-about-view"));return}
  var aasc=e.target.closest("[data-aa-scroll]");
  if(aasc){e.preventDefault();var zEl=doc.getElementById(aasc.getAttribute("data-aa-scroll"));if(zEl)zEl.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"start"});return}
  var sj=e.target.closest("[data-stop-jump]");
  if(sj){e.preventDefault();toggleMenu(false);closeSvcMenu(false);closeWhyMenu(false);closeTeamMenu(false);closeDockJump(false);stopTour();var stTr=sj.getAttribute("data-set-track");if(stTr)setSnakeTrack(stTr);var sk=+sj.getAttribute("data-stop-jump");pushRouteHash(hashForStop(sk,false));if(!desk()){scrollToId("s"+sk);return}goStop(sk);return}
  var tj=e.target.closest("[data-tmode-jump]");
  if(tj){e.preventDefault();toggleMenu(false);closeSvcMenu(false);closeWhyMenu(false);closeTeamMenu(false);closeDockJump(false);stopTour();setSnakeTrack("tscm");var tmVal=tj.getAttribute("data-tmode-jump");setTscmMode(tmVal);pushRouteHash("#services/tscm-"+(tmVal==="room"?"corporate":tmVal==="residence"?"residential":tmVal));if(!desk()){scrollToId("s7");return}goStop(8);return}
  var g=e.target.closest("[data-go]");
  if(g){e.preventDefault();route(g.getAttribute("data-go"),g);return}
  var rd=e.target.closest("[data-read]");
  if(rd){e.preventDefault();if(!unravelSpecimenInline(rd.getAttribute("data-read"),rd))openReader(rd.getAttribute("data-read"),rd);return}
  var n=e.target.closest(".niche,.niche-plate,.niche-m");
  if(n){openDossier(n.getAttribute("data-f"),n);return}
  var cvl=e.target.closest("[data-cv]");
  if(cvl){e.preventDefault();toast("Permanent route reserved: "+cvl.getAttribute("href")+" — the verified CV is published here only after founder review.");return}
});
var menuBtn=$("#menuBtn"),navList=$("#navList");
var mobDrawer=$("#mobileNavDrawer"),mobBackdrop=$("#mobileNavBackdrop"),mndCloseBtn=$("#mndCloseBtn");
var mndWhyToggle=$("#mndWhyToggle"),mndWhySub=$("#mndWhySub");
var mndSvcToggle=$("#mndSvcToggle"),mndSvcSub=$("#mndSvcSub");
var mndTeamToggle=$("#mndTeamToggle"),mndTeamSub=$("#mndTeamSub");
var whyMenu=$("#whyMenu"),navWhyLink=$("#navWhyLink"),navWhyLi=$("#navWhyLi");
var svcMenu=$("#svcMenu"),navSvcLink=$("#navSvcLink"),navSvcLi=$("#navSvcLi");
var teamMenu=$("#teamMenu"),navTeamLink=$("#navTeamLink"),navTeamLi=$("#navTeamLi");
var attMenu=$("#attMenu"),navAttLink=$("#navAttLink"),navAttLi=$("#navAttLi");
var whyHoverT=0,svcHoverT=0,teamHoverT=0,attHoverT=0;

function positionFloatingMenu(li,menu,fallbackW){
  if(!menu||menu.hidden||!li)return;
  var lr=li.getBoundingClientRect();
  var er=ent?ent.getBoundingClientRect():lr;
  var mw=menu.offsetWidth||fallbackW||360;
  var left=Math.max(12,Math.min(window.innerWidth-mw-12,lr.left+lr.width/2-mw/2));
  menu.style.left=Math.round(left)+"px";
  menu.style.top=Math.round(er.bottom+2)+"px";
}
function positionWhyMenu(){positionFloatingMenu(navWhyLi,whyMenu,360)}
function positionSvcMenu(){positionFloatingMenu(navSvcLi,svcMenu,760)}
function positionTeamMenu(){positionFloatingMenu(navTeamLi,teamMenu,392)}
function positionAttMenu(){positionFloatingMenu(navAttLi,attMenu,384)}
function openAttMenu(focusFirst){
  if(!attMenu||root.classList.contains("nav-compact"))return;
  closeWhyMenu(false);closeSvcMenu(false);closeTeamMenu(false);closeDockJump(false);
  clearTimeout(attHoverT);
  attMenu.hidden=false;
  positionAttMenu();
  requestAnimationFrame(function(){attMenu.classList.add("is-open")});
  if(navAttLink)navAttLink.setAttribute("aria-expanded","true");
  if(focusFirst){var f=attMenu.querySelector(".wm-item");f&&f.focus({preventScroll:true})}
}
function closeAttMenu(returnFocus){
  if(!attMenu)return;
  clearTimeout(attHoverT);
  attMenu.classList.remove("is-open");
  attMenu.hidden=true;
  if(navAttLink){
    navAttLink.setAttribute("aria-expanded","false");
    if(returnFocus)navAttLink.focus({preventScroll:true});
  }
}
if(navAttLink){
  navAttLink.addEventListener("keydown",function(e){
    if(e.key==="ArrowDown"){e.preventDefault();openAttMenu(true)}
    else if(e.key==="Escape"&&attMenu&&!attMenu.hidden){e.preventDefault();closeAttMenu(true)}
  });
}
if(navAttLi&&attMenu){
  navAttLi.addEventListener("mouseenter",function(){if(!root.classList.contains("nav-compact")){clearTimeout(attHoverT);openAttMenu(false)}});
  navAttLi.addEventListener("mouseleave",function(){attHoverT=setTimeout(function(){closeAttMenu(false)},180)});
  attMenu.addEventListener("mouseenter",function(){clearTimeout(attHoverT)});
  attMenu.addEventListener("mouseleave",function(){attHoverT=setTimeout(function(){closeAttMenu(false)},180)});
  attMenu.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault();closeAttMenu(true)}});
}
function openWhyMenu(focusFirst){
  if(!whyMenu||root.classList.contains("nav-compact"))return;
  closeSvcMenu(false);closeTeamMenu(false);if(typeof closeAttMenu==="function")closeAttMenu(false);closeDockJump(false);
  clearTimeout(whyHoverT);
  whyMenu.hidden=false;
  positionWhyMenu();
  requestAnimationFrame(function(){whyMenu.classList.add("is-open")});
  if(navWhyLink)navWhyLink.setAttribute("aria-expanded","true");
  if(focusFirst){var f=whyMenu.querySelector(".wm-item");f&&f.focus({preventScroll:true})}
}
function closeWhyMenu(returnFocus){
  if(!whyMenu)return;
  clearTimeout(whyHoverT);
  whyMenu.classList.remove("is-open");
  whyMenu.hidden=true;
  if(navWhyLink){
    navWhyLink.setAttribute("aria-expanded","false");
    if(returnFocus)navWhyLink.focus({preventScroll:true});
  }
}
function openSvcMenu(focusFirst){
  if(!svcMenu||root.classList.contains("nav-compact"))return;
  closeWhyMenu(false);closeTeamMenu(false);if(typeof closeAttMenu==="function")closeAttMenu(false);closeDockJump(false);
  clearTimeout(svcHoverT);
  svcMenu.hidden=false;
  positionSvcMenu();
  requestAnimationFrame(function(){svcMenu.classList.add("is-open")});
  if(navSvcLink)navSvcLink.setAttribute("aria-expanded","true");
  if(focusFirst){var f=svcMenu.querySelector(".wm-item");f&&f.focus({preventScroll:true})}
}
function closeSvcMenu(returnFocus){
  if(!svcMenu)return;
  clearTimeout(svcHoverT);
  svcMenu.classList.remove("is-open");
  svcMenu.hidden=true;
  if(navSvcLink){
    navSvcLink.setAttribute("aria-expanded","false");
    if(returnFocus)navSvcLink.focus({preventScroll:true});
  }
}
function openTeamMenu(focusFirst){
  if(!teamMenu||root.classList.contains("nav-compact"))return;
  closeWhyMenu(false);closeSvcMenu(false);if(typeof closeAttMenu==="function")closeAttMenu(false);closeDockJump(false);
  clearTimeout(teamHoverT);
  teamMenu.hidden=false;
  positionTeamMenu();
  if(typeof positionAttMenu==="function")positionAttMenu();
  requestAnimationFrame(function(){teamMenu.classList.add("is-open")});
  if(navTeamLink)navTeamLink.setAttribute("aria-expanded","true");
  if(focusFirst){var f=teamMenu.querySelector(".wm-item");f&&f.focus({preventScroll:true})}
}
function closeTeamMenu(returnFocus){
  if(!teamMenu)return;
  clearTimeout(teamHoverT);
  teamMenu.classList.remove("is-open");
  teamMenu.hidden=true;
  if(navTeamLink){
    navTeamLink.setAttribute("aria-expanded","false");
    if(returnFocus)navTeamLink.focus({preventScroll:true});
  }
}
if(navWhyLink){
  navWhyLink.addEventListener("keydown",function(e){
    if(e.key==="ArrowDown"){e.preventDefault();openWhyMenu(true)}
    else if(e.key==="Escape"&&whyMenu&&!whyMenu.hidden){e.preventDefault();closeWhyMenu(true)}
  });
}
if(navWhyLi&&whyMenu){
  navWhyLi.addEventListener("mouseenter",function(){if(!root.classList.contains("nav-compact")){clearTimeout(whyHoverT);openWhyMenu(false)}});
  navWhyLi.addEventListener("mouseleave",function(){whyHoverT=setTimeout(function(){closeWhyMenu(false)},180)});
  whyMenu.addEventListener("mouseenter",function(){clearTimeout(whyHoverT)});
  whyMenu.addEventListener("mouseleave",function(){whyHoverT=setTimeout(function(){closeWhyMenu(false)},180)});
  whyMenu.addEventListener("keydown",function(e){
    if(e.key==="Escape"){e.preventDefault();closeWhyMenu(true)}
  });
}
if(navSvcLink){
  navSvcLink.addEventListener("keydown",function(e){
    if(e.key==="ArrowDown"){e.preventDefault();openSvcMenu(true)}
    else if(e.key==="Escape"&&svcMenu&&!svcMenu.hidden){e.preventDefault();closeSvcMenu(true)}
  });
}
if(navSvcLi&&svcMenu){
  navSvcLi.addEventListener("mouseenter",function(){if(!root.classList.contains("nav-compact")){clearTimeout(svcHoverT);openSvcMenu(false)}});
  navSvcLi.addEventListener("mouseleave",function(){svcHoverT=setTimeout(function(){closeSvcMenu(false)},180)});
  svcMenu.addEventListener("mouseenter",function(){clearTimeout(svcHoverT)});
  svcMenu.addEventListener("mouseleave",function(){svcHoverT=setTimeout(function(){closeSvcMenu(false)},180)});
  svcMenu.addEventListener("keydown",function(e){
    if(e.key==="Escape"){e.preventDefault();closeSvcMenu(true)}
  });
}
if(navTeamLink){
  navTeamLink.addEventListener("keydown",function(e){
    if(e.key==="ArrowDown"){e.preventDefault();openTeamMenu(true)}
    else if(e.key==="Escape"&&teamMenu&&!teamMenu.hidden){e.preventDefault();closeTeamMenu(true)}
  });
}
if(navTeamLi&&teamMenu){
  navTeamLi.addEventListener("mouseenter",function(){if(!root.classList.contains("nav-compact")){clearTimeout(teamHoverT);openTeamMenu(false)}});
  navTeamLi.addEventListener("mouseleave",function(){teamHoverT=setTimeout(function(){closeTeamMenu(false)},180)});
  teamMenu.addEventListener("mouseenter",function(){clearTimeout(teamHoverT)});
  teamMenu.addEventListener("mouseleave",function(){teamHoverT=setTimeout(function(){closeTeamMenu(false)},180)});
  teamMenu.addEventListener("keydown",function(e){
    if(e.key==="Escape"){e.preventDefault();closeTeamMenu(true)}
  });
}
doc.addEventListener("click",function(e){
  if(whyMenu&&!whyMenu.hidden&&!e.target.closest("#whyMenu,#navWhyLi"))closeWhyMenu(false);
  if(svcMenu&&!svcMenu.hidden&&!e.target.closest("#svcMenu,#navSvcLi"))closeSvcMenu(false);
  if(teamMenu&&!teamMenu.hidden&&!e.target.closest("#teamMenu,#navTeamLi"))closeTeamMenu(false);
  if(attMenu&&!attMenu.hidden&&!e.target.closest("#attMenu,#navAttLi"))closeAttMenu(false);
});

function toggleMenu(on){
  var isOpen=mobDrawer?!mobDrawer.hidden:navList.classList.contains("open");
  if(on===undefined)on=!isOpen;
  if(on){closeWhyMenu(false);closeSvcMenu(false);closeTeamMenu(false);if(typeof closeAttMenu==="function")closeAttMenu(false);closeDockJump(false)}
  navList.classList.remove("open");
  if(mobDrawer){
    if(on&&ent){
      var er=ent.getBoundingClientRect();
      root.style.setProperty("--mob-nav-top",Math.max(48,Math.round(er.bottom))+"px");
    }
    mobDrawer.hidden=!on;
    if(mobBackdrop)mobBackdrop.hidden=!on;
    /* Sync stone buttons inside external drawer */
    var curSt=root.getAttribute("data-stone")||"carrara";
    $$("#mobileNavDrawer [data-stone-set]").forEach(function(b){
      b.setAttribute("aria-pressed",b.getAttribute("data-stone-set")===curSt?"true":"false");
    });
    if(on&&mndCloseBtn)setTimeout(function(){mndCloseBtn.focus({preventScroll:true})},20);
  }
  if(menuBtn)menuBtn.setAttribute("aria-expanded",on?"true":"false");
}
if(menuBtn)menuBtn.addEventListener("click",function(e){e.stopPropagation();toggleMenu()});
if(mndCloseBtn)mndCloseBtn.addEventListener("click",function(){toggleMenu(false);menuBtn&&menuBtn.focus({preventScroll:true})});
if(mobBackdrop)mobBackdrop.addEventListener("click",function(){toggleMenu(false)});
if(mndWhyToggle&&mndWhySub){
  mndWhyToggle.addEventListener("click",function(){
    var open=mndWhySub.hidden;
    mndWhySub.hidden=!open;
    mndWhyToggle.setAttribute("aria-expanded",open?"true":"false");
  });
}
if(mndSvcToggle&&mndSvcSub){
  mndSvcToggle.addEventListener("click",function(){
    var open=mndSvcSub.hidden;
    mndSvcSub.hidden=!open;
    mndSvcToggle.setAttribute("aria-expanded",open?"true":"false");
  });
}
if(mndTeamToggle&&mndTeamSub){
  mndTeamToggle.addEventListener("click",function(){
    var open=mndTeamSub.hidden;
    mndTeamSub.hidden=!open;
    mndTeamToggle.setAttribute("aria-expanded",open?"true":"false");
  });
}
doc.addEventListener("keydown",function(e){
  if(e.key==="Escape"){
    if(whyMenu&&!whyMenu.hidden){e.preventDefault();closeWhyMenu(true);return}
    if(svcMenu&&!svcMenu.hidden){e.preventDefault();closeSvcMenu(true);return}
    if(teamMenu&&!teamMenu.hidden){e.preventDefault();closeTeamMenu(true);return}
    if(attMenu&&!attMenu.hidden){e.preventDefault();closeAttMenu(true);return}
    if(dockJumpMenu&&!dockJumpMenu.hidden){e.preventDefault();closeDockJump(true);return}
    if(mobDrawer&&!mobDrawer.hidden){e.preventDefault();toggleMenu(false);menuBtn&&menuBtn.focus({preventScroll:true});return}
  }
});

/* Dynamic single-row ribbon guard: enforces ONE crisp unclipped row on resize AND enlarged browser text! */
function syncRibbonCompactMode(){
  if(!ent||!navList)return;
  if(window.innerWidth<=1060){
    root.classList.add("nav-compact");
    closeWhyMenu(false);
    closeSvcMenu(false);
    closeTeamMenu(false);
    return;
  }
  var wasCompact=root.classList.contains("nav-compact");
  root.classList.remove("nav-compact");
  var fr=$("#ent .frieze"),nw=$("#ent .navwrap");
  var overflow=false;
  if(fr&&nw){
    if(fr.scrollWidth>fr.clientWidth+2||nw.scrollWidth>nw.clientWidth+2)overflow=true;
    var items=$$("#navList>li>a");
    if(!overflow&&items.length){
      var baseTop=Math.round(items[0].getBoundingClientRect().top);
      var frRect=fr.getBoundingClientRect();
      for(var i=0;i<items.length;i++){
        var r=items[i].getBoundingClientRect();
        if(Math.abs(Math.round(r.top)-baseTop)>4||r.right>frRect.right-1||r.height>54){overflow=true;break}
        if(items[i].scrollWidth>items[i].clientWidth+2){overflow=true;break}
      }
      var acts=$("#ent .ent-acts");
      if(acts&&acts.getBoundingClientRect().right>window.innerWidth-1)overflow=true;
    }
  }
  root.classList.toggle("nav-compact",overflow);
  if(overflow){closeWhyMenu(false);closeSvcMenu(false);closeTeamMenu(false)}
  else if(wasCompact&&mobDrawer&&!mobDrawer.hidden){toggleMenu(false)}
  positionWhyMenu();
  positionSvcMenu();
  positionTeamMenu();
  if(typeof positionAttMenu==="function")positionAttMenu();
}
window.addEventListener("resize",syncRibbonCompactMode);
setTimeout(syncRibbonCompactMode,0);
if(window.ResizeObserver&&ent){try{new ResizeObserver(syncRibbonCompactMode).observe(ent)}catch(e){}}

/* mobile: keep the ribbon's "where you are" honest while scrolling */
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(en){
    if(desk())return;
    en.forEach(function(x){if(!x.isIntersecting)return;var id=x.target.id;
      if(id==="recess"){updateNav(0,true);return}
      var k=+x.target.getAttribute("data-k");if(!isNaN(k)){curStopMobile=k;updateNav(k,false)}});
  },{rootMargin:"-45% 0px -50% 0px"});
  stops.concat([$("#recess")]).forEach(function(s){io.observe(s)});
}

/* ---------------------------------------------------------------------
   Sheets & focus
--------------------------------------------------------------------- */
var openers=new Map();
function openSheet(el,opener,html){
  el.innerHTML=html;el.hidden=false;openers.set(el,opener||doc.activeElement);
  var f=$(FOCUSABLE,el);setTimeout(function(){(f||el).focus({preventScroll:true})},30);
}
function closeSheet(el){
  if(el.hidden)return;el.hidden=true;el.innerHTML="";
  var o=openers.get(el);openers.delete(el);if(o&&o.focus&&doc.contains(o))o.focus({preventScroll:true});
}
doc.addEventListener("keydown",function(e){
  if(e.key!=="Tab")return;
  var el=!$("#folio").hidden?$("#folio"):!$("#dossier").hidden?$("#dossier"):null;
  if(!el)return;
  var f=$$(FOCUSABLE,el).filter(function(x){return x.offsetParent!==null});if(!f.length)return;
  var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&doc.activeElement===a){e.preventDefault();z.focus()}
  else if(!e.shiftKey&&doc.activeElement===z){e.preventDefault();a.focus()}
  else if(!el.contains(doc.activeElement)){e.preventDefault();a.focus()}
});

/* Founder dossier: continuous directional camera orbit around FIXED marble frieze (zero crossfade
   between partners, zero ghosted faces, zero transform-origin reset!) + configurable auto-scroll bio
   carousel (default ON, pauses on hover/focus/scroll/selection/offscreen/hidden; manual in reduced motion). */
window.ATLAS_BIO_CAROUSEL_CFG={settleMs:5000,pxPerSec:18,bottomHoldMs:8000,shortBioHoldMs:9000,orbitMs:920};
var recessEl=$("#recess"),curFounderSlug=null,curFounderIdx=-1,dosTimer=0,revTimer=0,orbitSwapT=0;
var bioCar={pausedManual:false,pausedBy:new Set(),phase:"idle",tId:0,rafId:0,lastTs:0,orbitCount:0,lastDir:0,forceLongBio:false};
var bioIo=("IntersectionObserver" in window)?new IntersectionObserver(function(en){
  en.forEach(function(e){if(e.isIntersecting)bioCarRelease("offscreen");else bioCarHold("offscreen")});
},{threshold:0.1}):null;

function bioCarActive(){return !bioCar.pausedManual&&bioCar.pausedBy.size===0&&!reduced()&&!doc.hidden&&!!curFounderSlug&&!$("#dossier").hidden}
function bioCarSyncBtn(){
  var b=$("#dosAutoToggle"),st=$("#dosAutoStat");
  var isPaused=bioCar.pausedManual||reduced()||bioCar.pausedBy.size>0;
  if(b){
    b.setAttribute("aria-pressed",bioCar.pausedManual?"true":"false");
    b.textContent=bioCar.pausedManual?"Play":"Pause";
  }
  if(st){
    if(reduced())st.textContent="Manual · reduced motion";
    else if(bioCar.pausedManual)st.textContent="Paused";
    else if(bioCar.pausedBy.size>0)st.textContent="Paused ("+Array.from(bioCar.pausedBy)[0]+")";
    else if(bioCar.phase==="scroll")st.textContent="Auto-scrolling bio…";
    else if(bioCar.phase==="hold-bottom")st.textContent="Holding at end…";
    else st.textContent="Auto-advance active";
  }
}
function bioCarStopTimers(){clearTimeout(bioCar.tId);cancelAnimationFrame(bioCar.rafId);bioCar.tId=0;bioCar.rafId=0}
function bioCarHold(reason){bioCar.pausedBy.add(reason);bioCarStopTimers();bioCarSyncBtn()}
function bioCarRelease(reason){
  bioCar.pausedBy.delete(reason);
  if(bioCarActive()&&!bioCar.tId&&!bioCar.rafId)bioCarSchedule(true);
  bioCarSyncBtn();
}
function bioCarSchedule(resume){
  bioCarStopTimers();
  var cfg=window.ATLAS_BIO_CAROUSEL_CFG;
  if(!bioCarActive()){bioCar.phase="paused";bioCarSyncBtn();return}
  var box=$("#dosBioScroll");
  if(!box)return;
  var overflow=box.scrollHeight-box.clientHeight>6;
  if(!overflow){
    bioCar.phase="hold-short";bioCarSyncBtn();
    bioCar.tId=setTimeout(function(){if(bioCarActive())stepFounder(1,"timer")},cfg.shortBioHoldMs);
    return;
  }
  var atBottom=box.scrollTop>=box.scrollHeight-box.clientHeight-2;
  if(atBottom){
    bioCar.phase="hold-bottom";bioCarSyncBtn();
    bioCar.tId=setTimeout(function(){if(bioCarActive())stepFounder(1,"timer")},cfg.bottomHoldMs);
    return;
  }
  bioCar.phase="settle";bioCarSyncBtn();
  bioCar.tId=setTimeout(function(){
    if(!bioCarActive())return;
    bioCar.phase="scroll";bioCar.lastTs=performance.now();bioCarSyncBtn();
    function tick(now){
      if(!bioCarActive())return;
      var dt=Math.min(100,now-bioCar.lastTs)/1000;bioCar.lastTs=now;
      var curBox=$("#dosBioScroll");if(!curBox)return;
      var maxTop=Math.max(0,curBox.scrollHeight-curBox.clientHeight);
      if(maxTop<=2){bioCarSchedule(true);return}
      curBox.scrollTop=Math.min(maxTop,curBox.scrollTop+cfg.pxPerSec*dt);
      if(curBox.scrollTop>=maxTop-1){
        bioCar.phase="hold-bottom";bioCarSyncBtn();
        bioCar.tId=setTimeout(function(){if(bioCarActive())stepFounder(1,"timer")},cfg.bottomHoldMs);
        return;
      }
      bioCar.rafId=requestAnimationFrame(tick);
    }
    bioCar.rafId=requestAnimationFrame(tick);
  },resume?1200:cfg.settleMs);
}
doc.addEventListener("visibilitychange",function(){if(doc.hidden)bioCarHold("tab");else bioCarRelease("tab")});
doc.addEventListener("selectionchange",function(){
  var sel=window.getSelection&&window.getSelection();
  var box=$("#dosBioScroll");
  var has=sel&&!sel.isCollapsed&&box&&box.contains(sel.anchorNode);
  if(has)bioCarHold("selection");else if(bioCar.pausedBy.has("selection"))bioCarRelease("selection");
});

/* Permanent 50% 50% transform-origin math -> continuous directional orbit across fixed marble frieze! */
function plateTransformForFounder(f,orbitYawDeg){
  var pw=plate.offsetWidth,ph=plate.offsetHeight;
  var availH=Math.max(420,H-ENT);
  var nicheCx=(f.box[0]+f.box[2]/2)/100;
  var nicheCy=((f.box[1]+87.5)/2)/100;
  var nicheHpx=ph*(49.0/100);
  var sc=clamp((availH*.78)/Math.max(120,nicheHpx),1.58,2.10);
  var cardW=Math.min(540,W*.45),rightGap=clamp(W*.034,24,54);
  var targetX=(W-cardW-rightGap)*.48;
  var targetY=availH*.49;
  /* With fixed origin 50% 50%, offset from center scales by sc: tx = targetX - W/2 - (nicheCx - 0.5)*pw*sc */
  var tx=targetX-W*.50-(nicheCx-.5)*pw*sc;
  var ty=targetY-availH*.50-(nicheCy-.5)*ph*sc;
  var ry=orbitYawDeg||0;
  return "translate3d(calc(-50% + "+tx.toFixed(1)+"px),calc(-50% + "+ty.toFixed(1)+"px),0) scale("+sc.toFixed(3)+") rotateY("+ry.toFixed(2)+"deg)";
}
function zoomPlateToFounder(f,isSwitch,dir){
  if(!desk()||A.asc.v<.85)return;
  if(!plate.offsetWidth||!plate.offsetHeight)return;
  var ms=window.ATLAS_BIO_CAROUSEL_CFG.orbitMs||920;
  var yaw=reduced()?0:(f.box[0]<25?2.2:f.box[0]>60?-2.2:0);
  if(isSwitch&&!reduced()){
    /* Single slow continuous directional orbit (slight perspective arc through 50% 50% center — NO reset!) */
    plate.style.transition="transform "+ms+"ms cubic-bezier(.28,.08,.22,1)";
    bioCar.orbitCount++;bioCar.lastDir=dir||1;
  }else{
    plate.style.transition=reduced()?"none":"transform 960ms cubic-bezier(.18,.84,.24,1)";
  }
  plate.style.transform=plateTransformForFounder(f,yaw);
  recessEl.classList.add("zoomed");
}
function buildDossierInner(f,idx){
  var pm=FOUNDER_PORTRAIT_MAP[f.slug]||{};
  var cvPath="/partners/"+f.slug+"/cv.pdf";
  var credHtml=(f.credentials||[]).map(function(c){return '<li>'+esc(c)+'</li>'}).join("");
  var extraLong=bioCar.forceLongBio
    ?'<p>Extended preview copy (QA overflow fixture): Independent forensic examination preserves original device state, verifies acquisition integrity via cryptographic hashes, tests competing hypotheses against recorded system artifacts, and separates verified tool output from examiner interpretation. All draft credentials and Atlas titles remain subject to written partner review prior to any public release.</p><p>Additional reading note: Documentation pairs source-cited timestamps with explicit uncertainty limits so retaining counsel can verify what the evidence establishes and what remains unresolved.</p>'
    :"";
  return '<div class="dos-bar">'+
    '<div class="dos-nav">'+
      '<button type="button" class="dos-back" data-close>← Back to frieze</button>'+
      '<span class="dos-idx">'+(idx+1)+' / '+FOUNDERS.length+'</span>'+
      '<button type="button" class="dos-step" data-fstep="-1" aria-label="Previous partner (wraps circularly)">‹</button>'+
      '<button type="button" class="dos-step" data-fstep="1" aria-label="Next partner (wraps circularly)">›</button>'+
    '</div>'+
    '<button class="dos-close" type="button" data-close aria-label="Close partner profile (Escape)"><span>Close ×</span><kbd>ESC</kbd></button>'+
  '</div>'+
  '<div class="dos-body">'+
    '<div class="dos-auto-row">'+
      '<div class="dos-direct" role="group" aria-label="Jump directly to partner">'+
        FOUNDERS.map(function(x,i){return '<button type="button" data-fjump="'+esc(x.slug)+'" aria-current="'+(i===idx?"true":"false")+'">'+esc(x.short||x.name.split(" ")[0])+'</button>'}).join("")+
      '</div>'+
      '<div style="display:inline-flex;align-items:center;gap:6px">'+
        '<span id="dosAutoStat"></span>'+
        '<button type="button" class="dos-auto-btn" id="dosAutoToggle" aria-pressed="'+(bioCar.pausedManual?"true":"false")+'">'+(bioCar.pausedManual?"Play":"Pause")+'</button>'+
      '</div>'+
    '</div>'+
    '<div class="dos-m-portrait"><img src="'+esc(pm.color||"")+'" alt="'+esc(f.name)+'" width="672" height="900" loading="lazy" decoding="async"></div>'+
    '<div class="k2">'+esc(f.titleStatus||"Atlas title pending approval")+'</div>'+
    '<h2 id="dosT" tabindex="-1">'+esc(f.name)+'</h2>'+
    '<p class="dos-lead">'+esc(f.lead||"")+'</p>'+
    '<div class="dos-bio-scroll" id="dosBioScroll" tabindex="0" aria-label="Partner biography">'+
      '<p>'+esc(f.bio||"")+'</p>'+
      '<p style="color:#455364;font-size:12px">'+esc(f.bioDetail||"")+'</p>'+
      extraLong+
    '</div>'+
    '<div class="cv" aria-label="Listed public qualifications">'+
      '<div class="cv-h"><b>Public qualifications</b><span class="k2" style="color:#5B6573">Interim · title pending approval</span></div>'+
      '<ul class="dos-creds">'+credHtml+'</ul>'+
    '</div>'+
    '<div class="route"><span class="k2">Permanent CV route</span><code>'+cvPath+'</code>'+
      '<a href="'+cvPath+'" data-cv>Open permanent CV <span class="arrow" aria-hidden="true"></span></a></div>'+
  '</div>';
}
function bindDossierCarouselEvents(d){
  var box=$("#dosBioScroll",d);
  if(bioIo&&box){try{bioIo.disconnect();bioIo.observe(box)}catch(e){}}
  var tog=$("#dosAutoToggle",d);
  if(tog)tog.addEventListener("click",function(){
    bioCar.pausedManual=!bioCar.pausedManual;
    if(bioCar.pausedManual)bioCarStopTimers();else bioCarSchedule(true);
    bioCarSyncBtn();
  });
  if(box){
    box.addEventListener("wheel",function(){bioCarHold("scroll");clearTimeout(box.__relT);box.__relT=setTimeout(function(){bioCarRelease("scroll")},2600)},{passive:true});
    box.addEventListener("touchstart",function(){bioCarHold("touch")},{passive:true});
    box.addEventListener("touchend",function(){clearTimeout(box.__relT);box.__relT=setTimeout(function(){bioCarRelease("touch")},2600)},{passive:true});
  }
  bioCarSyncBtn();
}
function openDossier(slug,opener,instant,dirHint,fromTimer){
  var idx=FOUNDERS.findIndex(function(x){return x.slug===slug});if(idx<0)return;
  var f=FOUNDERS[idx],d=$("#dossier"),wasOpen=!d.hidden;
  var prevIdx=curFounderIdx;
  curFounderSlug=slug;curFounderIdx=idx;
  clearTimeout(dosTimer);clearTimeout(revTimer);clearTimeout(orbitSwapT);bioCarStopTimers();
  $$(".niche,.niche-plate").forEach(function(n){n.classList.toggle("on",n.getAttribute("data-f")===slug)});
  /* Lazily fetch ONLY the selected founder's color portrait (never all 3 on first load!) */
  ensureFounderColorLoaded(slug).then(function(){
    if(curFounderSlug!==slug)return;
    $$(".niche-stage",plate).forEach(function(st){
      var match=st.getAttribute("data-f")===slug;
      if(!match)st.classList.remove("is-lit","is-alive");
      st.classList.toggle("is-dim",!match);
    });
    var activeSt=$('.niche-stage[data-f="'+slug+'"]',plate);
    if(activeSt){
      var startRev=function(){
        activeSt.classList.add("is-lit");
        requestAnimationFrame(function(){activeSt.classList.add("is-alive")});
      };
      if(wasOpen||instant||reduced())startRev();
      else revTimer=setTimeout(startRev,140);
    }
  });
  var html=buildDossierInner(f,idx);
  clearTimeout(dosCloseTimer);dosWheelAcc=0;
  d.classList.remove("is-closing");
  var applyCard=function(keepFocus){
    if(wasOpen){
      /* Swap bio text cleanly WITHOUT re-opening/crossfading the sheet or stealing focus! */
      d.innerHTML=html;
      var box=$("#dosBioScroll",d);if(box)box.scrollTop=0;
      var bodyEl=$(".dos-body",d);if(bodyEl)bodyEl.scrollTop=0;
    }else{
      openSheet(d,opener,html);
      d.classList.remove("is-open");void d.offsetWidth;d.classList.add("is-open");
    }
    bindDossierCarouselEvents(d);
    if(!keepFocus&&!fromTimer&&!wasOpen){var t=$("#dosT",d);t&&t.focus({preventScroll:true})}
    bioCarSchedule(false);
  };
  if(desk()&&A.asc.v>.85){
    var isSwitch=wasOpen&&prevIdx>=0&&prevIdx!==idx;
    var stepDir=dirHint||(idx>prevIdx?1:-1);
    zoomPlateToFounder(f,isSwitch,stepDir);
    if(isSwitch&&!reduced()){
      /* Swap bio text ONCE continuous camera orbit settles, resetting just its box to the top! */
      var settleSwap=Math.max(120,Math.round((window.ATLAS_BIO_CAROUSEL_CFG.orbitMs||920)*0.82));
      orbitSwapT=setTimeout(function(){if(curFounderSlug===slug)applyCard(true)},settleSwap);
    }else if(!wasOpen&&!instant&&!reduced()){
      dosTimer=setTimeout(function(){applyCard(false)},260);
    }else{
      applyCard(!!fromTimer);
    }
  }else{
    applyCard(!!fromTimer);
  }
}
function stepFounder(dir,source){
  var i=FOUNDERS.findIndex(function(x){return x.slug===curFounderSlug});
  if(i<0)i=0;
  var next=FOUNDERS[(i+dir+FOUNDERS.length)%FOUNDERS.length];
  openDossier(next.slug,openers.get($("#dossier")),true,dir,source==="timer");
}
var dosCloseTimer=0;
function closeDossier(){
  clearTimeout(dosTimer);clearTimeout(revTimer);clearTimeout(dosCloseTimer);clearTimeout(orbitSwapT);
  bioCarStopTimers();bioCar.pausedBy.clear();bioCar.phase="idle";
  if(bioIo)try{bioIo.disconnect()}catch(e){}
  curFounderSlug=null;curFounderIdx=-1;dosWheelAcc=0;
  var d=$("#dossier");
  if(d&&!d.hidden){
    d.classList.remove("is-open");
    if(reduced()){closeSheet(d)}
    else{
      d.classList.add("is-closing");
      dosCloseTimer=setTimeout(function(){d.classList.remove("is-closing");closeSheet(d)},240);
    }
  }
  $$(".niche-stage",plate).forEach(function(st){st.classList.remove("is-alive","is-lit","is-dim")});
  plate.style.transition=reduced()?"none":"transform 960ms cubic-bezier(.18,.84,.24,1)";
  plate.style.transform="translate3d(-50%,-50%,0) scale(1) rotateY(0deg)";
  recessEl.classList.remove("zoomed");
  $$(".niche,.niche-plate").forEach(function(n){n.classList.remove("on")});
}
$("#dossier").addEventListener("mouseenter",function(){bioCarHold("hover")});
$("#dossier").addEventListener("mouseleave",function(){bioCarRelease("hover")});
$("#dossier").addEventListener("focusin",function(e){if(e.target&&e.target.id!=="dosAutoToggle")bioCarHold("focus")});
$("#dossier").addEventListener("focusout",function(e){if(!$("#dossier").contains(e.relatedTarget))bioCarRelease("focus")});
$("#dossier").addEventListener("click",function(e){
  if(e.target.closest("[data-close]")){closeDossier();return}
  if(e.target.closest("[data-swap-16]")){swapFounders16();return}
  var fj=e.target.closest("[data-fjump]");
  if(fj){
    var slug=fj.getAttribute("data-fjump");
    var ni=FOUNDERS.findIndex(function(x){return x.slug===slug});
    if(ni>=0&&ni!==curFounderIdx)openDossier(slug,openers.get($("#dossier")),true,ni>curFounderIdx?1:-1,false);
    return;
  }
  var st=e.target.closest("[data-fstep]");
  if(st){stepFounder(+st.getAttribute("data-fstep"));return}
});
/* Clicking anywhere on the zoomed backdrop outside the card zooms smoothly back out */
recessEl.addEventListener("click",function(e){
  if(!recessEl.classList.contains("zoomed"))return;
  if(e.target.closest(".niche,.niche-plate"))return;
  closeDossier();
});

/* alabaster reader — journal, cases, redacted work product (A−/A+, Print) */
var fs=1;
function blocks(arr,red){
  var f=red?redact:esc,h="";
  arr.forEach(function(b){
    if(b[0]==="p")h+='<p>'+f(b[1])+'</p>';
    else if(b[0]==="h")h+='<h3>'+esc(b[1])+'</h3>';
    else if(b[0]==="ul")h+='<ul>'+b[1].map(function(x){return '<li>'+f(x)+'</li>'}).join("")+'</ul>';
    else if(b[0]==="pre")h+='<pre>'+esc(b[1])+'</pre>';
    else if(b[0]==="table")h+='<table><thead><tr>'+b[1].map(function(x){return '<th>'+esc(x)+'</th>'}).join("")+'</tr></thead><tbody>'+b[2].map(function(r){return '<tr>'+r.map(function(x){return '<td>'+f(x)+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table>';
  });
  return h;
}
function openReader(key,opener){
  var kick="",inner="";
  if(SPECIMENS[key]){
    var s=SPECIMENS[key];kick="Redacted Work Product";
    inner='<div class="k2">'+esc(s.k)+'</div><h2 id="folT">'+esc(s.t)+'</h2><p class="dek">'+esc(s.d)+'</p><span class="mlabel">Synthetic specimen — no real matter, person or client. Hover or focus a black bar for its legal basis.</span>'+
      '<div class="docpage"><div class="dh"><span>'+redact(s.head[0])+'</span><span>'+redact(s.head[1])+'</span></div>'+blocks(s.body,true)+'</div>'+
      '<div class="legend">'+Object.keys(CODES).map(function(c){return '<span><b>'+c+'</b>'+esc(CODES[c])+'</span>'}).join("")+'</div>';
  }else return;
  inner+='<hr><p class="mlabel">Observations are not conclusions. Published only with documented authority and review.</p>';
  var html='<div class="r-tools"><span class="k2">'+esc(kick)+'</span><span class="grp"><button type="button" data-fs="-1" aria-label="Decrease text size">A−</button><button type="button" data-fs="1" aria-label="Increase text size">A+</button><button type="button" data-print>Print</button><button class="x" type="button" data-close>Close</button></span></div>'+
    '<article class="folio-in" style="--fs:'+fs+'">'+inner+'</article>';
  openSheet($("#folio"),opener,html);
}
$("#folio").addEventListener("click",function(e){
  if(e.target.closest("[data-close]")){closeSheet($("#folio"));return}
  var z=e.target.closest("[data-fs]");
  if(z){fs=clamp(Math.round((fs+(+z.getAttribute("data-fs"))*.1)*10)/10,.9,1.6);var a=$(".folio-in",$("#folio"));a&&a.style.setProperty("--fs",fs);return}
  if(e.target.closest("[data-print]"))window.print();
});

/* Retain Atlas — latched key + non-blocking intake drawer, zero transmission */
function setKeys(on){$$(".key").forEach(function(k){k.classList.toggle("is-pressed",on);k.setAttribute("aria-expanded",on?"true":"false")})}
function toggleIntake(src){
  var el=$("#intake");
  if(!el.hidden&&src&&src.classList&&src.classList.contains("key")){closeIntake();return}
  openIntake(src);
}
function currentObj(){
  if(!desk())return null;
  var k=Math.round(A.c.v);
  if(k>=1&&k<=5)return DIVS[k-1].obj;
  return {8:"tscm",9:"counsel"}[k]||null;
}
/* Three-path progressive intake drawer (#intake): Call Atlas | Leave a message | Start a case request
   Zero sensitive uploads, zero live dialing/sending, zero fake "sent" receipts in private preview! */
var intakePath="request";
function openIntake(src){
  var obj=(src&&src.getAttribute&&src.getAttribute("data-obj"))||currentObj()||"analyze";
  var ctx=(src&&src.getAttribute&&src.getAttribute("data-intake-ctx"))||"";
  var el=$("#intake");
  function renderInBody(){
    var pane="";
    if(intakePath==="call"){
      pane='<div style="padding:12px 14px;background:#FFFFFF;border:1px solid #C6CFD9;border-radius:2px">'+
        '<div style="font:700 9.5px/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:#144C7E;margin-bottom:4px">Path 1 · Call Atlas (Direct Line)</div>'+
        '<p style="margin:0 0 8px;font:700 18px/1.2 var(--sans);color:#121822;font-variant-numeric:tabular-nums">(555) 010-2027 · Placeholder</p>'+
        '<p style="margin:0 0 8px;font:400 12px/1.4 var(--sans);color:#465466"><strong>Tap-to-call disabled in preview:</strong> Live <code>tel:</code> dialing activates only after Atlas verifies its dedicated phone number, voicemail greeting, and published service hours (distinct from any separate entity).</p>'+
        '<p style="margin:0;font:600 11.2px/1.35 var(--sans);color:#2A3646">Planned service hours: Pending verification (no live immediate-response promise).</p>'+
      '</div>'+
      '<div class="in-next"><b>What happens next (when live)</b>1. Speak briefly with intake staff to confirm scope &amp; check conflicts. 2. Do not read sensitive case facts before conflict check. 3. Receive secure handoff instructions once authorized.</div>';
    }else if(intakePath==="message"){
      pane='<form id="inMsgForm" novalidate>'+
        '<div class="in-warn">Please don’t attach evidence or enter sensitive case details here. We’ll arrange a secure handoff after we connect.</div>'+
        '<div class="in-field"><label for="inMsgName">Your name</label><input id="inMsgName" name="name" type="text" placeholder="e.g. Jordan Mercer (fictional)"></div>'+
        '<div class="in-field"><label for="inMsgContact">One safe callback number or email</label><input id="inMsgContact" name="contact" type="text" placeholder="e.g. (555) 019-4402 or counsel@example.org"></div>'+
        '<div class="in-field"><label for="inMsgWin">Preferred consultation format</label>'+
          '<div class="in-fmt-row" role="radiogroup" aria-label="Preferred meeting format">'+
            '<label class="in-fmt-opt"><input type="radio" name="fmt" value="call" checked><span>Phone Call</span></label>'+
            '<label class="in-fmt-opt"><input type="radio" name="fmt" value="zoom"><span>Zoom Meeting</span></label>'+
            '<label class="in-fmt-opt"><input type="radio" name="fmt" value="conference"><span>Conference</span></label>'+
          '</div></div>'+
        '<div class="in-field"><label for="inMsgWin">Preferred callback or meeting window (optional)</label><input id="inMsgWin" name="win" type="text" placeholder="e.g. Weekdays 9–11 AM CT · okay / not okay to leave voicemail"></div>'+
        '<label class="in-safe-box"><input type="checkbox" name="safe" id="inMsgSafe" data-safe-toggle="inMsgSafeAlert"><span><b>Safety-sensitive / discreet matter</b><small>No follow-up emails unless pre-discussed. Zero voicemail left if unanswered; contact only during your chosen window.</small></span></label>'+
        '<div class="in-safe-alert" id="inMsgSafeAlert" role="note" hidden><strong>Discreet protocol active:</strong> When live, zero automated or follow-up emails will be sent unless pre-discussed and authorized.</div>'+
        '<div class="intake-acts" style="margin-top:14px"><button class="btn-ink" type="submit">Preview Callback Note</button><button class="btn-txt" type="button" data-clear>Close</button></div>'+
      '</form>'+
      '<div class="in-next"><b>What happens next (when live)</b>1. Brief callback request or designated Atlas voicemail is logged for the appropriate examiner. 2. Atlas returns your message using your chosen safe contact method — no live delivery occurs in this preview.</div>';
    }else{
      pane='<form id="inForm" novalidate>'+
        '<div class="in-warn">Please don’t attach evidence or enter sensitive case details here. We’ll arrange a secure handoff after we connect.</div>'+
        (ctx?'<div style="margin-bottom:8px;font:600 10.5px/1.3 var(--sans);color:#124C80;background:#E8F2FC;border:1px solid #B5D2EE;padding:5px 9px;border-radius:2px">Prefilled context: '+esc(ctx)+' (edit anytime — no retyping required)</div>':"")+
        '<div class="in-field"><label for="inName">Your name *</label><input id="inName" name="name" type="text" placeholder="e.g. Jordan Mercer (fictional)" required></div>'+
        '<div class="in-field"><label for="inContact">One safe contact method (phone or email) *</label><input id="inContact" name="contact" type="text" placeholder="e.g. counsel@example.org" required></div>'+
        '<div class="in-field"><label>Preferred meeting format</label>'+
          '<div class="in-fmt-row" role="radiogroup" aria-label="Preferred consultation format">'+
            '<label class="in-fmt-opt"><input type="radio" name="fmt" value="call" checked><span>Schedule a Call</span></label>'+
            '<label class="in-fmt-opt"><input type="radio" name="fmt" value="zoom"><span>Zoom Meeting</span></label>'+
            '<label class="in-fmt-opt"><input type="radio" name="fmt" value="conference"><span>Conference</span></label>'+
          '</div></div>'+
        '<div class="in-field"><label for="inNeed">Broad service need *</label><select id="inNeed" name="obj">'+
          OBJECTIVES.map(function(o){return '<option value="'+esc(o.id)+'"'+(o.id===obj?' selected':'')+'>'+esc(o.t)+'</option>'}).join("")+
        '</select></div>'+
        '<div class="in-field"><label for="inBrief">Brief non-sensitive summary (optional)</label><textarea id="inBrief" name="brief" rows="2" placeholder="General objective only — no passwords, client names, or evidence contents."></textarea></div>'+
        '<div class="in-field"><label for="inDead">Known deadline or hearing window (optional)</label><input id="inDead" name="deadline" type="text" placeholder="e.g. Pretrial conference in 3 weeks"></div>'+
        '<label class="in-safe-box"><input type="checkbox" name="safe" id="inReqSafe" data-safe-toggle="inReqSafeAlert"'+(obj==="discreet"?" checked":"")+'><span><b>Safety-sensitive / discreet matter</b><small>No follow-up emails unless pre-discussed. No voicemail, contact only through your chosen safe channel and window.</small></span></label>'+
        '<div class="in-safe-alert" id="inReqSafeAlert" role="note"'+(obj==="discreet"?"":" hidden")+'><strong>Discreet protocol active:</strong> When live, zero automated or follow-up emails will be sent unless pre-discussed and authorized.</div>'+
        '<details class="in-more"><summary>+ Optional non-sensitive details</summary>'+
          '<div style="margin-top:8px">'+
            '<div class="in-field"><label for="inRole">Your role</label><select id="inRole" name="role"><option>Retaining / Trial Counsel</option><option>Court-Appointed Counsel / Public Defender</option><option>Private Individual / Household</option><option>Corporate / General Counsel</option></select></div>'+
            '<div class="in-field"><label for="inSafeWin">Safe contact window / billing note (optional)</label><input id="inSafeWin" name="safewin" type="text" placeholder="e.g. Call Tue/Thu 10 AM–noon CT only · neutral truthful billing descriptor"></div>'+
          '</div>'+
        '</details>'+
        '<div class="intake-acts" style="margin-top:14px"><button class="btn-ink" type="submit">Preview Case Request</button><button class="btn-txt" type="button" data-clear>Clear &amp; close</button></div>'+
      '</form>'+
      '<div class="in-next"><b>What happens next (when live)</b>1. Atlas runs a conflict &amp; scope check (not legal advice or representation). 2. An examiner connects using your safe contact method. 3. Formal engagement or court order triggers separate secure evidence handoff.</div>';
    }
    return '<button class="x" type="button" data-close>Close</button>'+
      '<div class="k2">Open a Case · Private Preview</div>'+
      '<h2 id="inT" style="font-size:26px;margin:4px 0 4px">Call, Zoom, or conference.</h2>'+
      '<p style="font-size:13px;margin:0;color:#4A5564">Schedule a call, a Zoom meeting, or an in-person conference — or start a case request below. Atlas provides independent investigative &amp; forensic support (not legal advice). Zero data leaves this browser in preview.</p>'+
      '<div class="in-urgent" role="note"><b>Time-sensitive legal matter?</b>Call for urgent investigative support or evidence preservation. If you already have counsel, let them know about the deadline.</div>'+
      '<div class="in-paths" role="tablist" aria-label="Choose how to contact Atlas">'+
        '<button type="button" role="tab" data-in-path="call" aria-selected="'+(intakePath==="call")+'">1 · Schedule a Call</button>'+
        '<button type="button" role="tab" data-in-path="message" aria-selected="'+(intakePath==="message")+'">2 · Zoom / Conference</button>'+
        '<button type="button" role="tab" data-in-path="request" aria-selected="'+(intakePath==="request")+'">3 · Open a Case</button>'+
      '</div>'+
      pane+
      '<div id="inOut" aria-live="polite"></div>'+
      '<p style="font-size:11px;color:#5A6676;margin-top:14px;border-top:1px solid #D8DFE8;padding-top:8px"><strong>Launch check required:</strong> Verify each route (phone line, designated voicemail, case-request inbox) delivers exclusively to Atlas Forensics with distinct branding/voicemail before enabling live submission. Attorney referrals occur only if a confirmed, approved arrangement exists.</p>';
  }
  openSheet(el,src,renderInBody());
  setKeys(true);
  var ib=$("#intakeBackdrop"),ibImg=$("#intakeStageImg"),ibKick=$("#intakeStageKick");
  if(ib){
    var figSrc="assets/atlas-cut.webp",figKick="Atlas Forensics · Direct Consultation",figCls="is-atlas";
    var curH=(location.hash||"").toLowerCase(),ctxL=(ctx||"").toLowerCase();
    if(curH.indexOf("tscm")>=0||ctxL.indexOf("surveillance")>=0||ctxL.indexOf("tscm")>=0){figSrc="assets/talos-v2-cut.webp";figKick="Technical Surveillance Countermeasures · Confidential Intake";figCls="is-talos"}
    else if(curH.indexOf("digital-forensics")>=0||ctxL.indexOf("digital")>=0){figSrc="assets/argus-cut.webp";figKick="Digital Forensics · Scope & Preservation";figCls="is-argus"}
    else if(curH.indexOf("express")>=0||ctxL.indexOf("express")>=0){figSrc="assets/hermes-flying-cut.webp";figKick="Express Legal Services · Partner Coordination";figCls="is-hermes"}
    else if(curH.indexOf("counsel")>=0){figSrc="assets/justice-body-cut.webp";figKick="Attorney Resources · Confidential Consultation";figCls="is-justice"}
    if(ibImg&&ibImg.getAttribute("src")!==figSrc)ibImg.setAttribute("src",figSrc);
    if(ibKick)ibKick.textContent=figKick;
    ib.setAttribute("data-fig",figCls);
    if(ib.hidden){
      ib.hidden=false;
      ib.classList.remove("is-in");
      requestAnimationFrame(function(){requestAnimationFrame(function(){ib.classList.add("is-in")})});
    }
  }
}
function closeIntake(){
  closeSheet($("#intake"));setKeys(false);
  var ib=$("#intakeBackdrop");
  if(ib){ib.classList.remove("is-in");setTimeout(function(){if($("#intake").hidden)ib.hidden=true},340)}
}
(function(){var ib=$("#intakeBackdrop");if(ib)ib.addEventListener("click",function(){closeIntake()})})();
$("#intake").addEventListener("click",function(e){
  if(e.target.closest("[data-close]")||e.target.closest("[data-clear]")){closeIntake();return}
  var pt=e.target.closest("[data-in-path]");
  if(pt){intakePath=pt.getAttribute("data-in-path");openIntake(openers.get($("#intake")))}
});
$("#intake").addEventListener("change",function(e){
  var st=e.target.closest&&e.target.closest("[data-safe-toggle]");
  if(!st)return;
  var box=doc.getElementById(st.getAttribute("data-safe-toggle"));
  if(box)box.hidden=!st.checked;
});
$("#intake").addEventListener("submit",function(e){
  e.preventDefault();
  var f=e.target,out=$("#inOut");if(!out)return;
  if(f.id==="inMsgForm"){
    var mn=(f.name&&f.name.value.trim())||"";
    var mc=(f.contact&&f.contact.value.trim())||"";
    if(!mn||!mc){out.innerHTML='<p style="font-size:12.5px;color:#8A2E22;margin-top:10px">Enter your name and one safe callback number or email to preview.</p>';return}
    var ms=!!(f.safe&&f.safe.checked);
    out.innerHTML='<div class="receipt"><div class="rh"><span>Callback Preview · 2027 AD</span><span>Not sent · Preview only</span></div><dl><dt>Name</dt><dd>'+esc(mn)+'</dd><dt>Safe contact</dt><dd>'+esc(mc)+'</dd><dt>Window</dt><dd>'+esc((f.win&&f.win.value.trim())||"Any business hour")+'</dd><dt>Discreet / email</dt><dd>'+(ms?"Safety-sensitive · No voicemail · No follow-up emails unless pre-discussed":"Standard")+'</dd></dl><p class="mlabel" style="margin-top:8px">Prepared locally in preview — NOT sent, dialed, or saved externally.</p></div>';
    return;
  }
  var nm=(f.name&&f.name.value.trim())||"";
  var ct=(f.contact&&f.contact.value.trim())||"";
  if(!nm||!ct){out.innerHTML='<p style="font-size:12.5px;color:#8A2E22;margin-top:10px">Please provide your name and one safe contact method (no evidence files needed).</p>';return}
  var ov=f.obj?f.obj.value:"analyze";
  var ob=OBJECTIVES.filter(function(x){return x.id===ov})[0]||OBJECTIVES[0];
  var safe=!!(f.safe&&f.safe.checked);
  out.innerHTML='<div class="receipt"><div class="rh"><span>Local Request Preview · 2027 AD</span><span>Not sent</span></div><dl><dt>Name</dt><dd>'+esc(nm)+'</dd><dt>Contact</dt><dd>'+esc(ct)+'</dd><dt>Service need</dt><dd>'+esc(ob.t)+'</dd><dt>Deadline</dt><dd>'+esc((f.deadline&&f.deadline.value.trim())||"Not specified")+'</dd><dt>Handling</dt><dd>'+(safe?"Safety-sensitive · No follow-up emails unless pre-discussed":"Standard")+'</dd></dl><p class="mlabel" style="margin-top:8px">Prepared locally in browser memory — NOT transmitted, stored, or queued to any live inbox.</p></div>';
});

/* ---------------------------------------------------------------------
   Dedicated ARGUS Preview (#sArgus), Coin Lookup (#sCoin) & Mount Olympus (#sOlympus)
   Strictly synthetic data · zero external requests · zero fake "sent" receipts
--------------------------------------------------------------------- */
(function initBriefPages(){
  var AG_CASES=[
    {id:"AF-2027-0142",name:"Mercer v. Halcyon Holdings",firm:"Vanguard Litigation LLP",funding:"RETAINED",division:"Digital Forensics · Mobile & MacBook APFS",court:"345th District Court · Travis County, TX",lead:"Nathan Goldman · Seth Wechsler",
     cap:"$18,500",wip:"$13,650",invoiced:"$11,200",remaining:"$4,850",pct:74,tone:"is-ok",barColor:"#38B889",
     nextStep:"Peer review of cross-device messaging timeline (target window: 2 business days after supplemental iCloud export).",
     milestones:[
       ["2027-03-02","Device intake & Faraday seal (Items 01–02)","Recorded","is-ok"],
       ["2027-03-03","Write-blocked APFS image & iOS extraction · SHA-256 verified","Recorded","is-ok"],
       ["2027-03-06","Pre-analysis discovery review (412-page production)","Recorded","is-ok"],
       ["2027-03-11","Artifact examination & timeline corroboration","In progress","is-blue"],
       ["Pending","Examiner peer review & technical status update","Next step","is-warn"]
     ],
     files:[
       ["AF-0142_Intake_Custody_Log.pdf","SHA-256 9c1e…04ab · 1.2 MB","Shared by Atlas"],
       ["AF-0142_Hash_Verification_Cert.txt","SHA-256 4b82…91cd · 42 KB","Shared by Atlas"],
       ["Discovery_Prod_Vol1_Redacted.zip","SHA-256 7e10…3f22 · 840 MB","Submitted by Counsel (demo)"]
     ],
     tasks:[
       ["Pre-analysis review of supplemental texts","Scheduled · Mar 16, 2027","Assigned: SW"],
       ["Counsel alignment call on disputed date window","Requested · 30 min window","Assigned: NG"],
       ["Return transport of Item 01 (MacBook)","Pending written disposition","Courier: Atlas"]
     ],
     msgs:[
       ["Nathan Goldman (Lead Examiner)","2027-03-11 10:14 CT","Completed review of Bates 0001–0412 prior to deep SQLite parsing. Two timestamp offsets noted — documenting both in draft observations."],
       ["Vanguard Counsel (Demo)","2027-03-11 11:02 CT","Understood. Please hold supplemental cloud review until the opposing production arrives Tuesday."]
     ],
     invoices:[
       ["INV-2027-108","2027-02-28","$6,500.00","Paid (illustrative)","is-ok"],
       ["INV-2027-121","2027-03-09","$4,700.00","Issued · Net 30","is-blue"],
       ["WIP (Unbilled)","2027-03-11","$2,450.00","Recorded · Pending Review","is-warn"]
     ]},
    {id:"AF-2027-0139",name:"State v. Holloway",firm:"Kessler & Bramwell Defense",funding:"APPOINTED",division:"Criminal Defense · Cell Site & iOS",court:"292nd District Court · Dallas County, TX",lead:"Seth Wechsler · Phillip Jones",
     cap:"$12,000",wip:"$13,200",invoiced:"$9,800",remaining:"-$1,200",pct:100,tone:"is-bad",barColor:"#E05A6B",
     nextStep:"Supplemental funding motion draft ready for counsel review before additional historical tower plotting.",
     milestones:[
       ["2027-02-18","Court appointment order logged ($12,000 cap)","Recorded","is-ok"],
       ["2027-02-21","Evidence-room appointment coordinated with property clerk","Recorded","is-ok"],
       ["2027-03-01","iOS extraction & carrier CDR normalization complete","Recorded","is-ok"],
       ["2027-03-10","Recorded work reached court-authorized cap — paused pending order","Cap alert","is-bad"]
     ],
     files:[
       ["Holloway_Order_Appointing_Expert.pdf","SHA-256 1a9d…77e0 · 480 KB","Court Order (demo)"],
       ["AF-0139_CDR_Coverage_Draft.pdf","SHA-256 6d04…c812 · 3.8 MB","Shared by Atlas"]
     ],
     tasks:[
       ["Prepare supplemental funding packet draft","Ready in Attorney Resources","Assigned: NG"],
       ["Property-room evidence return scheduling","Awaiting trial date","Assigned: PJ"]
     ],
     msgs:[
       ["Seth Wechsler (Examiner)","2027-03-10 15:40 CT","Flagging early: recorded analysis crossed the initial $12,000 court cap due to 18 months of extra carrier records. Additional analysis paused until a supplemental order is entered."]
     ],
     invoices:[
       ["VOUCHER-2027-04","2027-03-01","$9,800.00","Submitted to County (demo)","is-blue"],
       ["WIP Over Cap","2027-03-10","$3,400.00","Held · Needs Supplemental Order","is-bad"]
     ]},
    {id:"AF-2027-0136",name:"Whitmore Executive Sweep",firm:"Sterling Corporate Counsel",funding:"RETAINED",division:"TSCM · Talos (Proposed Division)",court:"Harris County, TX · Private Corporate Matter",lead:"Phillip Jones",
     cap:"$9,500",wip:"$8,150",invoiced:"$8,150",remaining:"$1,350",pct:86,tone:"is-warn",barColor:"#E8B949",
     nextStep:"Deliver final scope-and-observations report with ambient RF baseline spectrum appendix.",
     milestones:[
       ["2027-03-04","Plain-label off-hours access & scope authorized","Recorded","is-ok"],
       ["2027-03-05","Conference suite RF baseline, NLJD, thermal & optical inspection","Recorded","is-ok"],
       ["2027-03-08","Two vehicle undercarriage & OBD-II checks complete","Recorded","is-ok"],
       ["2027-03-12","Final written observations QA (no detection guarantee claimed)","In progress","is-warn"]
     ],
     files:[
       ["AF-0136_RF_Baseline_Summary.pdf","SHA-256 8f33…a190 · 2.1 MB","Shared by Atlas"],
       ["AF-0136_Inspection_Scope_Signed.pdf","SHA-256 2c51…e044 · 310 KB","Engagement (demo)"]
     ],
     tasks:[
       ["Post-inspection executive debrief (counsel present)","Scheduled · Mar 15, 2027","Assigned: PJ"],
       ["Quarterly repeat baseline check (optional)","Proposed","Status: Unscheduled"]
     ],
     msgs:[
       ["Phillip Jones (TSCM Lead)","2027-03-08 20:15 CT","On-site suite and vehicle checks completed cleanly. One unauthorized cellular hotspot identified in vendor closet and photographed; full limits stated in draft report."]
     ],
     invoices:[
       ["INV-2027-115","2027-03-09","$8,150.00","Issued · Net 15","is-warn"]
     ]}
  ];
  var AG_TABS=[
    ["status","Status & next steps","Event-based milestones"],
    ["files","Discovery & shared files","Upload preview & downloads"],
    ["tasks","Tasks & scheduling","Coordinate appointments"],
    ["messages","Message investigators","Matter-scoped thread"],
    ["billing","Balance & invoices","Defined labels · read-only"]
  ];
  var agCaseIdx=0,agTab="status",agSimNotice="";
  var swEl=$("#agCaseSw"),railEl=$("#agRail"),mainEl=$("#agMain");
  function renderArgus(){
    if(!swEl||!railEl||!mainEl)return;
    var c=AG_CASES[agCaseIdx];
    swEl.innerHTML=AG_CASES.map(function(x,i){
      return '<button type="button" data-ag-case="'+i+'" aria-pressed="'+(i===agCaseIdx?"true":"false")+'">'+esc(x.id)+' · '+esc(x.name.split(" ")[0])+'</button>';
    }).join("");
    railEl.innerHTML='<div class="ag-rail-k">Five Client Actions</div>'+AG_TABS.map(function(t,i){
      return '<button type="button" role="tab" data-ag-tab="'+t[0]+'" aria-selected="'+(agTab===t[0]?"true":"false")+'"><span class="ag-num">'+(i+1)+'</span><span>'+esc(t[1])+'<small>'+esc(t[2])+'</small></span></button>';
    }).join("");
    var pane="";
    if(agTab==="status"){
      pane='<div class="ag-pane-h"><h4>1 · Investigation status &amp; next steps</h4><span class="ag-tag '+c.tone+'">Event-derived · no guessed %</span></div>'+
        '<p style="margin:0 0 9px;color:#E8EDF4"><strong>Next step:</strong> '+esc(c.nextStep)+'</p>'+
        '<ul class="ag-list">'+c.milestones.map(function(m){
          return '<li><span><strong>'+esc(m[1])+'</strong><br><small>'+esc(m[0])+'</small></span><span class="ag-tag '+m[3]+'">'+esc(m[2])+'</span></li>';
        }).join("")+'</ul>';
    }else if(agTab==="files"){
      pane='<div class="ag-pane-h"><h4>2 · Submit discovery &amp; download shared materials</h4><span class="ag-tag is-warn">Live upload disabled in preview</span></div>'+
        '<ul class="ag-list">'+c.files.map(function(f){
          return '<li><span><strong>'+esc(f[0])+'</strong><br><small>'+esc(f[1])+' · '+esc(f[2])+'</small></span><button type="button" class="ag-btn-sec" style="height:26px;padding:0 9px;font-size:9.5px" data-ag-sim="Preview only — file download is disabled until connected to authorized ARGUS storage with audit logging.">Preview metadata</button></li>';
        }).join("")+'</ul>'+
        '<div class="ag-sim-row"><input type="text" id="agFileSim" placeholder="Stage fictional filename (e.g. Production_Vol2_Phone_Backup.zip)" aria-label="Stage fictional filename"><button type="button" class="ag-btn-sec" id="agStageBtn">Preview Upload Confirmation</button></div>'+
        '<p style="margin:6px 0 0;font-size:10.5px;color:#939AA3">Release version requires explicit pre-upload confirmation, SHA-256 verification, and immutable upload/download audit trail. Intentional submission into ARGUS is separate from the local-only Counsel packet builder.</p>';
    }else if(agTab==="tasks"){
      pane='<div class="ag-pane-h"><h4>3 · Request, plan &amp; coordinate tasks &amp; scheduling</h4><span class="ag-tag is-blue">Preview simulation</span></div>'+
        '<ul class="ag-list">'+c.tasks.map(function(t){
          return '<li><span><strong>'+esc(t[0])+'</strong><br><small>'+esc(t[1])+'</small></span><span class="ag-tag is-blue">'+esc(t[2])+'</span></li>';
        }).join("")+'</ul>'+
        '<div class="ag-sim-row"><select aria-label="Task type"><option>Schedule evidence pickup / courier</option><option>Request pre-analysis discovery review</option><option>Book counsel briefing call</option><option>Coordinate property-room window</option></select><button type="button" class="ag-btn-sec" data-ag-sim="Preview simulation only — no scheduling request was sent or saved. Live coordination activates only after portal release.">Preview Request</button></div>';
    }else if(agTab==="messages"){
      pane='<div class="ag-pane-h"><h4>4 · Message assigned investigators</h4><span class="ag-tag is-ok">Assigned: '+esc(c.lead)+'</span></div>'+
        '<ul class="ag-list">'+c.msgs.map(function(m){
          return '<li style="flex-direction:column;align-items:flex-start;gap:3px"><span><strong>'+esc(m[0])+'</strong> <small>· '+esc(m[1])+'</small></span><span style="color:#DCE2EA">'+esc(m[2])+'</span></li>';
        }).join("")+'</ul>'+
        '<div class="ag-sim-row"><input type="text" placeholder="Draft sample note (never sent or stored)..." aria-label="Draft sample message"><button type="button" class="ag-btn-sec" data-ag-sim="Preview simulation only — message was NOT sent, stored, or transmitted to any investigator.">Preview Draft Note</button></div>';
    }else{
      pane='<div class="ag-pane-h"><h4>5 · Case balance &amp; invoice statuses</h4><span class="ag-tag is-warn">Read-only · no online payment</span></div>'+
        '<div class="ag-defs">'+
          '<div class="ag-def"><span>Authorized Cap / Retainer</span><b>'+esc(c.cap)+'</b><small>Written agreement or court order ceiling</small></div>'+
          '<div class="ag-def"><span>Recorded Work-in-Progress</span><b>'+esc(c.wip)+'</b><small>Approved + unbilled logged examiner time</small></div>'+
          '<div class="ag-def"><span>Invoiced Total</span><b>'+esc(c.invoiced)+'</b><small>Statements or vouchers formally issued</small></div>'+
          '<div class="ag-def"><span>Remaining Authorized</span><b style="color:'+c.barColor+'">'+esc(c.remaining)+'</b><small>Cap minus recorded WIP (synthetic)</small></div>'+
        '</div>'+
        '<table class="ag-tbl"><thead><tr><th>Reference</th><th>Date</th><th class="num">Amount</th><th>Status</th></tr></thead><tbody>'+
        c.invoices.map(function(iv){return '<tr><td>'+esc(iv[0])+'</td><td>'+esc(iv[1])+'</td><td class="num">'+esc(iv[2])+'</td><td><span class="ag-tag '+iv[4]+'">'+esc(iv[3])+'</span></td></tr>'}).join("")+
        '</tbody></table>'+
        '<p style="margin:7px 0 0;font-size:10.5px;color:#939AA3">Illustrative synthetic ledger only. Online payment processing is NOT enabled or implied unless separately supported, verified, and disclosed.</p>';
    }
    mainEl.innerHTML=
      '<div class="ag-hdr-cards">'+
        '<div class="ag-card"><div class="ag-card-k"><span>'+esc(c.id)+' · SYNTHETIC</span><span class="ag-tag '+(c.funding==="APPOINTED"?"is-blue":"is-ok")+'">'+esc(c.funding)+'</span></div><h3>'+esc(c.name)+'</h3><p>'+esc(c.firm)+' · '+esc(c.court)+'</p></div>'+
        '<div class="ag-card"><div class="ag-card-k"><span>Division &amp; Assigned Team</span></div><h3 style="font-size:13px">'+esc(c.division)+'</h3><p>Assigned: '+esc(c.lead)+'</p></div>'+
        '<div class="ag-card"><div class="ag-card-k"><span>Remaining Authorized</span><span class="ag-tag '+c.tone+'">'+c.pct+'% used</span></div><div class="ag-money" style="color:'+c.barColor+'">'+esc(c.remaining)+'</div><p>'+esc(c.wip)+' recorded of '+esc(c.cap)+' cap</p><div class="ag-meter"><i style="width:'+Math.min(100,c.pct)+'%;background:'+c.barColor+'"></i></div></div>'+
      '</div>'+
      '<div class="ag-pane">'+pane+(agSimNotice?'<div class="ag-sim-msg" role="status">'+esc(agSimNotice)+'</div>':'')+'</div>';
  }
  if(swEl)swEl.addEventListener("click",function(e){var b=e.target.closest("[data-ag-case]");if(b){agCaseIdx=+b.getAttribute("data-ag-case");agSimNotice="";renderArgus()}});
  if(railEl)railEl.addEventListener("click",function(e){var b=e.target.closest("[data-ag-tab]");if(b){agTab=b.getAttribute("data-ag-tab");agSimNotice="";renderArgus()}});
  if(mainEl)mainEl.addEventListener("click",function(e){
    var s=e.target.closest("[data-ag-sim]");
    if(s){agSimNotice=s.getAttribute("data-ag-sim");renderArgus();return}
    if(e.target.closest("#agStageBtn")){
      var v=($("#agFileSim")&&$("#agFileSim").value.trim())||"Sample_Discovery.zip";
      agSimNotice='Confirmation dialog preview for “'+v+'” → Destination: '+AG_CASES[agCaseIdx].id+'. Live transfer is DISABLED — nothing was uploaded, hashed, or stored.';
      renderArgus();
    }
  });
  var exBtn=$("#agExploreBtn");
  if(exBtn)exBtn.addEventListener("click",function(){var sh=$("#agShell");if(sh){sh.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"nearest"});sh.focus({preventScroll:true})}});
  var ckBtn=$("#agChecklistBtn");
  if(ckBtn)ckBtn.addEventListener("click",function(){
    openSheet($("#folio"),ckBtn,
      '<div class="docpage"><div class="r-tools"><button type="button" data-close>Close</button></div>'+
      '<div class="k2">ARGUS Release Gate · Required Before Enabling Sign-In or Live Upload</div>'+
      '<h2 id="folT" style="margin:6px 0 8px;font-size:26px">ARGUS Implementation &amp; Security Checklist</h2>'+
      '<p style="color:#4a4945;margin:0 0 14px">“Sign in to ARGUS” and live file upload stay hidden until every item below passes independent verification. Full plan saved in <code>website-studio/OPUS_BRIEF_IMPLEMENTATION_PLAN.md</code>.</p>'+
      '<ol style="line-height:1.68;font-size:14.5px;color:#1d2430;padding-left:20px">'+
        '<li><strong>Case-scoped permissions (server-side RBAC):</strong> Every query, file URL, message, task, and invoice row enforces matter assignment. Milestones never unlock cross-case access.</li>'+
        '<li><strong>Invitation &amp; revocation lifecycle:</strong> Verified email invite tokens; immediate revocation kills active sessions, signed URLs, OAuth tokens, and optional MCP scopes.</li>'+
        '<li><strong>3-gate attorney access rule:</strong> Counsel verified + signed engagement or court appointment order + assigned to that matter by Atlas. No open public signup to case data.</li>'+
        '<li><strong>Verified billing source of truth:</strong> Tie Cap, Recorded WIP, Invoiced Total, and Remaining Authorized Balance directly to isolated Atlas accounting ledger.</li>'+
        '<li><strong>Upload / download audit trail:</strong> Immutable log of actor ID, matter ID, UTC timestamp, SHA-256 hash, file size, and signed consent version.</li>'+
        '<li><strong>Explicit upload confirmation:</strong> Pre-upload review summarizing destination matter ID, filenames, and sensitivity warning before transfer begins.</li>'+
        '<li><strong>Dedicated isolated infrastructure:</strong> Independent cloud project, database, storage root, OAuth client, and billing accounts per Atlas separation boundaries.</li>'+
        '<li><strong>Drop-in ARGUS skin audit:</strong> Apply approved gunmetal + neon-blue tokens from <code>argus-reskin/kit/</code> cleanly without altering existing DB column contracts.</li>'+
      '</ol></div>'
    );
  });
  renderArgus();

  /* ARGUS 3/4 angled product shot flat/angled toggle + Secondary Intake & Autofill 5-capability preview */
  var agFlatBtn=$("#agFlatToggle"),agShotWrap=$("#agShotWrap");
  if(agFlatBtn&&agShotWrap){
    agFlatBtn.addEventListener("click",function(){
      var flat=agShotWrap.classList.toggle("is-flat");
      agFlatBtn.setAttribute("aria-pressed",flat?"true":"false");
      agFlatBtn.textContent=flat?"Return to angled product view":"Inspect flat readable view";
    });
  }
  var agAutoWrap=$("#agAutoWrap"),agShellEl=$("#agShell");
  $$("[data-ag-mode]").forEach(function(b){
    b.addEventListener("click",function(){
      var m=b.getAttribute("data-ag-mode");
      $$("[data-ag-mode]").forEach(function(x){x.setAttribute("aria-selected",x===b?"true":"false")});
      if(agAutoWrap)agAutoWrap.hidden=(m!=="autofill");
      if(agShellEl)agShellEl.hidden=(m==="autofill");
    });
  });
  var agSchedState="ready",agSelSlot="Tue Mar 17 · 10:00 AM CT",agSchedMsg="";
  function renderAgSched(){
    var bx=$("#agSchedBox");if(!bx)return;
    $$("[data-sched-state]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-sched-state")===agSchedState?"true":"false")});
    if(agSchedState==="ready"){
      var slots=["Tue Mar 17 · 10:00 AM CT","Wed Mar 18 · 2:00 PM CT","Thu Mar 19 · 11:30 AM CT"];
      bx.innerHTML='<div style="font:600 9.6px/1.3 var(--sans);color:#7CE4BE">Matter AF-2027-0142 &amp; authorized contact prefilled (Elena Vance · counsel@example.org)</div>'+
        '<div class="ag-sched-slots">'+slots.map(function(s){return '<button type="button" data-slot="'+esc(s)+'" aria-pressed="'+(s===agSelSlot)+'">'+esc(s)+'</button>'}).join("")+'</div>'+
        '<button type="button" class="ag-btn-pri" id="agSchedConfirmBtn" style="height:27px;padding:0 10px;font-size:9.2px">Click 2 · Submit Review Request (Preview)</button>'+
        (agSchedMsg?'<div style="margin-top:5px;font:500 10px/1.3 var(--sans);color:#F6D97E">'+esc(agSchedMsg)+'</div>':"");
    }else{
      bx.innerHTML='<div style="font:600 9.6px/1.3 var(--sans);color:#F6D97E">Missing-info state: asking ONLY for what is missing (matter already known: AF-2027-0142).</div>'+
        '<div style="display:flex;gap:5px;margin-top:5px"><input id="agMissEmail" type="email" placeholder="Authorized email required…" style="flex:1;padding:4px 7px;background:#0F141C;border:1px solid #48566A;color:#fff;font-size:10.5px;border-radius:2px"><button type="button" class="ag-btn-sec" id="agMissSave" style="height:26px;padding:0 9px;font-size:9px">Save &amp; Continue</button></div>';
    }
  }
  doc.addEventListener("click",function(e){
    var ss=e.target.closest("[data-sched-state]");if(ss){agSchedState=ss.getAttribute("data-sched-state");agSchedMsg="";renderAgSched();return}
    var sl=e.target.closest("[data-slot]");if(sl){agSelSlot=sl.getAttribute("data-slot");agSchedMsg="";renderAgSched();return}
    if(e.target.closest("#agSchedConfirmBtn")){agSchedMsg="Scheduling REQUEST preview logged locally for "+agSelSlot+" — NOT a confirmed booking or live invite.";renderAgSched();return}
    if(e.target.closest("#agMissSave")){var v=$("#agMissEmail")&&$("#agMissEmail").value.trim();if(v){agSchedState="ready";agSchedMsg="Added missing contact locally ("+v+"). Select slot and confirm request.";renderAgSched()}return}
  });
  renderAgSched();

  /* Path 1: ARGUS Case Creation drag-and-drop / file picker + edit + explicit approval */
  function renderAgCaseDraft(srcLabel){
    var out=$("#agCaseDraftOut");if(!out)return;
    out.innerHTML='<div style="background:#10161F;border:1px solid #304258;border-radius:3px;padding:10px 12px">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:7px"><strong style="font:700 10.5px/1.2 var(--sans);color:#7BC6FF;letter-spacing:.08em;text-transform:uppercase">Proposed ARGUS Case Draft · Source: '+esc(srcLabel)+'</strong><span class="ag-tag is-warn">Unapproved draft</span></div>'+
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;font-size:10.8px">'+
        '<label>Matter Title <span style="color:#7CE4BE">(Autofill · p.1)</span><input type="text" value="Mercer v. Halcyon Holdings" style="width:100%;margin-top:2px;padding:4px 7px;background:#18202C;border:1px solid #3C4D64;color:#fff"></label>'+
        '<label>Authorized Counsel <span style="color:#7CE4BE">(Prior record)</span><input type="text" value="Elena Vance · Vanguard LLP" style="width:100%;margin-top:2px;padding:4px 7px;background:#18202C;border:1px solid #3C4D64;color:#fff"></label>'+
        '<label>Cause Number <span style="color:#F6D97E">(OCR p.1 · check)</span><input type="text" value="D-1-GN-27-001482" style="width:100%;margin-top:2px;padding:4px 7px;background:#18202C;border:1px solid #3C4D64;color:#fff"></label>'+
        '<label>Custody Pickup Date <span style="color:#AAB8C8">(Missing — blank)</span><input type="text" placeholder="Enter only if known (never guessed)" style="width:100%;margin-top:2px;padding:4px 7px;background:#18202C;border:1px solid #3C4D64;color:#fff"></label>'+
      '</div>'+
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:9px;padding-top:8px;border-top:1px solid #263344">'+
        '<label style="display:inline-flex;align-items:center;gap:6px;font-size:10.5px;color:#DCE6F2;cursor:pointer"><input type="checkbox" id="agApproveChk"> I reviewed these proposed fields and approve creating the case draft &amp; checking folder scope.</label>'+
        '<button type="button" class="ag-btn-pri" id="agApproveBtn" disabled style="height:28px;padding:0 11px;font-size:9.4px;opacity:.55">Approve Draft (Preview Only)</button>'+
      '</div>'+
      '<div id="agApproveMsg" style="margin-top:5px;font-size:10.2px;color:#7CE4BE"></div>'+
    '</div>';
    var chk=$("#agApproveChk"),btn=$("#agApproveBtn");
    if(chk&&btn){
      chk.addEventListener("change",function(){btn.disabled=!chk.checked;btn.style.opacity=chk.checked?"1":".55"});
      btn.addEventListener("click",function(){
        $("#agApproveMsg").textContent="Explicit approval recorded in preview memory only. No live ARGUS matter, external upload, or client share folder was created.";
      });
    }
  }
  var acPick=$("#agCasePickBtn"),acFile=$("#agCaseFile"),acDemo=$("#agCaseLoadDemo"),acDrop=$("#agCaseDrop");
  if(acPick&&acFile)acPick.addEventListener("click",function(){acFile.click()});
  if(acFile)acFile.addEventListener("change",function(){var f=acFile.files&&acFile.files[0];if(f)renderAgCaseDraft("Local file preview: "+f.name+" (held in RAM only)")});
  if(acDemo)acDemo.addEventListener("click",function(){renderAgCaseDraft("Fictional Engagement Order (AF-2027-0142)")});
  if(acDrop){
    ["dragenter","dragover"].forEach(function(ev){acDrop.addEventListener(ev,function(e){e.preventDefault();acDrop.classList.add("is-drag")})});
    ["dragleave","drop"].forEach(function(ev){acDrop.addEventListener(ev,function(e){e.preventDefault();acDrop.classList.remove("is-drag")})});
    acDrop.addEventListener("drop",function(e){var f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(f)renderAgCaseDraft("Dropped file preview: "+f.name+" (RAM only)")});
  }

  /* TSCM "Field findings" section modal — hosted preview (public default: 0 cleared). */
  function openFieldFindings(startMode,opener){
    var ffMode=(startMode==="sample")?"sample":"empty";
    function tabBtn(id,lbl){
      var on=ffMode===id;
      return '<button type="button" data-ff-m="'+id+'" aria-pressed="'+(on?"true":"false")+'" style="height:30px;padding:0 11px;border-radius:2px;cursor:pointer;font:700 9.6px/1 var(--sans);letter-spacing:.07em;text-transform:uppercase;border:1px solid #121822;background:'+(on?"#121822":"#fff")+';color:'+(on?"#fff":"#121822")+'">'+esc(lbl)+'</button>';
    }
    function renderFf(){
      var body="";
      if(ffMode==="sample"){
        body='<div style="background:#F4F6FA;border:1px solid #C6CFD9;border-left:3px solid #0075CC;padding:12px 14px;border-radius:2px;margin-top:12px">'+
          '<div style="font:700 9.5px/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:#124C80;margin-bottom:6px">Illustrative Synthetic Sample · Not a Real Career Find</div>'+
          '<dl style="display:grid;grid-template-columns:155px 1fr;gap:8px 14px;margin:0;font-size:13.5px;line-height:1.48">'+
            '<dt style="font-weight:700">Concern</dt><dd style="margin:0">Household requested a documented inspection of common living areas after noting unfamiliar wireless network activity.</dd>'+
            '<dt style="font-weight:700">Observed finding</dt><dd style="margin:0">One powered consumer accessory emitted an intermittent low-power signal during the inspection window; item was photographed in place and left undisturbed pending client decision.</dd>'+
            '<dt style="font-weight:700">What this established</dt><dd style="margin:0">Confirmed presence and RF emission timing of one discrete device in the inspected zone during the agreed sweep window.</dd>'+
            '<dt style="font-weight:700">What it did not establish</dt><dd style="margin:0">Did not identify who purchased or placed the device, whether audio/video was recorded or transmitted earlier, or whether inactive devices existed outside the inspected scope.</dd>'+
          '</dl>'+
          '<p style="margin:10px 0 0;font-size:11.5px;color:#526070">Zero instructions on planting or concealing devices. Zero confidential client identifiers.</p>'+
        '</div>';
      }else{
        body='<div style="background:#F5F7FA;border:1px solid #CCD4DF;padding:16px;border-radius:2px;margin-top:12px">'+
          '<strong style="display:block;font-size:14.5px;margin-bottom:4px">0 Atlas publication-cleared field findings published.</strong>'+
          '<p style="margin:0;font-size:13px;color:#4C5968">Public view stays empty until Atlas-owned or reuse-approved examples pass verification, identifier removal, and written publication clearance. Structure: <strong>Concern → Finding → What it established &amp; did not establish</strong>.</p>'+
        '</div>';
      }
      return '<div class="docpage"><div class="r-tools"><button type="button" data-close>Close</button></div>'+
        '<div class="k2">Services · TSCM Inspections · Field Findings</div>'+
        '<h2 id="folT" style="margin:6px 0 8px;font-size:26px">Field findings</h2>'+
        '<p class="ff-lead">When our TSCM service examines a residence or vehicle, we document what was inspected, what was observed in place, and how any item was preserved — without guessing who was responsible or promising detection of every device.</p>'+
        '<div style="display:flex;gap:6px;flex-wrap:wrap" role="group" aria-label="Field findings view mode">'+
          tabBtn("empty","Public Default (0 Cleared)")+
          tabBtn("sample","Illustrative Format Sample")+
        '</div>'+body+'</div>';
    }
    var fol=$("#folio");
    openSheet(fol,opener,renderFf());
    fol.onclick=function(ev){var b=ev.target.closest("[data-ff-m]");if(b){ffMode=b.getAttribute("data-ff-m");fol.innerHTML=renderFf()}};
  }
  doc.addEventListener("click",function(e){
    var ff=e.target.closest("[data-open-ff]");
    if(ff){e.preventDefault();openFieldFindings(ff.getAttribute("data-open-ff"),ff)}
  });

  /* Public Atlas Coin Registry (NOT a case registry) + reversible publication + synthetic journey */
  var coForm=$("#coForm"),coInput=$("#coInput"),coRes=$("#coRes");
  var COIN_DB={
    "COIN-2027-M104":{id:"COIN-2027-M104",series:"Returning Counsel (Tier II · Provisional)",status:"verified",closedYear:"2027 AD",optedIn:true,withdrawn:false,attorney:"Elena Vance",firm:"Vanguard Litigation LLP",city:"Austin, TX",qualifyingCount:4,tier:"Returning Counsel"},
    "COIN-2027-N208":{id:"COIN-2027-N208",series:"First Matter (Tier I · Provisional)",status:"verified",closedYear:"2027 AD",optedIn:false,withdrawn:false},
    "COIN-2027-W091":{id:"COIN-2027-W091",series:"Series withheld",status:"withdrawn",withdrawn:true},
    "ATLAS-DEMO-VALID":{id:"COIN-2027-N208",series:"First Matter (Tier I · Provisional)",status:"verified",closedYear:"2027 AD",optedIn:false,withdrawn:false},
    "ATLAS-DEMO-USED":{id:"COIN-2027-W091",series:"Series withheld",status:"withdrawn",withdrawn:true}
  };
  var activeOlyProfile=null;
  function checkCoin(code){
    var raw=String(code||"").trim().toUpperCase();
    if(!coRes)return;
    var rec=COIN_DB[raw];
    if(!rec){
      coRes.className="co-res is-on is-bad";
      coRes.innerHTML='<strong>Unknown public coin ID (Synthetic Preview):</strong> No entry matches “'+esc(raw||"(blank)")+'”. Try <code>COIN-2027-M104</code> (opted-in profile), <code>COIN-2027-N208</code> (neutral verified), or <code>COIN-2027-W091</code> (withdrawn/unlisted). Never reveals case numbers or client data.';
      return;
    }
    if(rec.withdrawn||rec.status==="withdrawn"){
      coRes.className="co-res is-on is-used";
      coRes.innerHTML='<strong>Withdrawn / Unlisted (Reversible Publication · Synthetic):</strong> This public identifier is currently unlisted or publication was withdrawn at counsel’s request. No attorney name, matter reference, or status details are exposed.';
      return;
    }
    if(rec.optedIn){
      coRes.className="co-res is-on is-valid";
      coRes.innerHTML='<strong>Verified Coin · '+esc(rec.id)+' (Synthetic Preview)</strong> — Series: <strong>'+esc(rec.series)+'</strong> · Marks concluded collaboration verified after internal closeout ('+esc(rec.closedYear)+').'+
        '<div style="margin-top:7px;padding:8px 10px;background:rgba(12,20,32,.48);border:1px solid rgba(114,196,255,.35);border-radius:2px">'+
          '<strong>Opted-In Public Profile (Cleared):</strong> '+esc(rec.attorney)+' · '+esc(rec.firm)+' ('+esc(rec.city)+') — '+rec.qualifyingCount+' aggregate qualifying collaborations (no per-matter links, no case IDs, no client details).'+
          '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'+
            '<button type="button" class="u-btn-pri" style="height:27px!important;min-height:27px!important;padding:0 10px!important;font-size:9px!important" data-oly-open-profile="'+esc(rec.id)+'">View Profile on Mount Olympus →</button>'+
            '<button type="button" class="u-btn-sec" style="height:27px!important;min-height:27px!important;padding:0 10px!important;font-size:9px!important" data-coin-toggle-pub="'+esc(rec.id)+'">Demo: Withdraw Public Listing</button>'+
          '</div>'+
        '</div>'+
        '<small style="display:block;margin-top:5px;color:#A8B8CA">Standalone public coin ID only — never a case number, secret, or ARGUS login credential.</small>';
    }else{
      coRes.className="co-res is-on is-valid";
      coRes.innerHTML='<strong>Verified Coin · '+esc(rec.id)+' — Neutral Default (No Attorney Exposed)</strong><br>Series: <strong>'+esc(rec.series)+'</strong> · Status: Verified after internal closeout ('+esc(rec.closedYear)+'). Attorney profile stays private by default unless explicitly opted in and cleared. Standalone public ID only — zero client identities, case IDs, outcomes, or ARGUS access.'+
        (raw==="COIN-2027-M104"?' <button type="button" class="u-btn-sec" style="margin-left:6px;height:24px!important;min-height:24px!important;padding:0 8px!important;font-size:8.5px!important" data-coin-toggle-pub="COIN-2027-M104">Restore Opt-In Demo</button>':"");
    }
  }
  window.__verifyAtlasCoin=function(code){if(coInput)coInput.value=code;checkCoin(code)};
  if(coForm)coForm.addEventListener("submit",function(e){e.preventDefault();checkCoin(coInput&&coInput.value)});
  $$("[data-coin-test]").forEach(function(b){
    b.addEventListener("click",function(){var v=b.getAttribute("data-coin-test");if(coInput)coInput.value=v;checkCoin(v)});
  });
  doc.addEventListener("click",function(e){
    var tp=e.target.closest("[data-coin-toggle-pub]");
    if(tp){var k=tp.getAttribute("data-coin-toggle-pub");if(COIN_DB[k]){COIN_DB[k].optedIn=!COIN_DB[k].optedIn;checkCoin(k);renderOlympus(curOlyMode)}return}
    var op=e.target.closest("[data-oly-open-profile]");
    if(op){activeOlyProfile=COIN_DB[op.getAttribute("data-oly-open-profile")]||null;renderOlympus("leaderboard");route("olympus");return}
    var cj=e.target.closest("[data-coin-journey]");
    if(cj){var cid=cj.getAttribute("data-coin-journey");route("coin");setTimeout(function(){window.__verifyAtlasCoin(cid)},80);return}
  });

  /* Mount Olympus — Public Annual Opt-In Leaderboard (verified closed collaborations, NOT wins!) */
  var olyStage=$("#olyStage"),curOlyMode="leaderboard";
  var OLY_ROSTER=[
    {name:"Marcus Thorne",firm:"Thorne & Castellanos Defense",tier:"Distinguished Collaborator",count:6},
    {name:"Elena Vance",firm:"Vanguard Litigation LLP",tier:"Returning Counsel",count:4,coinId:"COIN-2027-M104"},
    {name:"Priya Subramanian",firm:"Brazos Trial Group",tier:"Returning Counsel",count:4},
    {name:"Daniel Alvarez",firm:"Kessler & Bramwell Defense",tier:"First Matter",count:1}
  ];
  function computeRanks(rows){
    var sorted=rows.slice().sort(function(a,b){return b.count-a.count||a.name.localeCompare(b.name)});
    var counts={};sorted.forEach(function(r){counts[r.count]=(counts[r.count]||0)+1});
    var rank=1;
    return sorted.map(function(r,i){
      if(i>0&&sorted[i-1].count!==r.count)rank=i+1;
      return Object.assign({rankLbl:(counts[r.count]>1?"T-":"")+rank},r);
    });
  }
  function renderOlympus(mode){
    curOlyMode=mode||"leaderboard";
    if(!olyStage)return;
    $$("[data-oly-mode]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-oly-mode")===curOlyMode?"true":"false")});
    var profHtml=(activeOlyProfile&&activeOlyProfile.optedIn)
      ?'<div class="ol-profile-box"><div><span style="font:700 8.5px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:#62BEFF">Verified via '+esc(activeOlyProfile.id)+' · Opted-In Attorney Profile</span><strong style="display:block;font-size:15px;color:#fff;margin-top:2px">'+esc(activeOlyProfile.attorney)+' — '+esc(activeOlyProfile.firm)+'</strong><small style="color:#B4C2D2">'+esc(activeOlyProfile.series)+' · '+activeOlyProfile.qualifyingCount+' aggregate qualifying concluded collaborations (no per-matter links)</small></div><button type="button" class="ag-btn-sec" id="clearOlyProf" style="height:26px;padding:0 9px;font-size:9px">Dismiss</button></div>'
      :"";
    if(curOlyMode==="empty"){
      olyStage.innerHTML='<div class="ol-banner"><span class="ol-banner-k">2027 Annual Ledger · 0 Opted-In Profiles Published</span><h3>Credible at launch — no placeholder names.</h3><p>Verified Atlas coins still confirm anonymously by series and status on the public registry. Opted-in attorneys appear in the annual table only after closeout verification, explicit consent, and publication clearance.</p><button type="button" class="u-btn-pri" data-go="coin" style="margin-top:6px;background:#121822!important;color:#FFFFFF!important;border-color:#121822!important">Verify an Atlas Coin →</button></div>';
      return;
    }
    var baseRows=OLY_ROSTER.filter(function(r){return !(r.coinId==="COIN-2027-M104"&&!COIN_DB["COIN-2027-M104"].optedIn)});
    if(curOlyMode==="small")baseRows=baseRows.slice(0,2);
    var ranked=computeRanks(baseRows);
    olyStage.innerHTML=profHtml+
      '<table class="ol-lb-tbl" aria-label="Synthetic 2027 Annual Opt-In Collaborator Leaderboard">'+
        '<thead><tr><th style="width:70px">Rank</th><th>Opted-In Attorney (Synthetic)</th><th>Recognition Tier (Provisional)</th><th class="num">Qualifying Closed Collaborations</th></tr></thead>'+
        '<tbody>'+ranked.map(function(r){
          return '<tr><td><span class="ol-rank">'+esc(r.rankLbl)+'</span></td><td><strong>'+esc(r.name)+'</strong><br><small style="color:#526070">'+esc(r.firm)+'</small></td><td><span class="ol-tier-pill">'+esc(r.tier)+'</span></td><td class="num"><strong>'+r.count+'</strong> <small style="color:#5A6878">aggregate</small></td></tr>';
        }).join("")+'</tbody>'+
      '</table>'+
      '<p style="margin:6px 0 0;font:400 10.5px/1.35 var(--sans);color:#A8B6C6">Aggregate counts reflect verified concluded collaborations only (never wins, professional-ability rankings, or open cases). No per-matter links exist from any count. Ties share rank (<code>T-2</code>) sorted alphabetically.</p>';
    var clr=$("#clearOlyProf");if(clr)clr.addEventListener("click",function(){activeOlyProfile=null;renderOlympus(curOlyMode)});
  }
  $$("[data-oly-mode]").forEach(function(b){b.addEventListener("click",function(){renderOlympus(b.getAttribute("data-oly-mode"))})});
  renderOlympus("leaderboard");

  /* ── Why Atlas Addendum (#sWhyProof · Stop 15): Evidence Handling, Case-Specific Reporting & Jury Demonstratives ── */
  var wpStage=$("#wpStage"),wpSec="evidence",wpEx="3d";
  var COC_ROWS=[
    ["2027-03-02 14:10 UTC","Intake · Receipt","Custodian (Counsel Office)","Atlas Courier (SW)","In-transit sealed Faraday pouch","Seal #AF-7741 · Intact","Screen intact; powered off"],
    ["2027-03-02 16:42 UTC","Fixed Storage","Atlas Courier (SW)","Evidence Vault · Dry Bay B-04","Fixed temperature-controlled enclosure","Seal #AF-7741 · Intact","Logged 68°F · 41% RH (demo)"],
    ["2027-03-03 09:05 UTC","Lab Transfer","Vault B-04 (Dual Control)","Lead Examiner (NG)","Anti-static bench · nitrile gloves","Opened → #AF-7742","Full FS img · SHA-256 9c1e…04ab"],
    ["2027-03-03 15:20 UTC","Return to Storage","Lead Examiner (NG)","Evidence Vault · Dry Bay B-04","Fixed enclosure · master protected","Seal #AF-7742 · Intact","Hash match verified on master"],
    ["2027-03-05 11:00 UTC","QA Peer Review","Working Copy Only (No master move)","Reviewer (PJ)","Restricted encrypted workstation","Master undisturbed","SHA-256 re-verified: match"],
    ["2027-03-18 10:15 UTC","Authorized Return","Evidence Vault · Dry Bay B-04","Retaining Counsel (Signed Receipt)","In-transit protective case","Seal #AF-7742 → Released","Returned in intake condition"]
  ];
  function exVisualHtml(id){
    if(id==="3d"){
      return {
        title:"1 · 3D Model Timeline (Synthetic)",
        stamp:"RECONSTRUCTED SPATIAL CONTEXT · ESTIMATED DIMENSIONS",
        svg:'<svg viewBox="0 0 460 215" style="width:100%;height:auto;display:block;background:#0A0E15;border:1px solid #2A3342;border-radius:3px" role="img" aria-label="Synthetic axonometric 3D corridor diagram tying three documented event timestamps to estimated physical locations">'+
          '<g stroke="#2C3A4E" stroke-width="1" fill="none">'+
            '<polygon points="48,140 230,62 412,140 230,202" fill="#111824"/>'+
            '<polygon points="48,140 230,62 230,18 48,96" fill="#151E2C"/>'+
            '<polygon points="230,62 412,140 412,96 230,18" fill="#0E1520"/>'+
            '<line x1="138" y1="101" x2="320" y2="171" stroke-dasharray="4 3"/>'+
            '<line x1="140" y1="171" x2="322" y2="101" stroke-dasharray="4 3"/>'+
          '</g>'+
          '<polyline points="118,136 226,118 338,146" fill="none" stroke="#33B5FF" stroke-width="2.5" stroke-dasharray="5 3"/>'+
          '<circle cx="118" cy="136" r="7" fill="#38B889" stroke="#FFFFFF" stroke-width="1.5"/>'+
          '<text x="72" y="160" fill="#B6F4DC" font-family="system-ui,sans-serif" font-size="9" font-weight="700">21:04:12 CDT</text>'+
          '<text x="72" y="171" fill="#8EA0B5" font-family="system-ui,sans-serif" font-size="8">Door Log #D-104</text>'+
          '<circle cx="226" cy="118" r="7" fill="#0095FF" stroke="#FFFFFF" stroke-width="1.5"/>'+
          '<text x="190" y="96" fill="#9BD4FF" font-family="system-ui,sans-serif" font-size="9" font-weight="700">21:04:48 CDT</text>'+
          '<text x="190" y="106" fill="#8EA0B5" font-family="system-ui,sans-serif" font-size="8">PIR Sensor #M-02</text>'+
          '<circle cx="338" cy="146" r="7" fill="#E8B949" stroke="#FFFFFF" stroke-width="1.5"/>'+
          '<text x="296" y="170" fill="#F8DC88" font-family="system-ui,sans-serif" font-size="9" font-weight="700">21:06:03 CDT</text>'+
          '<text x="296" y="181" fill="#8EA0B5" font-family="system-ui,sans-serif" font-size="8">AP Disassoc (Est.)</text>'+
          '<text x="14" y="18" fill="#E8B949" font-family="system-ui,sans-serif" font-size="8" font-weight="700">SYNTHETIC · RECONSTRUCTED GEOMETRY LABELED · NOT TO ARCHITECTURAL SCALE</text>'+
        '</svg>',
        notes:[
          "Links documented log timestamps to estimated spatial positions inside a corridor or exterior lot.",
          "Reconstructed walls, furniture, and travel paths are visually labeled separately from underlying log events.",
          "Source records (door controller CSV, sensor logs, router syslog) remain preserved independently."
        ]
      };
    }
    if(id==="csli"){
      return {
        title:"2 · CSLI Map & Timeline (Synthetic)",
        stamp:"APPROXIMATE SECTOR COVERAGE · NOT GPS PRECISION",
        svg:'<svg viewBox="0 0 460 215" style="width:100%;height:auto;display:block;background:#0A0E15;border:1px solid #2A3342;border-radius:3px" role="img" aria-label="Synthetic cell-site location information map showing approximate directional sector wedges and a hatched coverage gap, not GPS pinpoint location">'+
          '<defs><pattern id="gapHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#E05A6B" stroke-width="1.2" opacity=".45"/></pattern></defs>'+
          '<g stroke="#1C2534" stroke-width="1"><line x1="0" y1="45" x2="460" y2="45"/><line x1="0" y1="95" x2="460" y2="95"/><line x1="0" y1="145" x2="460" y2="145"/><line x1="90" y1="0" x2="90" y2="215"/><line x1="195" y1="0" x2="195" y2="215"/><line x1="305" y1="0" x2="305" y2="215"/><line x1="400" y1="0" x2="400" y2="215"/></g>'+
          '<path d="M 110 130 L 218 55 A 132 132 0 0 1 242 152 Z" fill="rgba(0,149,255,.22)" stroke="#33B5FF" stroke-width="1.4" stroke-dasharray="4 3"/>'+
          '<path d="M 355 128 L 245 72 A 120 120 0 0 0 236 168 Z" fill="rgba(56,184,137,.18)" stroke="#38B889" stroke-width="1.4" stroke-dasharray="4 3"/>'+
          '<rect x="194" y="138" width="96" height="54" rx="4" fill="url(#gapHatch)" stroke="#E05A6B" stroke-width="1" stroke-dasharray="3 2"/>'+
          '<circle cx="110" cy="130" r="5" fill="#33B5FF"/><text x="54" y="148" fill="#9BD4FF" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700">Site 4102 · Az 095°</text><text x="54" y="159" fill="#8EA0B5" font-family="system-ui,sans-serif" font-size="7.8">21:04 CDT (Voice/SMS)</text>'+
          '<circle cx="355" cy="128" r="5" fill="#38B889"/><text x="312" y="147" fill="#B6F4DC" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700">Site 4118 · Az 265°</text><text x="312" y="158" fill="#8EA0B5" font-family="system-ui,sans-serif" font-size="7.8">21:29 CDT (Data)</text>'+
          '<text x="200" y="164" fill="#FFB5BF" font-family="system-ui,sans-serif" font-size="7.8" font-weight="700">GAP: 21:14–21:29</text><text x="200" y="175" fill="#D4A4AC" font-family="system-ui,sans-serif" font-size="7.2">No carrier record logged</text>'+
          '<text x="14" y="18" fill="#E8B949" font-family="system-ui,sans-serif" font-size="8" font-weight="700">SYNTHETIC · APPROXIMATE SECTOR COVERAGE AREA ONLY · NOT GPS PRECISION</text>'+
        '</svg>',
        notes:[
          "Displays approximate antenna sector orientation & overlapping handoff regions — never false pinpoint dots.",
          "Explicitly marks silent intervals (coverage gaps / no recorded network events) where location is unknown.",
          "RF propagation depends on terrain, building load, and carrier switching; raw CDRs stay separately attached."
        ]
      };
    }
    if(id==="table"){
      return {
        title:"3 · Testimony-Ready Text-Message Exhibit (Synthetic)",
        stamp:"TRACEABLE RECORD IDs · UTC STORED / CDT (UTC-5) DISPLAYED",
        svg:'<table class="wp-coc" style="font-size:9.8px"><thead><tr><th>Rec ID</th><th>Timestamp (Basis)</th><th>Participant (as supported)</th><th>Message / Context</th><th>State</th></tr></thead><tbody>'+
          '<tr><td><code>SMS-00412</code></td><td>2027-03-02 21:03:41 CDT<br><small style="color:#5B6573">UTC: 03-03 02:03:41Z</small></td><td>In · +1-555-0194<br><small style="color:#5B6573">Label “M. Hale”*</small></td><td>Arriving by south door now.</td><td>Active</td></tr>'+
          '<tr><td><code>SMS-00413</code></td><td>2027-03-02 21:04:18 CDT<br><small style="color:#5B6573">UTC: 03-03 02:04:18Z</small></td><td>Out · Local handset<br><small style="color:#5B6573">Item E01</small></td><td>Keycard reader is blinking red.</td><td>Active</td></tr>'+
          '<tr><td><code>SMS-00414</code></td><td>2027-03-02 21:05:09 CDT<br><small style="color:#5B6573">UTC: 03-03 02:05:09Z</small></td><td>In · +1-555-0194<br><small style="color:#5B6573">Label “M. Hale”*</small></td><td>[Attachment: 1 image · missing in backup]</td><td>Partial</td></tr>'+
          '<tr><td><code>SMS-00415</code></td><td>2027-03-02 21:07:22 CDT<br><small style="color:#5B6573">UTC: 03-03 02:07:22Z</small></td><td>Out · Local handset<br><small style="color:#5B6573">Item E01</small></td><td>Hold on — resetting lobby router.</td><td>WAL rec.</td></tr>'+
        '</tbody></table><div style="font:400 9px/1.3 var(--sans);color:#9BA8B8;margin-top:5px">*Address-book label on device only; subscriber &amp; physical-user attribution require independent evidence.</div>',
        notes:[
          "Every row pairs human-readable local display time with raw stored UTC basis and exact database Record ID.",
          "Participants are stated only as far as device records support (device label ≠ confirmed person holding phone).",
          "Includes surrounding thread context, missing attachment flags, and active vs. WAL-recovered distinction."
        ]
      };
    }
    return {
      title:"4 · Source-Device-Style Messaging Exhibit (Synthetic)",
      stamp:"RECONSTRUCTION — NOT AN ORIGINAL SCREENSHOT",
      svg:'<div class="wp-chat-phone" role="img" aria-label="Synthetic reconstructed chat bubble display clearly labeled as a reconstruction and not an original screenshot">'+
        '<div style="background:#5A3E0A;color:#FBE29A;text-align:center;font:700 8px/1.2 var(--sans);letter-spacing:.09em;padding:3px 4px;border-radius:3px">RECONSTRUCTION · NOT AN ORIGINAL SCREENSHOT</div>'+
        '<div class="wp-chat-top"><span>+1-555-0194 (“M. Hale”*)</span><span>2027-03-02 CDT</span></div>'+
        '<div class="wp-bubble in">Arriving by south door now.<small>21:03:41 CDT · Rec SMS-00412</small></div>'+
        '<div class="wp-bubble out">Keycard reader is blinking red.<small>21:04:18 CDT · Rec SMS-00413</small></div>'+
        '<div class="wp-bubble in" style="border:1px dashed rgba(232,185,73,.65);color:#F6DC8C">[Image attachment not present in preserved source]<small>21:05:09 CDT · Rec SMS-00414</small></div>'+
        '<div class="wp-bubble out">Hold on — resetting lobby router.<small>21:07:22 CDT · Rec SMS-00415 (WAL)</small></div>'+
      '</div>',
      notes:[
        "Mirrors the approximate original messaging layout so jurors recognize directionality & conversation flow quickly.",
        "Prominently stamped on-frame as a reconstruction — never mistaken for a live photo or native screenshot.",
        "Every bubble carries its traceable source Record ID linking directly back to the preserved database table."
      ]
    };
  }
  function downloadLocalHtml(filename,title,bodyHtml){
    var docHtml='<!doctype html><html lang="en"><head><meta charset="utf-8"><title>'+esc(title)+'</title>'+
      '<style>body{font-family:Georgia,serif;max-width:860px;margin:36px auto;padding:0 20px;color:#141a24;line-height:1.5}h1{font-size:24px;margin:0 0 6px}table{width:100%;border-collapse:collapse;margin:16px 0;font:13px/1.4 system-ui,sans-serif}th,td{border:1px solid #c5cdd8;padding:7px 9px;text-align:left}th{background:#121822;color:#fff}.note{background:#f3f5f8;border-left:3px solid #0075cc;padding:10px 14px;font:12px/1.45 system-ui,sans-serif;margin:14px 0}</style>'+
      '</head><body>'+bodyHtml+'</body></html>';
    var blob=new Blob([docHtml],{type:"text/html;charset=utf-8"});
    var url=URL.createObjectURL(blob);
    var a=doc.createElement("a");a.href=url;a.download=filename;doc.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(url)},1200);
    toast("Exported labeled synthetic sample locally: "+filename+" (zero upload)");
  }
  function renderWhyProof(){
    if(!wpStage)return;
    var activeCard=wpSec==="jury"?"reporting":wpSec;
    $$("[data-wp-sec]").forEach(function(b){
      var on=b.getAttribute("data-wp-sec")===activeCard;
      b.classList.toggle("is-on",on);
      b.setAttribute("aria-selected",on?"true":"false");
    });
    $$("#wpHubBar [data-wp-nav]").forEach(function(a){
      if(a.getAttribute("data-wp-nav")===activeCard)a.setAttribute("aria-current","page");
      else a.removeAttribute("aria-current");
    });
    var kickEl=$("#wpKick");
    if(wpSec==="methodology"){
      if(kickEl)kickEl.textContent="Why Atlas › Atlas Advantage · Methodology";
      $("#wpT").textContent="Tailored, hypothesis-driven methodology — built around your case.";
      wpStage.innerHTML=
        '<div class="wp-panel-h">'+
          '<div>'+
            '<span class="wp-tag-draft" style="background:rgba(0,117,204,.12);border-color:rgba(0,117,204,.38);color:#0E4C80">No Stone Unturned · Disciplined Process (Not a Guarantee)</span>'+
            '<h3>Never, never less rigor. Beyond push-button exports.</h3>'+
            '<p>Raising the bar on industry standards and expanding the frontier of technical investigations. Every engagement adapts to your actual case questions, timeline, and funding track — paired with ongoing research to identify emerging threat vectors and consistent examiner training to adapt to the threats of the modern world.</p>'+
          '</div>'+
          '<div style="display:flex;flex-wrap:wrap;gap:6px;flex:none">'+
            '<a class="u-btn-pri" href="#counsel" data-open-packet="appointed" style="display:inline-flex;align-items:center;text-decoration:none;background:#121822!important;color:#FFFFFF!important;border-color:#121822!important;height:34px!important;min-height:34px!important;padding:0 12px!important">Ready-to-File Packets →</a>'+
            '<button type="button" class="u-btn-sec" style="height:34px!important;min-height:34px!important;color:#121822!important;border-color:#8A96A6!important;background:#FFFFFF!important" data-go="why">Compare Overview →</button>'+
          '</div>'+
        '</div>'+
        '<div class="wp-meth-grid" aria-label="Four-stage customizable examination cycle">'+
          '<div class="wp-meth-step"><span>01–02 · Scope</span><b>Intake &amp; Tailored Plan</b><small>Confirm authorization, check conflicts, coordinate pickup/logistics, and scope only the devices, accounts, or rooms your matter needs.</small></div>'+
          '<div class="wp-meth-step"><span>03–04 · Preserve</span><b>Write-Blocked Acquisition</b><small>Read-only preservation with cryptographic SHA-256 verification and unique evidence IDs; originals stay sealed and undisturbed.</small></div>'+
          '<div class="wp-meth-step"><span>05–06 · Test</span><b>Hypothesis-Driven Analysis</b><small>Pair validated tools with custom parsers and manual verification to test competing explanations — tool outputs are observations, not conclusions.</small></div>'+
          '<div class="wp-meth-step"><span>07–08 · Deliver</span><b>Peer Review &amp; Handoff</b><small>Independent technical review before release, optional tailored exhibits, and clean disposition back to counsel or custodian.</small></div>'+
        '</div>'+
        '<div style="margin-top:10px;padding:9px 12px;background:#F3F6FA;border:1px solid #C8D2DE;border-radius:2px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;font:400 11px/1.4 var(--sans);color:#263242">'+
          '<span><strong>Need motion or funding templates?</strong> Ready-to-file outcome packets are kept in <a href="#counsel" data-go="counsel" style="color:#005FA8;font-weight:700;text-decoration:underline">Attorney Resources</a> (court-appointed &amp; private retention, local browser prefill).</span>'+
          '<span>References SWGDE &amp; NIST CFTT guidance · no accreditation claimed.</span>'+
        '</div>';
    }else if(wpSec==="evidence"){
      if(kickEl)kickEl.textContent="Why Atlas › Atlas Advantage · Evidence Handling";
      $("#wpT").textContent="Effortless, guided evidence handling — from intake to return.";
      wpStage.innerHTML=
        '<div class="wp-panel-h">'+
          '<div>'+
            '<span class="wp-tag-draft">Draft Copy · Subject to Facility &amp; Procedure Verification Before Publication</span>'+
            '<h3>A documented chain of custody, from intake to return.</h3>'+
            '<p>We document who handles each item, when it changes hands, and where it is stored. Our temperature-controlled evidence room accommodates dry and wet storage. We use nitrile gloves when appropriate for the item and use dedicated protective enclosures to protect evidence in transit and during long-term storage.</p>'+
          '</div>'+
          '<div style="display:flex;flex-wrap:wrap;gap:6px;flex:none">'+
            '<button type="button" class="u-btn-pri" style="background:#121822!important;color:#FFFFFF!important;border-color:#121822!important;height:34px!important;min-height:34px!important" data-open-exhibits="coc">Expand Sample Log ↗</button>'+
            '<button type="button" class="u-btn-sec" style="height:34px!important;min-height:34px!important;color:#121822!important;border-color:#8A96A6!important;background:#FFFFFF!important" data-dl-sample="coc">Export Sample Log (.html)</button>'+
            '<button type="button" class="u-btn-sec" style="height:34px!important;min-height:34px!important;color:#121822!important;border-color:#8A96A6!important;background:#FFFFFF!important" data-read="sp-custody">Hash Record ↗</button>'+
          '</div>'+
        '</div>'+
        '<div class="wp-two">'+
          '<div>'+
            '<div style="font:700 9.5px/1.2 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:#384658;margin-bottom:5px">Synthetic Chain-of-Custody Sample · Item AF-2027-0139-E01 (Receipt → Storage → Transfers → Return)</div>'+
            '<table class="wp-coc"><thead><tr><th>Date / Time</th><th>Event</th><th>From → To</th><th>Control / Enclosure</th><th>Seal &amp; Note</th></tr></thead><tbody>'+
            COC_ROWS.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td><strong>'+esc(r[1])+'</strong></td><td>'+esc(r[2])+' → '+esc(r[3])+'</td><td>'+esc(r[4])+'</td><td>'+esc(r[5])+'<br><small style="color:#4E5B6C">'+esc(r[6])+'</small></td></tr>'}).join("")+
            '</tbody></table>'+
          '</div>'+
          '<div class="wp-gates" aria-label="Pre-publication verification gates">'+
            '<div style="font:700 9.5px/1.2 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:#6E4E12;margin-bottom:1px">Release Verification Items (Must Confirm Before Publishing)</div>'+
            '<div class="wp-gate-box"><b>1. Protective enclosure (“purity cage”) — verify separately</b>Confirm official name, function, and RF/environmental coverage. Where fixed vault storage and in-transit protection use different controls, describe them separately.</div>'+
            '<div class="wp-gate-box"><b>2. Wet storage scope — confirm accepted evidence</b>Confirm what “wet storage” technically refers to at the Atlas facility, environmental parameters, and which evidence categories can and cannot be accepted.</div>'+
            '<div class="wp-gate-box"><b>3. ISO &amp; “IST” standards — do NOT assume IST = NIST</b>Verify the exact organization name behind “IST,” exact standard numbers, editions, scope, and written records. Distinguish internal alignment from third-party certification and laboratory accreditation. Zero unsupported logos, badges, or superlatives displayed.</div>'+
          '</div>'+
          '<div class="md-unravel" id="wpInlineDossier" aria-live="polite"><div class="md-unravel-in"></div></div>'+
        '</div>';
    }else if(wpSec==="reporting"){
      if(kickEl)kickEl.textContent="Why Atlas › Atlas Advantage · Reports & Exhibits";
      $("#wpT").textContent="Customizable reports & exhibits — built to fit the evidence.";
      var ex=exVisualHtml(wpEx);
      wpStage.innerHTML=
        '<div class="wp-panel-h">'+
          '<div>'+
            '<span class="wp-tag-draft" style="background:rgba(0,117,204,.12);border-color:rgba(0,117,204,.38);color:#0E4C80">Reports &amp; Exhibits · Optional Synthetic Modules</span>'+
            '<h3>The report fits the case. The exhibit fits the evidence.</h3>'+
            '<p>Counsel gets a source-linked report and, where useful, exhibits that help explain the findings in testimony. We show what the records establish and where they leave room for uncertainty.</p>'+
          '</div>'+
          '<div style="display:flex;flex-wrap:wrap;gap:6px;flex:none">'+
            '<button type="button" class="u-btn-pri" style="background:#121822!important;color:#FFFFFF!important;border-color:#121822!important;height:34px!important;min-height:34px!important" data-open-exhibits="all">View sample exhibits ↗</button>'+
            '<button type="button" class="u-btn-sec" style="height:34px!important;min-height:34px!important;color:#121822!important;border-color:#8A96A6!important;background:#FFFFFF!important" data-wp-sub="jury">Jury Format Comparison →</button>'+
            '<button type="button" class="u-btn-sec" style="height:34px!important;min-height:34px!important;color:#121822!important;border-color:#8A96A6!important;background:#FFFFFF!important" data-read="sp-report">Sample Report ↗</button>'+
          '</div>'+
        '</div>'+
        '<div class="wp-ex-sw" role="group" aria-label="Select synthetic deliverable mockup">'+
          '<button type="button" data-wp-ex="3d" aria-pressed="'+(wpEx==="3d")+'">1 · 3D Model Timelines<small>Spatial context · reconstructed labeled</small></button>'+
          '<button type="button" data-wp-ex="csli" aria-pressed="'+(wpEx==="csli")+'">2 · CSLI Maps &amp; Timelines<small>Approx. sectors &amp; gaps · not GPS</small></button>'+
          '<button type="button" data-wp-ex="table" aria-pressed="'+(wpEx==="table")+'">3 · Text-Message Tables<small>UTC basis, context &amp; Record IDs</small></button>'+
          '<button type="button" data-wp-ex="chat" aria-pressed="'+(wpEx==="chat")+'">4 · Device-Style Threads<small>Stamped reconstruction · not screenshot</small></button>'+
        '</div>'+
        '<div class="wp-ex-stage">'+
          '<div>'+ex.svg+'</div>'+
          '<div>'+
            '<span class="wp-ex-stamp">'+esc(ex.stamp)+'</span>'+
            '<h4 style="margin:0 0 7px;font:700 15px/1.2 var(--sans);color:#FFFFFF">'+esc(ex.title)+'</h4>'+
            '<ul style="margin:0;padding:0 0 0 16px;font:400 11.8px/1.5 var(--sans);color:#CFD8E3">'+ex.notes.map(function(n){return '<li style="margin-bottom:5px">'+esc(n)+'</li>'}).join("")+'</ul>'+
            '<p style="margin:9px 0 0;font:400 10.4px/1.35 var(--sans);color:#93A1B3">Not every case needs every module. Underlying source records are preserved separately from derivative exhibits.</p>'+
          '</div>'+
        '</div>'+
        '<div class="rw-deck" aria-label="Standardized redacted and anonymized work product samples">'+
          '<div class="rw-deck-hd">'+
            '<h4>Standardized Redacted Work Product — See What Counsel Receives</h4>'+
            '<span>Synthetic / Anonymized · Hover to inspect legal redaction basis · Click to open full reader</span>'+
          '</div>'+
          '<div class="rw-grid">'+
            '<button type="button" class="rw-card" data-read="sp-report">'+
              '<span class="rw-k">Digital Forensics · Format 01</span>'+
              '<b>Examination Report</b>'+
              '<div class="rw-excerpt">Matter: <span class="rw-bar">PII</span> v. <span class="rw-bar">SEAL</span><br>SHA-256: 9c1e…04ab (verified)<br>WAL page rewrite · UTC basis<br>Basis: Observations only</div>'+
              '<span class="rw-foot"><span>Redacted specimen</span><span>Open ↗</span></span>'+
            '</button>'+
            '<button type="button" class="rw-card" data-read="sp-custody">'+
              '<span class="rw-k">Evidence Handling · Format 02</span>'+
              '<b>Chain-of-Custody Log</b>'+
              '<div class="rw-excerpt">Item: AF-2027-0139-E01<br>Custodian: <span class="rw-bar">PII</span> → Lab Vault<br>Seal #7741 · Faraday pouch<br>4 handoffs · hash-matched</div>'+
              '<span class="rw-foot"><span>Redacted specimen</span><span>Open ↗</span></span>'+
            '</button>'+
            '<button type="button" class="rw-card" data-read="sp-decl">'+
              '<span class="rw-k">Court Filing · Format 03</span>'+
              '<b>Expert Declaration</b>'+
              '<div class="rw-excerpt">Court: <span class="rw-bar">SEAL</span> Dist. TX<br>Scope: <span class="rw-bar">PRIV</span> acquisition<br>Tool versions &amp; validation<br>Competing hypotheses listed</div>'+
              '<span class="rw-foot"><span>Redacted specimen</span><span>Open ↗</span></span>'+
            '</button>'+
            '<button type="button" class="rw-card" data-read="sp-tscm">'+
              '<span class="rw-k">TSCM · Talos · Format 04</span>'+
              '<b>TSCM Observations</b>'+
              '<div class="rw-excerpt">Site: <span class="rw-bar">VIC</span> Residence<br>Window: 09:10–13:40 CT<br>NLJD / RF check logged<br>Limits stated · no guarantee</div>'+
              '<span class="rw-foot"><span>Redacted specimen</span><span>Open ↗</span></span>'+
            '</button>'+
          '</div>'+
          '<div class="md-unravel" id="wpInlineDossier" aria-live="polite"><div class="md-unravel-in"></div></div>'+
        '</div>';
    }else if(wpSec==="packets"){
      if(kickEl)kickEl.textContent="Why Atlas › The Atlas Advantage · Ready-to-File Packets";
      $("#wpT").textContent="Ready-to-file outcome packets.";
      wpStage.innerHTML=
        '<div class="wp-panel-h">'+
          '<div>'+
            '<span class="wp-tag-draft" style="background:rgba(0,117,204,.12);border-color:rgba(0,117,204,.38);color:#0E4C80">Court-Appointed &amp; Private Retention · Local Browser Preview</span>'+
            '<h3>Start with a motion or proposed funding order.</h3>'+
            '<p>Reuse details from discovery or an existing filing, review the populated fields, and export a packet for counsel to file. Templates are starting drafts adapted from prior matters — not court-approved forms and no guarantee of funding.</p>'+
          '</div>'+
          '<div style="display:flex;flex-wrap:wrap;gap:6px;flex:none">'+
            '<button type="button" class="u-btn-pri" style="background:#121822!important;color:#FFFFFF!important;border-color:#121822!important;height:34px!important;min-height:34px!important" data-open-packet="appointed">Launch Local Packet Builder →</button>'+
            '<button type="button" class="u-btn-sec" style="height:34px!important;min-height:34px!important;color:#121822!important;border-color:#8A96A6!important;background:#FFFFFF!important" data-dl-sample="packet">Export Sample Packet (.html)</button>'+
            '<button type="button" class="u-btn-sec" style="height:34px!important;min-height:34px!important;color:#121822!important;border-color:#8A96A6!important;background:#FFFFFF!important" data-read="sp-decl">Declaration Specimen ↗</button>'+
          '</div>'+
        '</div>'+
        '<div class="wp-pkt-grid">'+
          '<div>'+
            '<div style="font:700 9.5px/1.2 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:#384658;margin-bottom:5px">Sample Prefilled Field Provenance · State v. Holloway (Fictional · F-2027-04182)</div>'+
            '<table class="wp-pkt-tbl"><thead><tr><th>Field</th><th>Sample Draft Value</th><th>Source / Page</th><th>Status</th></tr></thead><tbody>'+
              '<tr><td><strong>Court</strong></td><td>427th Judicial District Court, Travis County, TX</td><td>Indictment p. 1</td><td><span class="wp-pill-nat">Verified native text</span></td></tr>'+
              '<tr><td><strong>Cause No.</strong></td><td><code>F-2027-04182</code> (alt. <code>F-2027-04183</code> flagged)</td><td>Cover sheet vs. p. 2</td><td><span class="wp-pill-ocr">Conflict · counsel picks</span></td></tr>'+
              '<tr><td><strong>Filing Date</strong></td><td>2027-03-14 AD</td><td>Clerk stamp (scan)</td><td><span class="wp-pill-ocr">Unverified OCR</span></td></tr>'+
              '<tr><td><strong>Trial Setting Date</strong></td><td><span style="color:#5A6878">(intentionally blank — never fabricated)</span></td><td>Not in source file</td><td><span class="wp-pill-man">Manual fallback</span></td></tr>'+
            '</tbody></table>'+
            '<div style="margin-top:8px;padding:8px 10px;background:#F3F6FA;border:1px solid #C4CEDB;border-radius:2px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">'+
              '<label style="display:inline-flex;align-items:center;gap:6px;font:600 10.6px/1.3 var(--sans);color:#142030;cursor:pointer"><input type="checkbox" id="wpPktApprove"> Path 2 approval: I reviewed fields &amp; approve exporting this draft locally for counsel review (no auto-filing).</label>'+
              '<button type="button" class="u-btn-pri" id="wpPktExportBtn" data-dl-sample="packet" disabled style="height:28px!important;min-height:28px!important;padding:0 10px!important;font-size:9.2px!important;background:#121822!important;color:#fff!important;opacity:.5">Approve &amp; Export Draft (.html)</button>'+
            '</div>'+
            '<p style="margin:7px 0 0;font:400 10.5px/1.38 var(--sans);color:#465466"><strong>Privacy gate (pending W7 verification):</strong> Publish “Your documents stay on your machine” only after canary, network, storage &amp; failure checks pass. Applies to the local packet builder only — not intentional submission in ARGUS.</p>'+
          '</div>'+
          '<div style="display:flex;flex-direction:column;gap:8px">'+
            '<div style="background:#FFFFFF;border:1px solid #C8D0DA;border-radius:2px;padding:10px 12px">'+
              '<div style="font:700 9.5px/1.2 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:#0E4C80;margin-bottom:6px">Included in Sample Court-Appointed Bundle (6 items)</div>'+
              '<ul style="margin:0;padding-left:16px;font:400 11.2px/1.5 var(--sans);color:#1E2836">'+
                '<li>Motion for appointment &amp; expert funding (draft)</li>'+
                '<li>Proposed funding order (editable fields)</li>'+
                '<li>Scope &amp; justification memorandum</li>'+
                '<li>Examiner CV (draft route reserved)</li>'+
                '<li>Synthetic cost estimate &amp; rate sheet</li>'+
                '<li>Applicable practices &amp; custody overview</li>'+
              '</ul>'+
            '</div>'+
            '<div style="display:flex;flex-wrap:wrap;gap:6px">'+
              '<button type="button" class="u-btn-pri" style="height:31px!important;min-height:31px!important;padding:0 12px!important;font-size:9.6px!important;background:#121822!important;color:#FFFFFF!important;border-color:#121822!important" data-open-packet="appointed">Appoint &amp; Fund an Expert →</button>'+
              '<button type="button" class="u-btn-sec" style="height:31px!important;min-height:31px!important;padding:0 12px!important;font-size:9.6px!important;color:#121822!important;border-color:#7E8C9E!important;background:#FFFFFF!important" data-open-packet="transfer">Transfer Evidence →</button>'+
            '</div>'+
            '<div style="font:400 10.3px/1.35 var(--sans);color:#4A5869">Flow: choose template → add local files or enter manually → review provenance → resolve conflicts → export draft. Never auto-files.</div>'+
          '</div>'+
          '<div class="md-unravel" id="wpInlineDossier" aria-live="polite"><div class="md-unravel-in"></div></div>'+
        '</div>';
    }else{
      if(kickEl)kickEl.textContent="Why Atlas › Atlas Advantage · Reports & Exhibits (Jury Comparison)";
      $("#wpT").textContent="What counsel can show a jury.";
      wpStage.innerHTML=
        '<div class="wp-panel-h">'+
          '<div>'+
            '<span class="wp-tag-draft" style="background:rgba(0,117,204,.12);border-color:rgba(0,117,204,.38);color:#0E4C80">Reports &amp; Exhibits · Presentation Format Comparison (Synthetic Finding)</span>'+
            '<h3>Written report alone vs. Written report + Atlas demonstratives</h3>'+
            '<p>Give jurors a clear way to follow the sequence, see how the records fit together, and understand what the evidence can and can’t establish.</p>'+
          '</div>'+
          '<div style="display:flex;flex-wrap:wrap;gap:6px;flex:none">'+
            '<button type="button" class="u-btn-sec" style="height:34px!important;min-height:34px!important;color:#121822!important;border-color:#8A96A6!important;background:#FFFFFF!important" data-wp-sub="reporting">← 4 Exhibit Modules</button>'+
            '<button type="button" class="u-btn-pri" style="background:#121822!important;color:#FFFFFF!important;border-color:#121822!important;height:34px!important;min-height:34px!important" data-open-exhibits="all">View sample exhibits ↗</button>'+
          '</div>'+
        '</div>'+
        '<div class="wp-cmp">'+
          '<div class="wp-cmp-col">'+
            '<span class="wp-cmp-k">Format A · Written report alone</span>'+
            '<div class="wp-prose"><strong>§3.2 Synthetic Event Finding (Excerpt):</strong> Examination of Item AF-2027-0139-E01 identified outgoing SMS record <code>SMS-00413</code> stored at <code>2027-03-03T02:04:18Z</code> (21:04:18 CDT) following access-controller entry <code>#D-104</code> at <code>21:04:12 CDT</code>. Carrier CDR row 1882 reflects voice/SMS transaction routing through Site <code>4102</code>, sector azimuth <code>095°</code> (approximate sector coverage only). No carrier network event appears between <code>21:14</code> and <code>21:29 CDT</code>; a subsequent data session logged on Site <code>4118</code>, azimuth <code>265°</code> at <code>21:29 CDT</code>.</div>'+
            '<ul style="margin:0;padding:0 0 0 16px;font:400 11px/1.44 var(--sans);color:#3B4756">'+
              '<li>Complete, accurate, source-cited technical record.</li>'+
              '<li>Requires listeners to mentally convert timestamps, track sector orientations, and cross-reference appendices during live testimony.</li>'+
            '</ul>'+
          '</div>'+
          '<div class="wp-cmp-col is-plus">'+
            '<span class="wp-cmp-k">Format B · Written report + Atlas demonstratives</span>'+
            '<div class="wp-prose"><strong>§3.2 Synthetic Event Finding — Same Underlying Record, Linked Exhibits:</strong> Same source-verified prose and hash references, paired directly with synchronized visual callouts <code>[Ex. A-1 Spatial]</code>, <code>[Ex. B-2 CSLI]</code>, and <code>[Ex. C-1 Msg Table]</code>.</div>'+
            '<div class="wp-sync-strip">'+
              '<div class="wp-sync-tile"><b>Ex. A-1 · Timeline</b>21:04:12 Door #D-104 → 21:04:18 SMS-00413<br><span style="color:#E8B949">Reconstructed space</span></div>'+
              '<div class="wp-sync-tile"><b>Ex. B-2 · CSLI</b>Site 4102 (Az 095°) · <span style="color:#FFB5BF">Gap 21:14–21:29</span><br>Approx. coverage only</div>'+
              '<div class="wp-sync-tile"><b>Ex. C-1 · Rec 00413</b>“Keycard reader is blinking red.”<br>UTC stored / CDT shown</div>'+
            '</div>'+
            '<ul style="margin:0;padding:0 0 0 16px;font:400 11px/1.44 var(--sans);color:#1E2A38">'+
              '<li>Lets jurors visually follow the sequence while keeping source citations visible on every frame.</li>'+
              '<li>Shows limits explicitly (approximate sectors, missing attachments, unrecorded gaps) right beside what records establish.</li>'+
            '</ul>'+
          '</div>'+
        '</div>'+
        '<div style="font:400 10.6px/1.38 var(--sans);color:#4A5666"><strong>Format comparison only:</strong> Compares two presentation formats without making claims about other experts or laboratories. No promise of admissibility, juror reaction, or case outcome — admissibility is determined solely by the court.</div>';
    }
    if(Math.round(A.c.v)===15)updateNav(15,false);
    var wpa=$("#wpPktApprove"),wpeb=$("#wpPktExportBtn");
    if(wpa&&wpeb){wpa.addEventListener("change",function(){wpeb.disabled=!wpa.checked;wpeb.style.opacity=wpa.checked?"1":".5"})}
  }
  function openExhibitsModal(startKey,opener){
    var cur=startKey==="coc"?"coc":"3d";
    function buildBody(){
      var tabs=[["3d","1 · 3D Timeline"],["csli","2 · CSLI Map"],["table","3 · Text Table"],["chat","4 · Device Reconstruction"],["coc","Chain of Custody Log"]];
      var nav='<div style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 14px">'+tabs.map(function(t){
        var on=t[0]===cur;
        return '<button type="button" data-exm-tab="'+t[0]+'" style="height:30px;padding:0 11px;border-radius:2px;cursor:pointer;font:700 10px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;border:1px solid '+(on?"#121822":"#B7B2A8")+';background:'+(on?"#121822":"#ECEAE4")+';color:'+(on?"#FFFFFF":"#1B222C")+'">'+esc(t[1])+'</button>';
      }).join("")+'</div>';
      var content="";
      if(cur==="coc"){
        content='<p style="color:#4a4945;font-size:13px;margin:0 0 10px"><strong>Synthetic Chain-of-Custody Sample · Item AF-2027-0139-E01.</strong> Documents receipt, transit control, fixed storage vault, examiner transfer, QA peer review, and authorized return. Fictional names/hashes.</p>'+
          '<table class="wp-coc"><thead><tr><th>Date / Time</th><th>Event</th><th>From</th><th>To</th><th>Control / Enclosure</th><th>Seal &amp; Condition</th></tr></thead><tbody>'+
          COC_ROWS.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td><strong>'+esc(r[1])+'</strong></td><td>'+esc(r[2])+'</td><td>'+esc(r[3])+'</td><td>'+esc(r[4])+'</td><td>'+esc(r[5])+' · '+esc(r[6])+'</td></tr>'}).join("")+
          '</tbody></table>';
      }else{
        var ex=exVisualHtml(cur);
        content='<div style="background:#12161E;padding:16px;border-radius:4px;color:#E6ECF4">'+
          '<span class="wp-ex-stamp">'+esc(ex.stamp)+'</span>'+
          '<h3 style="margin:0 0 10px;color:#FFFFFF;font-size:17px">'+esc(ex.title)+'</h3>'+
          ex.svg+
          '<ul style="margin:12px 0 0;padding-left:18px;font-size:13px;line-height:1.55;color:#D6DFEA">'+ex.notes.map(function(n){return '<li>'+esc(n)+'</li>'}).join("")+'</ul>'+
        '</div>';
      }
      return '<div class="docpage"><div class="r-tools"><button type="button" data-close>Close</button></div>'+
        '<div class="k2">Why Atlas · Synthetic Exhibit Specimens (Not Real Cases)</div>'+
        '<h2 id="folT" style="margin:6px 0 6px;font-size:26px">Sample Exhibits &amp; Chain-of-Custody Gallery</h2>'+
        '<p style="color:#4a4945;margin:0;font-size:13.5px">Illustrative synthetic deliverables preserved separately from source records. No promise of admissibility or case outcome.</p>'+
        nav+content+'</div>';
    }
    var fol=$("#folio");
    openSheet(fol,opener,buildBody());
    fol.onclick=function(ev){
      var tb=ev.target.closest("[data-exm-tab]");
      if(tb){cur=tb.getAttribute("data-exm-tab");fol.innerHTML=buildBody();return}
    };
  }
  window.__getWhyProofSec=function(){return wpSec};
  window.__setWhyProofSec=function(sec){
    if(sec==="methodology"||sec==="evidence"||sec==="reporting"||sec==="jury"){wpSec=sec;renderWhyProof()}
  };
  doc.addEventListener("click",function(e){
    var wps=e.target.closest("[data-wp-sec]");
    if(wps){
      wpSec=wps.getAttribute("data-wp-sec");
      renderWhyProof();
      pushRouteHash(hashForWhySec(wpSec));
      if(typeof varPrefs!=="undefined"){varPrefs["why-proof"]=wpSec;if(typeof syncVariantBar==="function")syncVariantBar()}
      return;
    }
    var wsub=e.target.closest("[data-wp-sub]");
    if(wsub){
      wpSec=wsub.getAttribute("data-wp-sub");
      renderWhyProof();
      pushRouteHash(hashForWhySec(wpSec));
      return;
    }
    var dls=e.target.closest("[data-dl-sample]");
    if(dls){
      e.preventDefault();
      var kind=dls.getAttribute("data-dl-sample");
      if(kind==="coc"){
        downloadLocalHtml("atlas-synthetic-chain-of-custody-AF-2027-0139-E01.html","Synthetic Chain of Custody — AF-2027-0139-E01",
          '<h1>Atlas Forensics — Synthetic Chain-of-Custody Sample</h1><p><strong>Item:</strong> AF-2027-0139-E01 (Fictional — Private Preview Only)</p>'+
          '<div class="note">Labeled synthetic example for counsel review. Not a real matter, device, seal, or hash value. Generated locally in your browser with zero transmission.</div>'+
          '<table><thead><tr><th>Date / Time</th><th>Event</th><th>From</th><th>To</th><th>Control / Enclosure</th><th>Seal &amp; Note</th></tr></thead><tbody>'+
          COC_ROWS.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td><td>'+esc(r[3])+'</td><td>'+esc(r[4])+'</td><td>'+esc(r[5])+' — '+esc(r[6])+'</td></tr>'}).join("")+
          '</tbody></table>');
      }else{
        downloadLocalHtml("atlas-sample-packet-Holloway-F-2027-04182.html","Synthetic Counsel Packet — State v. Holloway",
          '<h1>Atlas Forensics — Sample Outcome Packet (Draft · Synthetic)</h1><p><strong>Matter:</strong> State v. Holloway · Cause No. F-2027-04182 (Fictional)</p>'+
          '<div class="note">Starting draft adapted from prior matters — NOT a court-approved form and NO guarantee of funding. Review and edit before filing. Blank fields are never invented.</div>'+
          '<table><thead><tr><th>Field</th><th>Draft Value</th><th>Provenance</th></tr></thead><tbody>'+
          '<tr><td>Court</td><td>427th Judicial District Court, Travis County, TX</td><td>Verified native text · Indictment p. 1</td></tr>'+
          '<tr><td>Cause No.</td><td>F-2027-04182 (verify vs. F-2027-04183)</td><td>Conflict flagged for counsel review</td></tr>'+
          '<tr><td>Filing Date</td><td>2027-03-14 AD</td><td>Unverified OCR · clerk stamp</td></tr>'+
          '<tr><td>Trial Setting Date</td><td>[LEFT BLANK — MANUAL ENTRY]</td><td>Not present in source file</td></tr>'+
          '</tbody></table>');
      }
      return;
    }
    var wpe=e.target.closest("[data-wp-ex]");
    if(wpe){wpEx=wpe.getAttribute("data-wp-ex");renderWhyProof();return}
    var oex=e.target.closest("[data-open-exhibits]");
    if(oex){e.preventDefault();openExhibitsModal(oex.getAttribute("data-open-exhibits"),oex);return}
  });
  renderWhyProof();
})();

/* ---------------------------------------------------------------------
   v24 Visual-Direction Systems:
   1) Bidirectional Services <-> Why Atlas bridge ("The Atlas Advantage")
   2) Reusable Matrix-inspired electric-blue waiting state (300ms delay)
   3) Founders' Recess skylight office-weather progressive enhancement
--------------------------------------------------------------------- */
var SVC_STOPS={1:1,2:1,3:1,4:1,5:1,8:1};
var WHY_STOPS={6:1,7:1,12:1,15:1};
var aabEl=$("#atlasAdvBridge"),aabDir=$("#aabDir"),aabSub=$("#aabSub");
var aabT1=0,aabT2=0,aabLast={active:false,dir:null,from:null,to:null,reduced:false,count:0};
function triggerAtlasAdvBridge(fromK,toK){
  var toWhy=!!(SVC_STOPS[fromK]&&WHY_STOPS[toK]);
  var toSvc=!!(WHY_STOPS[fromK]&&SVC_STOPS[toK]);
  if(!toWhy&&!toSvc)return false;
  var dir=toWhy?"to-why":"to-svc";
  clearTimeout(aabT1);clearTimeout(aabT2);
  aabLast={active:true,dir:dir,from:fromK,to:toK,reduced:reduced(),count:aabLast.count+1};
  if(!aabEl)return true;
  aabEl.setAttribute("data-dir",dir);
  if(aabDir)aabDir.textContent=toWhy?"Services → Why Atlas":"Why Atlas → Services";
  if(aabSub)aabSub.textContent=toWhy
    ?"Evidence-ready reporting, local-first packets, verifiable custody"
    :"Digital forensics & counter-surveillance inspection tracks";
  aabEl.classList.remove("is-leaving","is-active");
  void aabEl.offsetWidth;
  if(reduced()){
    /* Minimal non-blocking crossfade under prefers-reduced-motion */
    aabEl.classList.add("is-active");
    aabT1=setTimeout(function(){aabEl.classList.remove("is-active");aabLast.active=false},140);
    return true;
  }
  aabEl.classList.add("is-active");
  aabT1=setTimeout(function(){
    aabEl.classList.remove("is-active");
    aabEl.classList.add("is-leaving");
  },360);
  aabT2=setTimeout(function(){
    aabEl.classList.remove("is-leaving");
    aabLast.active=false;
  },640);
  return true;
}
function focusStopHeading(k){
  if(doc.querySelector(".sheet[aria-modal='true']:not([hidden])"))return;
  if(A.asc.v>.5)return;
  var map={0:"#homeT",1:"#svcT1",2:"#svcT2",3:"#svcT3",4:"#svcT4",5:"#svcT5",6:"#whyT",7:"#convT",8:"#tscmT",9:"#arT",10:"#shTitle",11:"#ptT",12:"#argusT",13:"#coinT",14:"#olyT",15:"#wpT"};
  var sel=map[k]||"";if(!sel)return;
  requestAnimationFrame(function(){
    requestAnimationFrame(function(){
      if(doc.querySelector(".sheet[aria-modal='true']:not([hidden])")||A.asc.v>.5)return;
      if(Math.round(A.c.v)!==k)return;
      var h=$(sel);if(!h)return;
      if(!h.hasAttribute("tabindex"))h.setAttribute("tabindex","-1");
      try{h.focus({preventScroll:true})}catch(e){}
    });
  });
}

/* Reusable scoped waiting state: reveals electric-blue Matrix scan line ONLY after ~300ms */
var AtlasWait=(function(){
  var map=new WeakMap();
  var io=("IntersectionObserver" in window)?new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      en.target.classList.toggle("is-offscreen",!en.isIntersecting);
    });
  },{threshold:0.01}):null;
  function clearRec(el,immediate){
    var rec=map.get(el);if(!rec)return;
    clearTimeout(rec.timer);clearTimeout(rec.outTimer);
    if(rec.layer){
      if(immediate){
        if(io)try{io.unobserve(rec.layer)}catch(e){}
        if(rec.layer.parentNode)rec.layer.parentNode.removeChild(rec.layer);
      }else{
        var lyr=rec.layer;
        lyr.classList.remove("is-on");lyr.classList.add("is-out");
        rec.outTimer=setTimeout(function(){
          if(io)try{io.unobserve(lyr)}catch(e){}
          if(lyr.parentNode)lyr.parentNode.removeChild(lyr);
        },210);
      }
    }
    el.classList.remove("is-atlas-waiting");
    el.removeAttribute("aria-busy");
    map.delete(el);
  }
  function makeLayer(el,label,isErr){
    el.classList.add("atlas-wait-host");
    var lyr=doc.createElement("div");
    lyr.className="atlas-wait-layer"+(isErr?" is-err":"");
    lyr.setAttribute("role",isErr?"alert":"status");
    lyr.setAttribute("aria-live",isErr?"assertive":"polite");
    var h=Math.max(120,el.clientHeight||320);
    lyr.style.setProperty("--aw-h",h+"px");
    lyr.innerHTML=(isErr?"":'<div class="aw-beam" aria-hidden="true"></div>')+
      '<div class="aw-pill"><span class="aw-dot" aria-hidden="true"></span><span class="aw-txt">'+esc(label)+'</span>'+
      (isErr?'<button type="button" class="aw-dismiss" aria-label="Dismiss message">OK</button>':"")+'</div>';
    if(isErr){
      var btn=lyr.querySelector(".aw-dismiss");
      if(btn)btn.addEventListener("click",function(){clearRec(el,false)});
    }
    el.appendChild(lyr);
    if(io&&!isErr)io.observe(lyr);
    requestAnimationFrame(function(){lyr.classList.add("is-on")});
    return lyr;
  }
  return {
    delayMs:300,
    begin:function(el,label,opts){
      if(!el)return;
      clearRec(el,true);
      var delay=(opts&&typeof opts.delayMs==="number")?opts.delayMs:300;
      var rec={timer:0,outTimer:0,layer:null,label:label||"Loading…",shown:false,started:performance.now()};
      map.set(el,rec);
      el.setAttribute("aria-busy","true");
      rec.timer=setTimeout(function(){
        if(map.get(el)!==rec)return;
        rec.shown=true;
        el.classList.add("is-atlas-waiting");
        rec.layer=makeLayer(el,rec.label,false);
      },delay);
    },
    end:function(el){
      if(!el)return;
      clearRec(el,false);
    },
    error:function(el,msg){
      if(!el)return;
      clearRec(el,true);
      var rec={timer:0,outTimer:0,layer:makeLayer(el,msg||"Could not finish loading. Please retry.",true),shown:true,err:true};
      map.set(el,rec);
    },
    isShowing:function(el){
      var rec=el&&map.get(el);
      return !!(rec&&rec.shown&&rec.layer&&rec.layer.parentNode);
    }
  };
})();
window.AtlasWait=AtlasWait;

/* Founders' Recess skylight office-weather controller:
   - Strictly configured Atlas office location ONLY (NEVER visitor geolocation / IP!)
   - Neutral marble loads immediately; zero critical-path request, zero polling, zero spinner!
   - Offline/unconfigured/late/stale/blocked/stalled -> stays silently neutral. */
var OFFICE_WEATHER_CFG={
  officeLabel:"Austin Office",
  endpoint:"", /* Empty in private preview so zero outbound network calls fire; set to internal cached JSON proxy at release */
  timeoutMs:1600,
  ttlMs:30*60*1000,
  cacheKey:"atlas_office_weather_v1"
};
var VALID_SKY={neutral:1,clear:1,overcast:1,rain:1,storm:1};
var SKY_NAMES={neutral:"Neutral",clear:"Clear",overcast:"Overcast",rain:"Rain",storm:"Storm"};
var curSky={state:"neutral",source:"neutral default",ts:0,lastErr:null};
var recessSecEl=$("#recess"),recessSkyEl=$("#recessSky"),recessSkyCap=$("#recessSkyCap"),recessSkyTxt=$("#recessSkyTxt");
function syncSkyButtons(){
  var st=(curSky&&curSky.state)||"neutral";
  $$("#vbSkyWrap [data-sky-set]").forEach(function(b){
    b.setAttribute("aria-pressed",b.getAttribute("data-sky-set")===st?"true":"false");
  });
}
function setOfficeWeather(state,source,persist){
  var s=VALID_SKY[state]?state:"neutral";
  curSky={state:s,source:source||(s==="neutral"?"neutral default":"preview fixture"),ts:Date.now(),lastErr:null};
  if(recessSkyEl)recessSkyEl.setAttribute("data-weather",s);
  if(recessSecEl)recessSecEl.setAttribute("data-sky",s);
  if(recessSkyCap&&recessSkyTxt){
    if(s==="neutral"){recessSkyCap.hidden=true;recessSkyTxt.textContent=""}
    else{
      recessSkyCap.hidden=false;
      recessSkyTxt.textContent="Skylight · "+OFFICE_WEATHER_CFG.officeLabel+" · "+SKY_NAMES[s]+(curSky.source?" ("+curSky.source+")":"");
    }
  }
  syncSkyButtons();
  if(persist){
    try{
      if(s==="neutral")localStorage.removeItem(OFFICE_WEATHER_CFG.cacheKey);
      else localStorage.setItem(OFFICE_WEATHER_CFG.cacheKey,JSON.stringify({state:s,source:curSky.source,ts:curSky.ts}));
    }catch(e){}
  }
}
function fetchOfficeWeatherWithTimeout(fetcher,timeoutMs){
  var ms=typeof timeoutMs==="number"?timeoutMs:OFFICE_WEATHER_CFG.timeoutMs;
  var ctrl=("AbortController" in window)?new AbortController():null;
  var timer=0;
  var timedOut=false;
  return new Promise(function(resolve){
    timer=setTimeout(function(){
      timedOut=true;
      if(ctrl)try{ctrl.abort()}catch(e){}
      curSky.lastErr="timeout";
      /* Stay silently neutral with zero spinner */
      resolve({ok:false,reason:"timeout",state:curSky.state});
    },ms);
    Promise.resolve().then(function(){return fetcher(ctrl?ctrl.signal:undefined)}).then(function(data){
      if(timedOut)return;
      clearTimeout(timer);
      var st=data&&typeof data.state==="string"?data.state.toLowerCase():"";
      var fresh=!(data&&typeof data.ts==="number"&&(Date.now()-data.ts)>OFFICE_WEATHER_CFG.ttlMs);
      if(VALID_SKY[st]&&st!=="neutral"&&fresh){
        setOfficeWeather(st,data.source||"office feed",true);
        resolve({ok:true,state:st});
      }else{
        curSky.lastErr=fresh?"invalid-or-neutral":"stale";
        resolve({ok:false,reason:curSky.lastErr,state:curSky.state});
      }
    }).catch(function(err){
      if(timedOut)return;
      clearTimeout(timer);
      curSky.lastErr=(err&&err.name)||"blocked";
      resolve({ok:false,reason:curSky.lastErr,state:curSky.state});
    });
  });
}
function hydrateOfficeWeatherDeferred(){
  /* Check small non-personal cached office state first; drop silently if stale */
  try{
    var raw=localStorage.getItem(OFFICE_WEATHER_CFG.cacheKey);
    if(raw){
      var obj=JSON.parse(raw);
      if(obj&&VALID_SKY[obj.state]&&typeof obj.ts==="number"&&(Date.now()-obj.ts)<=OFFICE_WEATHER_CFG.ttlMs){
        setOfficeWeather(obj.state,obj.source||"cached",false);
        return;
      }
      localStorage.removeItem(OFFICE_WEATHER_CFG.cacheKey);
    }
  }catch(e){}
  /* Only fetch if an explicit office endpoint is configured; zero requests & zero polling otherwise */
  if(!OFFICE_WEATHER_CFG.endpoint)return;
  fetchOfficeWeatherWithTimeout(function(signal){
    return fetch(OFFICE_WEATHER_CFG.endpoint,{signal:signal,credentials:"omit",cache:"default"}).then(function(r){
      if(!r.ok)throw new Error("http-"+r.status);
      return r.json();
    });
  },OFFICE_WEATHER_CFG.timeoutMs);
}
if("requestIdleCallback" in window){requestIdleCallback(hydrateOfficeWeatherDeferred,{timeout:1200})}
else{setTimeout(hydrateOfficeWeatherDeferred,160)}

/* Apply shareable hash route on initial page load (optional 3D tour — direct route lands cleanly!) */
if(location.hash&&location.hash.length>1){applyHashRoute(location.hash,true)}

/* ---------------------------------------------------------------------
   Init
--------------------------------------------------------------------- */
showStation(0,false,false);
tourButtons();
function onResize(){measure();lastK=-1;render()}
window.addEventListener("resize",onResize);
(mqDesk.addEventListener?mqDesk.addEventListener("change",onResize):mqDesk.addListener(onResize));
function onRM(){root.classList.toggle("is-reduced-motion",reduced());if(reduced())stopTour();tourButtons()}
onRM();
(mqRM.addEventListener?mqRM.addEventListener("change",onRM):mqRM.addListener(onRM));
window.addEventListener("focus",onRM);
/* Asset fallback + path-block guard (surfaces notice only if viewer blocks relative assets) */
var brokenAssets=0,guardEl=null;
function showAssetGuard(){
  if(guardEl)return;
  guardEl=doc.createElement("div");guardEl.id="assetGuard";guardEl.className="is-on";guardEl.setAttribute("role","status");
  guardEl.innerHTML='<span><strong>Local images blocked by viewer path.</strong> Open root <code>website-studio/atlas-opus.html</code>, <code>website-studio/index.html</code>, or run <code>START-VIEWER.bat</code>.</span><button type="button" aria-label="Dismiss notice">OK</button>';
  guardEl.querySelector("button").addEventListener("click",function(){guardEl.classList.remove("is-on")});
  doc.body.appendChild(guardEl);
}
function handleImgErr(el){
  if(!el||el.tagName!=="IMG")return;
  var fb=el.getAttribute("data-fb");
  if(fb&&!el.getAttribute("data-fb-used")){
    el.setAttribute("data-fb-used","1");el.classList.add("is-fb");el.src=fb;return;
  }
  brokenAssets++;
  if(brokenAssets>=2||el.classList.contains("lc-body"))showAssetGuard();
}
doc.addEventListener("error",function(e){handleImgErr(e.target)},true);

window.addEventListener("load",function(){
  onResize();
  $$("img").forEach(function(img){if(img.getAttribute("loading")!=="lazy"&&img.complete&&img.naturalWidth===0&&img.getAttribute("src"))handleImgErr(img)});
});
if(window.ResizeObserver){try{new ResizeObserver(function(){if(innerWidth!==W||innerHeight!==H)onResize()}).observe(root)}catch(e){}}
measure();render();
requestAnimationFrame(function(){if(!W||!H||(ent.offsetHeight&&ent.offsetHeight!==ENT))onResize()});
/* ── v29 · Mirrored 3-Column Core Practices Hub (#sServices) + First-Party Attorney/Civilian Cookie Lens ── */
(function initServicesHubAndAudience(){
  var SH_IC={
    /* Trash bin with circular windback / undo arrow for Deleted Artifact Recovery */
    trashUndo:'<path d="M4 7h16"/><path d="M9 7V4.8c0-.4.3-.8.8-.8h4.4c.5 0 .8.4.8.8V7"/><path d="M6.2 7 7 19.2c.1 1 .9 1.8 1.9 1.8h6.2c1 0 1.8-.8 1.9-1.8L17.8 7"/><path d="M10.2 12.2a2.9 2.9 0 1 1-.6 3.5"/><path d="M8.7 10.6v2.6h2.6"/>',
    phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 6h4"/><circle cx="12" cy="18" r=".8"/>',
    laptop:'<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9H4V6z"/><path d="M2 18h20"/>',
    cloud:'<path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.2 8.6 3.8 3.8 0 0 0 7 18z"/>',
    cellTower:'<circle cx="12" cy="7.5" r="1.4"/><path d="M8.6 4.8a4.8 4.8 0 0 0 0 5.4M15.4 4.8a4.8 4.8 0 0 1 0 5.4M6 2.6a8.2 8.2 0 0 0 0 9.8M18 2.6a8.2 8.2 0 0 1 0 9.8"/><path d="M12 9v12M12 10.5 7.5 21M12 10.5 16.5 21M9.2 17h5.6"/>',
    wifiShield:'<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5.2 5.2 0 0 1 7 0"/><circle cx="12" cy="19.2" r="1.2"/><path d="M12 3l7 3v3c0 1.4-.3 2.7-.8 3.8M12 3 5 6v3c0 1.4.3 2.7.8 3.8" opacity=".6"/>',
    timeline:'<circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.4 8 12 8 12s8-6.6 8-12a8 8 0 0 0-8-8z"/>',
    carChip:'<path d="M19 16h2v-3l-2-2.2L16.5 7h-9L5 10.8 3 13v3h2"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/><path d="M9.5 16.5h5"/><path d="M10.5 10.5h3v2.5h-3z"/>',
    car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z"/>',
    building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 21v-4h6v4"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>',
    /* Classic curved landline handset icon (distinct from smartphone) */
    landline:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/><path d="M15 3c3.3 0 6 2.7 6 6" opacity=".6"/><path d="M15 6.5c1.4 0 2.5 1.1 2.5 2.5" opacity=".6"/>',
    network:'<circle cx="12" cy="5" r="2.3"/><circle cx="5" cy="18" r="2.3"/><circle cx="19" cy="18" r="2.3"/><path d="M10.7 7 6.2 15.8M13.3 7l4.5 8.8M7.4 18h9.2"/>',
    docClock:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h5"/><path d="M14 2v6h6"/><path d="M8 12h4M8 16h2"/><circle cx="16.5" cy="16.5" r="4.5"/><path d="M16.5 14.3v2.4l1.6 1"/>',
    magnifier:'<circle cx="11" cy="11" r="6.5"/><circle cx="11" cy="11" r="3.4" opacity=".45"/><path d="m20.5 20.5-4.7-4.7"/>',
    runningMan:'<circle cx="14.5" cy="4.5" r="2"/><path d="M9 11l3-3 3.5 1.8 2.5-1.3"/><path d="M12 8l-1.5 6 4 2.5-1 4.5"/><path d="M10.5 14 7 18l-2.5-.5"/>',
    dfHead:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>',
    dfPrint:'<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
    tscmHead:'<path d="M16.2 7.8a6 6 0 0 1 0 8.5M19.1 4.9a10 10 0 0 1 0 14.1M4.9 19.1a10 10 0 0 1 0-14.1M7.8 16.2a6 6 0 0 1 0-8.5"/><circle cx="12" cy="12" r="2"/>',
    expHead:'<path d="M12 3v18M5 7h14M8 21h8M5 7l-2.5 5.5a2.7 2.7 0 0 0 5 0L5 7zM19 7l-2.5 5.5a2.7 2.7 0 0 0 5 0L19 7z"/>',
    chooser:'<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="9.5" y="4" width="5" height="16" rx="1"/><rect x="16" y="4" width="5" height="16" rx="1"/>'
  };
  function ic(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(SH_IC[k]||"")+'</svg>'}

  /* Left: Digital Forensics (Argus w/ phone & laptop) · Center: Express Legal Solutions (Lady Justice) · Right: TSCM Inspections (NLJD & RF) */
  var SH_COLS=[
    {
      id:"df",roman:"I",num:"01",kick:"Left Wing · Digital Evidence",
      agoraHeadline:"Preserve & Analyze Digital Evidence",
      agoraSub:"Mobile devices, computers, cloud accounts, networks & carrier CSLI.",
      title:"Digital Forensics",shortLbl:"Digital Forensics",ic:"dfPrint",forumIc:"dfPrint",
      statue:"assets/argus-cut.webp",statueCls:"is-argus",statueAlt:"Marble statue of Argus holding a smartphone and laptop",
      paneLeft:false,
      partner:"Atlas Forensics",
      foot:"Evidence-room standards & custody live under Why Atlas.",footBtn:"Evidence Handling →",footAttr:'data-go="why-evidence"',
      descCounsel:"Read-only preservation, manual artifact parsing, and competing-hypothesis review organized by inquiry type — mobile devices, computers, cloud accounts, networks, and carrier records / CSLI.",
      descCiv:"Careful, step-by-step preservation and review organized around what needs to be examined — mobile devices, computers, cloud accounts, networks, and mobile carrier records — explained in plain English.",
      items:[
        {
          id:"mobile",ic:"phone",name:"Mobile Device Imaging & Analysis",short:"Mobile Devices",sub:"iOS & Android · Deleted artifact recovery",partner:"Atlas Forensics",tags:["criminal","civil"],sample:"sp-report",
          attr:'data-stop-jump="2" data-set-track="df"',
          leadCiv:"Thorough preservation and review of iPhones and Android devices — protecting the original phone untouched while recovering messages, call logs, photos, and app activity, including deleted artifact recovery.",
          leadC:"Forensic preservation and manual database examination of iOS and Android handsets, messaging applications, system logs, and deleted artifact recovery.",
          subFeat:{
            ic:"trashUndo",
            title:"Deleted Artifact Recovery (Included Sub-Discipline)",
            civ:"Checks whether texts, photos, or call records were deleted manually, automatically cleared by an app, or removed during a software update.",
            c:"Direct SQLite WAL/freelist parsing and validated custom scripts distinguishing user deletion from retention cleanup or OS re-sync."
          },
          bulletsCiv:[
            "<b>Active &amp; App Data:</b> Texts, iMessage, WhatsApp, Signal, call history, photos, notes, and backups where accessible.",
            "<b>Deleted Artifact Recovery:</b> Deeper database checks beyond simple recently-deleted folders, with honest limits when overwritten.",
            "<b>Original Protected:</b> Every extraction is hash-verified so the original device stays unaltered."
          ],
          bulletsC:[
            "<b>Acquisition Scope:</b> Full file-system or highest supported lawful extraction with versioned tool logging and SHA-256 verification.",
            "<b>Deleted Artifact Recovery:</b> Manual SQLite WAL, journal &amp; unallocated record verification tested against competing explanations.",
            "<b>Messaging &amp; System Logs:</b> Third-party messaging apps, interaction databases, attachments &amp; OS-event corroboration."
          ],
          stepsCiv:[
            ["01","Authorized Intake","Confirm ownership or written authorization, document device condition, and place in RF shielding if needed."],
            ["02","Protected Copy","Create a verified forensic copy without changing the original phone’s data."],
            ["03","Analysis &amp; Deleted Recovery","Review active apps, timelines, and underlying databases for recoverable deleted items."],
            ["04","Clear Written Report","Deliver plain-English findings, annotated excerpts, and honest explanation of any gaps."]
          ],
          stepsC:[
            ["01","Scope &amp; Custody","Document serial/IMEI, authority, isolation state, and issue-specific examination questions."],
            ["02","Forensic Acquisition","Execute documented extraction method; record tool version, build, and cryptographic hash."],
            ["03","Manual &amp; WAL Examination","Parse SQLite WAL/freelist records, verify third-party app databases &amp; test alternative hypotheses."],
            ["04","Peer Review &amp; Deliverable","Independent technical review prior to issuing reproducible reports and exhibit packets."]
          ],
          limit:"Encryption, passcode state, hardware model, and ongoing use affect what can be preserved or recovered. No extraction guarantees recovery of overwritten data.",
          parC:"Logical backup or standard commercial extraction export plus summary table of rows flagged deleted.",
          parCiv:"Standard automated copy of active texts, photos, and call history with basic deleted-item scan.",
          advC:"Highest supported preservation, direct SQLite WAL/freelist review &amp; manual verification distinguishing user deletion from OS re-sync or app retention cleanup.",
          advCiv:"Thorough copy protecting the original device, manual review of messaging apps &amp; deleted database remnants, and clear explanation of why records appear or went missing."
        },
        {
          id:"computer",ic:"laptop",name:"Computer Imaging & Analysis",short:"Computers",sub:"Mac & Windows · HDD, SSD & M.2 NVMe",partner:"Atlas Forensics",tags:["criminal","civil"],sample:"sp-report",
          attr:'data-stop-jump="1" data-set-track="df"',
          chips:["Mac (APFS)","Windows (NTFS)","HDDs","SSDs","M.2 NVMe","External Hard Drives","USB Media"],
          leadCiv:"Write-blocked forensic imaging and analysis covering HDDs, SSDs, M.2 drives, and external hard drives across both Mac and Windows systems — plus connected USB storage.",
          leadC:"Write-blocked acquisition and cross-source examination covering HDDs, SSDs, M.2 NVMe drives, external hard drives, and Mac &amp; Windows computers.",
          bulletsCiv:[
            "<b>Mac &amp; Windows Capable:</b> Full examination workflows for both Apple Mac and Microsoft Windows laptops, desktops, and workstations.",
            "<b>Internal &amp; External Storage:</b> Covers traditional HDDs, SSDs, M.2 NVMe drives, external hard drives, thumb drives, and memory cards.",
            "<b>File &amp; System History:</b> Shows when files were created, copied, plugged in, sent, synced, or removed."
          ],
          bulletsC:[
            "<b>Mac &amp; Windows Platforms:</b> APFS/HFS+ (Mac) and NTFS/exFAT (Windows) artifact examination, including FileVault/BitLocker handling where authorized.",
            "<b>Storage Media Coverage:</b> Hardware write-blocked imaging of SATA HDDs, SSDs, M.2 NVMe modules, external hard drives &amp; removable media.",
            "<b>Artifact Correlation:</b> USB connection logs, browser/email history, shellbags, unified logs &amp; document metadata."
          ],
          stepsCiv:[
            ["01","Hardware Inventory","Photograph drive labels, serial numbers, and connectors (HDD, SSD, M.2, or external enclosure)."],
            ["02","Write-Blocked Imaging","Attach read-only hardware blockers so nothing can accidentally write to or alter your drive."],
            ["03","Mac / Windows Analysis","Examine file history, external drive usage, internet/email activity, and document metadata."],
            ["04","Verified Findings","Summarize key documents and events clearly alongside hashed working copies."]
          ],
          stepsC:[
            ["01","Identification &amp; Isolation","Record system architecture (Mac/Windows), drive interfaces (SATA/NVMe/M.2/USB) &amp; encryption status."],
            ["02","Verified Forensic Image","Acquire read-only image via hardware write-blocker; validate SHA-256 at acquisition and load."],
            ["03","Artifact &amp; Timeline Review","Parse OS artifacts (APFS/NTFS, shellbags, unified logs, USB history) beyond raw keyword hits."],
            ["04","QA Review &amp; Production","Corroborate findings across sources, note TRIM/SSD limits honestly &amp; compile court-ready reports."]
          ],
          limit:"Modern SSD/M.2 TRIM operations and hardware encryption can limit recovery of deleted blocks; decryption requires lawful authority and keys.",
          parC:"Write-blocked disk image &amp; automated keyword-hit export.",
          parCiv:"Basic file copy from a laptop or external drive.",
          advC:"Full Mac &amp; Windows examination across HDDs, SSDs, M.2 NVMe &amp; external hard drives — correlating APFS/NTFS artifacts beyond raw keyword hits.",
          advCiv:"Covers Mac &amp; Windows systems plus internal/external HDDs, SSDs &amp; M.2 drives — comparing file, USB, and app history side by side so events make sense."
        },
        {
          id:"cloud",ic:"cloud",name:"Cloud Account Analysis",short:"Cloud",sub:"iCloud, Google, M365 & account exports",partner:"Atlas Forensics",tags:["criminal","civil"],sample:"sp-report",
          attr:'data-stop-jump="2" data-set-track="df"',
          chips:["Apple iCloud","Google Workspace / Takeout","Microsoft 365","Email Archives","Social & Messaging Exports"],
          leadCiv:"Authorized preservation and review of cloud accounts — including iCloud, Google, Microsoft 365, email, and synced archives — with hash-verified exports and sign-in history checks.",
          leadC:"Lawful, scope-limited preservation and examination of cloud backups, email headers, audit/sign-in logs, shared-drive activity, and synchronized device artifacts.",
          bulletsCiv:[
            "<b>Authorized Access Only:</b> Preserves account records with documented consent, ownership, or legal authorization.",
            "<b>Sign-In &amp; Sync Context:</b> Reviews login times, connected devices, forwarding rules, and unexpected account changes.",
            "<b>Verified Exports:</b> Preserves original metadata, timestamps, and cryptographic hashes so files remain trustworthy."
          ],
          bulletsC:[
            "<b>Provider Returns &amp; Exports:</b> Structured review of iCloud, Google Takeout, M365 Purview/audit logs &amp; IMAP/EML headers.",
            "<b>Account Integrity Checks:</b> Evaluates MFA changes, app-password entries, inbox forwarding rules &amp; OAuth tokens.",
            "<b>Cross-Source Alignment:</b> Reconciles cloud-side deletion/sync timestamps against local handset or computer records."
          ],
          stepsCiv:[
            ["01","Confirm Authority","Verify account ownership, consent, or subpoena/court scope before capturing data."],
            ["02","Scoped Preservation","Download targeted account data, backups, and security logs with SHA-256 verification."],
            ["03","Log &amp; Message Review","Examine emails, cloud files, sign-in alerts, connected devices, and sync timelines."],
            ["04","Clear Summary","Present documented observations alongside exact provider retention boundaries."]
          ],
          stepsC:[
            ["01","Authorization &amp; Scope","Document written authority, custodian accounts, date bounds &amp; token minimization."],
            ["02","Verified Collection","Acquire scoped exports, headers &amp; native audit logs; record hashes and UTC capture window."],
            ["03","Header &amp; Log Analysis","Inspect DKIM/SPF/Received hops, session IPs, device tokens &amp; sync/deletion discrepancies."],
            ["04","Peer Review &amp; Deliverable","Issue cited report noting provider retention caps, timezone offsets &amp; competing explanations."]
          ],
          limit:"Provider retention windows, rolling log purges, and end-to-end encryption limit historical cloud visibility. Access requires documented lawful authority.",
          parC:"User-downloaded ZIP folder or printed screenshots of emails.",
          parCiv:"Taking screenshots of emails or cloud folders without preserving metadata.",
          advC:"Hash-verified native exports, full email header inspection, audit/sign-in log review &amp; reconciliation against handset/computer artifacts.",
          advCiv:"Captures genuine account files, headers, and sign-in histories safely — explaining what happened without relying on fragile screenshots."
        },
        {
          id:"netdf",ic:"network",name:"Network Analysis",short:"Network",sub:"Router logs, IP context & access trails",partner:"Atlas Forensics",tags:["criminal","civil"],sample:"sp-report",
          attr:'data-stop-jump="2" data-set-track="df"',
          chips:["Router & Firewall Logs","DHCP / ARP Tables","IP & ISP Records","VPN / Access Logs","Packet Captures"],
          leadCiv:"Examines router logs, firewall records, home or office network activity, and ISP/IP records to clarify which devices connected, when transfers happened, and what an IP address really can and cannot show.",
          leadC:"Forensic examination of gateway/firewall logs, DHCP leases, NAT translation boundaries, IP attribution returns, and authorized network/packet captures.",
          bulletsCiv:[
            "<b>Connection History:</b> Reviews preserved router, firewall, and office access logs alongside device records.",
            "<b>Honest IP Explanation:</b> Clearly explains shared Wi-Fi, dynamic IP addresses, VPNs, and carrier NAT without overstating attribution.",
            "<b>Cross-Device Correlation:</b> Matches MAC addresses and login timestamps against examined phones and computers."
          ],
          bulletsC:[
            "<b>Gateway &amp; Access Logs:</b> Parses firewall, VPN, proxy, DHCP/ARP &amp; SMB/remote-access audit trails.",
            "<b>IP &amp; NAT Attribution Limits:</b> Evaluates ISP subscriber returns against shared networks, CG-NAT &amp; dynamic lease rotation.",
            "<b>Packet &amp; Transfer Review:</b> Analyzes preserved PCAP/flow records for session timing, protocol indicators &amp; anomalies."
          ],
          stepsCiv:[
            ["01","Preserve Volatile Logs","Capture router, firewall, or ISP records promptly before automatic rollover erases them."],
            ["02","Map Known Devices","Identify household or office hardware so routine traffic is separated from anomalies."],
            ["03","Correlate Timing","Align connection logs in one consistent time zone with device and account activity."],
            ["04","Honest Written Report","State exact logged connections plus clear caveats on shared Wi-Fi or dynamic IPs."]
          ],
          stepsC:[
            ["01","Preservation &amp; Hashing","Secure raw syslog/PCAP/ISP returns quickly with UTC offset logging and SHA-256 hashes."],
            ["02","Topology Reconstruction","Document gateway interfaces, VLANs, NAT layers, VPN exit nodes &amp; known MAC inventory."],
            ["03","Session Correlation","Test connection entries against handset/endpoint artifacts and alternative hypotheses."],
            ["04","Defensible Reporting","Deliver cited connection tables explicitly separating IP subscriber from device user."]
          ],
          limit:"An IP address identifies a network connection at a point in time, not an individual person sitting at a keyboard. Consumer routers frequently retain very short rolling logs.",
          parC:"Raw IP lookup screenshot or unfiltered ISP spreadsheet.",
          parCiv:"Looking up an IP address location on a public website.",
          advC:"UTC-aligned firewall/DHCP/ISP log correlation with explicit NAT, VPN, shared-network &amp; MAC-randomization caveats.",
          advCiv:"Preserves real router and access logs and explains clearly what an IP address actually ties to — avoiding misleading online lookup maps."
        },
        {
          id:"csli",ic:"cellTower",name:"Carrier Records & CSLI",short:"Carrier / CSLI",sub:"Mobile CDRs, cell-site sectors & UTC timelines",partner:"Atlas Forensics",tags:["criminal","civil"],sample:"sp-decl",
          attr:'data-stop-jump="2" data-set-track="df"',
          chips:["Call Detail Records (CDRs)","Historical CSLI","Cell-Sector Azimuths","UTC Normalization","EXIF & GPS Corroboration"],
          leadCiv:"Reviews mobile phone carrier call detail records (CDRs) and historical cell-site location information (CSLI), lining up times across time zones and clearly explaining the difference between a broad cell-tower area and exact GPS.",
          leadC:"Forensic ingestion and normalization of mobile carrier CDRs, historical cell-site location information (CSLI), sector azimuths, and cross-source UTC/EXIF timeline corroboration.",
          bulletsCiv:[
            "<b>Carrier Call &amp; Text Logs:</b> Organizes dense carrier spreadsheets (calls, SMS routing, data sessions) into one readable sequence.",
            "<b>Honest Tower Coverage:</b> Clearly shows approximate tower sector coverage — never misrepresenting a cell tower as pinpoint GPS.",
            "<b>One Unified Timeline:</b> Aligns carrier records with phone extractions, GPS points, and embedded photo/file dates."
          ],
          bulletsC:[
            "<b>CDR &amp; CSLI Parsing:</b> Normalizes native carrier returns (AT&amp;T, Verizon, T-Mobile formats), preserving raw values alongside UTC columns.",
            "<b>Sector vs. Pinpoint Precision:</b> Evaluates tower azimuths, beamwidth, timing advance / RTT where present &amp; handoff dynamics without overclaiming exact coordinates.",
            "<b>Multi-Source Corroboration:</b> Integrates carrier records with handset extractions, Wi-Fi/GPS fixes &amp; EXIF/metadata verification."
          ],
          stepsCiv:[
            ["01","Gather Carrier Returns","Ingest native carrier call logs, tower lists, and any related phone or photo records."],
            ["02","Align Time Zones","Convert every record from carrier UTC/switch time into accurate local time consistently."],
            ["03","Map Sector Context","Plot approximate cell-tower sectors alongside clearer limits and any corroborating GPS data."],
            ["04","Court-Ready Timeline","Deliver a visual sequence and written explanation ready for counsel, mediation, or trial."]
          ],
          stepsC:[
            ["01","Native Return Ingestion","Ingest raw carrier CDR/CSLI files, carrier legends &amp; tower tables with hash verification."],
            ["02","UTC &amp; Switch Reconciliation","Normalize UTC/local offsets, daylight-saving transitions &amp; switch-vs-handset clock skew."],
            ["03","Sector &amp; Handoff Review","Evaluate serving sectors, neighbor overlap, terrain/load handoffs &amp; RTT/NELOS qualifiers."],
            ["04","Demonstrative Output","Compile reproducible chronological exhibits &amp; explicit uncertainty margins."]
          ],
          limit:"Historical cell-site records identify the tower and sector handling a transaction — NOT an exact street address or pinpoint handset location. RF load, terrain, and maintenance affect serving sector selection.",
          parC:"Raw carrier CDR spreadsheet or basic push-pin map placing a dot on a tower.",
          parCiv:"Basic list of call times or dropping a single pin on a cell tower location.",
          advC:"Normalized native CDR/CSLI analysis separating sector coverage from pinpoint GPS, evaluating RTT/timing qualifiers &amp; aligning with handset/EXIF timestamps.",
          advCiv:"Turns raw carrier logs into an accurate, easy-to-follow timeline and honestly explains what cell-tower records can and cannot prove."
        }
      ]
    },
    {
      id:"express",roman:"II",num:"02",kick:"Center · Civil & Criminal Defense Support",
      agoraHeadline:"Express Legal Solutions",
      agoraSub:"Civil & criminal defense support via our investigative partners.",
      title:"Express Legal Solutions",shortLbl:"Express Legal Solutions",ic:"expHead",forumIc:"expHead",
      statue:"assets/hermes-flying-cut.webp",statueCls:"is-hermes-fly",statueAlt:"Classical Carrara marble sculpture of Hermes soaring overhead carrying a slim matte-black courier folio (illustrative render)",
      paneLeft:false,
      partner:"Independent Strategic Partners",cls:"is-express",
      foot:"No legal advice; partner scopes pending approval.",footBtn:"Partner Map →",footAttr:'data-go="partners"',
      descCounsel:"Time-sensitive operational legal support coordinated through independent strategic partners with distinct billing, identity, and confidentiality.",
      descCiv:"When your matter also needs urgent certified records, licensed field investigation, or future process service, we coordinate directly with independent partner firms.",
      items:[
        {
          id:"records",ic:"docClock",name:"Records Retrieval",short:"Records",sub:"Certified records & subpoena tracking · GLS",partner:"Guardian Legal Solutions",tags:["criminal","civil"],
          attr:'data-go="partners" data-partner-focus="1"',
          leadCiv:"Fast, organized coordination of certified records, litigation paperwork, and time-sensitive requests through independent partner Guardian Legal Solutions.",
          leadC:"Trial-support mobilization, subpoena tracking, and certified third-party records coordination via independent partner Guardian Legal Solutions.",
          bulletsCiv:[
            "<b>Organized Follow-Through:</b> Keeps records requests moving instead of stalling in waiting queues.",
            "<b>Aligned With Evidence Dates:</b> Timed alongside your technical preservation deadlines.",
            "<b>Separate Engagement:</b> Handled independently by Guardian Legal Solutions; Atlas provides no legal advice."
          ],
          bulletsC:[
            "<b>Subpoena &amp; Production Tracking:</b> Structured mobilization synchronized with forensic preservation windows.",
            "<b>Trial-Support Alignment:</b> Coordinates certified record returns ready for timeline ingestion.",
            "<b>Distinct Entity Governance:</b> Separate contracting, billing &amp; confidentiality boundaries (scope pending formal partner approval)."
          ],
          stepsCiv:[
            ["01","Confirm Scope","Identify which authorized records or deadlines are urgent."],
            ["02","Partner Warm Handoff","Introduce directly to Guardian Legal Solutions once authorized."],
            ["03","Tracked Retrieval","Monitor status and certified copies alongside technical case milestones."],
            ["04","Ready for Counsel","Deliver directly to your attorney or integrate authorized returns into review."]
          ],
          stepsC:[
            ["01","Referral Authorization","Confirm counsel instruction and separate entity engagement approval."],
            ["02","Scoped Coordination","Align subpoena/records targets with forensic acquisition deadlines."],
            ["03","Status Tracking","Track retrieval milestones via distinct Guardian Legal Solutions workflow."],
            ["04","Production Handoff","Ingest authorized certified records for cross-source timeline alignment."]
          ],
          limit:"Guardian Legal Solutions is an independent entity. Specific referral scopes remain pending formal partner approval. Atlas does not provide legal advice or representation.",
          parC:"Standard third-party records copy request with manual follow-up.",
          parCiv:"Submitting a basic paperwork request and waiting weeks.",
          advC:"Coordinated trial-support mobilization, subpoena tracking &amp; records alignment synchronized with forensic preservation deadlines.",
          advCiv:"Fast, organized coordination of certified records and litigation paperwork through Guardian Legal Solutions — pending formal partner scope approval."
        },
        {
          id:"field",ic:"magnifier",name:"Field Investigation",short:"Investigation",sub:"Licensed OSINT, locates & interviews · PIG",partner:"Principled Investigations Group",tags:["criminal","civil"],
          attr:'data-go="partners" data-partner-focus="2"',
          leadCiv:"When answers live both on devices and in the real world, we coordinate licensed surveillance, witness interviews, and background work through independent partner Principled Investigations Group.",
          leadC:"Licensed field investigation, OSINT research, witness locates, and structured interviews coordinated with independent partner Principled Investigations Group.",
          bulletsCiv:[
            "<b>Licensed Investigators:</b> Handled by independent licensed field investigators.",
            "<b>Digital + Real-World Alignment:</b> Field timelines can be coordinated with device and location findings when authorized.",
            "<b>Separate Engagement:</b> Distinct identity, billing, and confidentiality under Principled Investigations Group."
          ],
          bulletsC:[
            "<b>Field &amp; Witness Support:</b> Locates, structured interviews, scene documentation &amp; lawful OSINT research.",
            "<b>Timeline Synchronization:</b> Aligns physical investigation leads directly with technical digital findings.",
            "<b>Entity Separation:</b> Independent licensed firm engagement; referral scopes pending formal approval."
          ],
          stepsCiv:[
            ["01","Clarify Questions","Identify which questions require licensed on-the-ground verification."],
            ["02","Authorized Referral","Connect directly with Principled Investigations Group under separate agreement."],
            ["03","Coordinated Work","Keep field timing aligned with technical evidence reviews where approved."],
            ["04","Structured Delivery","Separate field reporting provided to you and your attorney."]
          ],
          stepsC:[
            ["01","Conflict &amp; Authority","Confirm counsel authorization and independent partner conflict clearance."],
            ["02","Aligned Briefing","Share only minimized, authorized context needed for field tasking."],
            ["03","Licensed Execution","Principled Investigations Group conducts interviews, locates, or OSINT."],
            ["04","Cross-Verification","Corroborate authorized dates against digital timelines while keeping reports distinct."]
          ],
          limit:"Principled Investigations Group is an independent entity. Referral scopes remain pending formal partner approval. Atlas does not provide legal advice or representation.",
          parC:"Standalone database background check or uncoordinated surveillance.",
          parCiv:"Hiring a separate private investigator with no link to your digital evidence.",
          advC:"Licensed field investigation, OSINT research, witness locates &amp; interviews aligned directly with technical timelines (separate entity/engagement).",
          advCiv:"Coordinated licensed surveillance, background work, and witness interviews via Principled Investigations Group — pending formal partner approval."
        },
        {
          id:"process",ic:"runningMan",name:"Process Service & Evidence Retrieval",short:"Process",sub:"Hermes Process Service · Reserved placeholder",partner:"Hermes Process Service & Evidence Retrieval · Reserved",tags:["civil","criminal"],reserved:true,
          attr:'data-go="partners" data-partner-focus="3"',
          leadCiv:"Reserved entry point for a planned future sister service covering process service and expedited evidence retrieval. Not currently active or accepting bookings.",
          leadC:"Reserved website entry point for Hermes Process Service &amp; Evidence Retrieval — deferred sister brand with zero active build or live offering until explicitly activated.",
          bulletsCiv:[
            "<b>Current Status:</b> Reserved placeholder slot only — not currently open or taking service orders.",
            "<b>Why Listed:</b> Shows where future coordinated courier and process-service workflows will reside once launched.",
            "<b>Need Immediate Help?</b> Evidence pickup for active Atlas forensic cases is coordinated directly through Atlas intake."
          ],
          bulletsC:[
            "<b>Activation Gate:</b> Deferred concept pending explicit founder activation, licensing review &amp; operational build.",
            "<b>No Active Offering:</b> Zero active Hermes platform development, orders, or representations are published here.",
            "<b>Active Forensic Intake:</b> Courier scheduling for Atlas forensic matters stays inside standard Atlas case coordination."
          ],
          stepsCiv:[
            ["01","Reserved Entry","Placeholder slot reserved for future activation."],
            ["02","Governance Gate","Requires separate approval before launching live orders."],
            ["03","Not Accepting Bookings","Use Atlas intake for active forensic evidence transfers."],
            ["04","Updates When Ready","Full scope will appear here only after formal launch."]
          ],
          stepsC:[
            ["01","Deferred Status","Reserved placeholder per architectural roadmap; zero active development."],
            ["02","Approval Prerequisite","No live service until entity, scope, and compliance approvals close."],
            ["03","Distinct Boundary","Maintains clear separation from current Atlas technical engagements."],
            ["04","Forensic Transport","Current evidence handoffs remain logged through Atlas custody protocols."]
          ],
          limit:"Deferred placeholder only. Hermes Process Service & Evidence Retrieval is not active or offered at this time.",
          parC:"Routine service-of-process placeholder — deferred sister brand.",
          parCiv:"Reserved placeholder for future process-service offering.",
          advC:"Entry point reserved only — zero active Hermes build or live offering until explicitly activated and approved.",
          advCiv:"Reserved placeholder slot only — not currently active or offered."
        }
      ]
    },
    {
      id:"tscm",roman:"III",num:"03",kick:"Right Wing · Counter-Surveillance",
      agoraHeadline:"Check for Unauthorized Surveillance",
      agoraSub:"Vehicles, residences, corporate suites, lines & networks.",
      title:"TSCM Inspections",shortLbl:"TSCM Inspections",ic:"tscmHead",forumIc:"tscmHead",
      statue:"assets/talos-v2-cut.webp",statueCls:"is-talos",statueAlt:"Marble counter-surveillance statue wearing over-ear monitoring headphones and holding an unbranded NLJD wand and dual-antenna RF transceiver",
      paneLeft:true,
      partner:"Atlas Forensics · Counter-Surveillance",
      foot:"Observations only; no inspection guarantees detection.",footBtn:"Field Findings ↗",footAttr:'data-open-ff="empty"',
      descCounsel:"Dedicated TSCM practice (core Atlas division) employing broadband RF spectrum analysis, non-linear junction detection (NLJD), thermal imaging, optical lens checks, line/conductor testing, and local network screening. Field leadership includes Phillip Jones (public profile notes Research Electronics International TSCM training; exact Atlas title, license numbers &amp; entity disclosures pending final launch verification). Documented observation reports state exact scope, methods, and limits.",
      descCiv:"Dedicated counter-surveillance team checking for unauthorized cameras, microphones, trackers, or monitoring using broadband RF spectrum analyzers, non-linear junction detectors (NLJD), thermal and optical checks, and wiring/Wi-Fi inspections. Led in the field with Phillip Jones (trained in REI TSCM equipment &amp; methods; exact title and license numbers pending final launch publication) — clear written records of what was checked and observed.",
      items:[
        {
          id:"veh",ic:"car",name:"Vehicle TSCM",short:"Vehicle",sub:"GPS trackers, OBD-II & harness inspection",partner:"Atlas Forensics · TSCM",tags:["criminal","civil"],sample:"sp-tscm",
          attr:'data-tmode-jump="vehicle"',
          leadCiv:"Thorough physical and electronic inspection of your vehicle looking for hidden GPS trackers, listening devices, or unauthorized add-ons wired into power or diagnostic ports.",
          leadC:"Undercarriage, interior trim, OBD-II/wiring-harness physical inspection paired with broadband RF spectrum, thermal, and non-linear junction detection (NLJD).",
          bulletsCiv:[
            "<b>Inside &amp; Out:</b> Undercarriage, bumpers, wheel wells, trunk cavities, seats, dash, and headliner.",
            "<b>Power &amp; Ports:</b> Diagnostic (OBD-II) port, battery terminals, and tapped wiring harnesses.",
            "<b>Preserved in Place:</b> If anything suspicious is located, it is photographed and documented before moving — never discarded carelessly."
          ],
          bulletsC:[
            "<b>Physical &amp; Borescope Check:</b> Exterior frames, wheel wells, cabin cavities, OBD-II, fuse panels &amp; spliced power leads.",
            "<b>RF &amp; Dormant Hardware:</b> Broadband RF baselining plus NLJD evaluation for powered-off or sleep-mode trackers.",
            "<b>Evidentiary Preservation:</b> In-situ photography, tamper-evident bagging &amp; custody logging when an item requires preservation."
          ],
          stepsCiv:[
            ["01","Private Staging","Inspect in a controlled indoor bay or quiet agreed location away from view."],
            ["02","Baseline &amp; RF Scan","Measure ambient wireless signals inside and around the vehicle across key conditions."],
            ["03","Hands-On &amp; Thermal Check","Inspect undercarriage, trim cavities, OBD-II port, battery leads, and hidden electronics."],
            ["04","Written Summary","Provide a clear record of every zone inspected, observations made, and any preserved items."]
          ],
          stepsC:[
            ["01","Pre-Brief &amp; Staging","Document VIN, client authority, threat hypotheses &amp; isolate inspection space."],
            ["02","Spectrum &amp; Thermal Pass","Record ambient RF baseline alongside idle/ignition thermal signatures."],
            ["03","Physical / NLJD Audit","Examine exterior cavities, cabin trim, harness taps &amp; non-OEM semiconductor junctions."],
            ["04","Documented Report","Issue observation-only report defining exact zones inspected, instruments used &amp; limits."]
          ],
          limit:"Reports state documented observations at the time of inspection only. Dormant devices, OEM factory telematics, or post-inspection placement cannot be ruled out unconditionally.",
          parC:"Visual mirror check &amp; handheld RF wand pass.",
          parCiv:"Quick walkaround scan looking for obvious trackers.",
          advC:"Undercarriage, trim, OBD-II/wiring-harness inspection, broadband RF, NLJD &amp; documented in-place preservation if an item is located.",
          advCiv:"Careful physical and electronic check of the undercarriage, interior panels, diagnostic port, and wiring — documenting anything found in place."
        },
        {
          id:"res",ic:"home",name:"Residential TSCM",short:"Residential",sub:"Private homes · Civil & family matters",partner:"Atlas Forensics · TSCM",tags:["civil","criminal"],sample:"sp-tscm",
          attr:'data-tmode-jump="residence"',
          leadCiv:"Quiet, low-stress inspection of private rooms, outlets, vents, smoke detectors, clocks, and everyday fixtures to look for hidden cameras, microphones, or unauthorized monitoring devices.",
          leadC:"Discreet residential RF, NLJD, optical lens, thermal, and physical fixture inspection structured for civil, family, and high-sensitivity private matters.",
          bulletsCiv:[
            "<b>Discreet Scheduling:</b> Arrives unbranded with calm, respectful handling of personal spaces.",
            "<b>Multiple Check Methods:</b> Checks wireless signals, tiny camera lenses, heat anomalies, and hidden electronics inside fixtures.",
            "<b>Usable Written Record:</b> Clear report you can keep or share with your attorney."
          ],
          bulletsC:[
            "<b>Fixture &amp; Cavity Audit:</b> Wall plates, vents, lamps, smoke/CO detectors, furniture &amp; decorative electronics.",
            "<b>Optical, Thermal &amp; NLJD:</b> Multi-modal screening for dormant, SD-card-only, or covertly wired hardware.",
            "<b>Counsel-Ready Documentation:</b> Room-by-room scope matrix separating verified household items from unexplained findings."
          ],
          stepsCiv:[
            ["01","Safe Consultation","Coordinate timing and contact preferences discreetly before anyone visits."],
            ["02","Room-by-Room Baseline","Map normal household devices (TVs, routers, hubs) against unexplained signals."],
            ["03","Physical &amp; Lens Inspection","Check outlets, vents, fixtures, and furnishings for lenses, heat, or hidden electronics."],
            ["04","Clear Debrief","Walk through what was checked, found, and recommended next steps."]
          ],
          stepsC:[
            ["01","Scope &amp; Safety Intake","Confirm lawful occupancy/authority, contact controls &amp; priority rooms."],
            ["02","RF &amp; Device Inventory","Establish residential ambient baseline and catalog authorized wireless emitters."],
            ["03","Multi-Modal Sweep","Apply optical lens detection, thermal imaging, NLJD &amp; hands-on fixture inspection."],
            ["04","Observation Report","Deliver room-keyed findings log, photos of anomalies in place &amp; explicit scope limits."]
          ],
          limit:"No residential inspection guarantees detection of every possible device. Findings reflect conditions observed during the scheduled inspection window only.",
          parC:"Walkthrough RF scan of common living rooms.",
          parCiv:"Basic wireless signal check of main rooms.",
          advC:"Discreet fixture, optical lens, thermal, NLJD &amp; RF inspection tailored for civil/family matters — honest documentation usable by counsel.",
          advCiv:"Quiet, low-stress inspection of outlets, fixtures, vents, and everyday devices — giving you and your attorney clear written observations."
        },
        {
          id:"corp",ic:"building",name:"Corporate TSCM",short:"Corporate",sub:"Offices, boardrooms & executive suites",partner:"Atlas Forensics · TSCM",tags:["civil"],sample:"sp-tscm",
          attr:'data-tmode-jump="room"',
          leadCiv:"Comprehensive after-hours inspection of conference rooms, executive offices, ceiling tiles, wiring, and presentation gear scheduled around normal business operations.",
          leadC:"Full-suite boardroom, executive office, ceiling plenum, cabling, thermal, NLJD, optical, and RF spectrum inspection with minimal operational disruption.",
          bulletsCiv:[
            "<b>After-Hours Ready:</b> Conducted quietly outside office hours so staff workflow stays uninterrupted.",
            "<b>Full Room Coverage:</b> Conference tables, AV/conferencing equipment, wall conduits, and ceiling plenums.",
            "<b>Executive Summary:</b> Clear checklist of inspected rooms, baseline notes, and practical hygiene steps."
          ],
          bulletsC:[
            "<b>Structural &amp; AV Review:</b> Boardroom consoles, teleconferencing bars, ceiling plenums, cable trays &amp; adjoining walls.",
            "<b>Baseline Comparison:</b> Documents authorized building RF spectrum for future repeat/pre-meeting verification.",
            "<b>Governance Deliverable:</b> Room-by-room inspection ledger suitable for general counsel or security review."
          ],
          stepsCiv:[
            ["01","Discreet Planning","Confirm authorized access, floorplan, and off-hours window with designated contact."],
            ["02","Baseline Survey","Record expected office Wi-Fi, badge readers, and conferencing equipment."],
            ["03","Suite Inspection","Check furniture, AV hardware, outlets, walls, and accessible ceiling spaces."],
            ["04","Briefing &amp; Log","Provide written room checklist and practical guidance for sensitive meetings."]
          ],
          stepsC:[
            ["01","Authorization &amp; Mapping","Verify corporate authority, target rooms, telecom closets &amp; threat context."],
            ["02","Spectrum Characterization","Log enterprise RF profile, cellular repeaters &amp; known conference transmitters."],
            ["03","Physical / Plenum Sweep","Combine thermal, optical, NLJD &amp; physical inspection of structural/AV enclosures."],
            ["04","Signed Audit Summary","Deliver observation report detailing scope, exclusions, baseline plots &amp; limitations."]
          ],
          limit:"Locked mechanical rooms, leased neighbor spaces, or restricted building risers outside client authorization are noted explicitly as out of scope.",
          parC:"Single-pass conference-room RF sweep.",
          parCiv:"Standard check of a conference room or office.",
          advC:"Full-suite boardroom, ceiling plenum, cabling, thermal, NLJD &amp; optical inspection scheduled for minimal operational disruption.",
          advCiv:"Comprehensive office, conference room, and executive-suite inspection coordinated discreetly outside business hours."
        },
        {
          id:"wiretap",ic:"landline",name:"Wiretap / Line Inspection",short:"Line Check",sub:"Landline handsets, jacks & line-tap checks",partner:"Atlas Forensics · TSCM",tags:["civil","criminal"],sample:"sp-tscm",
          attr:'data-stop-jump="3" data-set-track="tscm"',
          leadCiv:"Hands-on inspection of desk/landline phones, wall jacks, cords, and accessible internal phone closets for unauthorized physical taps, couplers, or bridged wiring.",
          leadC:"Physical and electrical inspection of landline handsets, wall jacks, telecom punch-down closets, and accessible conductor runs.",
          bulletsCiv:[
            "<b>Desk Phones &amp; Jacks:</b> Inspects handset internals, cords, splitters, and wall faceplates.",
            "<b>Accessible Wiring Closets:</b> Checks internal punch-down panels and lines for unexpected bridges or attachments.",
            "<b>Honest Boundaries:</b> Clearly explains the difference between local physical wiring checks and phone-company carrier lines."
          ],
          bulletsC:[
            "<b>Instrument &amp; Drop Check:</b> Opens/examines desk sets, modular jacks &amp; internal jumpers for anomalous passive/active taps.",
            "<b>Conductor Evaluation:</b> Screens accessible copper pairs for impedance, voltage &amp; RF-carrier anomalies.",
            "<b>Carrier Boundary Noted:</b> Explicitly distinguishes premises wiring inspection from upstream carrier-level interception."
          ],
          stepsCiv:[
            ["01","Trace Accessible Lines","Identify each desk phone, wall jack, and accessible wiring box in scope."],
            ["02","Handset &amp; Jack Review","Inspect phones, cords, and wall jacks for unfamiliar components or splices."],
            ["03","Line Testing","Run electrical and signal checks along accessible indoor wiring paths."],
            ["04","Clear Scope Report","Document every line tested and where carrier-side limits begin."]
          ],
          stepsC:[
            ["01","Circuit Inventory","Catalog desk sets, VoIP/analog interfaces, patch panels &amp; demarcation point."],
            ["02","Physical Inspection","Examine instruments, faceplates, splice boxes &amp; intermediate distribution frames."],
            ["03","Conductor Anomaly Test","Test accessible conductors across hook states for carrier/voltage/NLJD anomalies."],
            ["04","Scoped Documentation","Record tested pairs, photo evidence of any anomalies &amp; upstream boundary limits."]
          ],
          limit:"Physical premises inspection evaluates accessible endpoints and wiring up to the demarcation point; it cannot detect upstream carrier-side or lawful switching-level interception.",
          parC:"Visual handset check &amp; dial-tone continuity test.",
          parCiv:"Basic glance at phone jacks and desk cords.",
          advC:"Landline handset, wall-jack, telecom closet &amp; conductor anomaly inspection (distinct from carrier-level interception; limits documented).",
          advCiv:"Hands-on inspection of desk/landline handsets, jacks, and internal wiring — clearly noting what a physical line check can and cannot rule out."
        },
        {
          id:"cyber",ic:"wifiShield",name:"Cyber & Network TSCM",short:"Wi-Fi / Cyber",sub:"Rogue APs, IoT inventory & router audit",partner:"Atlas Forensics · TSCM",tags:["civil","criminal"],sample:"sp-tscm",
          attr:'data-stop-jump="3" data-set-track="tscm"',
          leadCiv:"Reviews your Wi-Fi network, router configuration, and every connected smart device to spot unfamiliar cameras, hidden hotspots, unexpected port-forwarding, or remote-access rules.",
          leadC:"Local network TSCM screening covering rogue access points, IoT/camera MAC inventory, router DNS/forwarding rules, and suspicious outbound-beacon indicators.",
          bulletsCiv:[
            "<b>Every Connected Device:</b> Identifies every phone, computer, TV, camera, or mystery gadget sitting on your Wi-Fi.",
            "<b>Router &amp; Remote Rules:</b> Checks for altered passwords, DNS redirects, open ports, or remote-admin access left enabled.",
            "<b>Hidden Hotspots:</b> Scans for unexpected nearby Wi-Fi networks broadcasting inside your home or office."
          ],
          bulletsC:[
            "<b>Rogue AP &amp; BLE Survey:</b> Maps BSSIDs, hidden SSIDs &amp; local emitters against authorized infrastructure.",
            "<b>Endpoint &amp; IoT Inventory:</b> Reconciles DHCP leases, ARP tables &amp; OUI vendor fingerprints for unauthorized IP cameras/bridges.",
            "<b>Gateway Configuration:</b> Audits port forwarding, UPnP, DNS resolvers, dynamic DNS &amp; remote-management flags."
          ],
          stepsCiv:[
            ["01","Wi-Fi Scan","Survey active wireless networks and nearby hotspots broadcasting in your space."],
            ["02","Device Roll Call","List every device connected to your router so unfamiliar hardware stands out."],
            ["03","Router Settings Check","Inspect DNS, port-forwarding, guest networks, and remote-login settings."],
            ["04","Actionable Checklist","Summarize findings with clear hardening steps you can take right away."]
          ],
          stepsC:[
            ["01","Wireless Reconnaissance","Capture authorized SSID/BSSID inventory &amp; screen for rogue/evil-twin beacons."],
            ["02","Host Enumeration","Audit active LAN/WLAN leases, vendor OUIs &amp; unmanaged IoT/camera endpoints."],
            ["03","Configuration Review","Inspect gateway forwarding, DNS overrides, VPN tunnels &amp; persistent outbound sessions."],
            ["04","Observation &amp; Hardening","Report documented anomalies, unknowns &amp; practical remediation recommendations."]
          ],
          limit:"Point-in-time local network review does not guarantee detection of advanced endpoint compromise, cellular-only devices, or cloud account access occurring off-network.",
          parC:"Router admin glance &amp; Wi-Fi SSID scan.",
          parCiv:"Checking the Wi-Fi password and connected device list.",
          advC:"Rogue access-point review, IoT/camera MAC inventory, DNS/forwarding audit &amp; suspicious outbound-beacon screening.",
          advCiv:"Checking your Wi-Fi, router settings, and every connected smart device for unfamiliar cameras, hidden hotspots, or remote-access rules."
        }
      ]
    }
  ];

  var activeClass="df",activeSvc="chooser",curMatter="all";
  var activeTabBySvc={};

  function readAudCookie(){
    try{
      var sp=new URLSearchParams(location.search);
      var q=(sp.get("mode")||sp.get("lens")||sp.get("aud")||sp.get("role")||"").toLowerCase();
      if(q==="counsel"||q==="attorney"||q==="legal"||q==="lawyer"||q==="paralegal"||q==="firm")return "counsel";
      if(q==="civilian"||q==="private"||q==="individual")return "civilian";
    }catch(e){}
    try{
      var m=doc.cookie.match(/(?:^|;\s*)atlas_aud=(counsel|civilian)/);
      if(m)return m[1];
    }catch(e){}
    try{
      var ls=localStorage.getItem("atlas_aud");
      if(ls==="counsel"||ls==="civilian")return ls;
    }catch(e){}
    /* Default to Civilian plain-English view unless first-party cookie / saved preference / URL identifies Attorney or legal field */
    return "civilian";
  }
  function saveAudCookie(val){
    try{doc.cookie="atlas_aud="+val+"; path=/; max-age=7776000; SameSite=Lax"}catch(e){}
    try{localStorage.setItem("atlas_aud",val)}catch(e){}
  }
  function setAudience(mode,silent){
    var m=(mode==="counsel")?"counsel":"civilian";
    root.setAttribute("data-audience",m);
    if(!silent)saveAudCookie(m);
    $$("[data-aud-set]").forEach(function(b){
      b.setAttribute("aria-pressed",b.getAttribute("data-aud-set")===m?"true":"false");
    });
    var hp=$("#s0 .home-plain-lbl");
    if(hp)hp.textContent=(m==="civilian")
      ?"Plain-English phone, computer & privacy-sweep investigations — clear facts, zero guesswork."
      :"Digital forensics & technical surveillance countermeasures — independent, verifiable investigations.";
    renderServicesHub();
    if(typeof renderWhyAtlas==="function")renderWhyAtlas();
    if(typeof renderAboutPillars==="function")renderAboutPillars();
    if(!silent)toast(m==="civilian"?"Civilian mode active — plain-English explanations (saved locally).":"Attorney mode active — technical & court terminology (saved locally).");
  }
  function getCol(id){return SH_COLS.filter(function(c){return c.id===id})[0]||SH_COLS[0]}
  var focusedClass=null; /* null = 3-statue organic Rotunda; "tscm"|"express"|"df" = scrollable sequential service thread */
  var activeSvcByClass={tscm:"veh",express:"records",df:"mobile"};
  var activeThreadIdx=-1; /* -1 = Division landing hero (top of thread); 0..N-1 = sequential service item */
  var topRetTimer=0,topRetCooldown=0,thrScrollRaf=0;

  /* Pixel-traced Leonardo da Vinci / Vitruvian proportional contour schematics aligned 1:1 to each real cutout asset */
  var DV_MESH={"df":{"vb":[300,402],"b":[36,25,267,401],"p":[[152,25],[174,30],[188,44],[191,64],[184,106],[218,116],[234,127],[262,195],[267,305],[261,329],[267,401],[75,401],[83,389],[81,386],[94,349],[103,247],[100,244],[88,249],[63,228],[47,198],[42,172],[44,152],[36,128],[43,123],[57,124],[66,148],[72,151],[69,159],[75,162],[73,168],[76,172],[66,182],[67,196],[84,209],[101,147],[112,137],[118,125],[132,117],[121,43],[128,33],[152,25]],"n":[[153,27],[84,209],[72,151],[184,106],[36,128],[132,117],[100,244],[83,389],[188,44],[234,127],[262,195],[261,329],[47,198],[94,349]]},"express":{"vb":[360,212],"b":[10,8,351,203],"p":[[141,8],[144,11],[141,17],[130,27],[134,53],[160,48],[206,65],[224,54],[246,55],[246,68],[240,75],[241,85],[231,92],[224,106],[254,108],[257,116],[252,132],[262,141],[284,139],[294,143],[298,135],[308,142],[311,125],[314,124],[323,146],[347,162],[350,178],[344,181],[322,164],[310,160],[288,161],[290,167],[302,171],[311,195],[311,201],[307,203],[285,182],[235,181],[205,172],[179,154],[143,146],[105,113],[92,97],[56,92],[34,76],[16,69],[10,56],[18,50],[48,72],[72,81],[98,74],[110,67],[96,53],[96,47],[87,37],[89,33],[101,21],[141,8]],"n":[[138,10],[308,142],[224,106],[110,67],[246,55],[10,56],[350,178],[307,203],[87,37],[252,132],[206,65],[92,97],[160,48],[143,146]]},"tscm":{"vb":[300,518],"b":[8,8,291,512],"p":[[116,8],[130,8],[150,17],[154,23],[154,55],[149,65],[148,87],[176,120],[185,148],[182,158],[186,172],[195,181],[210,152],[199,182],[208,186],[225,157],[212,187],[220,205],[215,225],[213,307],[206,317],[207,345],[198,363],[240,386],[280,391],[290,397],[291,403],[285,409],[265,412],[223,407],[208,398],[215,385],[195,373],[186,382],[187,412],[176,428],[174,442],[161,454],[162,474],[168,484],[162,495],[168,507],[152,510],[130,499],[116,499],[108,494],[96,495],[82,490],[90,464],[86,460],[64,466],[53,508],[49,512],[35,512],[27,508],[26,498],[41,472],[48,396],[60,368],[63,328],[58,320],[14,298],[8,289],[20,263],[38,265],[28,219],[28,201],[43,125],[60,97],[98,82],[101,74],[92,54],[92,38],[102,18],[116,8]],"n":[[123,10],[225,157],[38,265],[168,507],[198,363],[82,490],[27,508],[291,403],[161,454],[98,82],[148,87],[220,205],[206,317],[187,412]]}};
  function buildStatueWireframeSvg(clsId){
    var m=DV_MESH[clsId]||DV_MESH.df;
    var vw=m.vb[0],vh=m.vb[1],x0=m.b[0],y0=m.b[1],x1=m.b[2],y1=m.b[3];
    var bw=x1-x0,bh=y1-y0,cx=((x0+x1)*0.5).toFixed(1),cy=((y0+y1)*0.5).toFixed(1);
    var rOuter=(Math.max(bw,bh)*0.48).toFixed(1),rInner=(Math.max(bw,bh)*0.48/1.618).toFixed(1);
    var polyPts=m.p.map(function(pt){return pt[0]+","+pt[1]}).join(" ");
    var datums=[0.18,0.382,0.5,0.618,0.82].map(function(f){
      var yy=(y0+bh*f).toFixed(1);
      return '<line x1="'+x0+'" y1="'+yy+'" x2="'+x1+'" y2="'+yy+'" class="dv-datum"/>';
    }).join("");
    /* Light Renaissance geometric chords tying key exterior contour nodes across the true centroid */
    var chords=m.n.map(function(pt,i){
      var nxt=m.n[(i+5)%m.n.length];
      return '<line x1="'+pt[0]+'" y1="'+pt[1]+'" x2="'+nxt[0]+'" y2="'+nxt[1]+'" class="dv-chord"/>';
    }).join("");
    var nodes=m.n.map(function(pt,i){
      var big=(i===0);
      return '<g class="dv-pt" transform="translate('+pt[0]+','+pt[1]+')">'+
        '<circle r="'+(big?5.2:3.6)+'" class="dv-ring"/>'+
        '<circle r="'+(big?1.6:1.2)+'" class="dv-dot"/>'+
        '<path d="M-'+(big?8.5:5.8)+' 0h'+(big?17:11.6)+'M0-'+(big?8.5:5.8)+'v'+(big?17:11.6)+'" class="dv-xh"/>'+
      '</g>';
    }).join("");
    return '<div class="ag-wf-fig is-davinci" data-cls="'+clsId+'" aria-hidden="true">'+
      '<svg viewBox="0 0 '+vw+' '+vh+'" preserveAspectRatio="none">'+
        '<g class="dv-frame">'+
          '<rect x="'+x0+'" y="'+y0+'" width="'+bw+'" height="'+bh+'" class="dv-box"/>'+
          '<circle cx="'+cx+'" cy="'+cy+'" r="'+rOuter+'" class="dv-circ"/>'+
          '<circle cx="'+cx+'" cy="'+cy+'" r="'+rInner+'" class="dv-circ is-phi"/>'+
          '<line x1="'+cx+'" y1="'+(y0-4)+'" x2="'+cx+'" y2="'+(y1+4)+'" class="dv-axis"/>'+
          '<line x1="'+x0+'" y1="'+y0+'" x2="'+x1+'" y2="'+y1+'" class="dv-diag"/>'+
          '<line x1="'+x1+'" y1="'+y0+'" x2="'+x0+'" y2="'+y1+'" class="dv-diag"/>'+
          datums+
        '</g>'+
        '<g class="dv-chords">'+chords+'</g>'+
        '<polygon class="wfm-contour" points="'+polyPts+'"/>'+
        '<g class="dv-nodes">'+nodes+'</g>'+
      '</svg>'+
      '<span class="ag-wf-scan"></span>'+
    '</div>';
  }
  function alignWfToImg(box){
    var img=$("img",box),svg=$(".ag-wf-fig svg",box);
    if(!img||!svg)return;
    var br=box.getBoundingClientRect(),ir=img.getBoundingClientRect();
    if(ir.width<8||ir.height<8)return;
    svg.style.position="absolute";
    svg.style.left=(ir.left-br.left).toFixed(2)+"px";
    svg.style.top=(ir.top-br.top).toFixed(2)+"px";
    svg.style.width=ir.width.toFixed(2)+"px";
    svg.style.height=ir.height.toFixed(2)+"px";
    svg.style.maxWidth="none";
    svg.style.margin="0";
  }

  function wireStatuePreloaders(scope,triggerBeam){
    $$(".ag3-fig,.ag-f-statue",scope).forEach(function(box){
      var img=$("img",box);if(!img)return;
      var runBeam=function(){
        alignWfToImg(box);
        box.classList.remove("is-img-loading");
        if(triggerBeam&&!reduced()&&!root.classList.contains("is-wf-preview")){
          box.classList.remove("is-beaming");
          void box.offsetWidth;
          box.classList.add("is-beaming");
          setTimeout(function(){box.classList.remove("is-beaming")},960);
        }
      };
      requestAnimationFrame(function(){alignWfToImg(box)});
      if(img.complete&&img.naturalWidth>0){runBeam()}
      else{
        box.classList.add("is-img-loading");
        img.addEventListener("load",runBeam,{once:true});
        img.addEventListener("error",function(){box.classList.remove("is-img-loading")},{once:true});
      }
    });
    if(triggerBeam&&!reduced()&&!root.classList.contains("is-wf-preview")){
      body.classList.remove("is-wf-beam");
      void body.offsetWidth;
      body.classList.add("is-wf-beam");
      clearTimeout(window.__wfBeamT);
      window.__wfBeamT=setTimeout(function(){body.classList.remove("is-wf-beam")},820);
    }
  }
  window.addEventListener("resize",function(){
    var s=$("#sServices");
    if(s)$$ (".ag3-fig,.ag-f-statue",s).forEach(alignWfToImg);
  },{passive:true});

  /* Division-tailored SVG motion-graphics layer that continuously responds to scroll (--thr-p) */
  function buildMotionGraphicSvg(clsId){
    if(clsId==="tscm"){
      return '<svg class="ag-mg-svg is-tscm" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+
        '<g class="mg-rings" transform="translate(300 360)">'+
          '<circle class="mg-r1" r="140"/><circle class="mg-r2" r="240"/><circle class="mg-r3" r="355"/><circle class="mg-r4" r="470"/>'+
          '<path class="mg-arc" d="M 0 -240 A 240 240 0 0 1 208 120"/>'+
          '<path class="mg-arc is-b" d="M -310 -175 A 355 355 0 0 1 220 -278"/>'+
          '<line class="mg-sweep" x1="0" y1="0" x2="355" y2="-165"/>'+
        '</g>'+
        '<path class="mg-wave" d="M0 540 Q180 480 360 540 T720 540 T1080 540 T1440 540"/>'+
        '<path class="mg-wave is-s" d="M0 568 Q210 518 420 568 T840 568 T1260 568"/>'+
      '</svg>';
    }
    if(clsId==="express"){
      return '<svg class="ag-mg-svg is-express" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+
        '<g class="mg-streams">'+
          '<path class="mg-lane" d="M-80 540 L480 280 L1280 180"/>'+
          '<path class="mg-lane is-b" d="M-80 610 L520 355 L1280 265"/>'+
          '<path class="mg-lane is-c" d="M-80 465 L450 215 L1280 105"/>'+
          '<path class="mg-chev" d="M250 250 L315 310 L250 370"/>'+
          '<path class="mg-chev is-b" d="M315 250 L380 310 L315 370"/>'+
          '<path class="mg-chev is-c" d="M380 250 L445 310 L380 370"/>'+
        '</g>'+
        '<circle class="mg-orbit" cx="310" cy="340" r="245"/>'+
      '</svg>';
    }
    return '<svg class="ag-mg-svg is-df" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+
      '<g class="mg-mesh" transform="translate(880 350)">'+
        '<polygon class="mg-hex" points="0,-240 208,-120 208,120 0,240 -208,120 -208,-120"/>'+
        '<polygon class="mg-hex is-in" points="0,-165 143,-82 143,82 0,165 -143,82 -143,-82"/>'+
        '<circle class="mg-r2" r="320"/>'+
        '<line class="mg-trace" x1="-208" y1="-120" x2="208" y2="120"/>'+
        '<line class="mg-trace" x1="208" y1="-120" x2="-208" y2="120"/>'+
        '<circle class="mg-node" cx="0" cy="-240" r="4"/><circle class="mg-node" cx="208" cy="-120" r="4"/>'+
        '<circle class="mg-node" cx="208" cy="120" r="4"/><circle class="mg-node" cx="0" cy="240" r="4"/>'+
        '<circle class="mg-node" cx="-208" cy="120" r="4"/><circle class="mg-node" cx="-208" cy="-120" r="4"/>'+
      '</g>'+
      '<path class="mg-timeline" d="M60 190 L280 190 L320 220 L560 220"/>'+
    '</svg>';
  }

  function buildServicePanelTabsHtml(col,it,isCiv,activeIdx){
    var curTab=activeTabBySvc[it.id]||"overview";
    var destLbl=(col.id==="tscm"&&(it.id==="veh"||it.id==="res"||it.id==="corp"))?"Open TSCM Scene →":(col.id==="express"?"Open Partner Map →":"Full Service View →");
    var iconGridHtml='<div class="ag-sc-icon-grid" data-cnt="'+col.items.length+'" role="group" aria-label="All '+esc(col.title)+' services">'+
      col.items.map(function(si,sIdx){
        var isCur=(sIdx===activeIdx);
        var match=(curMatter==="all"||si.tags.indexOf(curMatter)>=0);
        return '<button type="button" class="ag-sig-btn'+(isCur?' is-current':'')+(match?'':' is-dimmed')+(si.reserved?' is-reserved':'')+'" data-thread-jump="'+sIdx+'" aria-pressed="'+(isCur?'true':'false')+'" title="'+esc(si.name)+'">'+
          ic(si.ic)+'<span>'+esc(si.short)+'</span>'+
        '</button>';
      }).join("")+
    '</div>';
    var bullets=(isCiv?it.bulletsCiv:it.bulletsC).map(function(b){return '<li>'+b+'</li>'}).join("");
    var steps=(isCiv?it.stepsCiv:it.stepsC).map(function(st){
      return '<li><span class="sp-n">Step '+esc(st[0])+'</span><b>'+st[1]+'</b><small>'+esc(st[2])+'</small></li>';
    }).join("");
    var demoHtml=it.sample
      ?'<div class="sh-demo-row"><small>Preview an anonymized, redacted sample showing how findings and limits are documented.</small><button type="button" class="sh-demo-btn" data-read="'+it.sample+'">View Redacted Sample ▾</button></div>'
      :(it.reserved
        ?'<div class="sh-demo-row"><small>Placeholder slot — no sample work product or live booking until approved.</small></div>'
        :'<div class="sh-demo-row"><small>Coordinated via '+esc(it.partner)+' under separate engagement.</small><button type="button" class="sh-marble-btn is-sm" '+it.attr+'>Partner Details →</button></div>');
    return '<div class="ag-sc-panel ag-fp-detail" data-pane-svc="'+it.id+'">'+
      iconGridHtml+
      '<div class="ag-fp-tabs" role="tablist" aria-label="Details for '+esc(it.name)+'">'+
        '<button type="button" class="sh-ptab" role="tab" data-ptab="overview" aria-selected="'+(curTab==="overview")+'">Capabilities</button>'+
        '<button type="button" class="sh-ptab" role="tab" data-ptab="process" aria-selected="'+(curTab==="process")+'">Procedure</button>'+
        '<button type="button" class="sh-ptab" role="tab" data-ptab="product" aria-selected="'+(curTab==="product")+'">Results</button>'+
      '</div>'+
      '<div class="sh-panel" role="tabpanel" data-panel="overview"'+(curTab==="overview"?"":" hidden")+'>'+
        '<ul class="sh-ov-list">'+bullets+'</ul>'+
        '<p class="sh-limit-note"><strong>Scope &amp; limits:</strong> '+esc(it.limit)+'</p>'+
      '</div>'+
      '<div class="sh-panel" role="tabpanel" data-panel="process"'+(curTab==="process"?"":" hidden")+'>'+
        '<ol class="sh-proc-steps">'+steps+'</ol>'+
        '<p class="sh-limit-note">Written procedures reference published guidance (SWGDE; NIST CFTT where applicable). Tool outputs are observations reviewed by qualified examiners.</p>'+
      '</div>'+
      '<div class="sh-panel" role="tabpanel" data-panel="product"'+(curTab==="product"?"":" hidden")+'>'+
        '<div class="sh-dos-cmp">'+
          '<div class="sh-dos-box"><strong>Industry Standard (Baseline)</strong><p>'+(isCiv?it.parCiv:it.parC)+'</p></div>'+
          '<div class="sh-dos-box is-atlas"><strong>'+(it.reserved?"Status Note · Placeholder":"+ Atlas Beyond Baseline")+'</strong><p>'+(isCiv?it.advCiv:it.advC)+'</p></div>'+
        '</div>'+
        demoHtml+
      '</div>'+
      '<div class="md-unravel" id="shInlineDossier_'+it.id+'" aria-live="polite"><div class="md-unravel-in"></div></div>'+
      '<div class="ag-fp-foot">'+
        '<div class="ag-fp-acts">'+
          (it.reserved?'':'<button type="button" class="sh-marble-btn" '+it.attr+'>'+destLbl+'</button>')+
          '<button type="button" class="sh-sl-step" data-go="retain" data-intake-ctx="'+esc(it.name)+'">Open a Case · Call / Zoom / Conference</button>'+
        '</div>'+
        '<button type="button" class="sh-marble-btn is-sm" '+col.footAttr+'>'+esc(col.footBtn)+'</button>'+
      '</div>'+
    '</div>';
  }

  function renderDockBubbles(){
    var bub=$("#dockSvcBubbles");if(!bub)return;
    if(!focusedClass){
      body.classList.remove("has-svc-thread");
      bub.classList.remove("is-open");
      bub.hidden=true;
      bub.innerHTML="";
      if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
      return;
    }
    var fCol=getCol(focusedClass);
    var items=fCol.items;
    /* Illuminates ONLY the active icon — NOT a progress meter! Hover states the service item name alone. */
    var btns='<button type="button" class="dsb-btn is-hub'+(activeThreadIdx===-1?" is-active":"")+'" data-bubble-idx="-1" aria-label="'+esc(fCol.title)+'" style="--bi:0" aria-current="'+(activeThreadIdx===-1?"page":"false")+'">'+
      ic(fCol.ic)+'<span class="dsb-tip">'+esc(fCol.title)+'</span>'+
    '</button>';
    items.forEach(function(it,idx){
      var isAct=(activeThreadIdx===idx);
      var match=(curMatter==="all"||it.tags.indexOf(curMatter)>=0);
      btns+='<button type="button" class="dsb-btn'+(isAct?" is-active":"")+(it.reserved?" is-reserved":"")+(match?"":" is-dimmed")+'" data-bubble-idx="'+idx+'" data-bubble-svc="'+it.id+'" aria-label="'+esc(it.name)+'" style="--bi:'+(idx+1)+'" aria-current="'+(isAct?"page":"false")+'">'+
        ic(it.ic)+'<span class="dsb-tip">'+esc(it.name)+'</span>'+
      '</button>';
    });
    bub.setAttribute("data-cls",fCol.id);
    bub.innerHTML='<div class="dsb-track"><span class="dsb-line" aria-hidden="true"></span>'+btns+'</div>';
    body.classList.add("has-svc-thread");
    if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
    var isOnRot=body.classList.contains("on-rotunda");
    bub.hidden=!isOnRot;
    if(isOnRot)requestAnimationFrame(function(){bub.classList.add("is-open")});
  }

  function updateDockBubbleHighlights(){
    var bub=$("#dockSvcBubbles");
    if(!bub||!focusedClass)return;
    $$(".dsb-btn",bub).forEach(function(b){
      var bi=+b.getAttribute("data-bubble-idx");
      var isAct=(bi===activeThreadIdx);
      b.classList.toggle("is-active",isAct);
      b.classList.remove("is-passed");
      b.setAttribute("aria-current",isAct?"page":"false");
    });
  }

  /* ── v46 · Per-Service Cross-Dissolving Architectural Backdrop + Seamless Dolly Bridge ── */
  var SVC_SCENE_BG={
    veh:{src:"assets/tscm-loop-veh.webp",pos:"34% 56%",rich:true},
    res:{src:"assets/tscm-loop-res.webp",pos:"66% 54%",rich:true},
    corp:{src:"assets/tscm-loop-corp.webp",pos:"34% 54%",rich:true},
    wiretap:{src:"assets/tscm-loop-wiretap.webp",pos:"66% 52%",rich:true},
    cyber:{src:"assets/tscm-loop-cyber.webp",pos:"34% 52%",rich:true},
    tscm_placeholder:null,
    mobile:{src:"assets/temple-sanctuary-bg.webp",pos:"64% 48%",rich:false},
    computer:{src:"assets/argus-museum.webp",pos:"36% 42%",rich:false},
    cloud:{src:"assets/temple-sanctuary-bg.webp",pos:"56% 30%",rich:false},
    netdf:{src:"assets/temple-sanctuary-bg.webp",pos:"34% 48%",rich:false},
    csli:{src:"assets/archive-chamber-real.webp",pos:"62% 50%",rich:false},
    records:{src:"assets/archive-chamber-real.webp",pos:"64% 50%",rich:false},
    field:{src:"assets/sanctuary-nave-real.webp",pos:"30% 48%",rich:false},
    process:{src:"assets/atlas-museum.webp",pos:"58% 44%",rich:false}
  };
  var agsbEl=$("#agSceneBackdrop"),agsbSlot="a",agsbKey="",agsbPreloaded={},agsbBridgeT=0;
  function warmSceneBg(svcId){
    var cfg=svcId&&SVC_SCENE_BG[svcId];
    if(!cfg||agsbPreloaded[cfg.src])return;
    agsbPreloaded[cfg.src]=1;
    var im=new Image();im.decoding="async";im.src=cfg.src;
  }
  function syncSceneBackdrop(clsId,svcId,isPaneLeft,dir){
    if(!agsbEl)return;
    var onRot=body.classList.contains("on-rotunda");
    var cfg=(onRot&&clsId&&svcId&&SVC_SCENE_BG[svcId])||null;
    if(!cfg){
      agsbEl.setAttribute("data-on","0");
      agsbKey="";
      return;
    }
    var paneSide=isPaneLeft?"left":"right";
    agsbEl.setAttribute("data-cls",clsId);
    agsbEl.setAttribute("data-pane",paneSide);
    agsbEl.setAttribute("data-rich",cfg.rich?"1":"0");
    var key=clsId+":"+svcId+":"+paneSide;
    if(key===agsbKey){
      agsbEl.setAttribute("data-on","1");
      return;
    }
    var wasOn=agsbEl.getAttribute("data-on")==="1";
    agsbKey=key;
    warmSceneBg(svcId);
    var inSlot=(agsbSlot==="a")?"b":"a";
    var inL=$(".agsb-layer.is-"+inSlot,agsbEl);
    var outL=$(".agsb-layer.is-"+agsbSlot,agsbEl);
    agsbSlot=inSlot;
    var stepDir=(dir<0)?-1:1;
    var shiftX=isPaneLeft?"-2.6%":"2.6%";
    var outShiftX=isPaneLeft?"2.2%":"-2.2%";
    var shiftY=(stepDir*1.8)+"%";
    var outShiftY=(-stepDir*1.4)+"%";
    if(inL){
      inL.classList.remove("is-active","is-leaving");
      inL.style.transition="none";
      inL.style.backgroundImage='url("'+cfg.src+'")';
      inL.style.backgroundPosition=cfg.pos||"50% 50%";
      inL.style.opacity="0";
      inL.style.transform=reduced()?"none":("translate3d("+shiftX+","+shiftY+",0) scale(1.085)");
      void inL.offsetWidth;
      inL.style.transition="";
      inL.classList.add("is-active");
      inL.style.opacity="1";
      inL.style.transform=reduced()?"none":"translate3d(0,0,0) scale(1.02)";
    }
    if(outL&&wasOn){
      outL.classList.remove("is-active");
      outL.classList.add("is-leaving");
      outL.style.opacity="0";
      outL.style.transform=reduced()?"none":("translate3d("+outShiftX+","+outShiftY+",0) scale(0.975)");
    }else if(outL){
      outL.classList.remove("is-active","is-leaving");
      outL.style.opacity="0";
    }
    if(wasOn&&!reduced()){
      var br=$(".agsb-bridge",agsbEl);
      if(br){
        br.classList.remove("is-sweeping");
        void br.offsetWidth;
        br.classList.add("is-sweeping");
        clearTimeout(agsbBridgeT);
        agsbBridgeT=setTimeout(function(){br.classList.remove("is-sweeping")},820);
      }
    }
    agsbEl.setAttribute("data-on","1");
    /* Quietly pre-warm neighboring scene backdrops so forward/backward scrolling stays seamless */
    var fCol=getCol(clsId);
    if(fCol&&fCol.items){
      for(var i=0;i<fCol.items.length;i++){
        if(fCol.items[i].id===svcId){
          if(fCol.items[i+1])warmSceneBg(fCol.items[i+1].id);
          if(fCol.items[i-1])warmSceneBg(fCol.items[i-1].id);
          break;
        }
      }
    }
  }
  var loopExitAcc=0,loopExitDecayT=0,divLoopExitCooldown=0;
  function setLoopExitProgress(p){
    var bar=$("#aleBarFill"),box=$("#agLoopExit");
    var c=clamp(p,0,1);
    if(bar)bar.style.transform="scaleX("+c.toFixed(3)+")";
    if(box)box.classList.toggle("is-charging",c>0.03);
  }
  function exitDivisionToDivisions(){
    if(!focusedClass)return;
    divLoopExitCooldown=Date.now()+850;
    loopExitAcc=0;
    clearTimeout(loopExitDecayT);
    setLoopExitProgress(0);
    cancelTopReturnDwell();
    focusedClass=null;activeThreadIdx=-1;activeSvc="chooser";
    var sEl=$("#sServices");if(sEl)sEl.scrollTop=0;
    syncSceneBackdrop(null,null,false,1);
    if(typeof pushRouteHash==="function")pushRouteHash("#services");
    renderServicesHub();
  }

  window.__syncDockBubblesVis=function(isOnRot){
    var bub=$("#dockSvcBubbles");if(!bub)return;
    var show=!!(isOnRot&&focusedClass);
    bub.hidden=!show;
    bub.classList.toggle("is-open",show);
    if(!show||activeThreadIdx<0){
      syncSceneBackdrop(null,null,false,1);
    }else if(focusedClass){
      var fCol=getCol(focusedClass),it=fCol&&fCol.items[activeThreadIdx];
      var sRight=(fCol&&fCol.id==="tscm");
      var pLeft=(activeThreadIdx%2===0)?!sRight:sRight;
      if(it)syncSceneBackdrop(fCol.id,it.id,pLeft,1);
    }
  };

  function cancelTopReturnDwell(){
    if(topRetTimer){clearTimeout(topRetTimer);topRetTimer=0}
    var tz=$("#agTopReturnZone");
    if(tz)tz.classList.remove("is-dwelling");
  }

  function scrollToThreadIdx(idx,instant){
    var sEl=$("#sServices");if(!sEl||!focusedClass)return;
    cancelTopReturnDwell();
    var target=sEl.querySelector('[data-thread-idx="'+idx+'"]');
    var topY=target?Math.max(0,target.offsetTop):0;
    if(idx===-1){topY=0;topRetCooldown=Date.now()+900}
    var beh=(instant||reduced())?"auto":"smooth";
    sEl.scrollTo({top:topY,behavior:beh});
    activeThreadIdx=idx;
    var fCol=getCol(focusedClass);
    if(idx>=0&&fCol.items[idx]){
      activeSvcByClass[fCol.id]=fCol.items[idx].id;
      activeSvc=fCol.items[idx].id;
    }else{
      activeSvc="landing";
    }
    updateDockBubbleHighlights();
    syncThreadScroll();
  }

  function syncThreadScroll(){
    var sEl=$("#sServices");
    if(!sEl||!focusedClass){
      rotScrollP=0;
      return;
    }
    var maxSc=Math.max(1,sEl.scrollHeight-sEl.clientHeight);
    var p=clamp(sEl.scrollTop/maxSc,0,1);
    rotScrollP=p;
    var thr=$("#agThreadStage");
    if(thr)thr.style.setProperty("--thr-p",p.toFixed(4));

    /* Compute each sequential scene's smooth centeredness (--sp: 0..1, --sy: -1..1) & active bubble index */
    var vh=Math.max(300,sEl.clientHeight);
    var viewMid=sEl.scrollTop+vh*0.5;
    var secs=$$("[data-thread-idx]",sEl);
    var bestIdx=-1,bestDist=1e9;
    secs.forEach(function(sec){
      var idx=+sec.getAttribute("data-thread-idx");
      var mid=sec.offsetTop+sec.offsetHeight*0.5;
      var norm=(mid-viewMid)/Math.max(260,vh*0.85);
      var clampedN=clamp(norm,-1.25,1.25);
      var vis=clamp(1-Math.abs(clampedN)*0.85,0,1);
      sec.style.setProperty("--sy",clampedN.toFixed(3));
      sec.style.setProperty("--sp",vis.toFixed(3));
      var d=Math.abs(mid-viewMid);
      if(d<bestDist){bestDist=d;bestIdx=idx}
    });
    if(sEl.scrollTop<vh*0.32)bestIdx=-1;
    var prevIdx=activeThreadIdx;
    if(bestIdx!==activeThreadIdx){
      activeThreadIdx=bestIdx;
      var fCol=getCol(focusedClass);
      if(bestIdx>=0&&fCol.items[bestIdx]){
        activeSvcByClass[fCol.id]=fCol.items[bestIdx].id;
        activeSvc=fCol.items[bestIdx].id;
        var stR=(fCol.id==="tscm");
        var pnL=(bestIdx%2===0)?!stR:stR;
        syncSceneBackdrop(fCol.id,fCol.items[bestIdx].id,pnL,bestIdx>=prevIdx?1:-1);
      }else{
        activeSvc="landing";
        syncSceneBackdrop(null,null,false,-1);
        if(fCol&&fCol.items[0])warmSceneBg(fCol.items[0].id);
      }
      updateDockBubbleHighlights();
    }else if(bestIdx>=0&&agsbEl&&agsbEl.getAttribute("data-on")!=="1"){
      var fCol0=getCol(focusedClass),it0=fCol0&&fCol0.items[bestIdx];
      if(it0){
        var stR0=(fCol0.id==="tscm");
        syncSceneBackdrop(fCol0.id,it0.id,(bestIdx%2===0)?!stR0:stR0,1);
      }
    }
    if(agsbEl&&activeThreadIdx>=0){
      var actSec=sEl.querySelector('[data-thread-idx="'+activeThreadIdx+'"]');
      var syVal=actSec?parseFloat(actSec.style.getPropertyValue("--sy")||"0"):0;
      agsbEl.style.setProperty("--agsb-y",(clamp(syVal,-1,1)*-14).toFixed(2)+"px");
    }
    secs.forEach(function(sec){
      sec.classList.toggle("is-in-view",+sec.getAttribute("data-thread-idx")===activeThreadIdx);
    });
    var tz=$("#agTopReturnZone");
    var showTopRet=(activeThreadIdx>=0&&sEl.scrollTop>vh*0.35);
    if(tz){
      tz.classList.toggle("is-visible",showTopRet);
      tz.setAttribute("aria-hidden",showTopRet?"false":"true");
      if(!showTopRet)cancelTopReturnDwell();
    }
    if(typeof window.__syncEdgeQuads==="function")window.__syncEdgeQuads(Math.round(A.c.v),A.asc.v>.5);
    if(desk()&&Math.abs(A.c.v-10)<.5&&!agoraWalk.on)render();
  }

  function renderServicesHub(jumpToIdx){
    var host=$("#svcHubRoot"),sEl=$("#sServices");if(!host)return;
    var isCiv=(root.getAttribute("data-audience")==="civilian");
    if(sEl){
      sEl.classList.toggle("is-div-focused",!!focusedClass);
      sEl.setAttribute("data-thread",focusedClass||"grid");
    }
    rotFocusDepth=focusedClass?1:0;
    rotActiveBay=focusedClass||"df";
    if(!focusedClass){rotScrollP=0;activeThreadIdx=-1;cancelTopReturnDwell();syncSceneBackdrop(null,null,false,-1)}

    /* 3-Statue Shared Forum Rotunda — defer image src while hidden at boot so Home loads fast; hydrate immediately on approach! */
    var svcNear=(!desk()||Math.abs(A.c.v-10)<=1.5||!!focusedClass);
    var agoraCols=SH_COLS.map(function(col){
      var imgSrcAttr=svcNear?('src="'+col.statue+'" loading="eager"'):('data-lazy-src="'+col.statue+'"');
      return '<div class="ag3-col" data-cls-id="'+col.id+'" data-sh-open-div="'+col.id+'">'+
        '<div class="ag3-fig'+(col.statueCls?" "+col.statueCls:"")+'" data-sh-open-div="'+col.id+'">'+
          '<span class="ag3-halo" aria-hidden="true"></span>'+
          buildStatueWireframeSvg(col.id)+
          '<img '+imgSrcAttr+' alt="'+esc(col.statueAlt)+'" decoding="async">'+
        '</div>'+
        '<button type="button" class="ag3-col-btn" data-sh-open-div="'+col.id+'">'+
          '<div class="ag3-top">'+
            '<span class="ag3-ghost-emblem" aria-hidden="true">'+ic(col.forumIc||col.ic)+'</span>'+
            '<span class="ag3-kick">'+esc(col.title)+'</span>'+
            '<h3>'+esc(col.agoraHeadline)+'</h3>'+
            (col.agoraSub?'<p class="ag3-subtxt">'+esc(col.agoraSub)+'</p>':'')+
          '</div>'+
        '</button>'+
      '</div>';
    }).join("");

    /* Scrollable Motion-Connected Division Thread (Top Landing + N Sequential Service Scenes) */
    var threadHtml="";
    var fColRef=null;
    if(focusedClass){
      var fCol=getCol(focusedClass);
      fColRef=fCol;
      activeClass=fCol.id;
      var statueRight=false; /* Left-anchored statue facing right toward editorial copy (mirrors DF & TSCM layout direction) */
      var tot=fCol.items.length;
      var totStr=(tot<10?"0":"")+tot;
      var isTscmLanding=(fCol.id==="tscm");

      /* Grouped Editorial Ledger (Option D) selectable hairline service rows — zero Marble Dossier slabs */
      var divGroupsMap={
        df:[
          {label:"Devices & Storage Media",ids:["mobile","computer"]},
          {label:"Accounts, Traffic & Carrier Records",ids:["cloud","netdf","csli"]}
        ],
        express:[
          {label:"Independent Partner Coordination",ids:["records","field"]},
          {label:"Reserved Future Entry",ids:["process"]}
        ]
      };
      var renderTscmPentagon=function(){
        var coreIds=["veh","res","corp","wiretap","cyber"];
        var core=[];
        coreIds.forEach(function(gid){
          for(var ii=0;ii<fCol.items.length;ii++){
            if(fCol.items[ii].id===gid){core.push({it:fCol.items[ii],idx:ii});break}
          }
        });
        var cx=180,cy=168,R=118;
        var polyAt=function(ratios){
          return [0,1,2,3,4].map(function(i){
            var ang=(-90+i*72)*Math.PI/180;
            var rr=R*(typeof ratios==="number"?ratios:ratios[i]);
            return (cx+rr*Math.cos(ang)).toFixed(1)+","+(cy+rr*Math.sin(ang)).toFixed(1);
          }).join(" ");
        };
        var basePts=polyAt([0.74,0.74,0.74,0.74,0.74]);
        var spokes=[0,1,2,3,4].map(function(i){
          var ang=(-90+i*72)*Math.PI/180;
          var x2=(cx+R*Math.cos(ang)).toFixed(1),y2=(cy+R*Math.sin(ang)).toFixed(1);
          return '<line class="tp-spoke" data-tp-spoke="'+i+'" x1="'+cx+'" y1="'+cy+'" x2="'+x2+'" y2="'+y2+'"/>';
        }).join("");
        var dots=[0,1,2,3,4].map(function(i){
          var ang=(-90+i*72)*Math.PI/180;
          var x2=(cx+R*0.74*Math.cos(ang)).toFixed(1),y2=(cy+R*0.74*Math.sin(ang)).toFixed(1);
          return '<circle class="tp-dot" data-tp-dot="'+i+'" cx="'+x2+'" cy="'+y2+'" r="3.4"/>';
        }).join("");
        var nodesHtml=core.map(function(entry,vi){
          var it=entry.it,num="0"+(vi+1);
          var match=(curMatter==="all"||it.tags.indexOf(curMatter)>=0);
          return '<button type="button" class="tp-node is-v'+vi+(match?"":" is-dimmed")+'" data-thread-jump="'+entry.idx+'" data-tp-idx="'+vi+'" data-tp-short="'+esc(it.short||it.name)+'" data-tp-num="'+num+'" aria-label="'+num+' · '+esc(it.name)+' — '+esc(it.sub||"")+'">'+
            '<span class="tp-inlay ed-ic" aria-hidden="true">'+ic(it.ic)+'</span>'+
            '<span class="tp-meta">'+
              '<span class="tp-k">'+num+'</span>'+
              '<b class="tp-name">'+esc(it.name)+'</b>'+
              (it.sub?'<small class="tp-sub">'+esc(it.sub)+'</small>':'')+
            '</span>'+
          '</button>';
        }).join("");
        return '<div class="tscm-pent-block" id="tscmPentBlock" data-hover-idx="-1">'+
          '<div class="tscm-pent-hd"><span>Five Core Sectors</span><i>select any point to inspect</i></div>'+
          '<div class="tscm-pent-stage" role="group" aria-label="Five core Technical Surveillance Countermeasures sectors">'+
            '<svg class="tscm-pent-svg" viewBox="0 0 360 324" aria-hidden="true">'+
              '<polygon class="tp-ring is-outer" points="'+polyAt(1)+'"/>'+
              '<polygon class="tp-ring" points="'+polyAt(0.75)+'"/>'+
              '<polygon class="tp-ring" points="'+polyAt(0.50)+'"/>'+
              '<polygon class="tp-ring is-inner" points="'+polyAt(0.25)+'"/>'+
              spokes+
              '<polygon class="tp-fill" id="tscmPentPoly" data-base="'+basePts+'" points="'+basePts+'"/>'+
              dots+
              '<circle class="tp-core" cx="'+cx+'" cy="'+cy+'" r="2.8"/>'+
            '</svg>'+
            '<div class="tscm-pent-center" id="tscmPentCenter" aria-hidden="true">'+
              '<span class="tpc-num">05</span>'+
              '<span class="tpc-lbl">Core Sectors</span>'+
              '<span class="tpc-hint">Select any point</span>'+
            '</div>'+
            nodesHtml+
          '</div>'+
        '</div>';
      };
      var renderMarbleRow=function(){
        var list=fCol.items;
        var tiles=list.map(function(it,idx){
          var match=(curMatter==="all"||it.tags.indexOf(curMatter)>=0);
          var subLine=it.sub||(it.reserved?(it.id==="process"?"Reserved placeholder":"Pending review"):"");
          return '<button type="button" class="div-mcard'+(match?"":" is-dimmed")+(it.reserved?" is-reserved":"")+'" data-thread-jump="'+idx+'">'+
            '<span class="dmc-ic" aria-hidden="true">'+ic(it.ic)+'</span>'+
            '<b class="dmc-t">'+esc(it.short||it.name)+'</b>'+
            (subLine?'<small class="dmc-s">'+esc(subLine)+'</small>':'')+
          '</button>';
        }).join("");
        return '<div class="div-mrow-block">'+
          '<div class="div-mrow-hd"><span>What You Can Scope</span><i>'+list.length+(list.length===1?' discipline':' disciplines')+'</i></div>'+
          '<div class="div-mrow" data-cnt="'+list.length+'" role="group" aria-label="'+esc(fCol.title)+' services">'+tiles+'</div>'+
        '</div>';
      };
      var groupedHtml=isTscmLanding?renderTscmPentagon():renderMarbleRow();

      var landingStatue='<div class="ag-f-statue'+(fCol.statueCls?" "+fCol.statueCls:"")+'" data-cls="'+fCol.id+'" aria-hidden="true">'+
        '<span class="ag3-halo is-focus" aria-hidden="true"></span>'+
        '<div class="ag-f-ghost is-corner-mark">'+ic(fCol.ic)+'</div>'+
        buildStatueWireframeSvg(fCol.id)+
        '<img src="'+fCol.statue+'" alt="">'+
      '</div>';
      var tscmIntro=isCiv
        ?"Physical and electronic counter-surveillance across five core sectors — Vehicle, Residential, Corporate, Wiretap / Line Inspection, and Cyber &amp; Network — combining broadband RF spectrum baselining, NLJD, thermal, and optical inspection. Led in the field with Phillip Jones (REI counter-surveillance training; exact title and license numbers pending final launch publication)."
        :"Dedicated physical and electronic counter-surveillance across five core sectors — Vehicle, Residential, Corporate, Wiretap / Line Inspection, and Cyber &amp; Network — combining broadband RF spectrum analysis, NLJD, thermal imaging, optical lens checks, line testing, and local network screening. Field leadership includes Phillip Jones (REI training; exact Atlas title, license numbers &amp; entity disclosures pending final launch verification).";
      var divKickMap={
        tscm:"Counter-Surveillance · Core Division",
        df:"Digital Forensics · Core Division",
        express:"Express Legal · Partner Coordination"
      };
      var divTitleMap={
        tscm:"Technical Surveillance Countermeasures",
        df:fCol.title,
        express:fCol.title
      };
      var divSubMap={
        tscm:"Counter-Surveillance · Technical Surveillance Countermeasures Division",
        df:"Digital Evidence · Acquisition, Analysis &amp; Testimony",
        express:"Coordinated Investigative &amp; Legal Support Partners"
      };
      var divCavMap={
        tscm:"No inspection guarantees detection of every device. Reports state scope, method, and documented observations.",
        df:fCol.foot,
        express:fCol.foot
      };
      var landingCopy='<div class="ag-tl-copy ag-tl-panel is-editorial-ledger is-div-ref-hero'+(isTscmLanding?' is-tscm-pent-hero':'')+'" data-cls="'+fCol.id+'" role="region" aria-label="'+esc(divTitleMap[fCol.id]||fCol.title)+' overview and services">'+
        '<div class="ag-tl-slab-hd">'+
          '<div class="ag-tl-slab-top">'+
            '<span class="ag-tl-kick">'+esc(divKickMap[fCol.id]||fCol.partner)+'</span>'+
          '</div>'+
          '<h2 id="shTitle">'+esc(divTitleMap[fCol.id]||fCol.title)+'</h2>'+
          '<div class="div-sub-rule"><i aria-hidden="true"></i><span>'+(divSubMap[fCol.id]||esc(fCol.partner))+'</span></div>'+
          '<p class="ag-tl-desc">'+(isTscmLanding?tscmIntro:(isCiv?fCol.descCiv:fCol.descCounsel))+'</p>'+
        '</div>'+
        '<div class="ag-tl-slab-body">'+
          groupedHtml+
          '<p class="ed-caveat is-blue-bar">'+esc(divCavMap[fCol.id]||fCol.foot)+'</p>'+
        '</div>'+
      '</div>';

      var landingSec='<section class="ag-thr-hero is-div-ref-layout'+(isTscmLanding?' is-tscm-landing':'')+' is-in-view" data-thread-idx="-1" aria-label="'+esc(divTitleMap[fCol.id]||fCol.title)+' landing">'+
        landingStatue+landingCopy+
      '</section>';

      /* Sequential scrollable service items connected by animated light-filament bridges */
      var seqSecs=fCol.items.map(function(it,idx){
        var numStr=(idx<9?"0":"")+(idx+1);
        var match=(curMatter==="all"||it.tags.indexOf(curMatter)>=0);
        var mtags=it.tags.map(function(t){return '<span class="sh-sl-pill">'+(t==="criminal"?"Criminal Defense":"Civil &amp; Family")+'</span>'}).join("");
        var subFeatHtml=it.subFeat
          ?'<div class="sh-sub-feat">'+ic(it.subFeat.ic)+'<div><b>'+esc(it.subFeat.title)+'</b><small>'+esc(isCiv?it.subFeat.civ:it.subFeat.c)+'</small></div></div>'
          :"";
        var chipsHtml=it.chips
          ?'<div class="sh-media-chips" aria-label="Supported platforms and drive formats">'+it.chips.map(function(ch){return '<span>'+esc(ch)+'</span>'}).join("")+'</div>'
          :"";
        /* Keep the 5 bespoke asymmetric half-frame TSCM loop scenes aligned to their painted open side (veh open LEFT -> pane RIGHT, res open RIGHT -> pane LEFT, alternating) */
        var isPaneLeft=(fCol.id==="tscm")?(idx%2===1):((idx%2===0)?!statueRight:statueRight);
        var hasRichBg=!!(SVC_SCENE_BG[it.id]&&SVC_SCENE_BG[it.id].rich);
        var ghostCol='<div class="ag-sc-visual'+(hasRichBg?' has-rich-bg':'')+'">'+
          (hasRichBg?'':'<div class="sh-ghost-ic" aria-hidden="true">'+ic(it.ic)+'</div>')+
          '<div class="ag-sc-head">'+
            '<span class="ag-sc-num"><i>'+numStr+'</i> / '+totStr+' · '+esc(fCol.shortLbl)+(it.reserved?(it.id==="process"?' · Reserved':' · Placeholder'):'')+'</span>'+
            '<h3>'+esc(it.name)+'</h3>'+
            '<div class="sh-sl-meta"><span>'+esc(it.partner)+'</span>'+mtags+'</div>'+
            '<p class="ag-sc-lead">'+(isCiv?it.leadCiv:it.leadC)+'</p>'+
            subFeatHtml+chipsHtml+
          '</div>'+
        '</div>';
        var panelCol=buildServicePanelTabsHtml(fCol,it,isCiv,idx);
        var nextBtn=(idx<tot-1)
          ?'<button type="button" class="ag-sc-next" data-thread-jump="'+(idx+1)+'">Next · '+esc(fCol.items[idx+1].short)+' ↓</button>'
          :'<button type="button" class="ag-sc-next is-top" data-sh-back-rotunda>← Return to Divisions</button>';
        var bridge='<div class="ag-scene-gap" aria-hidden="true"></div>';
        return bridge+
          '<article class="ag-thr-scene'+(isPaneLeft?' is-pane-left':'')+(hasRichBg?' has-rich-bg':'')+(match?'':' is-dimmed')+(it.reserved?' is-reserved':'')+'" data-thread-idx="'+idx+'" data-thread-svc="'+it.id+'" aria-label="'+esc(it.name)+'">'+
            '<div class="ag-sc-grid">'+(isPaneLeft?(panelCol+ghostCol):(ghostCol+panelCol))+'</div>'+
            '<div class="ag-sc-rail-next">'+nextBtn+'</div>'+
          '</article>';
      }).join("");

      var loopExitHtml=
        '<div class="ag-loop-exit" id="agLoopExit" role="region" aria-label="End of '+esc(fCol.title)+' loop">'+
          '<span class="ale-k">End of '+esc(getServicesDockLabel())+'</span>'+
          '<p class="ale-title">Keep scrolling down to return to Divisions</p>'+
          '<span class="ale-bar" aria-hidden="true"><i id="aleBarFill"></i></span>'+
          '<div class="ale-acts">'+
            '<button type="button" class="ale-btn is-pri" data-sh-back-rotunda>← Return to Divisions</button>'+
            '<button type="button" class="ale-btn" data-thread-jump="-1">↑ Back to '+esc(fCol.shortLbl)+' Top</button>'+
          '</div>'+
        '</div>';

      threadHtml=
        '<div class="ag-thr-track" id="agThreadStage" data-cls="'+fCol.id+'" style="--thr-p:0">'+landingSec+seqSecs+loopExitHtml+'</div>';
    }

    var retLbl=fColRef?("Back to "+fColRef.shortLbl+" Landing"):"Back to Division Landing";
    var hudMarkup=
      '<div class="ag-hud-sticky">'+
        '<div class="rot-back-vig" aria-hidden="true"></div>'+
        '<button type="button" class="rot-back-cue is-single" id="rotBackCue" data-sh-back-rotunda aria-label="Back to Divisions">'+
          '<i aria-hidden="true">←</i><span>Divisions</span>'+
        '</button>'+
        '<button type="button" class="ag-top-return" id="agTopReturnZone" data-thread-jump="-1" aria-hidden="true" aria-label="'+esc(retLbl)+'">'+
          '<span class="atr-inner"><i aria-hidden="true">↑</i><span>'+esc(retLbl)+'</span></span>'+
          '<span class="atr-bar" aria-hidden="true"><i></i></span>'+
        '</button>'+
      '</div>';
    if(focusedClass){threadHtml=hudMarkup+threadHtml}
    host.innerHTML=
      (focusedClass?'':'<h2 id="shTitle" class="sr-only">Explore Solutions — Three Divisions</h2>'+hudMarkup)+
      '<div class="ag-grid-scene" id="ag3Stage" aria-label="Three divisions of Atlas Forensics">'+agoraCols+'</div>'+
      '<div class="ag-thread-shell" id="agFocusStage">'+threadHtml+'</div>';

    /* Bind mouse-over dwell return at top of TSCM / Express / DF threads */
    var tz=$("#agTopReturnZone");
    if(tz){
      tz.addEventListener("pointerenter",function(){
        if(!focusedClass||activeThreadIdx<0||Date.now()<topRetCooldown)return;
        if(!tz.classList.contains("is-visible"))return;
        cancelTopReturnDwell();
        tz.classList.add("is-dwelling");
        topRetTimer=setTimeout(function(){
          topRetTimer=0;
          if(focusedClass&&activeThreadIdx>=0)scrollToThreadIdx(-1,false);
        },520);
      });
      tz.addEventListener("pointerleave",cancelTopReturnDwell);
    }

    activeThreadIdx=(focusedClass&&typeof jumpToIdx==="number"&&jumpToIdx>=0)?jumpToIdx:-1;
    renderDockBubbles();
    wireStatuePreloaders(host,!!focusedClass&&!(typeof jumpToIdx==="number"&&jumpToIdx>=0));
    if(focusedClass&&typeof jumpToIdx==="number"&&jumpToIdx>=0){
      activeThreadIdx=jumpToIdx;
      requestAnimationFrame(function(){scrollToThreadIdx(jumpToIdx,false)});
    }else if(focusedClass){
      activeThreadIdx=-1;
      if(sEl)sEl.scrollTop=0;
      requestAnimationFrame(syncThreadScroll);
    }
    if(desk()&&Math.abs(A.c.v-10)<1.0)render();
    if(typeof syncDockLocNodes==="function")syncDockLocNodes();
    if(typeof window.__syncEdgeQuads==="function")window.__syncEdgeQuads(Math.round(A.c.v),A.asc.v>.5);
  }

  function swapFocusedService(svcId){
    if(!focusedClass)return;
    var fCol=getCol(focusedClass);
    var idx=-1;
    fCol.items.forEach(function(x,i){if(x.id===svcId)idx=i});
    if(idx<0)return;
    scrollToThreadIdx(idx,false);
  }

  /* Bind continuous scroll-linked motion graphics & bottom-of-loop exit back to Divisions on #sServices */
  var sSvcScrollEl=$("#sServices"),svcTouchY=null;
  if(sSvcScrollEl){
    sSvcScrollEl.addEventListener("scroll",function(){
      if(!focusedClass)return;
      if(sSvcScrollEl.scrollTop+sSvcScrollEl.clientHeight<sSvcScrollEl.scrollHeight-28&&loopExitAcc>0){
        loopExitAcc=0;setLoopExitProgress(0);
      }
      if(thrScrollRaf)return;
      thrScrollRaf=requestAnimationFrame(function(){thrScrollRaf=0;syncThreadScroll()});
    },{passive:true});
    function feedLoopExitDelta(dy){
      if(!focusedClass||Date.now()<divLoopExitCooldown)return false;
      var atBottom=(sSvcScrollEl.scrollTop+sSvcScrollEl.clientHeight>=sSvcScrollEl.scrollHeight-10);
      if(!atBottom||dy<=0){
        if(dy<0&&loopExitAcc>0){loopExitAcc=0;setLoopExitProgress(0)}
        return false;
      }
      loopExitAcc+=clamp(dy,18,125);
      setLoopExitProgress(loopExitAcc/165);
      clearTimeout(loopExitDecayT);
      if(loopExitAcc>=165){
        exitDivisionToDivisions();
      }else{
        loopExitDecayT=setTimeout(function(){loopExitAcc=0;setLoopExitProgress(0)},680);
      }
      return true;
    }
    sSvcScrollEl.addEventListener("wheel",function(e){
      if(Date.now()<divLoopExitCooldown){e.preventDefault();e.stopPropagation();return}
      if(!focusedClass||Math.round(A.c.v)!==10)return;
      if(feedLoopExitDelta(e.deltaY)){e.preventDefault();e.stopPropagation()}
    },{passive:false});
    sSvcScrollEl.addEventListener("touchstart",function(e){
      svcTouchY=(e.touches&&e.touches[0])?e.touches[0].clientY:null;
    },{passive:true});
    sSvcScrollEl.addEventListener("touchmove",function(e){
      if(svcTouchY===null||!focusedClass||!e.touches||!e.touches[0])return;
      var ny=e.touches[0].clientY,dy=svcTouchY-ny;
      svcTouchY=ny;
      if(dy>6)feedLoopExitDelta(dy*1.8);
    },{passive:true});
  }

  /* Organic statue illumination strictly on the 3-statue Rotunda — debounced mouse-leave prevents seam flicker! */
  var agLitClearT=0;
  doc.addEventListener("pointerover",function(e){
    var col=e.target.closest&&e.target.closest("#ag3Stage .ag3-col");
    var stg=$("#ag3Stage");
    if(stg&&col){
      if(agLitClearT){clearTimeout(agLitClearT);agLitClearT=0}
      var nextLit=col.getAttribute("data-cls-id");
      if(stg.getAttribute("data-lit")!==nextLit)stg.setAttribute("data-lit",nextLit);
      if(typeof window.__syncAgoraBubLit==="function")window.__syncAgoraBubLit(nextLit);
    }
  });
  doc.addEventListener("pointerout",function(e){
    var stg=$("#ag3Stage");if(!stg)return;
    if(e.target.closest&&e.target.closest("#ag3Stage")&&(!e.relatedTarget||!stg.contains(e.relatedTarget))){
      if(agLitClearT)clearTimeout(agLitClearT);
      agLitClearT=setTimeout(function(){agLitClearT=0;var s=$("#ag3Stage");if(s)s.removeAttribute("data-lit");if(typeof window.__syncAgoraBubLit==="function")window.__syncAgoraBubLit(null)},75);
    }
  });

  /* ── v43 · Context-Aware Bottom Location Bubbles (#dockPageNodes) ──
     Represents locations ON the active page instead of mirroring the top marble ribbon. */
  var DPN_IC={
    df:'<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
    tscm:'<path d="M16.2 7.8a6 6 0 0 1 0 8.5M19.1 4.9a10 10 0 0 1 0 14.1M4.9 19.1a10 10 0 0 1 0-14.1M7.8 16.2a6 6 0 0 1 0-8.5"/><circle cx="12" cy="12" r="2"/>',
    express:'<path d="M12 3v18M5 7h14M8 21h8M5 7l-2.5 5.5a2.7 2.7 0 0 0 5 0L5 7zM19 7l-2.5 5.5a2.7 2.7 0 0 0 5 0L19 7z"/>',
    shield:'<path d="M12 3l8 4v6c0 5-3.4 7.7-8 9-4.6-1.3-8-4-8-9V7l8-4z"/><path d="M9 12l2 2 4-4"/>',
    compare:'<path d="M12 4v16M4 7h5M4 12h5M4 17h5M15 7h5M15 12h5M15 17h5"/>',
    doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
    lock:'<rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1.3"/>',
    eye:'<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
    pillars:'<path d="M4 7h16M6 10v9M10 10v9M14 10v9M18 10v9M3 20h18M12 3 4 7h16Z"/>',
    busts:'<circle cx="12" cy="8" r="3"/><circle cx="5.5" cy="9.5" r="2.2"/><circle cx="18.5" cy="9.5" r="2.2"/><path d="M7.5 19a4.5 4.5 0 0 1 9 0M2.5 19a3.2 3.2 0 0 1 4.5-2.9M21.5 19a3.2 3.2 0 0 0-4.5-2.9"/>',
    car:'<path d="M5 11l2-5h10l2 5M3 11h18v6H3v-6z"/><circle cx="7.5" cy="14" r="1.2"/><circle cx="16.5" cy="14" r="1.2"/><path d="M5 17v2M19 17v2"/>',
    home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z"/>',
    bldg:'<path d="M4 21V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v16M2 21h20M9 8h1M14 8h1M9 12h1M14 12h1M10 21v-4h4v4"/>',
    partners:'<circle cx="9" cy="12" r="4.2"/><circle cx="15" cy="12" r="4.2"/>',
    coin:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/>',
    peak:'<path d="M3 19l6-11 4 6 3-4 5 9H3z"/>'
  };
  var dpnSig="",dpnWhyBand="hero",dpnWhyRaf=0,dpnAdvBand="argus",dpnAdvRaf=0;
  function whyRelTop(s6,el){
    return Math.max(0,Math.round(s6.scrollTop+el.getBoundingClientRect().top-s6.getBoundingClientRect().top));
  }
  function getWhyActiveBand(){
    var s6=$("#s6");if(!s6)return "hero";
    var defs=[
      {id:"hero",el:$(".why-hero-zone",s6)},
      {id:"armory",el:$("#whyArmoryBand",s6)},
      {id:"samples",el:$("#aaLibraryZone",s6)},
      {id:"sections",el:$(".why-hub-grid",s6)}
    ];
    if(s6.scrollTop<80)return "hero";
    var mid=s6.scrollTop+s6.clientHeight*0.36,best="hero",bestD=1e9;
    for(var i=0;i<defs.length;i++){
      if(!defs[i].el)continue;
      var top=whyRelTop(s6,defs[i].el),d=Math.abs((top+Math.min(defs[i].el.offsetHeight*0.25,140))-mid);
      if(d<bestD){bestD=d;best=defs[i].id}
    }
    return best;
  }
  function buildDockLocSpec(k,up,isAbout,whyChild){
    if(k===10){
      if(focusedClass)return null; /* Division thread uses #dockSvcBubbles for its service scenes */
      var litStg=$("#ag3Stage"),litId=litStg?litStg.getAttribute("data-lit"):null;
      return {
        key:"agora",
        label:"Service divisions",
        items:[
          {id:"df",lbl:"Digital Forensics",ic:"df",tone:"df",active:litId==="df",attrs:'data-sh-open-div="df" data-dpn-ag="df"'},
          {id:"tscm",lbl:"TSCM",ic:"tscm",tone:"tscm",active:litId==="tscm",attrs:'data-sh-open-div="tscm" data-dpn-ag="tscm"'},
          {id:"express",lbl:"Express Legal Services",ic:"express",tone:"express",active:litId==="express",attrs:'data-sh-open-div="express" data-dpn-ag="express"'}
        ]
      };
    }
    if(k===0&&(isAbout||up)){
      return {
        key:"about",
        label:"About Us sections",
        items:[
          {id:"pillars",lbl:"What We Stand For",ic:"pillars",active:!up,attrs:'data-about-view="pillars"'},
          {id:"frieze",lbl:"Founders\u2019 Frieze",ic:"busts",active:!!up,attrs:'data-about-view="frieze"'}
        ]
      };
    }
    if(k===6){
      var bId=dpnWhyBand||getWhyActiveBand();
      return {
        key:"why-bands",
        label:"Why Atlas sections on this page",
        items:[
          {id:"hero",lbl:"Atlas Operating Procedures",ic:"shield",active:bId==="hero",attrs:'data-dpn-why=".why-hero-zone"'},
          {id:"armory",lbl:"Equipment & Armory",ic:"tscm",active:bId==="armory",attrs:'data-dpn-why="#whyArmoryBand"'},
          {id:"samples",lbl:"Redacted Samples",ic:"doc",active:bId==="samples",attrs:'data-dpn-why="#aaLibraryZone"'},
          {id:"sections",lbl:"Atlas Advantage",ic:"eye",active:bId==="sections",attrs:'data-dpn-why=".why-hub-grid"'}
        ]
      };
    }
    if(k===12){
      var advBand=dpnAdvBand||"argus";
      return {
        key:"why-advantage",
        label:"Atlas Advantage components",
        items:[
          {id:"sop",lbl:"Atlas Operating Procedures",ic:"shield",active:false,attrs:'data-go="why"'},
          {id:"argus",lbl:"ARGUS Case Management Portal",ic:"eye",active:advBand==="argus",attrs:'data-dpn-adv="argus"'},
          {id:"themis",lbl:"Themis Chain of Custody",ic:"lock",active:advBand==="themis",attrs:'data-dpn-adv="themis"'},
          {id:"readiness",lbl:"Research, Training & Peer Review",ic:"compare",active:advBand==="readiness",attrs:'data-dpn-adv="readiness"'}
        ]
      };
    }
    if(k===15){
      var wc=whyChild||"evidence";
      return {
        key:"why-sub",
        label:"Why Atlas sub-pages",
        items:[
          {id:"methodology",lbl:"Methodology",ic:"clock",active:wc==="methodology",attrs:'data-go="why-methodology"'},
          {id:"evidence",lbl:"Evidence Handling",ic:"lock",active:wc==="evidence",attrs:'data-go="why-evidence"'},
          {id:"reporting",lbl:"Reports & Exhibits",ic:"doc",active:wc==="reporting",attrs:'data-go="why-reports"'},
          {id:"portal",lbl:"ARGUS Portal",ic:"eye",active:false,attrs:'data-go="why-portal"'}
        ]
      };
    }
    if(k===8){
      var cm=typeof curMode==="string"?curMode:"vehicle";
      return {
        key:"tscm-modes",
        label:"TSCM inspection scenes",
        items:[
          {id:"vehicle",lbl:"Vehicle TSCM",ic:"car",tone:"tscm",active:cm==="vehicle",attrs:'data-tmode-jump="vehicle"'},
          {id:"residence",lbl:"Residential TSCM",ic:"home",tone:"tscm",active:cm==="residence",attrs:'data-tmode-jump="residence"'},
          {id:"room",lbl:"Corporate TSCM",ic:"bldg",tone:"tscm",active:cm==="room",attrs:'data-tmode-jump="room"'},
          {id:"armory",lbl:"Equipment & Capabilities",ic:"tscm",tone:"tscm",active:cm==="armory",attrs:'data-tmode-jump="armory"'}
        ]
      };
    }
    if(k===9){
      var stg=s8El?s8El.getAttribute("data-stage"):"weigh";
      if(stg==="weigh"){
        var jsL=justiceStageEl?justiceStageEl.getAttribute("data-js-lit"):null;
        var qSt=justiceStageEl?justiceStageEl.getAttribute("data-qstep"):"1";
        if(qSt==="3"){
          return {
            key:"counsel-weigh-3",
            label:"Sequential intake step 3",
            items:[
              {id:"back-case",lbl:"Change Case Type",ic:"express",active:false,attrs:'data-dpn-reset-matter="1"'},
              {id:"back-fund",lbl:"Change Funding Type",ic:"pillars",active:false,attrs:'data-dpn-back-funding="1"'},
              {id:"needs",lbl:"Attorney & Needs",ic:"doc",tone:briefState.track==="retained"?"tscm":"df",active:true,attrs:'aria-disabled="true"'}
            ]
          };
        }
        if(qSt==="2"){
          return {
            key:"counsel-weigh-2",
            label:"Funding type options",
            items:[
              {id:"back",lbl:"Change Case Type",ic:"express",active:false,attrs:'data-dpn-reset-matter="1"'},
              {id:"retained",lbl:"Privately Retained",ic:"doc",tone:"tscm",active:jsL==="left"||briefState.track==="retained",attrs:'data-dpn-track="retained"'},
              {id:"appointed",lbl:"Court-Appointed",ic:"pillars",tone:"df",active:jsL==="right"||briefState.track==="appointed",attrs:'data-dpn-track="appointed"'}
            ]
          };
        }
        return {
          key:"counsel-weigh",
          label:"Case type wings",
          items:[
            {id:"civil",lbl:"Civil Case",ic:"doc",tone:"tscm",active:jsL==="left"||briefState.matter==="civil",attrs:'data-dpn-matter="civil"'},
            {id:"criminal",lbl:"Criminal Defense",ic:"pillars",tone:"df",active:jsL==="right"||briefState.matter==="criminal",attrs:'data-dpn-matter="criminal"'}
          ]
        };
      }
      var bi=typeof curBundleIdx==="number"?curBundleIdx:0;
      var grpId=bi<=2?"g1":(bi<=5?"g2":"g3");
      return {
        key:"counsel-work",
        label:"Attorney packet groups",
        items:[
          {id:"weigh",lbl:"Weigh the Matter",ic:"express",active:false,attrs:'data-dpn-weigh="1"'},
          {id:"g1",lbl:"Appointment & Engagement",ic:"pillars",active:grpId==="g1",attrs:'data-dpn-bundle="0"'},
          {id:"g2",lbl:"Evidence & Testimony",ic:"lock",active:grpId==="g2",attrs:'data-dpn-bundle="3"'},
          {id:"g3",lbl:"Targeted Draft",ic:"doc",active:grpId==="g3",attrs:'data-dpn-bundle="6"'}
        ]
      };
    }
    if(k===11||k===13||k===14){
      return {
        key:"partners-cluster",
        label:"Partners and community pages",
        items:[
          {id:"partners",lbl:"Strategic Partners",ic:"partners",active:k===11,attrs:'data-go="partners"'},
          {id:"coin",lbl:"Atlas Coin",ic:"coin",active:k===13,attrs:'data-go="coin"'},
          {id:"olympus",lbl:"Mount Olympus",ic:"peak",active:k===14,attrs:'data-go="olympus"'}
        ]
      };
    }
    return null; /* Home & single-screen stops stay clean without duplicating the top ribbon */
  }
  function getServicesDockLabel(){
    if(!focusedClass)return "Divisions";
    return focusedClass==="df"?"Digital Forensics Services":(focusedClass==="tscm"?"TSCM Services":"Express Legal Services");
  }
  window.__getServicesDockLabel=getServicesDockLabel;
  function syncDockLocNodes(kArg,upArg,abArg,wcArg){
    var host=$("#dockPageNodes");if(!host)return;
    var k=(typeof kArg==="number")?kArg:(desk()?Math.round(A.c.v):curStopMobile);
    var up=(typeof upArg==="boolean")?upArg:(A.asc.v>.5);
    var dLoc=$("#dockLocName");
    if(dLoc&&k===10&&!up){dLoc.textContent=getServicesDockLabel()}
    var isAb=(typeof abArg==="boolean")?abArg:(k===0&&!up&&body.classList.contains("in-about-tenets"));
    var wc=wcArg||(root.getAttribute("data-v-why-proof")||"evidence");
    var spec=buildDockLocSpec(k,up,isAb,wc);
    if(!spec||!spec.items.length){
      host.hidden=true;
      host.removeAttribute("data-loc-key");
      dpnSig="";
      return;
    }
    host.hidden=false;
    host.setAttribute("aria-label",spec.label);
    host.setAttribute("data-loc-key",spec.key);
    var sig=spec.key+":"+spec.items.map(function(x){return x.id}).join(",");
    var track=$(".dpn-track",host);
    if(sig!==dpnSig&&track){
      dpnSig=sig;
      track.innerHTML='<span class="dpn-line" aria-hidden="true"></span>'+spec.items.map(function(it){
        return '<button type="button" class="dpn-btn'+(it.active?" is-active":"")+'" data-dpn-id="'+it.id+'"'+(it.tone?' data-tone="'+it.tone+'"':'')+' '+it.attrs+' aria-label="'+esc(it.lbl)+'" aria-current="'+(it.active?"location":"false")+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+(DPN_IC[it.ic]||DPN_IC.grid)+'</svg><span class="dsb-tip">'+esc(it.lbl)+'</span></button>';
      }).join("");
    }else{
      spec.items.forEach(function(it){
        var b=host.querySelector('[data-dpn-id="'+it.id+'"]');
        if(!b)return;
        b.classList.toggle("is-active",!!it.active);
        b.setAttribute("aria-current",it.active?"location":"false");
      });
    }
  }
  window.__syncDockLocNodes=syncDockLocNodes;
  window.__syncAgoraBubLit=function(clsId){
    var host=$("#dockPageNodes");
    if(!host||host.getAttribute("data-loc-key")!=="agora")return;
    $$(".dpn-btn",host).forEach(function(b){
      var on=!!clsId&&b.getAttribute("data-dpn-ag")===clsId;
      b.classList.toggle("is-active",on);
      b.setAttribute("aria-current",on?"location":"false");
    });
  };
  window.__syncCounselBubLit=function(side){
    var host=$("#dockPageNodes");
    if(!host)return;
    var lk=host.getAttribute("data-loc-key");
    if(lk==="counsel-weigh"){
      var mId=side==="left"?"civil":(side==="right"?"criminal":(briefState.matter||null));
      $$(".dpn-btn",host).forEach(function(b){
        var on=!!mId&&b.getAttribute("data-dpn-matter")===mId;
        b.classList.toggle("is-active",on);
        b.setAttribute("aria-current",on?"location":"false");
      });
    }else if(lk==="counsel-weigh-2"){
      var tId=side==="left"?"retained":(side==="right"?"appointed":(briefState.track||null));
      $$(".dpn-btn",host).forEach(function(b){
        var on=!!tId&&b.getAttribute("data-dpn-track")===tId;
        b.classList.toggle("is-active",on);
        b.setAttribute("aria-current",on?"location":"false");
      });
    }
  };
  var dpnHost=$("#dockPageNodes");
  if(dpnHost){
    dpnHost.addEventListener("pointerover",function(e){
      var ag=e.target.closest&&e.target.closest("[data-dpn-ag]");
      if(ag){
        var id=ag.getAttribute("data-dpn-ag"),stg=$("#ag3Stage");
        if(agLitClearT){clearTimeout(agLitClearT);agLitClearT=0}
        if(stg)stg.setAttribute("data-lit",id);
        window.__syncAgoraBubLit(id);
        return;
      }
      var cm=e.target.closest&&e.target.closest("[data-dpn-matter]");
      if(cm&&justiceStageEl){
        var msd=cm.getAttribute("data-dpn-matter")==="civil"?"left":"right";
        justiceStageEl.setAttribute("data-js-lit",msd);
        window.__syncCounselBubLit(msd);
        return;
      }
      var ct=e.target.closest&&e.target.closest("[data-dpn-track]");
      if(ct&&justiceStageEl){
        var sd=ct.getAttribute("data-dpn-track")==="retained"?"left":"right";
        justiceStageEl.setAttribute("data-js-lit",sd);
        window.__syncCounselBubLit(sd);
      }
    });
    dpnHost.addEventListener("pointerout",function(e){
      if(e.relatedTarget&&dpnHost.contains(e.relatedTarget))return;
      var lk=dpnHost.getAttribute("data-loc-key");
      if(lk==="agora"){
        var stg=$("#ag3Stage");if(stg)stg.removeAttribute("data-lit");
        window.__syncAgoraBubLit(null);
      }else if(lk==="counsel-weigh"&&justiceStageEl){
        justiceStageEl.removeAttribute("data-js-lit");
        window.__syncCounselBubLit(null);
      }else if(lk==="counsel-weigh-2"&&justiceStageEl){
        var ms=briefState.matter==="civil"?"left":(briefState.matter==="criminal"?"right":null);
        if(ms)justiceStageEl.setAttribute("data-js-lit",ms);
        else justiceStageEl.removeAttribute("data-js-lit");
        window.__syncCounselBubLit(null);
      }
    });
    dpnHost.addEventListener("click",function(e){
      var wb=e.target.closest&&e.target.closest("[data-dpn-why]");
      if(wb){
        var sel=wb.getAttribute("data-dpn-why"),s6=$("#s6"),t=s6?s6.querySelector(sel):null;
        if(s6&&t){
          var destY=(sel===".why-hero-zone")?0:Math.max(0,whyRelTop(s6,t)-ENT-18);
          s6.scrollTo({top:destY,behavior:reduced()?"auto":"smooth"});
          dpnWhyBand=wb.getAttribute("data-dpn-id")||getWhyActiveBand();
          syncDockLocNodes();
        }
        return;
      }
      var cmc=e.target.closest&&e.target.closest("[data-dpn-matter]");
      if(cmc){var mpan=$('#justiceStage [data-js-matter="'+cmc.getAttribute("data-dpn-matter")+'"]');if(mpan)mpan.click();return}
      if(e.target.closest&&e.target.closest("[data-dpn-reset-matter]")){if(typeof resetJsToStep1==="function")resetJsToStep1();return}
      if(e.target.closest&&e.target.closest("[data-dpn-back-funding]")){var bf=$('#jsFollowup [data-js-back-funding]');if(bf)bf.click();return}
      var ct=e.target.closest&&e.target.closest("[data-dpn-track]");
      if(ct){var pan=$('#justiceStage [data-js-track="'+ct.getAttribute("data-dpn-track")+'"]');if(pan)pan.click();return}
      if(e.target.closest&&e.target.closest("[data-dpn-skip]")){var sk=$("#jsSkip");if(sk)sk.click();return}
      if(e.target.closest&&e.target.closest("[data-dpn-weigh]")){setCounselStage("weigh");return}
      var gb=e.target.closest&&e.target.closest("[data-dpn-bundle]");
      if(gb){showBundle(+gb.getAttribute("data-dpn-bundle"));return}
      var abn=e.target.closest&&e.target.closest("[data-dpn-adv]");
      if(abn){
        var which=abn.getAttribute("data-dpn-adv"),sa=$("#sArgus"),th=$("#agThemisComp"),rd=$("#agReadinessComp");
        if(sa){
          var tEl=(which==="readiness"&&rd)?rd:((which==="themis"&&th)?th:null);
          var yDest=tEl?Math.max(0,whyRelTop(sa,tEl)-ENT-18):0;
          sa.scrollTo({top:yDest,behavior:reduced()?"auto":"smooth"});
          dpnAdvBand=which;syncDockLocNodes();
        }
        return;
      }
    });
  }
  var sArgScrollEl=$("#sArgus");
  if(sArgScrollEl){
    sArgScrollEl.addEventListener("scroll",function(){
      if(dpnAdvRaf)return;
      dpnAdvRaf=requestAnimationFrame(function(){
        dpnAdvRaf=0;
        var th=$("#agThemisComp");
        var nb=(th&&sArgScrollEl.scrollTop+sArgScrollEl.clientHeight*0.45>=whyRelTop(sArgScrollEl,th))?"themis":"argus";
        if(nb!==dpnAdvBand){dpnAdvBand=nb;syncDockLocNodes()}
      });
    },{passive:true});
  }
  /* ── v44 · Slow, Reactive, Self-Stabilizing Spring-Damped Balance Scale Physics ──
     Moving pointer left tips left pan down (theta < 0); moving right tips right pan down (theta > 0).
     Restoring spring + smooth viscous damping always returns the heavy titanium beam smoothly to 0 deg. */
  (function initJusticeBalancePhysics(){
    var theta=0,omega=0,panSway=0,panVel=0,lastX=null,lastT=0,raf=0;
    var K_SPRING=5.2,C_DAMP=2.55,MAX_DEG=12.5,MAX_SWAY=4.2;
    function applyRigAngle(deg,sway){
      var rad=deg*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad);
      var ldx=-155*(c-1)-15*s,ldy=-155*s+15*(c-1);
      var rdx=156*(c-1)-15*s,rdy=156*s+15*(c-1);
      var lTf="translate3d("+((ldx/180)*100).toFixed(3)+"%,"+((ldy/336)*100).toFixed(3)+"%,0) rotate("+sway.toFixed(3)+"deg)";
      var rTf="translate3d("+((rdx/180)*100).toFixed(3)+"%,"+((rdy/336)*100).toFixed(3)+"%,0) rotate("+sway.toFixed(3)+"deg) scaleX(-1)";
      var bTf="rotate("+deg.toFixed(3)+"deg)";
      var rigs=$$("[data-balance-rig]");
      for(var i=0;i<rigs.length;i++){
        var rg=rigs[i];
        var bm=$(".js-rig-beam",rg),pl=$(".js-rig-pan.is-l",rg),pr=$(".js-rig-pan.is-r",rg);
        if(bm)bm.style.transform=bTf;
        if(pl)pl.style.transform=lTf;
        if(pr)pr.style.transform=rTf;
      }
      var svgStg=$("#scaleTriage .scale-stage");
      if(svgStg){
        var baseT=(typeof computeScaleTilt==="function")?computeScaleTilt():0;
        svgStg.style.setProperty("--tilt",(clamp(baseT+deg*0.75,-14,14)).toFixed(2)+"deg");
      }
    }
    function step(now){
      raf=0;
      if(reduced()){theta=0;omega=0;panSway=0;panVel=0;applyRigAngle(0,0);return}
      var dt=lastT?Math.min((now-lastT)/1000,0.04):0.016;
      lastT=now;
      var acc=-K_SPRING*theta-C_DAMP*omega;
      omega+=acc*dt;
      theta+=omega*dt;
      if(theta>MAX_DEG){theta=MAX_DEG;if(omega>0)omega*=-0.25}
      else if(theta<-MAX_DEG){theta=-MAX_DEG;if(omega<0)omega*=-0.25}
      var pAcc=-18.0*panSway-5.2*panVel-acc*0.22;
      panVel+=pAcc*dt;
      panSway=clamp(panSway+panVel*dt,-MAX_SWAY,MAX_SWAY);
      if(Math.abs(theta)<0.015&&Math.abs(omega)<0.02&&Math.abs(panSway)<0.015&&Math.abs(panVel)<0.02){
        theta=0;omega=0;panSway=0;panVel=0;applyRigAngle(0,0);return;
      }
      applyRigAngle(theta,panSway);
      raf=requestAnimationFrame(step);
    }
    function wake(){
      if(raf||reduced())return;
      lastT=performance.now();
      raf=requestAnimationFrame(step);
    }
    doc.addEventListener("pointermove",function(e){
      if(reduced())return;
      var k=desk()?Math.round(A.c.v):curStopMobile;
      var active=(k===9||(k===0&&!body.classList.contains("in-about-tenets")&&A.asc.v<.2));
      if(!active){lastX=e.clientX;return}
      if(lastX===null){lastX=e.clientX;return}
      var dx=e.clientX-lastX;
      lastX=e.clientX;
      if(Math.abs(dx)<0.6)return;
      /* Weighted impulse scaled to viewport width — gentle, slow reactivity that always settles back to 0 */
      var norm=clamp(dx/Math.max(window.innerWidth||1440,900),-0.14,0.14);
      var gain=(k===9)?68:44;
      omega=clamp(omega+norm*gain,-36,36);
      wake();
    },{passive:true});
    doc.addEventListener("pointerleave",function(){lastX=null});
    applyRigAngle(0,0);
    window.__atlasBalancePhysics={
      nudge:function(vel){if(reduced())return;omega=clamp(omega+(+vel||0),-40,40);wake()},
      setAngle:function(deg,sway){theta=clamp(+deg||0,-MAX_DEG,MAX_DEG);omega=0;panSway=clamp(+sway||0,-MAX_SWAY,MAX_SWAY);panVel=0;applyRigAngle(theta,panSway);wake()},
      freezeAngle:function(deg,sway){if(raf){cancelAnimationFrame(raf);raf=0}theta=clamp(+deg||0,-MAX_DEG,MAX_DEG);omega=0;panSway=clamp(+sway||0,-MAX_SWAY,MAX_SWAY);panVel=0;applyRigAngle(theta,panSway)},
      state:function(){return {theta:+theta.toFixed(2),omega:+omega.toFixed(2),panSway:+panSway.toFixed(2),running:!!raf}}
    };
  })();
  var s6ScrollEl=$("#s6");
  if(s6ScrollEl){
    s6ScrollEl.addEventListener("scroll",function(){
      if(dpnWhyRaf)return;
      dpnWhyRaf=requestAnimationFrame(function(){
        dpnWhyRaf=0;
        var nb=getWhyActiveBand();
        if(nb!==dpnWhyBand){dpnWhyBand=nb;syncDockLocNodes()}
      });
    },{passive:true});
  }
  syncDockLocNodes();

  /* Subtle top-left corner vignette proximity fade for "← Back to Services" */
  doc.addEventListener("pointermove",function(e){
    var sEl=$("#sServices");
    if(!desk()||!sEl||!focusedClass||Math.abs(A.c.v-10)>=.5){if(sEl)sEl.style.setProperty("--rot-bk","0");return}
    var relY=Math.max(0,e.clientY-ENT);
    var px=clamp((360-e.clientX)/280,0,1);
    var py=clamp((190-relY)/150,0,1);
    var p=px*py;
    sEl.style.setProperty("--rot-bk",(p*p*(3-2*p)).toFixed(3));
  },{passive:true});

  /* Live Dota-style SVG polygon vertex emphasis on Technical Surveillance Countermeasures pentagon hover/focus */
  (function initTscmPentHover(){
    var sEl=$("#sServices");if(!sEl)return;
    var setHover=function(idx,node){
      var blk=$("#tscmPentBlock",sEl);if(!blk)return;
      var poly=$("#tscmPentPoly",blk),ctr=$("#tscmPentCenter",blk);
      var cx=180,cy=168,R=118;
      var active=(idx>=0&&idx<=4);
      blk.setAttribute("data-hover-idx",active?String(idx):"-1");
      if(poly){
        var pts=[0,1,2,3,4].map(function(i){
          var r=0.74;
          if(active){
            var d=Math.min(Math.abs(i-idx),5-Math.abs(i-idx));
            r=(d===0)?1.0:(d===1)?0.72:0.58;
          }
          var ang=(-90+i*72)*Math.PI/180;
          return (cx+R*r*Math.cos(ang)).toFixed(1)+","+(cy+R*r*Math.sin(ang)).toFixed(1);
        }).join(" ");
        poly.setAttribute("points",pts);
      }
      $$("[data-tp-spoke]",blk).forEach(function(el){el.classList.toggle("is-lit",active&&+el.getAttribute("data-tp-spoke")===idx)});
      $$("[data-tp-dot]",blk).forEach(function(el){
        var i=+el.getAttribute("data-tp-dot");
        var r=0.74;
        if(active){var d=Math.min(Math.abs(i-idx),5-Math.abs(i-idx));r=(d===0)?1.0:(d===1)?0.72:0.58;}
        var ang=(-90+i*72)*Math.PI/180;
        el.setAttribute("cx",(cx+R*r*Math.cos(ang)).toFixed(1));
        el.setAttribute("cy",(cy+R*r*Math.sin(ang)).toFixed(1));
        el.classList.toggle("is-lit",active&&i===idx);
      });
      if(ctr){
        var nEl=$(".tpc-num",ctr),lEl=$(".tpc-lbl",ctr),hEl=$(".tpc-hint",ctr);
        if(active&&node){
          if(nEl)nEl.textContent=node.getAttribute("data-tp-num")||("0"+(idx+1));
          if(lEl)lEl.textContent=node.getAttribute("data-tp-short")||"Sector";
          if(hEl)hEl.textContent="Click to inspect ↓";
        }else{
          if(nEl)nEl.textContent="05";
          if(lEl)lEl.textContent="Core Sectors";
          if(hEl)hEl.textContent="Select any point";
        }
      }
    };
    sEl.addEventListener("pointerover",function(e){var n=e.target&&e.target.closest&&e.target.closest(".tp-node[data-tp-idx]");if(n)setHover(+n.getAttribute("data-tp-idx"),n)});
    sEl.addEventListener("pointerout",function(e){var n=e.target&&e.target.closest&&e.target.closest(".tp-node[data-tp-idx]");if(!n)return;var rel=e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest(".tp-node[data-tp-idx]");if(!rel)setHover(-1,null)});
    sEl.addEventListener("focusin",function(e){var n=e.target&&e.target.closest&&e.target.closest(".tp-node[data-tp-idx]");if(n)setHover(+n.getAttribute("data-tp-idx"),n)});
    sEl.addEventListener("focusout",function(e){var n=e.target&&e.target.closest&&e.target.closest(".tp-node[data-tp-idx]");if(!n)return;var rel=e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest(".tp-node[data-tp-idx]");if(!rel)setHover(-1,null)});
  })();

  doc.addEventListener("click",function(e){
    var thLnk=e.target.closest&&e.target.closest("[data-go-themis]");
    if(thLnk){
      e.preventDefault();
      var wmT=$("#whyMenu");if(wmT)wmT.hidden=true;
      toggleMenu(false);
      pushRouteHash("#why/themis");
      var goTh=function(){
        var sa=$("#sArgus"),th=$("#agThemisComp");
        if(sa&&th){
          sa.scrollTo({top:Math.max(0,whyRelTop(sa,th)-ENT-18),behavior:reduced()?"auto":"smooth"});
          dpnAdvBand="themis";syncDockLocNodes();
        }
      };
      if(desk()&&Math.round(A.c.v)!==12){updateNav(12,false);goStop(12).then(goTh)}
      else if(!desk()){var thM=$("#agThemisComp");if(thM)thM.scrollIntoView({behavior:reduced()?"auto":"smooth"})}
      else goTh();
      return;
    }
    var rdLnk=e.target.closest&&e.target.closest("[data-go-readiness]");
    if(rdLnk){
      e.preventDefault();
      var wmR=$("#whyMenu");if(wmR)wmR.hidden=true;
      toggleMenu(false);
      pushRouteHash("#why/readiness");
      var goRd=function(){
        var sa=$("#sArgus"),rc=$("#agReadinessComp");
        if(sa&&rc){
          sa.scrollTo({top:Math.max(0,whyRelTop(sa,rc)-ENT-18),behavior:reduced()?"auto":"smooth"});
          dpnAdvBand="readiness";syncDockLocNodes();
        }
      };
      if(desk()&&Math.round(A.c.v)!==12){updateNav(12,false);goStop(12).then(goRd)}
      else if(!desk()){var rcM=$("#agReadinessComp");if(rcM)rcM.scrollIntoView({behavior:reduced()?"auto":"smooth"})}
      else goRd();
      return;
    }
    var sopLnk=e.target.closest&&e.target.closest("[data-go-why-sop]");
    if(sopLnk){
      e.preventDefault();
      var wm=$("#whyMenu");if(wm)wm.hidden=true;
      var goScroll=function(){
        var s6=$("#s6"),t=s6?$("#aaParityZone",s6):null;
        if(s6&&t){
          s6.scrollTo({top:Math.max(0,whyRelTop(s6,t)-ENT-18),behavior:reduced()?"auto":"smooth"});
          dpnWhyBand="parity";syncDockLocNodes();
        }
      };
      if(desk()&&Math.round(A.c.v)!==6){goStop(6).then(goScroll)}
      else if(!desk()){var tM=$("#aaParityZone");if(tM)tM.scrollIntoView({behavior:reduced()?"auto":"smooth"})}
      else goScroll();
      return;
    }
    var ab=e.target.closest("[data-aud-set]");
    if(ab){setAudience(ab.getAttribute("data-aud-set"),false);return}
    var back=e.target.closest("[data-sh-back-rotunda]");
    if(back){e.preventDefault();exitDivisionToDivisions();return}
    var bBtn=e.target.closest("#dockSvcBubbles [data-bubble-idx]");
    if(bBtn){
      e.preventDefault();
      var bi=+bBtn.getAttribute("data-bubble-idx");
      scrollToThreadIdx(bi,false);
      return;
    }
    var tj=e.target.closest("#sServices [data-thread-jump]");
    if(tj){
      e.preventDefault();
      var ti=+tj.getAttribute("data-thread-jump");
      scrollToThreadIdx(ti,false);
      return;
    }
    var pick=e.target.closest("[data-sh-pick-svc]");
    if(pick){
      e.preventDefault();e.stopPropagation();
      var cid=pick.getAttribute("data-sh-pick-cls"),sid=pick.getAttribute("data-sh-pick-svc");
      var cObj=getCol(cid);
      var sIdx=0;cObj.items.forEach(function(x,i){if(x.id===sid)sIdx=i});
      var dMapP={df:"#services/digital-forensics",tscm:"#services/tscm-hub",express:"#services/express"};
      if(typeof pushRouteHash==="function")pushRouteHash(dMapP[cid]||"#services");
      focusedClass=cid;activeSvcByClass[cid]=sid;activeSvc=sid;
      renderServicesHub(sIdx);return;
    }
    var openD=e.target.closest("[data-sh-open-div]");
    if(openD){
      if(agoraWalk.on||pageGlide.on||Math.abs(A.c.v-10)>=.45)return;
      e.preventDefault();
      var dc=openD.getAttribute("data-sh-open-div");
      var dMapO={df:"#services/digital-forensics",tscm:"#services/tscm-hub",express:"#services/express"};
      if(typeof pushRouteHash==="function")pushRouteHash(dMapO[dc]||"#services");
      focusedClass=dc;activeThreadIdx=-1;activeSvc="landing";
      var sEl=$("#sServices");if(sEl)sEl.scrollTop=0;
      renderServicesHub(-1);return;
    }
    var pt=e.target.closest("#sServices .sh-ptab[data-ptab]");
    if(pt){
      e.preventDefault();
      var pane=pt.closest("[data-pane-svc]");if(!pane)return;
      var tabKey=pt.getAttribute("data-ptab");
      var svcKey=pane.getAttribute("data-pane-svc");
      if(svcKey)activeTabBySvc[svcKey]=tabKey;
      $$(".sh-ptab",pane).forEach(function(b){b.setAttribute("aria-selected",b.getAttribute("data-ptab")===tabKey?"true":"false")});
      $$(".sh-panel",pane).forEach(function(p){p.hidden=(p.getAttribute("data-panel")!==tabKey)});
      return;
    }
    var smp=e.target.closest("#sServices [data-read]");
    if(smp){e.preventDefault();e.stopPropagation();unravelSpecimenInline(smp.getAttribute("data-read"),smp);return}
  },true);

  doc.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&focusedClass&&Math.round(A.c.v)===10&&!modalOpen()){
      if(activeThreadIdx>=0){scrollToThreadIdx(-1,false)}
      else{focusedClass=null;activeThreadIdx=-1;activeSvc="chooser";renderServicesHub()}
    }
  });

  window.__demoWireframe=function(mode){
    var m=mode||"off";
    root.classList.toggle("is-wf-preview",m==="preload");
    root.classList.toggle("is-bg-loading",m==="preload");
    $$("#sServices .ag3-fig, #sServices .ag-f-statue").forEach(function(b){
      b.classList.toggle("is-img-loading",m==="preload");
      b.classList.remove("is-beaming");
    });
    if(m==="beam"){
      var host=$("#svcHubRoot");
      if(host)wireStatuePreloaders(host,true);
    }
    return {mode:m,bgLoading:root.classList.contains("is-bg-loading"),wfPreview:root.classList.contains("is-wf-preview")};
  };
  window.__resetServicesToAgora=function(){
    if(!focusedClass)return;
    focusedClass=null;activeThreadIdx=-1;activeSvc="chooser";
    var sEl=$("#sServices");if(sEl)sEl.scrollTop=0;
    renderServicesHub();
  };
  window.__exitRotundaStep=function(){
    if(!focusedClass)return false;
    if(activeThreadIdx>=0){scrollToThreadIdx(-1,false);return true}
    focusedClass=null;activeThreadIdx=-1;activeSvc="chooser";
    var sEl=$("#sServices");if(sEl)sEl.scrollTop=0;
    renderServicesHub();
    return true;
  };
  window.__stepRotundaDiv=function(dir){
    if(!focusedClass)return false;
    var order=["df","express","tscm"];
    var cur=order.indexOf(focusedClass);
    var next=order[clamp(cur+dir,0,order.length-1)];
    if(!next||next===focusedClass)return false;
    focusedClass=next;activeThreadIdx=-1;activeSvc="landing";
    var sEl=$("#sServices");if(sEl)sEl.scrollTop=0;
    renderServicesHub(-1);
    return true;
  };
  window.__scrollSvcSec=function(clsId,svcId){
    var col=getCol(clsId||"df");
    focusedClass=col.id;
    var sIdx=-1;
    if(svcId){
      activeSvcByClass[col.id]=svcId;
      col.items.forEach(function(x,i){if(x.id===svcId)sIdx=i});
    }
    activeSvc=sIdx>=0?col.items[sIdx].id:"landing";
    renderServicesHub(sIdx);
  };
  window.__rotundaState=function(){
    var bub=$("#dockSvcBubbles"),tz=$("#agTopReturnZone");
    return {
      focusedClass:focusedClass,
      activeClass:focusedClass||"grid",
      activeSvc:activeSvc,
      activeThreadIdx:activeThreadIdx,
      scrollP:Number(rotScrollP.toFixed(3)),
      bubblesVisible:!!(bub&&!bub.hidden&&bub.classList.contains("is-open")),
      bubbleCount:bub?$$(".dsb-btn",bub).length:0,
      topReturnVisible:!!(tz&&tz.classList.contains("is-visible")),
      audience:root.getAttribute("data-audience"),
      naveTransform:bgNave?bgNave.style.transform:"",
      veilOpacity:veil?parseFloat(veil.style.opacity||"0"):0,
      onRotunda:body.classList.contains("on-rotunda"),
      tabs:Object.assign({},activeTabBySvc)
    };
  };
  window.__setAudience=function(m){setAudience(m,true);return root.getAttribute("data-audience")};
  setAudience(readAudCookie(),true);

  /* ── About Us · Lone Atlas + 7 Vertically Oriented Virtue Rows (Civilian <-> Attorney copy pivot, zero clicks!) ── */
  var FOUNDING_PILLARS=[
    {r:"I",virtue:"Integrity",
      mottoC:"Transparency & Trust",mottoCiv:"Transparency & Trust",
      dC:"Independent, objective examination grounded in full disclosure of sources, tool versions, hash values, scope limits, and adverse observations. Credibility earns weight with the trier of fact.",
      dCiv:"You deserve honest, plain-English facts — including what an investigation can prove and what it cannot. We never exaggerate findings or sell false certainty.",
      bC:[
        "Reports separate confirmed digital observations from opinion in distinct labeled sections.",
        "Exact tool names, version numbers, hash values, and scope exclusions are printed — never buried.",
        "Adverse artifacts and competing explanations are documented alongside supporting facts."
      ],
      bCiv:[
        "Written summaries spell out both what we observed and what a device, log, or sweep cannot prove.",
        "Plain-English answers up front before you authorize work — no scare tactics or inflated certainty.",
        "Every exhibit points straight back to its original source file or inspection window."
      ]},
    {r:"II",virtue:"Defensibility",
      mottoC:"Defensibility Without Friction",mottoCiv:"Defensibility Without Friction",
      dC:"Simplify the engagement experience without ever simplifying the underlying science. Every acquisition, examination, and report is built to survive rigorous admissibility and Daubert/Rule 702 scrutiny.",
      dCiv:"Working with us should feel calm and straightforward — while behind the scenes we follow strict forensic standards so your evidence stays protected and reliable.",
      bC:[
        "Hardware write-blocking and dual SHA-256 verification preserve originals unaltered at acquisition and load.",
        "Written steps reference SWGDE and NIST CFTT guidance with signed, time-stamped chain of custody.",
        "We independently prepare for the most tenacious opposing cross-examination before testimony."
      ],
      bCiv:[
        "Your original phone, computer, or drive stays untouched — all review happens on a verified forensic copy.",
        "Every handoff, seal, and device condition is photographed and logged from pickup through return.",
        "A second examiner reviews findings so your report holds up if your matter ever goes to court."
      ]},
    {r:"III",virtue:"Rigor",
      mottoC:"Process Over Outcome",mottoCiv:"Outcome Over Process",
      dC:"Sound, repeatable methodology governs every conclusion — never reverse-engineering a preferred theory. When the process is disciplined and unbiased, the resulting evidence carries lasting weight.",
      dCiv:"The technical complexity belongs to us, not to you. We organize every step around the clear, practical answer you need so you never get lost in laboratory procedures.",
      bC:[
        "Hypotheses are tested symmetrically rather than cherry-picking keyword hits that fit one narrative.",
        "Key records undergo manual SQLite, WAL, and raw-header verification beyond push-button exports.",
        "Negative findings and full reproducible bench notes stay intact for opposing expert inspection."
      ],
      bCiv:[
        "You see clear timelines and direct answers to your actual questions — not raw, unreadable data dumps.",
        "Time zones, edits, and deleted-record remnants are cross-checked against underlying files before delivery.",
        "Milestones show exactly where things stand without drowning you in laboratory jargon."
      ]},
    {r:"IV",virtue:"Privacy",
      mottoC:"Privacy & Risk Mitigation",mottoCiv:"Privacy by Architecture",
      dC:"Minimize unnecessary exposure of privileged communications, third-party data, and client risk. Collect only what lawful authority permits and retain only what the matter requires.",
      dCiv:"Collect only what is necessary and keep it only as long as authorized. Privacy and personal safety are built directly into how we work — never treated as an afterthought.",
      bC:[
        "Targeted collection honors protective orders, date bounds, and privilege screens instead of over-collecting.",
        "Matters stay strictly isolated with role-scoped access and zero commingling across client records.",
        "Public counsel document utilities run locally in your browser — zero uploads, accounts, or retention."
      ],
      bCiv:[
        "Unbranded arrival, neutral scheduling, and safe contact preferences for safety-sensitive matters.",
        "We only gather the devices, date ranges, and details actually authorized for your concern.",
        "Documented return or authorized disposition when your matter closes — nothing lingers silently."
      ]},
    {r:"V",virtue:"Judgment",
      mottoC:"Intelligent Automation",mottoCiv:"Intelligent Automation",
      dC:"Automate repetitive processing, never professional judgment. Software accelerates ingestion and indexing, while every material forensic observation and opinion belongs to an accountable human examiner.",
      dCiv:"Modern tools help us sift through huge volumes of data quickly, but a real qualified specialist personally checks every important finding before anything reaches you.",
      bC:[
        "Validated scripts handle high-volume ingestion, UTC normalization, and integrity hashing consistently.",
        "Flagged deletions, OS re-sync quirks, and tower-sector caveats are inspected directly by an examiner.",
        "No automated tool output is ever handed over as a conclusion without accountable human peer review."
      ],
      bCiv:[
        "Faster review on massive devices and accounts without relying blindly on automated buttons.",
        "A real specialist checks whether a missing message was deleted manually, expired, or cleared by an update.",
        "An accountable person stands behind every word in your summary and walks you through it."
      ]},
    {r:"VI",virtue:"Consideration",
      mottoC:"Anticipatory Service",mottoCiv:"Anticipatory Service",
      dC:"Anticipate what litigation teams need before briefing deadlines hit — responsive communication, coordinated evidence logistics, and thoughtful preparation tailored to courtroom realities.",
      dCiv:"Deliver clear help before you have to chase us for it — respectful handling during stressful situations, proactive status updates, and flexible scheduling around your life.",
      bC:[
        "Flexible in-person or Zoom trial prep covering both direct outline and anticipated cross-examination.",
        "Ready-to-use funding orders, designations, CVs, and preservation guides lined up ahead of deadlines.",
        "Proactive updates tied to actual case events and court dates — separate from billing status."
      ],
      bCiv:[
        "Choose a phone call, Zoom meeting, or in-person conference — zero pressure or rushed calls.",
        "We update you when milestones actually move so you are never left guessing in the dark.",
        "Thoughtful, steady coordination directly with your attorney whenever you authorize us to connect."
      ]},
    {r:"VII",virtue:"Efficiency",
      mottoC:"Eliminate Redundant Effort",mottoCiv:"Eliminate Redundant Effort",
      dC:"Respect attorney and client time — never ask twice for what is already in the file. Authorized context flows cleanly across intake, examination, deliverables, and testimony prep.",
      dCiv:"Never make you repeat the same stressful story over and over. Once you share authorized details, our team keeps everything organized cleanly across your entire matter.",
      bC:[
        "We study supplied discovery before touching devices so exam time targets disputed facts immediately.",
        "Authorized captions, exhibit numbers, and terminology carry forward automatically without re-keying.",
        "Uncertain or missing fields are visibly flagged instead of silently guessed or bounced back twice."
      ],
      bCiv:[
        "Focused intake that asks only what matters now instead of endless repetitive questionnaires.",
        "When multiple steps are needed, authorized notes travel with your case so you never start over.",
        "Documents arrive organized and ready to forward straight to your lawyer as-is."
      ]}
  ];
  var colSvg='<svg class="ab-col-svg" viewBox="0 0 36 56" aria-hidden="true"><path d="M4 6h28M6 10h24M8 14h20M10 14v30M14 14v30M18 14v30M22 14v30M26 14v30M7 44h22M5 48h26M3 52h30"/></svg>';
  function renderAboutPillars(){
    var hostP=$("#abPillars");
    if(!hostP||!FOUNDING_PILLARS)return;
    var isCiv=(root.getAttribute("data-audience")==="civilian");
    hostP.innerHTML=FOUNDING_PILLARS.map(function(p){
      var motto=isCiv?p.mottoCiv:p.mottoC;
      var desc=isCiv?p.dCiv:p.dC;
      var bullets=(isCiv?p.bCiv:p.bC)||[];
      var bHtml=bullets.map(function(item){return '<li>'+esc(item)+'</li>'}).join("");
      return '<li class="ab-row">'+
        '<div class="ab-row-key">'+
          colSvg+
          '<div class="ab-rk-txt">'+
            '<span class="ab-rom">Pillar '+p.r+'</span>'+
            '<h3>'+esc(p.virtue)+'</h3>'+
          '</div>'+
        '</div>'+
        '<div class="ab-row-body">'+
          '<h4 class="ab-row-motto">'+esc(motto)+'</h4>'+
          '<p class="ab-row-desc">'+esc(desc)+'</p>'+
          '<div class="ab-row-work">'+
            '<span class="ab-hw-lbl">How we hold up</span>'+
            '<ul class="ab-hw-list">'+bHtml+'</ul>'+
          '</div>'+
        '</div>'+
      '</li>';
    }).join("");
  }
  window.__renderAboutPillars=renderAboutPillars;
  window.__setAboutView=function(mode){
    var rec=$("#recess");if(rec)rec.classList.add("is-frieze");
    if(mode==="frieze"){if(typeof ascendToFrieze==="function")ascendToFrieze(1100)}
    else{if(typeof enterAboutTenets==="function")enterAboutTenets(false)}
  };
  renderAboutPillars();
})();

/* ── v30 · Real-Viewport Monitor Resolution Switcher (#resBar + #resStage iframe) ── */
(function initResolutionBar(){
  if(root.classList.contains("in-studio"))return;
  var bar=$("#resBar"),stage=$("#resStage"),box=$("#resScaleBox"),frame=$("#resFrame");
  var meta=$("#rbMeta"),fitBtn=$("#rbFitBtn"),hideBtn=$("#rbHideBtn"),showBtn=$("#resShowBtn");
  if(!bar||!stage||!box||!frame)return;
  var activePreset="full",fitMode=true,targetW=0,targetH=0;

  function updateFrameScale(){
    if(activePreset==="full"){
      if(meta)meta.textContent="Native · "+window.innerWidth+" × "+window.innerHeight;
      return;
    }
    var availW=Math.max(240,window.innerWidth-32);
    var availH=Math.max(240,window.innerHeight-32-32);
    var sc=fitMode?Math.min(1,availW/targetW,availH/targetH):1;
    frame.style.width=targetW+"px";
    frame.style.height=targetH+"px";
    frame.style.transform=(sc<0.999)?("scale("+sc.toFixed(4)+")"):"none";
    box.style.width=Math.round(targetW*sc)+"px";
    box.style.height=Math.round(targetH*sc)+"px";
    stage.classList.toggle("is-actual",!fitMode);
    if(meta){
      var pct=Math.round(sc*100);
      meta.textContent=targetW+" × "+targetH+(pct<100?(" · fit "+pct+"%"):" · 1:1");
    }
  }
  function setPreset(key){
    activePreset=key||"full";
    $$("#rbPills button").forEach(function(b){
      b.setAttribute("aria-pressed",b.getAttribute("data-res")===activePreset?"true":"false");
    });
    if(activePreset==="full"){
      var syncH="";
      try{if(frame.contentWindow&&frame.contentWindow.location.hash)syncH=frame.contentWindow.location.hash}catch(e){}
      stage.hidden=true;
      root.classList.remove("res-framed");
      frame.removeAttribute("src");
      if(fitBtn)fitBtn.hidden=true;
      if(syncH&&syncH!==location.hash)applyHashRoute(syncH,true);
      updateFrameScale();
      onResize();
      return;
    }
    var parts=activePreset.split("x");
    targetW=parseInt(parts[0],10)||1440;
    targetH=parseInt(parts[1],10)||900;
    var curH=location.hash||"#home";
    try{if(!stage.hidden&&frame.contentWindow&&frame.contentWindow.location.hash)curH=frame.contentWindow.location.hash}catch(e){}
    if(typeof closeWhyMenu==="function")closeWhyMenu(false);
    if(typeof closeSvcMenu==="function")closeSvcMenu(false);
    if(typeof closeTeamMenu==="function")closeTeamMenu(false);
    if(typeof closeAttMenu==="function")closeAttMenu(false);
    if(typeof closeDockJump==="function")closeDockJump(false);
    stage.hidden=false;
    root.classList.add("res-framed");
    if(fitBtn){fitBtn.hidden=false;fitBtn.setAttribute("aria-pressed",fitMode?"true":"false");fitBtn.textContent=fitMode?"Fit":"1:1"}
    updateFrameScale();
    var baseUrl=location.href.split("#")[0];
    var targetUrl=baseUrl+(baseUrl.indexOf("?")>=0?"&":"?")+"resframe=1"+curH;
    if(!frame.getAttribute("src"))frame.src=targetUrl;
    else{
      try{frame.contentWindow.dispatchEvent(new Event("resize"))}catch(e){}
    }
  }
  bar.addEventListener("click",function(e){
    var b=e.target.closest("[data-res]");
    if(b){setPreset(b.getAttribute("data-res"));return}
  });
  if(fitBtn)fitBtn.addEventListener("click",function(){
    fitMode=!fitMode;
    fitBtn.setAttribute("aria-pressed",fitMode?"true":"false");
    fitBtn.textContent=fitMode?"Fit":"1:1";
    updateFrameScale();
  });
  if(hideBtn)hideBtn.addEventListener("click",function(){
    if(activePreset!=="full")setPreset("full");
    root.classList.add("resbar-off");
    onResize();
  });
  if(showBtn)showBtn.addEventListener("click",function(){
    root.classList.remove("resbar-off");
    updateFrameScale();
    onResize();
  });
  window.addEventListener("resize",updateFrameScale);
  updateFrameScale();
  window.__setResPreset=function(k){setPreset(k);return {preset:activePreset,w:targetW,h:targetH,framed:root.classList.contains("res-framed")}};
})();

/* ── v31 · In-Place Marble Dossier Unravel (ZERO pop-ups!) + Low-Bandwidth Backdrop Loader + Home Edge Cues ── */
var mdFont=1;
function mountInlineUnravel(hostEl,key,kicker,innerHtml,opener){
  if(!hostEl)return false;
  var cur=hostEl.getAttribute("data-md-key");
  if(hostEl.classList.contains("is-open")&&cur===key){
    hostEl.classList.remove("is-open");
    hostEl.setAttribute("data-md-key","");
    $$(".rw-card[aria-expanded='true']").forEach(function(b){b.setAttribute("aria-expanded","false")});
    return true;
  }
  $$(".rw-card[aria-expanded='true']").forEach(function(b){b.setAttribute("aria-expanded","false")});
  if(opener&&opener.classList&&opener.classList.contains("rw-card"))opener.setAttribute("aria-expanded","true");
  var slot=$(".md-unravel-in",hostEl);if(!slot)return false;
  slot.innerHTML='<div class="md-drawer-card">'+
    '<div class="md-bar"><span class="md-k">'+esc(kicker)+' · Redacted Sample Preview</span>'+
    '<span class="md-acts"><button type="button" data-md-fs="-1" aria-label="Smaller text">A−</button><button type="button" data-md-fs="1" aria-label="Larger text">A+</button><button type="button" data-md-print>Print</button><button type="button" class="md-close" data-md-close>Collapse ×</button></span></div>'+
    '<div class="md-body" style="--md-fs:'+mdFont+'">'+innerHtml+'</div></div>';
  hostEl.setAttribute("data-md-key",key);
  hostEl.classList.add("is-open");
  setTimeout(function(){try{hostEl.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"nearest"})}catch(e){}},60);
  return true;
}
function unravelSpecimenInline(key,opener){
  var s=SPECIMENS&&SPECIMENS[key];if(!s)return false;
  var host=null;
  if(opener&&opener.closest){
    if(opener.closest("#sServices")){
      var paneEl=opener.closest(".ag-sc-panel,.ag-fp-detail");
      host=(paneEl&&$(".md-unravel",paneEl))||$("#shInlineDossier_focus")||$("#sServices .md-unravel");
    }
    else if(opener.closest("#s6"))host=$("#aaInlineDossier");
    else if(opener.closest("#sWhyProof"))host=$("#wpInlineDossier");
  }
  if(!host)return false;
  var html='<p style="margin:0 0 8px;color:#425062"><strong>'+esc(s.t)+'</strong> — '+esc(s.d)+' <small>(Synthetic anonymized specimen — hover a black bar for its legal basis.)</small></p>'+
    '<div class="docpage"><div class="dh"><span>'+redact(s.head[0])+'</span><span>'+redact(s.head[1])+'</span></div>'+blocks(s.body,true)+'</div>'+
    '<div class="legend">'+Object.keys(CODES).map(function(c){return '<span><b>'+c+'</b>'+esc(CODES[c])+'</span>'}).join("")+'</div>';
  return mountInlineUnravel(host,"spec:"+key,s.k||"Redacted Work Product",html,opener);
}
function unravelParityInline(opener){
  var host=$("#aaInlineParity");
  if(!host){openParitySheet(opener);return}
  var rows=PARITY.map(function(r){return '<tr><td style="color:#4A5565">'+esc(r[0])+'</td><td style="font-weight:600;color:#0F1722">'+esc(r[1])+'</td></tr>'}).join("");
  var html='<p style="margin:0 0 8px;color:#425062">Full 8×8 side-by-side comparison — baseline practices shared with reputable laboratories alongside what counsel retains Atlas for.</p>'+
    '<table><thead><tr><th>Industry Baseline (Parity)</th><th>Atlas Advantage · Beyond Baseline</th></tr></thead><tbody>'+rows+'</tbody></table>'+
    '<p style="margin:8px 0 0;font-size:11px;color:#526173">Written procedures reference published guidance (SWGDE; NIST CFTT). Atlas claims no accreditation, certification, or formal compliance.</p>';
  mountInlineUnravel(host,"parity8x8","Full 8×8 Parity Ledger",html,opener);
}
doc.addEventListener("click",function(e){
  var cl=e.target.closest("[data-md-close]");
  if(cl){var u=cl.closest(".md-unravel");if(u){u.classList.remove("is-open");u.setAttribute("data-md-key","")}return}
  var z=e.target.closest("[data-md-fs]");
  if(z){mdFont=clamp(Math.round((mdFont+(+z.getAttribute("data-md-fs"))*.1)*10)/10,.85,1.45);var b=z.closest(".md-drawer-card");var bd=b&&$(".md-body",b);if(bd)bd.style.setProperty("--md-fs",mdFont);return}
  if(e.target.closest("[data-md-print]"))window.print();
});

/* Low-bandwidth instant placeholder -> high-res nave cross-fade + non-blocking electric-blue idle loader */
var aplEl=$("#atlasPageLoader"),aplT=0;
function setPageLoader(on,msg){
  if(!aplEl)return;
  var tx=$("#aplTxt");if(tx&&msg)tx.textContent=msg;
  aplEl.classList.toggle("is-on",!!on);
}
(function initFastBackdropLoader(){
  root.classList.add("is-bg-loading");
  var bgImg=new Image();
  var settled=false;
  function finish(){
    if(settled)return;settled=true;
    clearTimeout(aplT);
    root.classList.remove("is-bg-loading");
    setPageLoader(false);
    requestAnimationFrame(function(){if(typeof render==="function")render()});
  }
  aplT=setTimeout(function(){if(!settled)setPageLoader(true,"Loading high-res backdrop · navigation ready")},260);
  bgImg.onload=finish;bgImg.onerror=finish;
  bgImg.src=(getComputedStyle($("#bgNave")||root).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/)||[])[1]||"assets/sanctuary-nave-real.webp";
  if(bgImg.complete)finish();
  setTimeout(finish,7000);
})();

/* Top-corner & bottom-center radial vignettes on Home (#s0) — gradual continuous opacity fade-in */
(function initHomeEdgeVignette(){
  var s0El=$("#s0"),elL=$("#homeEdgeL"),elR=$("#homeEdgeR"),elB=$("#homeExploreLink");
  function setEdgeProx(pl,pr,zone,pb){
    if(!s0El)return;
    var cl=clamp(pl,0,1),cr=clamp(pr,0,1),cb=clamp(typeof pb==="number"?pb:0,0,1);
    s0El.style.setProperty("--prox-l",cl.toFixed(3));
    s0El.style.setProperty("--prox-r",cr.toFixed(3));
    s0El.style.setProperty("--prox-b",cb.toFixed(3));
    s0El.setAttribute("data-home-zone",zone||"none");
    if(elL)elL.classList.toggle("is-near",cl>.82);
    if(elR)elR.classList.toggle("is-near",cr>.82);
    if(elB)elB.classList.toggle("is-near",cb>.80);
  }
  doc.addEventListener("pointermove",function(e){
    if(!desk()||A.c.v>=.35||A.asc.v>=.25||e.clientY<ENT){setEdgeProx(0,0,"none",0);return}
    var nx=e.clientX/Math.max(1,window.innerWidth);
    var ny=(e.clientY-ENT)/Math.max(1,window.innerHeight-ENT);
    var zone="none";
    if(nx<0.36)zone="left";
    else if(nx>0.64)zone="right";
    else if(ny>0.52&&ny<0.94)zone="center";
    /* Gradual horizontal proximity starting softly at 42% from center -> full strength near outer edge; gently boosted toward top corner */
    var rawL=clamp((0.42-nx)/0.36,0,1);
    var rawR=clamp((nx-0.58)/0.36,0,1);
    var topBias=clamp(1.08-ny*0.24,0.82,1.08);
    var pl=clamp(rawL*rawL*(3-2*rawL)*topBias,0,1);
    var pr=clamp(rawR*rawR*(3-2*rawR)*topBias,0,1);
    /* Bottom-center Explore Solutions gradual fade-in as mouse moves toward the bottom of Home */
    var rawB=clamp((ny-0.42)/0.38,0,1);
    var centerW=clamp(1-Math.abs(nx-0.5)/0.44,0.22,1);
    var pb=clamp(rawB*rawB*(3-2*rawB)*centerW,0,1);
    setEdgeProx(pl,pr,zone,pb);
  },{passive:true});
  doc.addEventListener("pointerleave",function(){setEdgeProx(0,0,"none",0)},{passive:true});
  if(elL){elL.addEventListener("focus",function(){setEdgeProx(1,0,"left",0)});elL.addEventListener("blur",function(){setEdgeProx(0,0,"none",0)})}
  if(elR){elR.addEventListener("focus",function(){setEdgeProx(0,1,"right",0)});elR.addEventListener("blur",function(){setEdgeProx(0,0,"none",0)})}
  if(elB){elB.addEventListener("focus",function(){setEdgeProx(0,0,"center",1)});elB.addEventListener("blur",function(){setEdgeProx(0,0,"none",0)})}
  window.__setHomeEdgeProx=setEdgeProx;
})();

/* Persistent Quadrant / Screen-Edge Broad Click Zones (Top = ALWAYS Back; Left/Right = broad prev/next!) */
(function initEdgeQuadrantNav(){
  var wrap=$("#edgeQuadNav"),topB=$("#eqTop"),leftB=$("#eqLeft"),rightB=$("#eqRight");
  var topLbl=$("#eqTopLbl"),leftLbl=$("#eqLeftLbl"),rightLbl=$("#eqRightLbl");
  if(!wrap||!topB||!leftB||!rightB)return;
  var curTopAction=null,curLeftAction=null,curRightAction=null;
  var topDwellT=0;
  function clearDwell(){if(topDwellT){clearTimeout(topDwellT);topDwellT=0}topB.classList.remove("is-dwelling")}
  function syncQuads(k0,up){
    var isAboutStage=(!up&&k0===0&&typeof aboutTenets!=="undefined"&&aboutTenets);
    var isHome=(!up&&k0===0&&!isAboutStage);
    var isBlocked=(!desk()||modalOpen()||!$("#intake").hidden);
    if(isBlocked){topB.hidden=true;leftB.hidden=true;rightB.hidden=true;clearDwell();return}
    var onRot=(!up&&k0===10);
    var rs=(onRot&&window.__rotundaState)?window.__rotundaState():null;
    var inThread=!!(rs&&rs.focusedClass);
    var inThreadScene=!!(inThread&&rs.activeThreadIdx>=0);
    var divNames={df:"Digital Forensics",express:"Express Legal Solutions",tscm:"TSCM Inspections"};
    var divOrd=["df","express","tscm"];

    /* Top Edge Zone: ALWAYS acts as a Back button everywhere below Home (hidden ONLY when #agTopReturnZone handles scrolled scene directly, or unified here!) */
    if(isHome){
      topB.hidden=true;curTopAction=null;clearDwell();
    }else if(isAboutStage){
      topB.hidden=false;
      topLbl.textContent="Back to Home";
      topB.setAttribute("aria-label","Back to Home");
      curTopAction=function(){pushRouteHash("#home");exitAboutTenets(false)};
    }else if(inThreadScene){
      /* In scrolled thread scene, #agTopReturnZone already sits centered at top: let unified #eqTop hide so ZERO duplicate bars! */
      topB.hidden=true;curTopAction=null;clearDwell();
    }else if(inThread){
      topB.hidden=false;
      topLbl.textContent="Back to Services";
      topB.setAttribute("aria-label","Back to all three Services");
      curTopAction=function(){if(window.__exitRotundaStep)window.__exitRotundaStep()};
    }else if(up){
      topB.hidden=false;
      topLbl.textContent="Back to About Us";
      topB.setAttribute("aria-label","Tilt down to About Us and Founding Pillars");
      curTopAction=function(){descend(false)};
    }else{
      topB.hidden=false;
      var backBtn=$("#atlasBackBtn");
      var histOk=(backBtn&&!backBtn.disabled);
      var lblTxt=histOk?($("#atlasBackLbl")?.textContent.trim()||"Previous"):"Home";
      topLbl.textContent="Back · "+lblTxt;
      topB.setAttribute("aria-label","Back to "+lblTxt);
      curTopAction=function(){
        if(histOk)backBtn.click();
        else goStop(0);
      };
    }

    /* Left & Right Outer Screen-Edge Broad Click Zones (Home #s0 already supplies its own 33vw left/right zones!) */
    if(isHome){
      leftB.hidden=true;rightB.hidden=true;curLeftAction=null;curRightAction=null;
    }else if(inThread){
      var di=divOrd.indexOf(rs.focusedClass);
      leftB.classList.remove("is-slim");
      rightB.classList.remove("is-slim");
      leftB.classList.add("is-in-thread");
      rightB.classList.add("is-in-thread");
      if(di>0){
        leftB.hidden=false;leftLbl.textContent=divNames[divOrd[di-1]];
        curLeftAction=function(){window.__stepRotundaDiv&&window.__stepRotundaDiv(-1)};
      }else{
        /* On leftmost division (DF), top-left .rot-back-cue already owns "Back to Services" — avoid overlapping double text */
        leftB.hidden=true;curLeftAction=null;
      }
      if(di<divOrd.length-1){
        rightB.hidden=false;rightLbl.textContent=divNames[divOrd[di+1]];
        curRightAction=function(){window.__stepRotundaDiv&&window.__stepRotundaDiv(1)};
      }else{
        rightB.hidden=true;curRightAction=null;
      }
    }else{
      var prevEl=$("#prevS"),nextEl=$("#nextS");
      leftB.classList.remove("is-in-thread");
      rightB.classList.remove("is-in-thread");
      leftB.classList.toggle("is-slim",onRot);
      rightB.classList.toggle("is-slim",onRot);
      leftB.hidden=!!(prevEl&&prevEl.disabled);
      rightB.hidden=!!(nextEl&&nextEl.disabled);
      leftLbl.textContent=onRot?"Home":"Previous";
      rightLbl.textContent=onRot?"Next":"Next";
      curLeftAction=function(){if(prevEl&&!prevEl.disabled)prevEl.click()};
      curRightAction=function(){if(nextEl&&!nextEl.disabled)nextEl.click()};
    }
  }
  topB.addEventListener("click",function(e){e.preventDefault();clearDwell();if(curTopAction)curTopAction()});
  leftB.addEventListener("click",function(e){e.preventDefault();if(curLeftAction)curLeftAction()});
  rightB.addEventListener("click",function(e){e.preventDefault();if(curRightAction)curRightAction()});
  /* Gradual continuous proximity opacity reveal from nearest top corner whenever approaching left / right / top edge */
  doc.addEventListener("pointermove",function(e){
    if(!desk()){return}
    var vw=Math.max(1,window.innerWidth),vh=Math.max(1,window.innerHeight-ENT);
    var relY=e.clientY-ENT;
    if(relY<0){wrap.style.setProperty("--eq-t","0");wrap.style.setProperty("--eq-l","0");wrap.style.setProperty("--eq-r","0");return}
    var nx=e.clientX/vw,ny=clamp(relY/vh,0,1);
    var rawT=(nx>0.16&&nx<0.84)?clamp(1-relY/190,0,1):0;
    var rawL=clamp((0.32-nx)/0.28,0,1);
    var rawR=clamp((nx-0.68)/0.28,0,1);
    var topBias=clamp(1.06-ny*0.22,0.84,1.06);
    var pTop=rawT*rawT*(3-2*rawT);
    var pL=clamp(rawL*rawL*(3-2*rawL)*topBias,0,1);
    var pR=clamp(rawR*rawR*(3-2*rawR)*topBias,0,1);
    wrap.style.setProperty("--eq-t",pTop.toFixed(3));
    wrap.style.setProperty("--eq-l",pL.toFixed(3));
    wrap.style.setProperty("--eq-r",pR.toFixed(3));
  },{passive:true});
  doc.addEventListener("pointerleave",function(){
    wrap.style.setProperty("--eq-t","0");wrap.style.setProperty("--eq-l","0");wrap.style.setProperty("--eq-r","0");
  },{passive:true});
  /* Also reduce opacity slightly on Rotunda division outline logo as cursor reticle moves directly over it */
  doc.addEventListener("pointermove",function(e){
    if(!desk()||Math.abs(A.c.v-10)>=.5)return;
    var stg=$("#ag3Stage");if(!stg||$("#sServices").classList.contains("is-div-focused"))return;
    $$(".ag3-ghost-emblem",stg).forEach(function(em){
      var r=em.getBoundingClientRect();
      var d=Math.hypot(e.clientX-(r.left+r.width*.5),e.clientY-(r.top+r.height*.5));
      var near=clamp(1-d/180,0,1);
      em.style.setProperty("--em-near",near.toFixed(3));
    });
  },{passive:true});
  window.__syncEdgeQuads=syncQuads;
  syncQuads(Math.round(A.c.v),A.asc.v>.5);
})();

/* test hook (read-only + QA helpers): exposes camera, colorway & layout variation state */
window.__atlasWalk={state:function(){return {c:A.c.v,asc:A.asc.v,target:cT,base:gBase,tour:tour.on,tscmMode:curMode,snakeTrack:snakeTrack,optIn:optInMotion,stone:root.getAttribute("data-stone"),whyVar:whyVar,inTeam:body.classList.contains("in-team"),homeFocus:homeFocus,homeHover:homeHover,page:activeRouteKey(),sky:curSky.state,prefs:Object.assign({},varPrefs)}},go:function(k,d,f){return goStop(k,d,f)},step:function(d){var seq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;var ni=clamp(snakeIdxFor(Math.round(A.c.v))+d,0,seq.length-1);var nd=seq[ni];if(nd.k===8&&nd.tm)setTscmMode(nd.tm);A.c.v=nd.k;A.c.to=nd.k;A.c.mode=null;cT=nd.k;render();syncSnakePills()},setSnake:function(t){setSnakeTrack(t)},snap:function(){measure();render()},team:function(){return ascend()},tscm:function(m){return setTscmMode(m)},stone:function(m){return setStone(m)},whyVar:function(v){return setWhyVar(v)},setVar:function(p,v){return applyPageVariant(p,v,true,false)},resetVars:function(){return resetAllVariants(false)},homeFocus:function(w){return setHomeFocus(w)},homeHover:function(w){return setHomeHover(w)},setWeather:function(s,src,persist){setOfficeWeather(s,src||"preview fixture",!!persist);return Object.assign({},curSky)},weatherState:function(){return Object.assign({office:OFFICE_WEATHER_CFG.officeLabel,endpointConfigured:!!OFFICE_WEATHER_CFG.endpoint,usesVisitorLocation:false},curSky)},testStalledWeather:function(timeoutMs){setOfficeWeather("neutral","neutral default",true);return fetchOfficeWeatherWithTimeout(function(sig){return new Promise(function(_,rej){if(sig)sig.addEventListener("abort",function(){rej(Object.assign(new Error("aborted"),{name:"AbortError"}))})})},timeoutMs||220)},bridgeState:function(){return Object.assign({},aabLast)},openWhyMenu:function(on){if(on)openWhyMenu(false);else closeWhyMenu(false);return !whyMenu.hidden},openSvcMenu:function(on){if(on)openSvcMenu(false);else closeSvcMenu(false);return !svcMenu.hidden},openTeamMenu:function(on){if(on)openTeamMenu(false);else closeTeamMenu(false);return !teamMenu.hidden},openAttMenu:function(on){if(on)openAttMenu(false);else closeAttMenu(false);return !attMenu.hidden},demoPageLoader:function(on,msg){setPageLoader(on,msg);return aplEl?aplEl.classList.contains("is-on"):false},rotundaState:function(){return window.__rotundaState?window.__rotundaState():null},openDockJump:function(on){toggleDockJump(on);return !dockJumpMenu.hidden},setMotionStatic:function(st){motionPref=st?"static":"motion";optInMotion=!st;syncMotionBtn();return reduced()},openMobileNav:function(on){toggleMenu(on);return !mobDrawer.hidden},bioCarState:function(){return {slug:curFounderSlug,idx:curFounderIdx,phase:bioCar.phase,pausedManual:bioCar.pausedManual,pausedBy:Array.from(bioCar.pausedBy),orbitCount:bioCar.orbitCount,lastDir:bioCar.lastDir,forceLongBio:bioCar.forceLongBio}},setBioLong:function(on){bioCar.forceLongBio=!!on;if(curFounderSlug)openDossier(curFounderSlug,null,true,0,true)},stepFounder:function(d){stepFounder(d,"api")},checkRibbon:function(){syncRibbonCompactMode();var er=ent.getBoundingClientRect();var fr=$("#ent .frieze").getBoundingClientRect();var compact=root.classList.contains("nav-compact");var items=compact?[]:$$("#navList>li>a").map(function(a){var r=a.getBoundingClientRect();return {txt:a.textContent.trim(),top:Math.round(r.top),bot:Math.round(r.bottom),left:Math.round(r.left),right:Math.round(r.right),h:Math.round(r.height),fs:parseFloat(getComputedStyle(a).fontSize),clipped:a.scrollWidth>a.clientWidth+2||r.right>fr.right+1}});var rows=items.length?(items.reduce(function(acc,x){if(!acc.some(function(y){return Math.abs(y-x.top)<=6}))acc.push(x.top);return acc},[]).length):1;var mb=menuBtn.getBoundingClientRect();return {innerW:window.innerWidth,entH:Math.round(er.height),compact:compact,itemCount:items.length,rows:compact?1:rows,anyClipped:compact?(mb.right>window.innerWidth+1):items.some(function(x){return x.clipped}),minFontPx:items.length?Math.min.apply(null,items.map(function(x){return x.fs})):parseFloat(getComputedStyle(menuBtn).fontSize),menuBtnVisible:compact&&(mb.width>0&&mb.right<=window.innerWidth+1),whyMenuOpen:whyMenu?!whyMenu.hidden:false,svcMenuOpen:svcMenu?!svcMenu.hidden:false,mobileDrawerOpen:mobDrawer?!mobDrawer.hidden:false,items:items}},demoWait:function(action,sel,text){var el=$(sel||"#sweepPlate");if(!el)return false;if(action==="begin"){AtlasWait.begin(el,text||"Loading Residential TSCM scene…");return true}if(action==="end"){AtlasWait.end(el);return true}if(action==="error"){AtlasWait.error(el,text||"Scene image unavailable. Fallback preserved.");return true}return AtlasWait.isShowing(el)}};
})();
