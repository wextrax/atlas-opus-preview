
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
  {t:"Designate Expert Witness",items:["Current CV","Qualifications & areas of expertise","Verified testimony history","Rate schedule","Draft designation / disclosure language"]},
  {t:"Establish Method Reliability",items:["Evidence stewardship statement","Methodology summary","Quality-assurance & peer-review process","Tool validation statement (SWGDE / NIST CFTT)","Laboratory profile"]},
  {t:"Draft Single Document",items:["Motion, order, subpoena rider, declaration, or CV — choose one","Prefilled only from authorized details","Uncertain fields flagged for counsel"]},
  {t:"Motion to Compel Forensic Discovery",items:["Motion to compel native files & raw forensic extractions","Proposed order compelling production","Technical affidavit: why screenshots & PDFs omit metadata and logs","Discovery deficiency checklist (native containers, SHA-256 hash logs, SQLite WAL, CDR/CSLI, cloud returns)","Meet-and-confer technical request letter"]},
  {t:"Preservation & Litigation Hold",items:["Litigation hold & preservation notice (devices, cloud, carrier, NVR video)","Motion & proposed order to preserve electronic evidence","Device, account & log-retention inventory worksheet","Third-party / carrier preservation request guide"]},
  {t:"Independent Inspection & ESI Protocol",items:["Motion for independent forensic inspection & mirror imaging","Proposed stipulated ESI & forensic inspection protocol order","Agreed protective order & privilege / keyword-filtering rider","Property-room or on-site forensic imaging transfer order"]},
  {t:"Subpoena & Third-Party Records Rider",items:["Technical production exhibit (native format, UTC timestamps, IP/session logs, CSLI sectors)","Custodial business-records authenticity declaration template","Carrier & cloud return completeness checklist"]},
  {t:"Opposing Lab Audit & Rebuttal Support",items:["Motion to exclude or limit unvalidated forensic output (technical support draft)","Technical rebuttal declaration (validation, hash/custody gaps & artifact limits)","Cross-examination technical issue outline (tool version, raw DB/WAL checks, error limits)","Request for bench notes, audit logs, extraction logs & tool versions"]},
  {t:"TSCM Device Custody & Police Handoff",items:["In-situ photography & safe-removal preservation protocol","Recovered-hardware chain-of-custody record (tracker, SIM/microSD, camera, audio unit)","Examiner declaration of discovery (scope, observed placement & limits — no attribution)","Law-enforcement referral & evidence transfer receipt template"]},
  {t:"TSCM Tracker / SIM Subpoena Rider",items:["Technical exhibit for carrier subpoena (IMEI, ICCID/SIM, IMSI, activation, billing, IP & location logs)","Technical exhibit for vendor / cloud platform subpoena (serial/MAC, bound account, access logs)","Preservation notice to halt carrier & platform log rotation","Recovered-device identifier worksheet (serial, FCC ID, IMEI, ICCID, MAC, power source)"]},
  {t:"TSCM TRO & Protective Order Packet",items:["Examiner factual declaration (RF, NLJD, thermal & optical observations — legal conclusions for court)","Redacted photo & floor-plan / vehicle-diagram exhibit template","Scope & detection-limitations notice for the court","Follow-up inspection & ongoing custody addendum"]}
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

/* Unified static monochrome frieze master + dedicated full-frame per-founder close-up backdrop maps (Seth strictly natural eyes from seth-s6-raw) */
var FOUNDER_PORTRAIT_MAP={
  "nathan-goldman":{bg:"assets/founders/founder-bg-nathan.webp",color:"assets/founders/nathan.webp",code:"nathan"},
  "phillip-jones":{bg:"assets/founders/founder-bg-phillip.webp",color:"assets/founders/phillip-s1.webp",code:"phillip"},
  "seth-wechsler":{bg:"assets/founders/founder-bg-seth.webp",color:"assets/founders/seth-natural-mobile.webp",code:"seth"}
};
/* Interim paraphrases sourced from public professional profiles (provenance logged in studio notes;
   Atlas titles remain pending formal approval — prior organization roles are NOT presented as Atlas titles). */
var FOUNDERS=[
  {slug:"nathan-goldman",name:"Nathan Goldman",short:"Nathan",box:[14.0,42.1,16.6,38.6],plaque:[15.8,85.4,13.0,7.6],
   titleStatus:"Atlas title pending approval · Interim public-source bio",
   lead:"Digital forensic investigations — mobile devices, computers, and cloud accounts",
   bio:"Nathan leads digital forensic investigations involving mobile devices, computers, and cloud accounts. He earned a master’s in digital forensics and cybersecurity from Sam Houston State University and holds CCO, MCFE, and MCVK certifications as listed in his public profile.",
   bioDetail:"Public-fact scope covers acquisition planning, device and cloud artifact examination, and documentation prepared for counsel review. Exact Atlas Forensics role title and full CV link await formal approval before publication.",
   credentials:[
     "M.S., Digital Forensics and Cybersecurity — Sam Houston State University",
     "CCO (Cellebrite Certified Operator)",
     "MCFE & MCVK (Magnet Forensics certifications)"
   ]},
  {slug:"phillip-jones",name:"Phillip Jones",short:"Phillip",box:[41.6,42.1,16.7,38.6],plaque:[43.5,85.4,13.0,7.6],
   titleStatus:"Atlas title pending approval · Interim public-source bio",
   lead:"Surveillance, OSINT, geospatial intelligence, and TSCM",
   bio:"Phillip works across surveillance, open-source and geospatial intelligence, and technical surveillance countermeasures. Public profile entries list him as a Certified Criminal Defense Specialist with Research Electronics International certification in TSCM equipment and methods, with experience examining homes, businesses, and vehicles.",
   bioDetail:"Public-fact scope encompasses field inspection methods across residential, commercial, and vehicle environments alongside open-source and geospatial corroboration. Exact Atlas Forensics role title and verified CV remain pending approval.",
   credentials:[
     "Certified Criminal Defense Specialist (public profile listing)",
     "Research Electronics International (REI) certification in TSCM equipment & methods",
     "Experience examining homes, businesses, and vehicles; OSINT & geospatial intelligence"
   ]},
  {slug:"seth-wechsler",name:"Seth Wechsler",short:"Seth",box:[69.3,42.1,16.7,38.6],plaque:[71.2,85.4,13.0,7.6],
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
var STOPNAME=["Home","Why Atlas · Acquisition","Digital Forensics · Analysis","TSCM Overview","Why Atlas · Chain of Custody","Why Atlas · Discreet Matters","Atlas Operating Procedures","Logistics","TSCM Inspections","Attorney Resources","Divisions","Strategic Partners","Atlas Advantage","Home","About Us","Operating Procedures · Details"];
var STOPROUTE=["home","why","services","services","why","why","why","why","services","counsel","services","services","why","home","team","why-proof"];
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
  var walkIdx=k===1?1:k===4?2:k===5?3:0;
  if(walkIdx){var g=DIVS[k-1];return 'Why Atlas · Protocol '+walkIdx+' of 3 <em>—</em> '+esc(g.plaque)}
  return esc(STOPNAME[k]);
}

/* ---------------------------------------------------------------------
   Services — panels, medallions, walk sprites
--------------------------------------------------------------------- */
var medalsEl=$("#medallions"),spritesEl=$("#sprites");
/* Slim linear walkthrough: Home -> Divisions -> Why Atlas -> Atlas Advantage -> Attorney Resources (SOP sequences live inside DF & TSCM Operating Procedures tabs) */
var snakeTrack="df";
var SNAKE_ORDER={
  df:[{k:0},{k:10},{k:6},{k:12},{k:9}],
  tscm:[{k:0},{k:10},{k:6},{k:12},{k:9}]
};
var LOADOUT_ELAB={
  atlas:[
    {tag:"Bare media & systems",text:"Every bare drive and computer is imaged across Mac, Windows, and Linux (HDD, SSD, M.2 NVMe, and external media) through a hardware write-blocker so timestamps and unallocated regions stay untouched."},
    {tag:"Large productions",text:"Multi-terabyte discovery exports, law-enforcement extractions, and cloud archives are ingested onto isolated case storage and hashed with SHA-256 at intake so every reviewed file matches what you delivered."},
    {tag:"Serialized sealing",text:"Each physical item receives a photographed intake condition note and tamper-evident seal number linked to an opaque case identifier before moving to restricted storage."},
    {tag:"End-to-end logistics",text:"Coordinated courier pickup, counsel-office drop-off, and property-room / law-enforcement scheduling are handled with written transfer receipts — merging intake logistics right into acquisition."}
  ],
  themis:[
    {tag:"RF isolation",text:"Wireless handsets enter an RF-shielded Faraday pouch tagged strictly with an opaque barcode identifier — blocking remote-wipe signals and incoming sync traffic without exposing personal names on the exterior bag."},
    {tag:"Hardware bus guard",text:"Every bare drive connects through a dedicated hardware write-blocker before imaging begins, allowing read-only sector access without changing timestamps, mount counters, or unallocated space on original media."},
    {tag:"Restricted storage",text:"Original media rests inside access-controlled physical storage while analysis happens strictly on encrypted, matter-isolated working copies — never commingled across cases or separate entities."},
    {tag:"SHA-256 verified",text:"Each handoff records UTC timestamp, releasing and receiving personnel, serialized seal condition, and matching SHA-256 cryptographic hashes across acquisition, working-copy load, and return."}
  ],
  soteria:[
    {tag:"Concept · planned",text:"Proposed hardened loaner-handset program designed for safety-sensitive transitions while a personal phone undergoes authorized preservation. Subject to engagement scope and legal authority."},
    {tag:"Signal isolation",text:"RF-shielded Faraday pouch provided for controlled transport or staging so isolated devices cannot transmit location telemetry or receive destructive remote commands during transit."},
    {tag:"Account hygiene",text:"Hardware security key option supporting safer post-review credential rotation once counsel or an advocate confirms the client has safe independent access."},
    {tag:"Client-set schedule",text:"You designate safe call windows, approved channels, and neutral billing descriptors — zero unsolicited follow-up emails or branded voicemails; safety planning always remains with qualified advocates."}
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
    if(node.k===10&&typeof window.__resetServicesToAgora==="function")window.__resetServicesToAgora(kNow!==10);
    pushRouteHash(hashForStop(node.k,false));
  }
  return goStop(node.k,dur,forceAnim).then(function(){syncSnakePills()});
}
function svcRailHtml(){return ""}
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
     '<button class="u-btn-sec" type="button" data-tmode-jump="room">Corporate TSCM →</button>'
    :"";
  var sampleBtns=(SVC_SAMPLE[g.id]||[]).map(function(sp){return '<button class="svc-sample-btn" type="button" data-read="'+sp[0]+'">'+esc(sp[1])+'</button>'}).join("");
  sec.innerHTML='<img class="m-statue" '+(desk()?'data-lazy-src':'src')+'="'+g.cut+'" data-fb="'+g.img+'" alt="'+esc(g.alt)+' (illustrative render)" width="896" height="1200" decoding="async">'+
    '<div class="panel">'+
      svcRailHtml(k)+
      '<div class="kick">'+(g.track==="DF"?"Digital Forensics":g.track==="TSCM"?"TSCM · Counter-Surveillance":"Cross-Practice Protocol")+' · '+esc(g.status)+'</div>'+
      '<h2 id="svcT'+k+'">'+esc(g.title)+'</h2>'+
      '<p class="emb">'+esc(g.emblem)+'</p>'+
      '<p class="body">'+esc(g.body)+'</p>'+
      '<div class="loadout" data-lo-div="'+g.id+'"><div class="lo-h"><span class="kick">What You Receive</span><span class="n">select any tile for detail</span></div><ul>'+
        g.load.map(function(l,li){return '<li class="'+(li===0?'is-m1-on':'')+'" data-lo-idx="'+li+'" role="button" tabindex="0" aria-pressed="'+(li===0?'true':'false')+'"><span class="m1-dot" aria-hidden="true"></span><span class="ico">'+icon(l[0])+'</span><b>'+esc(l[1])+'</b><small>'+esc(l[2])+'</small></li>'}).join("")+'</ul>'+
        (function(){var elList=LOADOUT_ELAB[g.id];var firstE=elList&&elList[0];return '<div class="lo-elab m1-elab" aria-live="polite"><div><span class="m1e-k">'+esc(g.short)+' · Detail 01</span><h4 class="m1e-t">'+esc(g.load[0][1])+'</h4><p class="m1e-p">'+esc(firstE?firstE.text:g.load[0][2])+'</p></div><span class="m1e-tag">'+esc(firstE?firstE.tag:("1 of "+g.load.length))+'</span></div>'})()+
      '</div>'+
      '<p class="caveat">'+esc(g.caveat)+'</p>'+
      '<div class="acts"><button class="act" type="button" data-go="retain" data-obj="'+g.obj+'">'+esc(g.cta)+'</button>'+tscmExtra+'</div>'+
    '</div>';

  var s=doc.createElement("div");
  s.className="spr st";
  /* Only fetch the 2 visible Home statues eagerly (Atlas left + Lady Justice right); defer off-screen cutouts until approached! */
  var initImgHtml=k===1
    ?'<img class="atlas-static-body" src="assets/atlas-body-cut.webp" data-fb="'+g.img+'" alt="" width="896" height="1200" fetchpriority="high" decoding="async"><div class="home-gyro-rig" data-gyro-rig="home" aria-hidden="true"><canvas id="atlasGyroCv" width="520" height="520"></canvas></div>'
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
      act:"DF SOP · Acquisition →",attr:'data-svc-sec="df" data-svc-focus="__sop:0"'
    },
    {
      n:"02",t:"Preservation & Chain of Custody",sub:"Protecting evidentiary integrity through return",
      std:isCiv
        ?["Standardized labeling, serial capture, and intake documentation","Unbroken, signed chain-of-custody records across transfers","Working from protected copies rather than altering original devices","Secure, access-controlled physical storage until authorized return"]
        :["Standardized evidence labeling, serial capture, and contemporaneous physical description","Unbroken, signed chain-of-custody documentation recording each transfer","Read-only preservation practices and cryptographic integrity checks consistent with published guidance","Access-controlled physical evidence storage maintained through authorized return or disposition"],
      adv:isCiv
        ?["<b>Multi-stage SHA-256 verification:</b> Checks recorded at acquisition, working-copy load, and delivery to confirm identical copies","<b>Protective handling controls:</b> Tamper-evident seals, RF-shielding pouches, and dry/wet storage options when appropriate","<b>Sealed handoff log in Themis</b> <em>(tentative name)</em>: Photograph-backed transfer records available to review on request"]
        :["<b>Multi-stage SHA-256 verification:</b> Cryptographic digests logged at acquisition, working-copy load, and production","<b>Protective storage protocol:</b> Tamper-evident seals, Faraday/RF isolation, nitrile handling where warranted &amp; controlled dry/wet storage","<b>Auditable handoff trail in Themis</b> <em>(tentative internal name)</em>: Timestamped physical and courier logs prepared for stipulation or foundation"],
      act:"DF SOP · Chain of Custody →",attr:'data-svc-sec="df" data-svc-focus="__sop:1"'
    },
    {
      n:"03",t:"Analysis & Methodology",sub:"Mobile, computer media, cloud, network & TSCM",
      std:isCiv
        ?["Recognized, licensed forensic software suitable for the device or record type","Methodical review focused on the dates, accounts, or questions authorized","Attention to metadata, time zones, and indicators of deleted items","Organized examiner notes supporting how observations were reached"]
        :["Recognized, validated forensic acquisition and parsing tools with documented versions","Methodical, scope-aligned examination of relevant artifacts, logs, accounts, and communications","Objective evaluation of timestamps, metadata, and deleted-record indicators","Contemporaneous examination notes allowing another qualified practitioner to follow the work"],
      adv:isCiv
        ?["<b>Manual verification beneath automated flags:</b> Checks deeper database structures to clarify whether items were removed by a user, cleared by an app, or altered by an update","<b>Broad computer &amp; drive coverage:</b> Mac and Windows HDDs, SSDs, M.2 NVMe &amp; external drives reviewed alongside phones, accounts, and carrier logs","<b>Alternative-explanation checks:</b> Evaluates other realistic technical causes so findings stay grounded in full context"]
        :["<b>Manual raw artifact verification:</b> SQLite WAL and freelist inspection paired with targeted scripts to help distinguish user deletion from retention cleanup or OS re-sync","<b>Unified Mac &amp; Windows media coverage:</b> APFS/NTFS examination across HDDs, SSDs, M.2 NVMe &amp; external drives alongside mobile, cloud, network &amp; CSLI","<b>Competing-hypothesis review:</b> Pre-analysis discovery context (or blinded review on request); tool outputs documented strictly as observations"],
      act:"Explore Divisions →",attr:'data-go="services"'
    },
    {
      n:"04",t:"Reports, Exhibits & Demonstratives",sub:"Written findings & courtroom visual records",
      std:isCiv
        ?["Clear, objective written report summarizing what was reviewed and found","Supporting tables, copies, or lists tied to the examined records","Honest discussion of technical limits and what could not be examined"]
        :["Objective written technical examination report documenting scope, methods, tools, observations, and limitations","Structured artifact appendices, tables, or native export schedules traceable to the examined source","Supporting excerpts or summary visuals where appropriate to clarify technical records for non-technical readers"],
      adv:isCiv
        ?["<b>Plain-English modular format:</b> Separates verified observations from gaps and states limits clearly without unnecessary technical filler","<b>Tailored visual timelines &amp; exhibits:</b> Clear chronological sequences built strictly around the factual questions in your matter"]
        :["<b>Source-linked modular reports:</b> Traceable artifact citations, explicit methodological limits, and scoped sections tailored to the issues in dispute","<b>Custom court &amp; jury demonstratives:</b> Source-backed visual timelines, CSLI sector-coverage maps, message threads &amp; comparison graphics"],
      note:"Separate from formal deliverables, routine logged case status and opt-in correspondence are maintained independently.",
      act:"DF SOP · Analysis & Reporting →",attr:'data-svc-sec="df" data-svc-focus="__sop:2"'
    },
    {
      n:"05",t:"Expert Testimony & Trial Prep",sub:"Broad duties supporting effective assistance of counsel",cls:"is-testimony",
      std:isCiv
        ?["Availability for hearings, depositions, and trial proceedings","Preparation with your attorney covering scope, methods, and expected questions","Impartial, factual testimony grounded strictly in verified records","Clear explanation of technical concepts and their limits for judges and juries"]
        :["Availability and responsiveness for hearings, depositions, and trial testimony","Pre-testimony preparation with retaining counsel covering scope, qualifications, methodology, and direct examination","Objective, impartial, non-advocacy testimony grounded strictly in verified examination records and stated limitations","Readiness to explain technical findings, methodology, and uncertainty accurately to judges and juries"],
      adv:isCiv
        ?["<b>Flexible trial-prep scheduling:</b> Dedicated sessions held in person or via Zoom for both direct and cross-examination","<b>Independent cross-examination preparation:</b> We independently anticipate and prepare for the most tenacious cross-examination from opposing counsel ahead of court","<b>Aligned courtroom exhibits:</b> Plain, source-backed visual handouts organized in advance of your hearing date"]
        :["<b>Flexible in-person or Zoom trial prep:</b> Direct- and cross-examination preparation sessions scheduled around counsel’s calendar","<b>Independent cross-examination preparation:</b> We publicly commit to independently anticipating and preparing for the most tenacious cross-examination from opposing counsel — testing assumptions, tool boundaries, and alternative explanations ahead of testimony","<b>Foundation &amp; qualification alignment:</b> Source-cited timelines, qualification materials, and foundation checklists prepared in advance"],
      act:"DF SOP · Discreet Matters →",attr:'data-svc-sec="df" data-svc-focus="__sop:3"'
    },
    {
      n:"06",t:"Investigative & Legal Network",sub:"Trusted referrals & multidisciplinary coordination",
      std:isCiv
        ?["Focus limited strictly to the single device, account, or inspection submitted","Clients left searching on their own when a matter reaches beyond technical forensics","No established referral guidance routing related legal or investigative questions"]
        :["Single-discipline scope concluding once the examination or inspection report ships","No coordinated referral channel when technical records intersect with parallel legal, field, or financial issues","Counsel left sourcing vetted outside specialists separately under active case deadlines"],
      adv:isCiv
        ?["<b>Well-established investigative talent network:</b> Access to seasoned professionals across complementary disciplines so we can direct you to the right channel for the strongest possible outcome","<b>Trusted attorney contacts:</b> Direct introductions to vetted legal counsel when formal representation, protective relief, or court action is needed","<b>Field, background &amp; financial specialists:</b> A robust network spanning criminal defense investigators, surveillance operatives, background investigators, forensic accountants, and cryptocurrency &amp; blockchain experts"]
        :["<b>Well-established multidisciplinary talent network:</b> Directs counsel and referred clients to the appropriate channels across complex matters so nothing falls between disciplines","<b>Trusted legal referral contacts:</b> Established attorney contacts for specialized litigation, co-counsel support, conflicts, or jurisdictional alignment","<b>Vetted investigative &amp; tracing specialists:</b> A robust network of criminal defense investigators, surveillance operatives, background investigators, forensic accountants, and cryptocurrency &amp; blockchain tracing experts"],
      note:"Atlas Forensics is not a law firm and does not provide legal advice. Introductions connect clients with independent legal and investigative professionals engaged under their own licensing, scope, and authorization.",
      act:"Request an Introduction →",attr:'data-go="retain" data-intake-ctx="Why Atlas · Investigative & Legal Network"'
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
          '<span class="aa-tbl-cap">Industry Standard &amp; the Atlas Advantage · Six Engagement Areas</span>'+
        '</div>'+
        '<div class="aa-tbl-head" id="aaTblHead" role="row" aria-label="Comparison column headings">'+
          '<div class="aa-th is-stage" role="columnheader">Stage</div>'+
          '<div class="aa-th is-std" role="columnheader"><span>Industry Standard</span><small>Expected professional duties · upheld at Atlas</small></div>'+
          '<div class="aa-th is-adv" role="columnheader"><span>Atlas Advantage</span><small>Where Atlas adds additional depth</small></div>'+
        '</div>'+
        '<div class="aa-cards is-3col" role="rowgroup">'+
          rows.map(function(r){
            return '<article class="aa-pcard is-3col'+(r.cls?" "+r.cls:"")+'" role="row">'+
              '<div class="aa-stage" role="rowheader"><span>Stage '+esc(r.n)+'</span><b>'+esc(r.t)+'</b><small>'+esc(r.sub)+'</small><button type="button" class="aa-stage-lnk" '+(r.attr||('data-go="'+r.go+'"'))+'>'+esc(r.act)+'</button></div>'+
              '<div class="aa-std" role="cell"><span class="aa-mob-lbl">Industry Standard</span><ul>'+r.std.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul></div>'+
              '<div class="aa-adv" role="cell"><span class="aa-mob-lbl is-adv">Atlas Advantage</span><ul>'+r.adv.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>'+
                (r.note?'<p class="aa-adv-note">'+r.note+'</p>':"")+
              '</div>'+
            '</article>';
          }).join("")+
        '</div>'+
      '</div>'+
      '<div class="aa-cav">'+
        '<span>Disciplined methodology — not a guarantee of outcome or detection. Written procedures reference SWGDE &amp; NIST CFTT published guidance; no accreditation claimed.</span>'+
        '<span><button type="button" class="why-chip" data-go="services">Explore Divisions →</button></span>'+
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
var curBundleIdx=0,selectedBundles=[0],bundleChecks={},ocrState=null,previewTab=0,lastCompAnchor=0,softLockPending=null,REQUIRED_OCR_KEYS=["attorney","court","caseNo","docDate"];
function getActiveBundles(){
  if(typeof briefState!=="undefined"&&(!briefState.matter||!briefState.track))return [];
  var seen={},out=[];
  (selectedBundles||[]).forEach(function(bi){
    if(typeof bi==="number"&&BUNDLES[bi]&&!seen[bi]){seen[bi]=true;out.push(bi)}
  });
  out.sort(function(a,b){return a-b});
  return out;
}
function getAllFlatComponents(){
  var out=[];
  getActiveBundles().forEach(function(bi){
    var b=BUNDLES[bi],chk=getChecks(bi);
    b.items.forEach(function(name,idx){
      out.push({b:bi,idx:idx,name:name,bundleTitle:b.t,checked:!!chk[idx]});
    });
  });
  return out;
}
function getSelectedDocEntries(){
  return getAllFlatComponents().filter(function(en){return en.checked});
}
function getAllDocCount(){
  return getActiveBundles().reduce(function(sum,bi){return sum+BUNDLES[bi].items.length},0);
}
function getActiveFieldKeys(){
  var activeB=getActiveBundles();
  var canon=["attorney","court","caseNo","docDate","trialDate","opposingParty","devicesScope","carrierVendor","deviceIds","incidentDate"];
  if(!activeB.length)return [];
  var out=[];
  canon.forEach(function(ck){
    if(activeB.some(function(bi){return (typeof BUNDLE_OCR_FIELDS==="undefined"||!BUNDLE_OCR_FIELDS[bi]||BUNDLE_OCR_FIELDS[bi].indexOf(ck)>=0)}))out.push(ck);
  });
  return out;
}
function getFieldStats(){
  var keys=getActiveFieldKeys();
  var fields=(ocrState&&ocrState.fields)||{};
  var prov=(ocrState&&ocrState.provenance)||{};
  var filled=0,prefilled=0,reqTotal=0,reqFilled=0,missingReq=[];
  keys.forEach(function(k){
    var v=String(fields[k]||"").trim();
    var isReq=REQUIRED_OCR_KEYS.indexOf(k)>=0;
    if(isReq)reqTotal++;
    if(v){
      filled++;
      if(isReq)reqFilled++;
      if(prov[k])prefilled++;
    }else if(isReq){
      missingReq.push(k);
    }
  });
  return {keys:keys,total:keys.length,filled:filled,prefilled:prefilled,reqTotal:reqTotal,reqFilled:reqFilled,missingReq:missingReq};
}
function hasLoadedFileOrData(){
  var st=getFieldStats();
  return !!(st.filled>0||(ocrState&&(ocrState.rawText||ocrState.imgUrl||(ocrState.sourceBadge&&ocrState.sourceBadge!=="Live draft"&&ocrState.sourceBadge!=="Local memory"))));
}
function updateFieldCounter(){
  var st=getFieldStats();
  var cntEl=$("#pfCounterTxt"),subEl=$("#pfCounterSub"),barEl=$("#pfMeterFill"),clrAll=$("#ocrClear"),subBtn=$("#pfSubmitBtn"),fsEl=$("#ocrFileStatus"),rmBtn=$("#ocrWipeTop");
  var pct=st.total?Math.round((st.filled/st.total)*100):0;
  if(cntEl){
    cntEl.textContent=st.filled+" of "+st.total+" filled";
    cntEl.classList.toggle("is-complete",st.total>0&&st.reqFilled===st.reqTotal);
  }
  if(subEl){
    var parts=[];
    if(st.reqTotal)parts.push(st.reqFilled+"/"+st.reqTotal+" required");
    if(st.prefilled)parts.push(st.prefilled+" pre-filled");
    subEl.textContent=parts.join(" · ");
  }
  if(barEl){
    barEl.style.width=pct+"%";
    barEl.classList.toggle("is-complete",st.total>0&&st.reqFilled===st.reqTotal);
  }
  if(clrAll){
    clrAll.disabled=!hasLoadedFileOrData();
  }
  var hasFile=!!(ocrState&&(ocrState.rawText||ocrState.imgUrl||(ocrState.sourceBadge&&ocrState.sourceBadge!=="Live draft"&&ocrState.sourceBadge!=="Local memory")));
  if(fsEl){
    fsEl.textContent=hasFile?(ocrState.label||"Loaded in RAM"):"Optional · RAM only";
    fsEl.classList.toggle("is-loaded",hasFile);
  }
  if(rmBtn)rmBtn.disabled=!hasFile;
  var fields=(ocrState&&ocrState.fields)||{};
  $$(".ed-pf-row[data-pf-key]",ocrOut).forEach(function(row){
    var k=row.getAttribute("data-pf-key");
    var hasV=!!String(fields[k]||"").trim();
    var oneBtn=$(".ed-pf-one-clr",row);
    if(oneBtn)oneBtn.disabled=!hasV;
    if(hasV)row.classList.remove("is-missing-req");
  });
  var selDocs=getSelectedDocEntries().length;
  if(subBtn){
    subBtn.textContent="Submit Selected ("+selDocs+")";
    subBtn.disabled=selDocs===0;
  }
  renderSoftLockBanner();
  if(typeof window.__syncDockPos==="function")window.__syncDockPos();
}
function renderSoftLockBanner(){
  var box=$("#pfSoftLock");
  if(!box)return;
  if(!softLockPending){box.hidden=true;box.innerHTML="";return}
  var st=getFieldStats();
  if(!st.missingReq.length){
    softLockPending=null;
    box.hidden=true;box.innerHTML="";
    return;
  }
  var labels=st.missingReq.map(function(k){return (typeof OCR_FIELD_META!=="undefined"&&OCR_FIELD_META[k])?OCR_FIELD_META[k].lbl:k});
  var actLbl=softLockPending==="export"?"Export Anyway →":"Submit Anyway →";
  box.hidden=false;
  box.innerHTML=
    '<div class="pf-sl-msg"><strong>'+st.missingReq.length+' required '+(st.missingReq.length===1?'field is':'fields are')+' still blank:</strong> '+esc(labels.join(", ").replace(/\.+$/,""))+'.</div>'+
    '<div class="pf-sl-acts">'+
      '<button type="button" class="pf-sl-btn" data-sl-focus="'+esc(st.missingReq[0])+'">Jump to First Blank</button>'+
      '<button type="button" class="pf-sl-btn is-go" data-sl-proceed="'+esc(softLockPending)+'">'+actLbl+'</button>'+
      '<button type="button" class="pf-sl-x" data-sl-dismiss="1" aria-label="Dismiss reminder">✕</button>'+
    '</div>';
}
function checkRequiredSoftLock(action,onProceed){
  var st=getFieldStats();
  if(st.missingReq.length){
    softLockPending=action;
    $$(".ed-pf-row[data-pf-key]",ocrOut).forEach(function(row){
      var k=row.getAttribute("data-pf-key");
      row.classList.toggle("is-missing-req",st.missingReq.indexOf(k)>=0);
    });
    renderSoftLockBanner();
    var firstInp=ocrOut&&$('input[data-ocr-f="'+st.missingReq[0]+'"]',ocrOut);
    if(firstInp){
      var sc=$(".ed-pf-scroll",ocrOut);
      if(sc&&firstInp.closest(".ed-pf-row"))firstInp.closest(".ed-pf-row").scrollIntoView({behavior:reduced()?"auto":"smooth",block:"nearest"});
      firstInp.focus();
    }
    return false;
  }
  softLockPending=null;
  renderSoftLockBanner();
  onProceed();
  return true;
}
function getChecks(i){
  var len=BUNDLES[i].items.length;
  if(!bundleChecks[i]||bundleChecks[i].length!==len){
    bundleChecks[i]=BUNDLES[i].items.map(function(){return true}); /* default: EVERYTHING selected! */
  }
  return bundleChecks[i];
}
var BUNDLE_GROUPS=[
  {label:"Appointment & Engagement",meta:"01–03",ids:[0,1,2]},
  {label:"Digital Forensics · Discovery",meta:"04–08",ids:[7,8,9,10,3]},
  {label:"Testimony & Rebuttal",meta:"09–11",ids:[4,5,11]},
  {label:"TSCM Litigation Support",meta:"12–14",ids:[12,13,14]},
  {label:"Targeted Draft",meta:"15",ids:[6]}
];
objsEl.innerHTML=BUNDLE_GROUPS.map(function(grp){
  var rows=grp.ids.map(function(i){
    var b=BUNDLES[i];
    if(!b)return "";
    return '<li data-b-row="'+i+'" class="cm-b-row'+(i===0?' is-selected is-focused':'')+'">'+
      '<input type="checkbox" class="cm-b-cb" data-b-chk="'+i+'" aria-label="Select '+esc(b.t)+' bundle"'+(i===0?' checked':'')+'>'+
      '<button type="button" class="ed-row-btn" aria-pressed="'+(i===0)+'" data-b="'+i+'">'+
        '<span class="ed-row-txt"><b>'+esc(b.t)+'</b><small>'+b.items.length+' files</small></span>'+
      '</button>'+
    '</li>';
  }).join("");
  return '<li class="objs-grp-hd" aria-hidden="true"><span>'+esc(grp.label)+'</span><i>'+esc(grp.meta)+'</i></li>'+rows;
}).join("");
function syncBundleRailUi(){
  var hasMatter=!!(typeof briefState!=="undefined"&&briefState.matter);
  var hasTrack=!!(hasMatter&&typeof briefState!=="undefined"&&briefState.track);
  var active=hasTrack?getActiveBundles():[];
  var hasBundles=active.length>0;

  var s2=$("#cmStep2"),s3=$("#cmStep3"),s4=$("#cmStep4"),s5=$("#cmStep5");
  if(s2){s2.classList.toggle("is-locked",!hasMatter);s2.setAttribute("aria-disabled",hasMatter?"false":"true");$$("button",s2).forEach(function(b){b.disabled=!hasMatter})}
  if(s3){s3.classList.toggle("is-locked",!hasTrack);s3.setAttribute("aria-disabled",hasTrack?"false":"true");$$("button,input",s3).forEach(function(el){el.disabled=!hasTrack})}
  if(s4){s4.classList.toggle("is-locked",!hasBundles);s4.setAttribute("aria-disabled",hasBundles?"false":"true")}
  if(s5){s5.classList.toggle("is-locked",!hasBundles);s5.setAttribute("aria-disabled",hasBundles?"false":"true");$("#ocrPick")&&($("#ocrPick").disabled=!hasBundles);$("#ocrDemo")&&($("#ocrDemo").disabled=!hasBundles)}

  var ctxEl=$("#cmCtxSummary");
  if(ctxEl){
    var cParts=[];
    if(hasMatter)cParts.push(briefState.matter==="civil"?"Civil Case":"Criminal Case");
    if(hasTrack)cParts.push(briefState.track==="retained"?"Privately Retained":"Court-Appointed");
    if(active.length)cParts.push(active.length===1?BUNDLES[active[0]].t:(active.length+" Packets"));
    ctxEl.textContent=cParts.join(" · ");
    ctxEl.hidden=!cParts.length;
  }
  var st1=$("#cmSt1"),st2=$("#cmSt2");
  if(st1)st1.textContent=hasMatter?(briefState.matter==="civil"?"Civil":"Criminal"):"Choose one";
  if(st2)st2.textContent=!hasMatter?"Step 1 first":(hasTrack?(briefState.track==="retained"?"Retained":"Appointed"):"Choose one");

  $$("#cmMatterPills [data-cm-matter]").forEach(function(btn){
    btn.setAttribute("aria-pressed",(hasMatter&&briefState.matter===btn.getAttribute("data-cm-matter"))?"true":"false");
  });
  $$("#cmTrackPills [data-cm-track]").forEach(function(btn){
    btn.setAttribute("aria-pressed",(hasTrack&&briefState.track===btn.getAttribute("data-cm-track"))?"true":"false");
  });
  $$("li[data-b-row]",objsEl).forEach(function(li){
    var bi=+li.getAttribute("data-b-row");
    var isSel=active.indexOf(bi)>=0;
    var isFoc=(bi===curBundleIdx&&isSel);
    li.classList.toggle("is-selected",isSel);
    li.classList.toggle("is-focused",isFoc);
    var cb=$("input[data-b-chk]",li);if(cb)cb.checked=isSel;
    var btn=$("button[data-b]",li);if(btn)btn.setAttribute("aria-pressed",isSel?"true":"false");
  });
  var visRows=$$("li[data-b-row]:not(.is-excluded)",objsEl).length;
  var expSpan=$("#cmExpandTab span");
  if(expSpan)expSpan.textContent=hasTrack?("Packets ("+active.length+"/"+visRows+")"):"Packets";
}
function ensureDefaultDraftPreview(){
  if(!ocrState){
    ocrState={label:"Blank draft template",sourceBadge:"Live draft",provenance:{},conflict:null,seen:{},reviewed:true,modeNote:"Drop a document on the left to prefill fields automatically, or click any component to preview its draft.",fields:{attorney:(typeof briefState!=="undefined"&&briefState&&briefState.attorney)||"",court:"",caseNo:"",docDate:"",trialDate:"",opposingParty:"",devicesScope:"",carrierVendor:"",deviceIds:"",incidentDate:""},rawText:"",imgUrl:null};
  }
  if(s8El)s8El.classList.add("has-preview","triage-min");
}
function renderPacketChecklist(){
  var active=getActiveBundles();
  var flat=getAllFlatComponents();
  var entries=flat.filter(function(en){return en.checked});
  var totalFiles=flat.length;
  var selCount=entries.length;
  if(!active.length){
    var whyTxt=(typeof briefState!=="undefined"&&!briefState.matter)?"Step 1 first":((typeof briefState!=="undefined"&&!briefState.track)?"Step 2 first":"Select a bundle");
    packetEl.innerHTML=
      '<div class="cm-step-hd"><span class="cm-step-n">01</span><span class="cm-step-t">Components</span><i class="cm-step-st">'+whyTxt+'</i></div>'+
      '<p class="pk-empty-msg">Use ← Change above to pick a case type, funding track, and packet.</p>';
    updateFieldCounter();
    return;
  }
  var curEntry=(previewTab>=0&&previewTab<entries.length)?entries[previewTab]:(entries[0]||null);
  var isMulti=active.length>1;
  var flatIdx=0;
  var listHtml=active.map(function(bi){
    var b=BUNDLES[bi],chk=getChecks(bi);
    var bOn=chk.filter(Boolean).length;
    var grpNum=(bi+1)<10?("0"+(bi+1)):String(bi+1);
    var grpHd=isMulti?('<li class="pk-grp-hd" aria-hidden="true"><span>'+grpNum+' · '+esc(b.t)+'</span><i>'+bOn+'/'+b.items.length+'</i></li>'):"";
    var rows=b.items.map(function(x,idx){
      var on=!!chk[idx];
      var isPrev=!!(curEntry&&curEntry.b===bi&&curEntry.idx===idx);
      var myFlat=flatIdx++;
      return '<li class="pk-doc-row'+(isPrev?" is-previewing":"")+(on?" is-checked":" is-off")+'" data-flat-idx="'+myFlat+'" data-pk-b="'+bi+'" data-pk-idx="'+idx+'">'+
        '<input type="checkbox" class="pk-doc-cb" data-flat-idx="'+myFlat+'" data-pk-b="'+bi+'" data-pk-idx="'+idx+'" aria-label="Include '+esc(x)+'"'+(on?" checked":"")+'>'+
        '<button type="button" class="pk-doc-btn" data-flat-idx="'+myFlat+'" data-pk-b="'+bi+'" data-pk-idx="'+idx+'" data-pk-preview="1" aria-current="'+(isPrev?"true":"false")+'">'+
          '<span>'+esc(x)+'</span>'+
          (isPrev?'<i class="pk-prev-cue" aria-hidden="true">Viewing</i>':'')+
        '</button>'+
      '</li>';
    }).join("");
    return grpHd+rows;
  }).join("");
  packetEl.innerHTML=
    '<div class="cm-step-hd">'+
      '<span class="cm-step-n">01</span>'+
      '<span class="cm-step-t">Components</span>'+
      '<span class="pk-hdr-tools"><b class="pk-cnt">'+selCount+'/'+totalFiles+'</b><button type="button" class="pk-mini" data-pk-all="1">Select All</button><span class="pk-sep" aria-hidden="true">·</span><button type="button" class="pk-mini is-clr" data-pk-all="0">Clear All</button></span>'+
    '</div>'+
    '<div class="pk-select-box" id="pkSelectBox" role="listbox" aria-multiselectable="true" aria-label="Bundle components (Shift-click, Ctrl or Cmd-click, or drag box to select)">'+
      '<ul class="pk-list">'+listHtml+'</ul>'+
      '<div class="pk-marquee" id="pkMarquee" hidden aria-hidden="true"></div>'+
    '</div>'+
    '<div class="pk-box-hint">Click to preview · Shift, Ctrl/Cmd, or drag box to select</div>';
  updateFieldCounter();
}
function showBundle(i,opts){
  opts=opts||{};
  if(typeof i==="number"&&BUNDLES[i]){
    curBundleIdx=i;
    if(!opts.keepMulti)selectedBundles=[i];
    else if(!opts.allowEmpty&&selectedBundles.indexOf(i)<0)selectedBundles.push(i);
  }
  syncBundleRailUi();
  if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
  ensureDefaultDraftPreview();
  if(typeof renderOcrFieldsForBundle==="function")renderOcrFieldsForBundle();
  renderPacketChecklist();
  renderDocPreview();
}
/* Desktop selection semantics inside Bundle Components box: checkbox toggle, plain click preview, Shift-click range, Cmd/Ctrl-click toggle, & drag marquee box-select */
packetEl.addEventListener("change",function(e){
  var cb=e.target.closest("input[data-pk-idx]");
  if(!cb)return;
  var bi=+cb.getAttribute("data-pk-b");
  var idx=+cb.getAttribute("data-pk-idx");
  var fIdx=+cb.getAttribute("data-flat-idx");
  var chk=getChecks(bi);
  chk[idx]=!!cb.checked;
  lastCompAnchor=fIdx;
  var entries=getSelectedDocEntries();
  if(chk[idx]){
    var found=entries.findIndex(function(en){return en.b===bi&&en.idx===idx});
    if(found>=0)previewTab=found;
  }else if(previewTab>=entries.length){
    previewTab=Math.max(0,entries.length-1);
  }
  renderPacketChecklist();
  renderDocPreview();
});
var pkMarqState=null,pkSuppressClick=false;
packetEl.addEventListener("mousedown",function(e){
  if(e.button!==0)return;
  var box=e.target.closest("#pkSelectBox");
  if(!box||e.target.closest("input[data-pk-idx]"))return;
  var br=box.getBoundingClientRect();
  pkMarqState={
    box:box,
    startX:e.clientX-br.left+box.scrollLeft,
    startY:e.clientY-br.top+box.scrollTop,
    curX:e.clientX-br.left+box.scrollLeft,
    curY:e.clientY-br.top+box.scrollTop,
    active:false,
    additive:!!(e.shiftKey||e.metaKey||e.ctrlKey),
    hitFlats:[]
  };
});
doc.addEventListener("mousemove",function(e){
  if(!pkMarqState)return;
  var box=pkMarqState.box;
  var br=box.getBoundingClientRect();
  pkMarqState.curX=clamp(e.clientX-br.left+box.scrollLeft,0,box.scrollWidth);
  pkMarqState.curY=clamp(e.clientY-br.top+box.scrollTop,0,box.scrollHeight);
  var dx=Math.abs(pkMarqState.curX-pkMarqState.startX),dy=Math.abs(pkMarqState.curY-pkMarqState.startY);
  if(!pkMarqState.active&&(dx>5||dy>5)){
    pkMarqState.active=true;
    box.classList.add("is-box-selecting");
  }
  if(!pkMarqState.active)return;
  e.preventDefault();
  var x1=Math.min(pkMarqState.startX,pkMarqState.curX),x2=Math.max(pkMarqState.startX,pkMarqState.curX);
  var y1=Math.min(pkMarqState.startY,pkMarqState.curY),y2=Math.max(pkMarqState.startY,pkMarqState.curY);
  var mq=$("#pkMarquee",box);
  if(mq){
    mq.hidden=false;
    mq.style.left=x1+"px";mq.style.top=y1+"px";
    mq.style.width=Math.max(2,x2-x1)+"px";mq.style.height=Math.max(2,y2-y1)+"px";
  }
  var hits=[];
  $$(".pk-doc-row[data-flat-idx]",box).forEach(function(row){
    var rr=row.getBoundingClientRect();
    var ry1=rr.top-br.top+box.scrollTop,ry2=rr.bottom-br.top+box.scrollTop;
    var rx1=rr.left-br.left+box.scrollLeft,rx2=rr.right-br.left+box.scrollLeft;
    var hit=!(rx2<x1||rx1>x2||ry2<y1||ry1>y2);
    row.classList.toggle("is-marquee-hit",hit);
    if(hit)hits.push({b:+row.getAttribute("data-pk-b"),idx:+row.getAttribute("data-pk-idx"),flat:+row.getAttribute("data-flat-idx")});
  });
  pkMarqState.hitFlats=hits;
});
doc.addEventListener("mouseup",function(){
  if(!pkMarqState)return;
  var st=pkMarqState;
  pkMarqState=null;
  st.box.classList.remove("is-box-selecting");
  var mq=$("#pkMarquee",st.box);if(mq)mq.hidden=true;
  if(!st.active)return;
  pkSuppressClick=true;
  setTimeout(function(){pkSuppressClick=false},40);
  if(st.hitFlats.length){
    if(!st.additive){
      getActiveBundles().forEach(function(bi){
        bundleChecks[bi]=BUNDLES[bi].items.map(function(){return false});
      });
    }
    st.hitFlats.forEach(function(h){getChecks(h.b)[h.idx]=true});
    lastCompAnchor=st.hitFlats[st.hitFlats.length-1].flat;
    var first=st.hitFlats[0];
    var entries=getSelectedDocEntries();
    var found=entries.findIndex(function(en){return en.b===first.b&&en.idx===first.idx});
    previewTab=found>=0?found:0;
    renderPacketChecklist();
    renderDocPreview();
  }else{
    $$(".is-marquee-hit",st.box).forEach(function(r){r.classList.remove("is-marquee-hit")});
  }
});
packetEl.addEventListener("click",function(e){
  if(pkSuppressClick){e.preventDefault();return}
  var all=e.target.closest("[data-pk-all]");
  if(all){
    var v=all.getAttribute("data-pk-all")==="1";
    getActiveBundles().forEach(function(bi){
      bundleChecks[bi]=BUNDLES[bi].items.map(function(){return v});
    });
    previewTab=0;
    renderPacketChecklist();
    renderDocPreview();
    return;
  }
  var pv=e.target.closest("[data-pk-preview]");
  if(pv){
    e.preventDefault();
    var bi=+pv.getAttribute("data-pk-b");
    var idx=+pv.getAttribute("data-pk-idx");
    var fIdx=+pv.getAttribute("data-flat-idx");
    var flat=getAllFlatComponents();
    if(e.shiftKey&&flat.length){
      var lo=Math.min(clamp(lastCompAnchor,0,flat.length-1),fIdx);
      var hi=Math.max(clamp(lastCompAnchor,0,flat.length-1),fIdx);
      if(!(e.metaKey||e.ctrlKey)){
        getActiveBundles().forEach(function(bId){bundleChecks[bId]=BUNDLES[bId].items.map(function(){return false})});
      }
      for(var r=lo;r<=hi;r++){getChecks(flat[r].b)[flat[r].idx]=true}
    }else if(e.metaKey||e.ctrlKey){
      var chkT=getChecks(bi);
      chkT[idx]=!chkT[idx];
      lastCompAnchor=fIdx;
    }else{
      var chkP=getChecks(bi);
      if(!chkP[idx])chkP[idx]=true;
      lastCompAnchor=fIdx;
    }
    var entries=getSelectedDocEntries();
    var found=entries.findIndex(function(en){return en.b===bi&&en.idx===idx});
    if(found>=0)previewTab=found;
    else if(previewTab>=entries.length)previewTab=Math.max(0,entries.length-1);
    curBundleIdx=bi;
    syncBundleRailUi();
    ensureDefaultDraftPreview();
    renderPacketChecklist();
    renderDocPreview();
    return;
  }
});
showBundle(0);
objsEl.addEventListener("change",function(e){
  var cb=e.target.closest("input[data-b-chk]");
  if(!cb)return;
  var bi=+cb.getAttribute("data-b-chk");
  var pos=selectedBundles.indexOf(bi);
  if(cb.checked&&pos<0){
    selectedBundles.push(bi);
    selectedBundles.sort(function(a,b){return a-b});
    curBundleIdx=bi;
  }else if(!cb.checked&&pos>=0){
    selectedBundles.splice(pos,1);
    if(curBundleIdx===bi)curBundleIdx=selectedBundles.length?selectedBundles[0]:bi;
  }
  var entries=getSelectedDocEntries();
  if(cb.checked){
    var firstIdx=entries.findIndex(function(en){return en.b===bi});
    if(firstIdx>=0)previewTab=firstIdx;
  }else if(previewTab>=entries.length){
    previewTab=0;
  }
  showBundle(curBundleIdx,{keepMulti:true,allowEmpty:true});
  if(typeof applyTrackFilter==="function")applyTrackFilter();
});
objsEl.addEventListener("click",function(e){
  if(e.target.closest("input[data-b-chk]"))return;
  var b=e.target.closest("button[data-b]");
  if(!b)return;
  var bi=+b.getAttribute("data-b");
  if(e.metaKey||e.ctrlKey){
    var pos=selectedBundles.indexOf(bi);
    if(pos>=0)selectedBundles.splice(pos,1);
    else{selectedBundles.push(bi);selectedBundles.sort(function(a,b){return a-b});curBundleIdx=bi}
    showBundle(curBundleIdx,{keepMulti:true,allowEmpty:true});
    if(typeof applyTrackFilter==="function")applyTrackFilter();
    return;
  }
  var active=getActiveBundles();
  if(active.length>1&&active.indexOf(bi)>=0){
    curBundleIdx=bi;
    var entries=getSelectedDocEntries();
    var fi=entries.findIndex(function(en){return en.b===bi});
    previewTab=fi>=0?fi:0;
    syncBundleRailUi();
    renderPacketChecklist();
    renderDocPreview();
  }else{
    previewTab=0;
    showBundle(bi);
    if(typeof applyTrackFilter==="function")applyTrackFilter();
  }
});
var cmRailBodyEl=$("#cmRailBody");
if(cmRailBodyEl){
  cmRailBodyEl.addEventListener("click",function(e){
    var mp=e.target.closest("[data-cm-matter]");
    var tp=e.target.closest("[data-cm-track]");
    if(!mp&&!tp)return;
    briefState.selectedNeeds=[];
    softLockPending=null;
    if(mp){
      var mv=mp.getAttribute("data-cm-matter");
      var wasSame=(briefState.matter===mv);
      briefState.matter=wasSame?null:mv;
      if(!briefState.matter){briefState.track=null;selectedBundles=[]}
    }
    if(tp){
      if(!briefState.matter)return;
      var tv=tp.getAttribute("data-cm-track");
      var wasSameT=(briefState.track===tv);
      briefState.track=wasSameT?null:tv;
      if(!briefState.track)selectedBundles=[];
    }
    if(typeof applyTrackFilter==="function")applyTrackFilter(true);
  });
}
var cmResetStepsBtn=$("#cmResetSteps");
if(cmResetStepsBtn){
  cmResetStepsBtn.addEventListener("click",function(){
    briefState.matter=null;briefState.track=null;briefState.selectedNeeds=[];
    selectedBundles=[];previewTab=0;softLockPending=null;
    if(objsEl)objsEl.scrollTop=0;
    if(cmRailBodyEl)cmRailBodyEl.scrollTop=0;
    if(typeof applyTrackFilter==="function")applyTrackFilter(true);
  });
}
var previewPageIdx=0;
function getDocPreviewPageCount(){
  var sheet=docPreviewEl&&$(".dp-sheet",docPreviewEl);
  if(!sheet)return 1;
  var pages=$$(".dp-page",sheet);
  if(pages.length>1)return pages.length;
  return Math.max(1,Math.ceil(sheet.scrollHeight/Math.max(180,sheet.clientHeight)));
}
function syncDocPreviewPageReadout(){
  if(!docPreviewEl)return;
  var totalP=getDocPreviewPageCount();
  previewPageIdx=clamp(previewPageIdx,0,totalP-1);
  var pLbl=$("[data-dp-page-lbl]",docPreviewEl);
  if(pLbl)pLbl.textContent="Pg "+(previewPageIdx+1)+"/"+totalP;
  var pPrev=$('[data-dp-page-nav="-1"]',docPreviewEl);
  var pNext=$('[data-dp-page-nav="1"]',docPreviewEl);
  if(pPrev)pPrev.disabled=(previewPageIdx<=0);
  if(pNext)pNext.disabled=(previewPageIdx>=totalP-1);
}
function jumpDocPreviewPage(nextIdx){
  var sheet=docPreviewEl&&$(".dp-sheet",docPreviewEl);
  if(!sheet)return;
  var pages=$$(".dp-page",sheet);
  var totalP=getDocPreviewPageCount();
  previewPageIdx=clamp(nextIdx,0,totalP-1);
  if(pages.length>1&&pages[previewPageIdx]){
    var topOff=Math.max(0,pages[previewPageIdx].offsetTop-sheet.offsetTop-10);
    sheet.scrollTo({top:topOff,behavior:reduced()?"auto":"smooth"});
  }else{
    var maxS=Math.max(0,sheet.scrollHeight-sheet.clientHeight);
    var frac=totalP>1?(previewPageIdx/(totalP-1)):0;
    sheet.scrollTo({top:Math.round(maxS*frac),behavior:reduced()?"auto":"smooth"});
  }
  syncDocPreviewPageReadout();
}
function renderDocPreview(){
  if(!docPreviewEl||!ocrState)return;
  var active=getActiveBundles();
  var entries=getSelectedDocEntries();
  var totalFiles=getAllDocCount();
  var hasSource=!!(ocrState.rawText||ocrState.imgUrl);
  var totalDocs=entries.length+(hasSource?1:0);
  if(previewTab>=totalDocs)previewTab=0;
  if(previewTab<0)previewTab=0;
  previewPageIdx=0;
  var f=ocrState.fields||{court:"",caseNo:"",docDate:"",trialDate:""};
  var prov=ocrState.provenance||{};
  var conf=ocrState.conflict||null;
  var hasUnresolved=!!(conf&&!conf.resolved);
  var briefBanner="";
  if(typeof briefState!=="undefined"&&briefState&&(briefState.matter||briefState.track||briefState.scopes.length||briefState.timing)){
    var bParts=[];
    if(briefState.matter==="civil")bParts.push("Civil Case");
    else if(briefState.matter==="criminal")bParts.push("Criminal Case");
    if(briefState.track==="appointed")bParts.push("Funding: Court-Appointed");
    else if(briefState.track==="retained")bParts.push("Funding: Privately Retained");
    if(active.length>1)bParts.push(active.length+" Packets Combined");
    if(briefState.scopes.length)bParts.push("Scope: "+briefState.scopes.join(", "));
    if(bParts.length)briefBanner='<div class="dp-brief-strip">'+esc(bParts.join(" · "))+'</div>';
  }
  function hl(val,ph){return val?'<span class="dp-hl">'+esc(val)+'</span>':'<span class="dp-hl is-empty">['+esc(ph)+' — enter or confirm]</span>'}
  var topTitle="Live Draft Preview";
  var topSub="";
  var bodyHtml="";
  if(hasSource&&previewTab===entries.length){
    topTitle="Uploaded Source Text (RAM Only)";
    topSub="Source";
    bodyHtml='<div class="dp-page" data-page="1">'+
      '<h4>Local Source Preview · RAM Only</h4>'+
      '<p style="text-align:center;font-family:var(--sans);font-size:10.5px;color:#5a564f">Held strictly in browser memory. Revoked when you click Wipe.</p>'+
      (ocrState.imgUrl?'<img class="dp-src-img" src="'+ocrState.imgUrl+'" alt="Local uploaded image preview">':'<pre class="dp-src-pre">'+esc(ocrState.rawText.slice(0,2400))+'</pre>')+
    '</div>';
  }else if(entries.length===0){
    topTitle="No Document Selected";
    topSub="0 checked";
    bodyHtml='<div class="dp-page" data-page="1"><p style="text-align:center;padding:40px 16px;color:#5a564f;font-family:var(--sans)">Check one or more components on the left to preview the live draft.</p></div>';
  }else{
    var curEn=entries[previewTab]||entries[0];
    var docName=curEn.name;
    topTitle=docName;
    topSub=curEn.bundleTitle;
    var showAtt=!BUNDLE_OCR_FIELDS||active.some(function(bi){return (BUNDLE_OCR_FIELDS[bi]||[]).indexOf("attorney")>=0});
    var warnHtml=hasUnresolved?'<div class="dp-warn">Action required before export: conflicting Cause No. detected across pages ('+esc(conf.options[0].val)+' vs. '+esc(conf.options[1].val)+'). Select the verified value in the fields column.</div>':"";
    var extraMeta=[];
    if(f.opposingParty)extraMeta.push("<strong>Opposing Party / Counsel:</strong> "+hl(f.opposingParty,""));
    if(f.devicesScope)extraMeta.push("<strong>Devices / Site in Scope:</strong> "+hl(f.devicesScope,""));
    if(f.carrierVendor)extraMeta.push("<strong>Carrier / Platform / Recipient:</strong> "+hl(f.carrierVendor,""));
    if(f.deviceIds)extraMeta.push("<strong>Device Identifiers:</strong> "+hl(f.deviceIds,""));
    if(f.incidentDate)extraMeta.push("<strong>Inspection / Seizure Date:</strong> "+hl(f.incidentDate,""));
    var extraMetaHtml=extraMeta.length?('<p style="font-size:11.5px;border-left:2px solid #9ab3cc;padding-left:9px;margin:8px 0 10px">'+extraMeta.join("<br>")+'</p>'):"";
    var isTscmDoc=(curEn.b>=12&&curEn.b<=14);
    var methodNotice=isTscmDoc
      ?"This template records observed physical, RF, NLJD, thermal, or optical conditions within the inspected scope and window only. No inspection guarantees the absence of every device; attribution and legal conclusions remain strictly with counsel, law enforcement, or the court."
      :"Written procedures reference published guidance (SWGDE; NIST CFTT). Atlas Forensics outputs are documented observations subject to examiner review and counsel’s independent legal judgment.";
    bodyHtml=
      '<div class="dp-page" data-page="1">'+
        warnHtml+
        '<div class="dp-court">'+hl(f.court,"COURT / JURISDICTION")+'</div>'+briefBanner+
        '<div class="dp-cap">'+
          '<div><strong>IN RE / MATTER CAPTION</strong>'+(showAtt?('<br>Counsel: '+(f.attorney?'<span class="dp-hl">'+esc(f.attorney)+'</span>':'<span class="dp-hl is-empty">[Confirm filing attorney]</span>')):'')+'<br>Packet: '+esc(curEn.bundleTitle)+'</div>'+
          '<div class="dp-case"><strong>Docket / Case No.</strong><br>'+hl(f.caseNo,"CASE NO.")+'<br><strong>Filing Date:</strong> '+hl(f.docDate,"YYYY-MM-DD AD")+'<br><strong>Trial Setting:</strong> '+hl(f.trialDate,"MISSING — NOT INVENTED")+'</div>'+
        '</div>'+
        '<h4>DRAFT (NOT FILED) · '+esc(docName)+'</h4>'+
        extraMetaHtml+
        '<p>COMES NOW counsel of record, submitting this draft template prepared with technical specifications from <strong>Atlas Forensics</strong> in connection with '+hl(f.caseNo,"CASE NO.")+'. This document is a starting template adapted for counsel review — <strong>not legal advice, not a court-approved form, and no guarantee of ruling or funding.</strong> Verify all jurisdiction-specific rules and highlighted fields before signing or filing.</p>'+
        '<div class="dp-pg-mark">Page 1 of 2</div>'+
      '</div>'+
      '<div class="dp-page" data-page="2">'+
        '<p><strong>Included in this draft set ('+entries.length+' of '+totalFiles+' checked):</strong></p>'+
        '<ul>'+entries.map(function(en,ei){return '<li>'+(active.length>1?('<em>'+esc(en.bundleTitle)+':</em> '):'')+esc(en.name)+(ei===previewTab?' <strong>(viewing)</strong>':'')+'</li>'}).join("")+'</ul>'+
        '<p><strong>Extraction &amp; Provenance:</strong> '+esc(ocrState.sourceBadge||"Manual entry")+(prov.caseNo?' · Cause No. source: '+esc(prov.caseNo):'')+'</p>'+
        '<p><strong>Method &amp; Scope Notice:</strong> '+methodNotice+'</p>'+
        '<p style="margin-top:22px;border-top:1px solid #cbc5ba;padding-top:10px;font-family:var(--sans);font-size:10.5px;color:#5a564f">Respectfully submitted, ____________________________ &nbsp;·&nbsp; Date: '+hl(f.docDate,"CONFIRM DATE")+'</p>'+
        '<div class="dp-pg-mark">Page 2 of 2</div>'+
      '</div>';
  }
  var docPosTxt=totalDocs?((previewTab+1)+"/"+totalDocs):"0/0";
  var initPgTot=(entries.length>0&&!(hasSource&&previewTab===entries.length))?2:1;
  docPreviewEl.innerHTML=
    '<div class="dp-bar is-title-only" title="'+esc(topTitle)+'">'+
      '<strong class="dp-doc-title">'+esc(topTitle)+'</strong>'+
      (topSub?'<span class="dp-doc-sub">'+esc(topSub)+'</span>':'')+
    '</div>'+
    '<div class="dp-sheet" tabindex="0" aria-label="Scrollable draft document pages">'+bodyHtml+'</div>'+
    '<div class="dp-controls">'+
      '<div class="dp-nav-row" role="group" aria-label="Document and page navigation">'+
        '<button type="button" class="dp-nav-btn is-doc" data-dp-doc-nav="-1" aria-label="Previous document in bundle" title="Previous document"'+(previewTab<=0||totalDocs<=1?' disabled':'')+'>«</button>'+
        '<button type="button" class="dp-nav-btn is-page" data-dp-page-nav="-1" aria-label="Previous page" title="Previous page" disabled>‹</button>'+
        '<span class="dp-nav-pos"><b data-dp-page-lbl>Pg 1/'+initPgTot+'</b><i>·</i><b data-dp-doc-lbl>Doc '+docPosTxt+'</b></span>'+
        '<button type="button" class="dp-nav-btn is-page" data-dp-page-nav="1" aria-label="Next page" title="Next page"'+(initPgTot<=1?' disabled':'')+'>›</button>'+
        '<button type="button" class="dp-nav-btn is-doc" data-dp-doc-nav="1" aria-label="Next document in bundle" title="Next document"'+(previewTab>=totalDocs-1||totalDocs<=1?' disabled':'')+'>»</button>'+
      '</div>'+
      '<div class="dp-foot">'+
        '<span class="dp-foot-note">Draft only · never auto-filed</span>'+
        '<span class="dp-foot-acts">'+
          (hasSource?'<button type="button" class="dp-act-btn" data-dpt="'+(previewTab===entries.length?0:entries.length)+'">'+(previewTab===entries.length?'View Draft':'Source')+'</button>':'')+
          '<button type="button" class="dp-export-btn" id="dpExport" title="Save draft packet locally to your own computer — never filed or uploaded">Export (.html)</button>'+
          '<button type="button" class="dp-act-btn" id="dpWipe" title="Clear local preview and fields from memory">Wipe</button>'+
        '</span>'+
      '</div>'+
    '</div>';
  var sheetEl=$(".dp-sheet",docPreviewEl);
  if(sheetEl){
    sheetEl.scrollTop=0;
    sheetEl.addEventListener("scroll",function(){
      var pages=$$(".dp-page",sheetEl);
      var best=0,bestD=1e9,refY=sheetEl.scrollTop+sheetEl.clientHeight*0.35;
      if(pages.length>1){
        pages.forEach(function(pg,pi){
          var top=pg.offsetTop-sheetEl.offsetTop;
          var d=Math.abs(top-refY);
          if(d<bestD){bestD=d;best=pi}
        });
        if(sheetEl.scrollTop+sheetEl.clientHeight>=sheetEl.scrollHeight-12)best=pages.length-1;
        if(sheetEl.scrollTop<=10)best=0;
      }
      if(best!==previewPageIdx){previewPageIdx=best;syncDocPreviewPageReadout()}
    },{passive:true});
  }
}
function exportLocalDraftHtml(){
  if(!ocrState)return;
  var active=getActiveBundles();
  var entries=getSelectedDocEntries();
  var titleTxt=active.length===1?BUNDLES[active[0]].t:(active.length?("Combined Ready-to-File Packets ("+active.length+")"):"Ready-to-File Packets");
  var f=ocrState.fields||{};
  var out='<!doctype html><html lang="en"><head><meta charset="utf-8"><title>DRAFT Packet - '+esc(titleTxt)+'</title>'+
    '<style>body{font-family:Georgia,serif;max-width:760px;margin:40px auto;padding:0 20px;color:#111;line-height:1.55}.warn{border:2px solid #900;background:#fff4f4;padding:10px 14px;font-family:system-ui,sans-serif;font-size:12px;margin-bottom:20px}h1,h2{font-family:system-ui,sans-serif}.meta{display:flex;justify-content:space-between;border-top:1px solid #444;border-bottom:1px solid #444;padding:10px 0;margin:16px 0;font-size:14px}</style></head><body>'+
    '<div class="warn"><strong>DRAFT — NOT FILED · COUNSEL REVIEW REQUIRED.</strong> Local user-saved copy exported in browser memory. Never auto-filed or transmitted by Atlas Forensics. Verify every field before signing.</div>'+
    '<h1>'+esc(titleTxt)+'</h1>'+
    '<div class="meta"><div><strong>Court:</strong> '+esc(f.court||"[CONFIRM COURT]")+'<br><strong>Filing Counsel:</strong> '+esc(f.attorney||"[CONFIRM COUNSEL]")+'</div>'+
    '<div><strong>Cause / Docket No.:</strong> '+esc(f.caseNo||"[CONFIRM CAUSE NO.]")+'<br><strong>Filing Date:</strong> '+esc(f.docDate||"[CONFIRM DATE]")+'<br><strong>Trial Setting:</strong> '+esc(f.trialDate||"[MISSING — ENTER MANUALLY]")+'</div></div>'+
    ((f.opposingParty||f.devicesScope||f.carrierVendor||f.deviceIds||f.incidentDate)?('<p style="font-size:13px;background:#f6f7f9;border-left:3px solid #356;padding:8px 12px">'+[f.opposingParty?'<strong>Opposing Party / Counsel:</strong> '+esc(f.opposingParty):'',f.devicesScope?'<strong>Devices / Site in Scope:</strong> '+esc(f.devicesScope):'',f.carrierVendor?'<strong>Carrier / Platform:</strong> '+esc(f.carrierVendor):'',f.deviceIds?'<strong>Device Identifiers:</strong> '+esc(f.deviceIds):'',f.incidentDate?'<strong>Inspection / Seizure Date:</strong> '+esc(f.incidentDate):''].filter(Boolean).join('<br>')+'</p>'):'')+
    '<h2>Selected Packet Documents ('+entries.length+')</h2><ul>'+entries.map(function(en){return '<li>'+(active.length>1?('<strong>'+esc(en.bundleTitle)+':</strong> '):'')+esc(en.name)+'</li>'}).join("")+'</ul>'+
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
    var dNav=e.target.closest("[data-dp-doc-nav]");
    if(dNav&&!dNav.disabled){
      var entriesN=getSelectedDocEntries();
      var hasSrcN=!!(ocrState&&(ocrState.rawText||ocrState.imgUrl));
      var totN=entriesN.length+(hasSrcN?1:0);
      previewTab=clamp(previewTab+(+dNav.getAttribute("data-dp-doc-nav")),0,Math.max(0,totN-1));
      renderPacketChecklist();
      renderDocPreview();
      return;
    }
    var pNav=e.target.closest("[data-dp-page-nav]");
    if(pNav&&!pNav.disabled){
      jumpDocPreviewPage(previewPageIdx+(+pNav.getAttribute("data-dp-page-nav")));
      return;
    }
    var tb=e.target.closest("[data-dpt]");
    if(tb){
      previewTab=+tb.getAttribute("data-dpt");
      renderPacketChecklist();
      renderDocPreview();
      return;
    }
    if(e.target.closest("#dpExport")){
      checkRequiredSoftLock("export",function(){exportLocalDraftHtml()});
      return;
    }
    if(e.target.closest("#dpClose")){s8El.classList.remove("has-preview");showBundle(curBundleIdx,{keepMulti:true,allowEmpty:true});return}
    if(e.target.closest("#dpWipe")){
      if(briefState)briefState.attorney="";
      wipeOcrState();
    }
  });
}
function wipeOcrState(){
  if(ocrState&&ocrState.imgUrl){try{URL.revokeObjectURL(ocrState.imgUrl)}catch(e){}}
  ocrState=null;previewTab=0;softLockPending=null;
  if(ocrInput)ocrInput.value="";
  var wt=$("#ocrWipeTop");if(wt)wt.disabled=true;
  ensureDefaultDraftPreview();
  showBundle(curBundleIdx,{keepMulti:true,allowEmpty:true});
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
  2:["attorney","caseNo","docDate","devicesScope"],
  3:["attorney","court","caseNo","docDate","devicesScope"],
  4:["attorney","court","caseNo","docDate","trialDate"],
  5:["attorney","court","caseNo","docDate","trialDate"],
  6:["attorney","court","caseNo","docDate","trialDate","devicesScope"],
  7:["attorney","court","caseNo","docDate","trialDate","opposingParty","devicesScope"],
  8:["attorney","court","caseNo","docDate","opposingParty","devicesScope","carrierVendor"],
  9:["attorney","court","caseNo","docDate","trialDate","opposingParty","devicesScope"],
  10:["attorney","court","caseNo","docDate","opposingParty","carrierVendor","devicesScope"],
  11:["attorney","court","caseNo","docDate","trialDate","opposingParty","devicesScope"],
  12:["attorney","court","caseNo","docDate","incidentDate","devicesScope","deviceIds"],
  13:["attorney","court","caseNo","docDate","carrierVendor","deviceIds","incidentDate"],
  14:["attorney","court","caseNo","docDate","opposingParty","incidentDate","devicesScope"]
};
var OCR_FIELD_META={
  attorney:{lbl:"Filing Attorney",ph:"Enter or confirm counsel",emptyTag:"missing"},
  court:{lbl:"Court / Venue",ph:"Enter or confirm",emptyTag:"missing"},
  caseNo:{lbl:"Cause / Docket No.",ph:"Enter or confirm",emptyTag:"missing"},
  docDate:{lbl:"Filing Date",ph:"YYYY-MM-DD",emptyTag:"missing"},
  trialDate:{lbl:"Trial / Hearing Date",ph:"Optional — never invented",emptyTag:"missing · left blank"},
  opposingParty:{lbl:"Opposing Party / Counsel",ph:"State, opposing party, or counsel of record",emptyTag:"optional"},
  devicesScope:{lbl:"Devices / Accounts / Site in Scope",ph:"e.g., seized handset, cloud account, vehicle, office suite",emptyTag:"optional"},
  carrierVendor:{lbl:"Carrier / Platform / Recipient",ph:"e.g., wireless carrier, tracker vendor, cloud host",emptyTag:"optional"},
  deviceIds:{lbl:"Device Identifiers (Serial / IMEI / SIM / MAC)",ph:"Recorded from physical inspection label or receipt",emptyTag:"optional"},
  incidentDate:{lbl:"Inspection / Seizure Date",ph:"YYYY-MM-DD",emptyTag:"optional"}
};
var BUNDLE_SUGGESTED_FILES={
  0:"Helpful files: indictment or charging instrument, appointment order, scheduling order, or discovery cover sheet.",
  1:"Helpful files: prior funding order, supplemental discovery transmittal log, or revised scheduling order.",
  2:"Helpful files: notice of appearance, complaint or petition header, or intake sheet.",
  3:"Helpful files: property-room voucher, search-warrant return, or prior chain-of-custody receipt.",
  4:"Helpful files: docket control / scheduling order, caption page, or expert-disclosure deadline notice.",
  5:"Helpful files: opposing report cover sheet, reliability hearing notice, or motion-deadline order.",
  6:"Helpful files: any court order, caption page, or discovery cover sheet.",
  7:"Helpful files: incomplete discovery log, PDF/screenshot dump cover sheet, prior request for production, or search-warrant return.",
  8:"Helpful files: incident timeline, complaint/petition header, carrier account notice, or device inventory list.",
  9:"Helpful files: Rule 34 / discovery inspection request, protective order draft, or property-room evidence list.",
  10:"Helpful files: partial call detail records, subpoena caption, warrant affidavit, or cloud account header.",
  11:"Helpful files: opposing lab extraction report cover sheet, examiner CV, or chain-of-custody log.",
  12:"Helpful files: redacted TSCM inspection summary, photo index, or police incident/report number sheet.",
  13:"Helpful files: hardware label photo notes (IMEI, ICCID/SIM, FCC ID, MAC, serial) or carrier lookup note.",
  14:"Helpful files: TSCM inspection summary, site/vehicle diagram notes, or protective-order petition caption."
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
  var activeB=getActiveBundles();
  var keys=getActiveFieldKeys();
  if(!activeB.length){
    var lockMsg=(typeof briefState!=="undefined"&&!briefState.matter)?"Step 1 · Choose Civil or Criminal on the left to unlock funding options.":((typeof briefState!=="undefined"&&!briefState.track)?"Step 2 · Choose Retained or Appointed on the left to unlock applicable bundles.":"Step 3 · Select one or more applicable bundles on the left to display required fields.");
    ocrOut.className="ocr-out is-on is-ed-fields is-fields-locked";
    ocrOut.innerHTML=
      '<div class="ed-pf-hd">'+
        '<div class="ed-pf-hd-main"><span class="ed-pf-k">Packet Fields</span><span class="pf-counter-txt" id="pfCounterTxt">0 of 0 filled</span></div>'+
        '<button type="button" class="ed-pf-clr" id="ocrClear" disabled>Clear All</button>'+
      '</div>'+
      '<div class="ed-pf-scroll is-empty"><p class="ed-pf-lock-msg">'+esc(lockMsg)+'</p></div>';
    var fsLock=$("#ocrFileStatus");if(fsLock){fsLock.textContent="Select a bundle";fsLock.classList.remove("is-loaded")}
    if(typeof window.__syncDockPos==="function")window.__syncDockPos();
    return;
  }
  var bTitle=activeB.length===1?((BUNDLES[activeB[0]]&&BUNDLES[activeB[0]].t)||"Selected Packet"):(activeB.length+" Bundles Combined");
  var fields=ocrState.fields||{},prov=ocrState.provenance||{},conf=ocrState.conflict||null,seen=ocrState.seen||{};
  if(!fields.attorney&&briefState&&briefState.attorney){
    fields.attorney=briefState.attorney;
    if(!prov.attorney)prov.attorney="Reused from matter";
  }
  var sfEl=$("#ocrSuggFiles");
  if(sfEl)sfEl.textContent=BUNDLE_SUGGESTED_FILES[curBundleIdx]||BUNDLE_SUGGESTED_FILES[6];
  var confRelevant=!!(conf&&keys.indexOf(conf.field)>=0);
  var confHtml="";
  if(confRelevant){
    confHtml='<div class="ocr-conflict'+(conf.resolved?" is-resolved":"")+'" id="ocrConfBox">'+
      '<strong>'+(conf.resolved?"Selected value (optional check): ":"Two values detected (choose one): ")+'</strong>'+esc(conf.prompt)+
      '<div class="ocr-conf-btns">'+conf.options.map(function(op,idx){
        return '<button type="button" data-conf-pick="'+idx+'" aria-pressed="'+(conf.resolved&&conf.chosen===op.val?"true":"false")+'">'+esc(op.val)+' <span style="opacity:.74">('+esc(op.src)+')</span></button>';
      }).join("")+'</div></div>';
  }
  var fieldsHtml=keys.map(function(k,idx){
    var m=OCR_FIELD_META[k]||{lbl:k,ph:"Enter value",emptyTag:""};
    var val=fields[k]||"";
    var src=prov[k]||"";
    var isOcr=!!(val&&src&&src.indexOf("Reused")<0&&src.indexOf("Step")<0);
    var isReq=REQUIRED_OCR_KEYS.indexOf(k)>=0;
    var needsLook=!seen[k]&&!val;
    var isMiss=!!(softLockPending&&isReq&&!String(val).trim());
    var badge=(confRelevant&&conf.field===k&&!conf.resolved)?"2 values":(isOcr?"Pre-filled":(val&&src?"Reused":(isReq?"Required":"Optional")));
    var badgeCls=(confRelevant&&conf.field===k&&!conf.resolved)?"is-warn":(isOcr?"is-ocr":(isReq?"is-req":"is-opt"));
var seqNum=(idx+1)<10?("0"+(idx+1)):String(idx+1);
    return '<div class="ed-pf-row'+(needsLook?' is-needs-look':' is-seen')+(isOcr?' is-ocr-fill':'')+(isMiss?' is-missing-req':'')+'" data-pf-key="'+k+'">'+
      '<div class="ed-pf-top">'+
        '<label class="ed-pf-lbl" for="pfInp_'+k+'"><span class="ed-pf-seq">'+seqNum+'</span><b>'+esc(m.lbl)+'</b></label>'+
        '<i class="ed-pf-badge '+badgeCls+'">'+esc(badge)+'</i>'+
      '</div>'+
      '<div class="ed-pf-inp-wrap">'+
        '<input type="text" id="pfInp_'+k+'" data-ocr-f="'+k+'" value="'+esc(val)+'" placeholder="'+esc(m.ph)+'" autocomplete="off"'+((isReq)?' aria-required="true"':'')+'>'+
        '<button type="button" class="ed-pf-one-clr" data-clr-field="'+k+'" title="Clear only '+esc(m.lbl)+'" aria-label="Clear '+esc(m.lbl)+'"'+(String(val).trim()?'':' disabled')+'>Clear</button>'+
      '</div>'+
      (src?'<small class="ed-pf-src">'+esc(src)+'</small>':'')+
    '</div>';
  }).join("");
  ocrOut.className="ocr-out is-on is-ed-fields";
  ocrOut.innerHTML=
    '<div class="ed-pf-hd">'+
      '<div class="ed-pf-hd-main">'+
        '<span class="ed-pf-k">Fields · '+esc(bTitle)+'</span>'+
        '<div class="pf-counter-row">'+
          '<span class="pf-counter-txt" id="pfCounterTxt">0 of '+keys.length+' filled</span>'+
          '<span class="pf-counter-sub" id="pfCounterSub"></span>'+
        '</div>'+
        '<div class="pf-meter" aria-hidden="true"><i id="pfMeterFill"></i></div>'+
      '</div>'+
      '<button type="button" class="ed-pf-clr" id="ocrClear" title="Clear every field and remove any pre-filled file">Clear All</button>'+
    '</div>'+
    '<div class="ed-pf-scroll">'+
      confHtml+
      '<div class="ed-pf-stack">'+fieldsHtml+'</div>'+
    '</div>'+
    '<div class="ed-pf-foot">'+
      '<div class="pf-softlock" id="pfSoftLock" role="alert" aria-live="assertive" hidden></div>'+
      '<div class="pf-foot-bar">'+
        '<span class="pf-foot-note">Shared fields fill once across selected bundles.</span>'+
        '<button type="button" class="pk-btn" id="pfSubmitBtn">Submit Selected (0)</button>'+
      '</div>'+
    '</div>';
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
      if(!inp.value.trim()&&ocrState.provenance&&ocrState.provenance[k]){
        delete ocrState.provenance[k];
        var se=rw&&$(".ed-pf-src",rw);if(se)se.remove();
        if(rw)rw.classList.remove("is-ocr-fill");
      }
      if(ocrState.conflict&&ocrState.conflict.field===k&&inp.value.trim()){
        ocrState.conflict.resolved=true;ocrState.conflict.chosen=inp.value.trim();
        var cb=$("#ocrConfBox");if(cb)cb.classList.add("is-resolved");
      }
      updateFieldCounter();
      renderDocPreview();
    });
  });
  $$("[data-clr-field]",ocrOut).forEach(function(btn){
    btn.addEventListener("click",function(){
      ensureOcrState();
      var k=btn.getAttribute("data-clr-field");
      ocrState.fields[k]="";
      if(ocrState.provenance&&ocrState.provenance[k])delete ocrState.provenance[k];
      if(k==="attorney"&&briefState)briefState.attorney="";
      if(ocrState.conflict&&ocrState.conflict.field===k){ocrState.conflict.resolved=false;ocrState.conflict.chosen=""}
      renderOcrFieldsForBundle();
      renderDocPreview();
      var inp=$('input[data-ocr-f="'+k+'"]',ocrOut);
      if(inp)inp.focus();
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
  });
  var subBtn=$("#pfSubmitBtn",ocrOut);
  if(subBtn)subBtn.addEventListener("click",function(){
    checkRequiredSoftLock("submit",function(){
      if(typeof openRetainModal==="function")openRetainModal("counsel",subBtn);
      else{var navR=doc.querySelector('[data-go="retain"]');if(navR)navR.click()}
    });
  });
  var slBox=$("#pfSoftLock",ocrOut);
  if(slBox)slBox.addEventListener("click",function(e){
    var fc=e.target.closest("[data-sl-focus]");
    if(fc){
      var k=fc.getAttribute("data-sl-focus");
      var inp=$('input[data-ocr-f="'+k+'"]',ocrOut);
      if(inp){inp.closest(".ed-pf-row").scrollIntoView({behavior:reduced()?"auto":"smooth",block:"nearest"});inp.focus()}
      return;
    }
    var pr=e.target.closest("[data-sl-proceed]");
    if(pr){
      var act=pr.getAttribute("data-sl-proceed");
      softLockPending=null;
      $$(".is-missing-req",ocrOut).forEach(function(r){r.classList.remove("is-missing-req")});
      renderSoftLockBanner();
      if(act==="export")exportLocalDraftHtml();
      else if(typeof openRetainModal==="function")openRetainModal("counsel",subBtn);
      else{var navR=doc.querySelector('[data-go="retain"]');if(navR)navR.click()}
      return;
    }
    if(e.target.closest("[data-sl-dismiss]")){
      softLockPending=null;
      renderSoftLockBanner();
    }
  });
  updateFieldCounter();
}
function renderOcrResult(label,modeNote,fields,rawText,imgUrl,meta){
  if(ocrState&&ocrState.imgUrl&&ocrState.imgUrl!==imgUrl){try{URL.revokeObjectURL(ocrState.imgUrl)}catch(e){}}
  meta=meta||{};
  var prov=Object.assign({},meta.provenance||{});
  var attVal=fields.attorney||"";
  if(attVal&&!prov.attorney)prov.attorney="Matched in local document";
  var badgeCls=meta.badgeCls||"is-manual";
  var sourceBadge=meta.sourceBadge||"Local OCR";
  var conf=meta.conflict?{field:meta.conflict.field,prompt:meta.conflict.prompt,options:meta.conflict.options,resolved:!!meta.conflict.resolved,chosen:meta.conflict.chosen||""}:null;
  ocrState={label:label,modeNote:modeNote,badgeCls:badgeCls,sourceBadge:sourceBadge,provenance:prov,conflict:conf,reviewed:true,fields:{attorney:attVal,court:fields.court||"",caseNo:fields.caseNo||"",docDate:fields.docDate||"",trialDate:fields.trialDate||""},rawText:rawText||"",imgUrl:imgUrl||null};
  var wt=$("#ocrWipeTop");if(wt)wt.disabled=false;
  previewTab=0;
  if(s8El)s8El.classList.add("has-preview");
  showBundle(curBundleIdx,{keepMulti:true,allowEmpty:true});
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
var fbsEl=$("#founderBackdropStage"),fbsSlot="a",fbsActiveSlug="",fbsCache={};
function prewarmFounderBg(slug){
  var m=FOUNDER_PORTRAIT_MAP[slug];
  var u=m&&m.bg;
  if(!u)return Promise.resolve();
  var im=fbsCache[u];
  if(!im){im=new Image();im.decoding="async";im.src=u;fbsCache[u]=im}
  if(im.complete&&im.naturalWidth>0)return Promise.resolve();
  if(typeof im.decode==="function"){
    return Promise.race([im.decode().catch(function(){}),new Promise(function(r){setTimeout(r,260)})]);
  }
  return new Promise(function(r){
    var done=function(){r()};
    im.addEventListener("load",done,{once:true});
    im.addEventListener("error",done,{once:true});
    setTimeout(done,260);
  });
}
function showFounderBackdrop(slug,instant){
  if(!fbsEl||!desk())return;
  var m=FOUNDER_PORTRAIT_MAP[slug];
  if(!m||!m.bg)return;
  var wasOn=fbsEl.getAttribute("data-on")==="1";
  if(wasOn&&fbsActiveSlug===slug)return;
  var nextSlot=(fbsSlot==="a")?"b":"a";
  var inL=$(".fbs-layer.is-"+nextSlot,fbsEl);
  var outL=$(".fbs-layer.is-"+fbsSlot,fbsEl);
  fbsSlot=nextSlot;
  fbsActiveSlug=slug;
  var noAnim=!!instant||reduced();
  if(inL){
    inL.style.transition="none";
    inL.style.backgroundImage='url("'+m.bg+'")';
    inL.style.opacity=wasOn&&!noAnim?"0":"1";
    inL.classList.add("is-active");
    if(wasOn&&!noAnim){
      void inL.offsetWidth;
      inL.style.transition="";
      inL.style.opacity="1";
    }
  }
  if(outL){
    outL.classList.remove("is-active");
    outL.style.transition=(!wasOn||noAnim)?"none":"";
    outL.style.opacity="0";
  }
  fbsEl.setAttribute("data-f",slug);
  fbsEl.style.transition=noAnim?"none":"";
  fbsEl.setAttribute("data-on","1");
  FOUNDERS.forEach(function(x){if(x.slug!==slug)prewarmFounderBg(x.slug)});
}
function hideFounderBackdrop(instant){
  if(!fbsEl)return;
  var noAnim=!!instant||reduced();
  fbsActiveSlug="";
  fbsEl.style.transition=noAnim?"none":"";
  fbsEl.setAttribute("data-on","0");
  fbsEl.removeAttribute("data-f");
}
if(fbsEl){
  fbsEl.addEventListener("click",function(){if(curFounderSlug)closeDossier()});
}
function applyFounderPortraits(){
  if(fbsActiveSlug)showFounderBackdrop(fbsActiveSlug,true);
}
function ensureFounderColorLoaded(slug){
  return prewarmFounderBg(slug);
}
function swapFounders16(){
  var tmp=FOUNDER_PORTRAIT_MAP["phillip-jones"];
  FOUNDER_PORTRAIT_MAP["phillip-jones"]=FOUNDER_PORTRAIT_MAP["seth-wechsler"];
  FOUNDER_PORTRAIT_MAP["seth-wechsler"]=tmp;
  applyFounderPortraits();
  if(curFounderSlug&&!$("#dossier").hidden)openDossier(curFounderSlug,openers.get($("#dossier")),true);
  toast("Swapped preview portraits (RAM only).");
}
window.__swapFounders16=swapFounders16;

FOUNDERS.forEach(function(f){
  var st=doc.createElement("div");
  st.className="niche-stage is-static-slot";st.setAttribute("data-f",f.slug);
  st.style.cssText="left:"+f.box[0]+"%;top:"+f.box[1]+"%;width:"+f.box[2]+"%;height:"+f.box[3]+"%";
  st.innerHTML='<span class="niche-beam" aria-hidden="true"></span>';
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
  var pq=f.plaque||[f.box[0]+1.8,85.4,f.box[2]-3.6,7.6];
  p.style.cssText="left:"+pq[0]+"%;top:"+pq[1]+"%;width:"+pq[2]+"%;height:"+pq[3]+"%";
  plate.appendChild(p);
  /* Hover illuminates recessed skylight softly & pre-warms dedicated full-frame close-up backdrop (ZERO hover scale/bump) */
  function pairH(on){b.classList.toggle("is-pair-hover",on);p.classList.toggle("is-pair-hover",on);st.classList.toggle("is-pair-hover",on);if(on)prewarmFounderBg(f.slug)}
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
        if(!aboutTenets&&typeof window.__wakeAtlasGyro==="function")window.__wakeAtlasGyro();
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
var _divEnsWarmed=false;
function prewarmDivEnsembles(){
  if(_divEnsWarmed)return;
  _divEnsWarmed=true;
  ["assets/df-lab-vertical.webp","assets/tscm-landing-vertical.webp","assets/sanctuary-nave-real.webp"].forEach(function(src){
    var im=new Image();im.decoding="async";im.src=src;
  });
}
function hydrateForStop(k){
  var st=$('.stop[data-k="'+k+'"]');
  if(st)hydrateLazyImgs(st);
  if(k>=1&&k<=5){
    hydrateLazyImgs(medalsEl);
    for(var i=0;i<SPR.length;i++){if(SPR[i].stop===k)hydrateLazyImgs(SPR[i].el)}
  }
  if(k===10){hydrateLazyImgs($("#sServices"));prewarmDivEnsembles()}
}
window.__hydrateLazyImgs=hydrateLazyImgs;
/* On-demand warm-up when hovering primary nav links so clicking feels instant without slowing initial paint */
doc.addEventListener("pointerenter",function(e){
  var el=e.target&&e.target.closest&&e.target.closest('#navSvcLi,#homeExploreLink,#homeEdgeR,#navTeamLi,#homeEdgeL,[data-go="services"],[data-svc-sec],[data-sh-open-div],[data-go="team"],[data-go="partners"]');
  if(!el)return;
  if(el.matches('#navSvcLi,#homeExploreLink,#homeEdgeR,[data-go="services"],[data-svc-sec],[data-sh-open-div]')){hydrateLazyImgs($("#sServices"));prewarmDivEnsembles()}
  else if(el.matches('#navTeamLi,#homeEdgeL,[data-go="team"]'))hydrateLazyImgs($("#recess"));
  else if(el.matches('[data-go="partners"]'))hydrateLazyImgs($("#s10"));
},true);
var navStepDir=0;
function enterAboutTenets(instant){
  if(aboutTenets&&Math.abs(A.c.v)<.05&&A.asc.v<.01&&aboutAnim.v>.99&&!aboutAnim.raf){
    updateNav(0,false);
    return Promise.resolve();
  }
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
  /* Entering About Us from ANY non-Home page: cross-glide DIRECTLY into Atlas + Pillars without flashing Home! */
  var fromK=Math.round(A.c.v);
  if(Math.abs(A.c.v)>.05){
    aboutTenets=true;aboutAnim.v=1;aboutAnim.to=1;
    if(aboutAnim.raf){cancelAnimationFrame(aboutAnim.raf);aboutAnim.raf=0}
    root.style.setProperty("--ab","1");
    body.classList.add("in-about-tenets");
    if(apEl)apEl.removeAttribute("aria-hidden");
    if(instant||reduced()){
      cT=0;A.c.v=0;A.c.to=0;A.c.mode=null;
      render();updateNav(0,false);
      return Promise.resolve();
    }
    return runPageGlide(fromK,0,640,navStepDir||1).then(function(){
      aboutTenets=true;aboutAnim.v=1;aboutAnim.to=1;
      root.style.setProperty("--ab","1");
      body.classList.add("in-about-tenets");
      if(apEl)apEl.removeAttribute("aria-hidden");
      render();updateNav(0,false);
    });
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
  var baseScale=1.01+zN*.08-abW*0.012;
  var rotScale=1.035+rotFocusDepth*(0.02+rotScrollP*0.03);
  var scale=baseScale*(1-rotW)+rotScale*rotW;
  var rotPanX=rotFocusDepth*(rotActiveBay==="df"?W*0.010:rotActiveBay==="tscm"?-W*0.010:0);
  var x=(-cam.x*W*.018-abW*W*0.010)*(1-rotW)+rotPanX*rotW;
  var y=(-H*(0.008+rotFocusDepth*(0.005+rotScrollP*0.012)))*rotW;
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
    s0.style.transform=e<0.0005?"none":"scale("+(1+e*0.014).toFixed(4)+")";
  }
  if(sSvc){
    var op1=clamp((e-0.22)/0.78,0,1);
    sSvc.style.visibility=op1<.01?"hidden":"visible";
    sSvc.style.opacity=op1.toFixed(3);
    sSvc.style.transform=e>0.9995?"none":"scale("+(0.986+e*0.014).toFixed(4)+")";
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
      var isAtlasFig=curSrc.indexOf("atlas-cut")>=0||curSrc.indexOf("atlas-body-cut")>=0;
      var isJustFig=curSrc.indexOf("justice-")>=0;
      var baseSc=isAtlasFig?1.07:(isJustFig?.88:.79);
      var baseX=isL?W*.146:(isJustFig?W*.845:W*.868);
      var outX=baseX+(isL?-1:1)*W*0.24*e;
      var hYb=isAtlasFig?H*1.004:(isJustFig?H*1.024:H*1.014);
      if(!o.vis){o.el.style.visibility="visible";o.vis=true}
      o.el.style.transform="translate3d("+(outX-o.w/2).toFixed(1)+"px,"+(hYb-o.h).toFixed(1)+"px,0) scale("+(baseSc*(1+e*0.08)).toFixed(4)+")";
      o.el.style.setProperty("--sop",sop.toFixed(3));
      o.el.style.setProperty("--sblur","0px");
    }else if(o.vis){
      o.el.style.visibility="hidden";o.vis=false;
    }
  }
}
/* Smooth responsive architectural ease: cubic-bezier(0.24, 0.08, 0.16, 1.0) — immediate gentle pickup, modest apex velocity, velvety settle (zero dead lag zone) */
function easeCorridor(f){
  var x=clamp(f,0,1);
  if(x<=0||x>=1)return x;
  var x1=0.24,y1=0.08,x2=0.16,y2=1.0;
  var t=x;
  for(var i=0;i<5;i++){
    var mt=1-t;
    var bx=3*mt*mt*t*x1+3*mt*t*t*x2+t*t*t;
    var dx=3*mt*mt*x1+6*mt*t*(x2-x1)+3*t*t*(1-x2);
    if(Math.abs(dx)<1e-5)break;
    t=clamp(t-(bx-x)/dx,0,1);
  }
  var mt2=1-t;
  return 3*mt2*mt2*t*y1+3*mt2*t*t*y2+t*t*t;
}
function smoothBand(edge0,edge1,x){
  var u=clamp((x-edge0)/Math.max(1e-4,edge1-edge0),0,1);
  return u*u*(3-2*u);
}
function spawnPanSeam(tone){
  var worldEl=$("#world")||body;
  $$(".div-pan-seam",worldEl).forEach(function(n){n.remove()});
  var seam=doc.createElement("div");
  seam.className="div-pan-seam";
  if(tone)seam.setAttribute("data-tone",tone);
  seam.setAttribute("aria-hidden","true");
  seam.style.opacity="0";
  worldEl.appendChild(seam);
  return seam;
}
function clearPanSeams(){
  $$(".div-pan-seam").forEach(function(n){n.remove()});
}
function runAgoraWalk(toForum,durMs){
  if(typeof window.__cancelDivPan==="function")window.__cancelDivPan();
  cancelPageGlide();
  if(agoraWalk.raf){cancelAnimationFrame(agoraWalk.raf);agoraWalk.raf=0}
  var dur=durMs||780;
  var fromP=toForum?0:1,toP=toForum?1:0;
  agoraWalk.on=true;
  body.classList.add("is-agora-walk");
  body.classList.toggle("on-rotunda",toForum);
  body.classList.toggle("on-home",!toForum);
  var t0=0;
  return new Promise(function(res){
    function step(now){
      if(!t0)t0=now;
      var f=clamp((now-t0)/dur,0,1);
      var p=fromP+(toP-fromP)*easeCorridor(f);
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
var pageGlide={on:false,raf:0,cleanup:null};
function cancelPageGlide(){
  if(pageGlide.raf){cancelAnimationFrame(pageGlide.raf);pageGlide.raf=0}
  if(typeof pageGlide.cleanup==="function"){var fn=pageGlide.cleanup;pageGlide.cleanup=null;fn()}
  pageGlide.on=false;
  body.classList.remove("is-page-glide");
  clearPanSeams();
}
function runPageGlide(fromK,toK,durMs,dirOverride,opts){
  if(typeof window.__cancelDivPan==="function")window.__cancelDivPan();
  cancelPageGlide();
  if(agoraWalk.raf){cancelAnimationFrame(agoraWalk.raf);agoraWalk.raf=0;agoraWalk.on=false;body.classList.remove("is-agora-walk")}
  var fullSlide=!!(opts&&opts.fullSlide&&dirOverride);
  var dur=durMs||(fullSlide?820:640);
  var fromEl=stops.filter(function(st){return +st.getAttribute("data-k")===fromK})[0];
  var toEl=stops.filter(function(st){return +st.getAttribute("data-k")===toK})[0];
  if(!fromEl||!toEl||fromK===toK){A.c.v=toK;A.c.to=toK;cT=toK;render();return Promise.resolve()}
  var seqFrom=snakeIdxFor(fromK),seqTo=snakeIdxFor(toK);
  var dir=dirOverride?(dirOverride<0?-1:1):(navStepDir?(navStepDir<0?-1:1):(seqTo!==seqFrom?(seqTo>seqFrom?1:-1):(toK>fromK?1:-1)));
  navStepDir=0;
  var pFrom=navePoseFor(fromK,false),pTo=navePoseFor(toK,false);
  var seamEl=null;
  var inEnsImg=fullSlide?$(".div-ens-img",toEl):null;
  var inTopBand=fullSlide?$(".div-top-band",toEl):null;
  var inFootCue=fullSlide?$(".div-ens-foot",toEl):null;
  var inCue=fullSlide?$(".rot-back-cue",toEl):null;
  var prevToBg="",prevToBgPos="",prevToBgSz="";
  var agsbNode=fullSlide?$("#agSceneBackdrop"):null;
  if(fullSlide&&opts&&opts.sceneBg){
    prevToBg=toEl.style.backgroundImage;prevToBgPos=toEl.style.backgroundPosition;prevToBgSz=toEl.style.backgroundSize;
    toEl.style.backgroundImage='url("'+opts.sceneBg.src+'")';
    toEl.style.backgroundPosition=opts.sceneBg.pos||"50% 50%";
    toEl.style.backgroundSize="cover";
    if(agsbNode)agsbNode.style.visibility="hidden";
  }
  if(fullSlide&&toK===10)body.classList.add("on-rotunda");
  pageGlide.cleanup=function(){
    if(inEnsImg){inEnsImg.style.transform="";inEnsImg.style.willChange=""}
    if(inTopBand){inTopBand.style.transform="";inTopBand.style.opacity="";inTopBand.style.willChange=""}
    if(inFootCue){inFootCue.style.opacity=""}
    if(inCue){inCue.style.opacity=""}
    if(fullSlide&&opts&&opts.sceneBg){
      toEl.style.backgroundImage=prevToBg;toEl.style.backgroundPosition=prevToBgPos;toEl.style.backgroundSize=prevToBgSz;
      if(agsbNode)agsbNode.style.visibility="";
    }
    fromEl.style.willChange="";toEl.style.willChange="";
    if(seamEl&&seamEl.parentNode)seamEl.remove();
  };
  if(fullSlide){
    fromEl.style.willChange="transform,opacity";
    toEl.style.willChange="transform,opacity";
    if(inEnsImg)inEnsImg.style.willChange="transform";
    if(inTopBand)inTopBand.style.willChange="transform,opacity";
  }
  pageGlide.on=true;
  body.classList.add("is-page-glide");
  var t0=0;
  /* Update nav highlights & bottom page node immediately so UI feels responsive */
  updateNav(toK,false);
  return new Promise(function(res){
    function step(now){
      if(!t0)t0=now;
      var f=clamp((now-t0)/dur,0,1);
      var e=easeCorridor(f);
      var r=1-e;
      /* Calm minimal-motion nave arc matching navePoseFor() -> zero tunnel swing or end snap */
      var sc=pFrom.scale+(pTo.scale-pFrom.scale)*e;
      var nx=pFrom.x+(pTo.x-pFrom.x)*e;
      var ny=pFrom.y+(pTo.y-pFrom.y)*e;
      var vo=pFrom.veil+(pTo.veil-pFrom.veil)*e;
      bgNave.style.transform="translate3d("+nx.toFixed(1)+"px,"+ny.toFixed(1)+"px,0) scale("+sc.toFixed(4)+")";
      veil.style.opacity=vo.toFixed(3);
      /* Hide all unrelated intermediate stops cleanly */
      for(var i=0;i<stops.length;i++){
        var st=stops[i],sk=+st.getAttribute("data-k");
        if(sk!==fromK&&sk!==toK){st.style.opacity="0";st.style.visibility="hidden"}
      }
      if(fullSlide){
        var opOutF=1-smoothBand(0.0,0.68,e);
        var opInF=smoothBand(0.08,0.84,e);
        fromEl.style.visibility=opOutF<0.008?"hidden":"visible";
        fromEl.style.opacity=opOutF.toFixed(3);
        fromEl.style.transform=e<0.0005?"none":"translate3d("+(-dir*e*4.5).toFixed(3)+"%,0,0)";
        toEl.style.visibility=opInF<0.008?"hidden":"visible";
        toEl.style.opacity=opInF.toFixed(3);
        toEl.style.transform=r<0.0005?"none":"translate3d("+(dir*r*4.5).toFixed(3)+"%,0,0)";
        if(inEnsImg){
          inEnsImg.style.transform=r<0.0005?"":"translate3d("+(dir*r*1.4).toFixed(3)+"%,0,0) scale("+(1+r*0.018).toFixed(4)+")";
        }
        if(inTopBand){
          inTopBand.style.transform=r<0.0005?"":"translate3d("+(dir*r*14).toFixed(1)+"px,0,0)";
          inTopBand.style.opacity=smoothBand(0.14,0.88,e).toFixed(3);
        }
        if(inFootCue)inFootCue.style.opacity=smoothBand(0.30,0.92,e).toFixed(3);
        if(inCue)inCue.style.opacity=smoothBand(0.32,0.94,e).toFixed(3);
      }else{
        /* Outgoing page glides subtly away; incoming page settles into exact rest ("none") at f=1 */
        var opOut=1-smoothBand(0.0,0.64,e);
        var opIn=smoothBand(0.14,0.86,e);
        fromEl.style.visibility=opOut<.008?"hidden":"visible";
        fromEl.style.opacity=opOut.toFixed(3);
        fromEl.style.transform=e<0.0005?"none":"translate3d("+(-dir*22*e).toFixed(1)+"px,0,0)";
        toEl.style.visibility=opIn<.008?"hidden":"visible";
        toEl.style.opacity=opIn.toFixed(3);
        toEl.style.transform=r<0.0005?"none":"translate3d("+(dir*22*r).toFixed(1)+"px,0,0)";
      }
      /* Gracefully move/fade Home foreground Atlas + Lady Justice matching exact aboutAnim.v rest scale (zero resize snap on What We Stand For!) */
      if(fromK===0||toK===0){
        var abG=aboutAnim.v;
        var homeOp=(fromK===0)?(1-smoothBand(0.0,0.62,e)):smoothBand(0.12,0.86,e);
        var homeShiftX=fullSlide?(fromK===0?(-dir*e*W*0.045):(dir*r*W*0.045)):0;
        for(var j=0;j<SPR.length;j++){
          var o=SPR[j];
          if(o.kind==="st"&&(o.stop===1||o.stop===2)){
            if(o.stop===2)ensureHomeRightJustice(o);
            var isL=(o.stop===1);
            var figAbOp=isL?1:clamp(1-abG*1.65,0,1);
            var finOp=homeOp*figAbOp;
            if(finOp<.008){o.el.style.visibility="hidden";o.vis=false;continue}
            var cImg=$("img:not(.atlas-ring-glow)",o.el),cSrc=cImg?(cImg.getAttribute("src")||""):"";
            var isAt=cSrc.indexOf("atlas-cut")>=0||cSrc.indexOf("atlas-body-cut")>=0,isJu=cSrc.indexOf("justice-")>=0;
            var hSc=isAt?(1.07-abG*0.21):(isJu?.88:.79);
            var hX=(isL?(W*(0.146-abG*0.026)):(isJu?(W*.845+abG*(W*.34+o.w*.45)):(W*.868+abG*(W*.34+o.w*.45))))+homeShiftX;
            var hYb=isAt?H*1.004:(isJu?H*1.024:H*1.014);
            o.el.style.visibility="visible";
            o.vis=true;
            o.el.style.transform="translate3d("+(hX-o.w/2).toFixed(1)+"px,"+(hYb-o.h).toFixed(1)+"px,0) scale("+hSc.toFixed(4)+")";
            o.el.style.setProperty("--sop",finOp.toFixed(3));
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
  if(agoraWalk.on||pageGlide.on||(typeof window.__isDivPanning==="function"&&window.__isDivPanning()))return;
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
        var isAtlasFig=curSrc.indexOf("atlas-cut")>=0||curSrc.indexOf("atlas-body-cut")>=0;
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

  /* Legacy multi-service medal switcher hidden so site-wide navigation stays strictly Ribbon, Search, and Back/Forward */
  medalsEl.style.opacity="0";medalsEl.style.visibility="hidden";
  setInert(medalsEl,"medals",true);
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
    $("#prevS").disabled=dispN<=1&&!up;$("#nextS").disabled=dispN>=dispTot&&!up;
    $$(".medal",medalsEl).forEach(function(m){var on=+m.getAttribute("data-k")===k0;m.setAttribute("aria-checked",on?"true":"false");m.tabIndex=on||(k0<1||k0>5)&&m.getAttribute("data-k")==="1"?0:-1});
    updateNav(k0,up);
    if(typeof syncBackBtn==="function")syncBackBtn();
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
  if(rt==="sweeps"||rt==="partners"||k===11)rt="services";
  if(k===1||k===4||k===5)rt="why";
  if(rt==="coin"||rt==="olympus")rt="home";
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
  var activeChild=k===6?"overview":k===1?"acq":k===4?"custody":k===5?"discreet":k===7?"conveniences":k===12?"portal":k===15?(window.__getWhyProofSec?window.__getWhyProofSec():"evidence"):"";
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
  if(typeof syncBackBtn==="function")syncBackBtn();
}

function stopGesture(){gBase=null;clearTimeout(idleT)}
/* Motion stays smooth for adjacent 1-step moves; jumps > 1 step away SNAP immediately for snappy navigation! */
function goStop(k,dur,forceAnim){
  var fromK=Math.round(A.c.v);
  k=clamp(Math.round(k),0,LAST);stopGesture();
  hydrateForStop(k);
  var fromAbout=!!(k!==0&&(aboutTenets||aboutAnim.v>.01));
  if(fromAbout&&!(!reduced()&&dur!==0&&!forceAnim)){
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
  var finishFocus=function(){
    if(fromAbout){
      aboutTenets=false;aboutAnim.v=0;aboutAnim.to=0;
      root.style.setProperty("--ab","0");
      body.classList.remove("in-about-tenets","is-about-glide");
      var apClr2=$("#aboutPillarStage");if(apClr2)apClr2.setAttribute("aria-hidden","true");
      render();
    }
    if(typeof focusStopHeading==="function")focusStopHeading(k);
  };
  if(!forceAnim&&dist>1.05){
    /* Natural forward/backward walk directly between Home (0) and the 3-Statue Service Rotunda (10)! */
    if(!reduced()&&dur!==0&&!fromAbout&&((fromK===0&&k===10)||(fromK===10&&k===0))){
      navStepDir=0;
      return runAgoraWalk(k===10,dur!==undefined?dur:860).then(function(){finishFocus()});
    }
    /* Smooth bidirectional depth/lateral glide transition between EVERY pair of non-adjacent pages (no abrupt blink!) */
    if(!reduced()&&dur!==0){
      return runPageGlide(fromK,k,dur!==undefined?dur:620).then(function(){finishFocus()});
    }
    return tween(A.c,k,0).then(function(){if(fromAbout||crossedAdv)finishFocus()});
  }
  /* Also honor explicit bidirectional glide for 1-index jumps when stepping across reorganized walk nodes */
  if(!forceAnim&&!reduced()&&dur!==0&&fromAbout){
    return runPageGlide(fromK,k,dur!==undefined?dur:620).then(function(){finishFocus()});
  }
  navStepDir=0;
  var dMs=dur!==undefined?dur:(crossedAdv?620:880);
  return tween(A.c,k,dMs).then(function(){if(fromAbout||crossedAdv)finishFocus()});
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
  /* Never scroll-navigate off Attorney Resources (#s8, stop 9) — allow only native scrolling inside its inner modules */
  if(Math.round(A.c.v)===9||(e.target.closest&&e.target.closest("#s8")))return;
  /* Never hijack wheel when user is typing inside any input/textarea/select */
  var aeW=doc.activeElement;
  if(aeW&&aeW.matches&&aeW.matches("input,textarea,select,[contenteditable]"))return;
  /* Scroll ONLY where scrolling makes sense: disable accidental wheel-warping off Home, Divisions, Why Atlas, Partners & Tools */
  var kWheel=Math.round(A.c.v);
  if(A.asc.v<=.02&&!aboutTenets){
    /* Never wheel-navigate off Home (k=0), Divisions landing / Armory (k=10), or any content/flow stop — native inner scrolling only */
    if(kWheel===0||kWheel===10||kWheel===6||kWheel===9||kWheel===12){return}
    var anyFlow=e.target.closest&&e.target.closest("#sServices,#sArgus,#sCoin,#sOlympus,#sWhyProof,#sConv,#s6,#s10,#s8");
    if(anyFlow){return}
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
  if(Math.round(A.c.v)===9||(e.target.closest&&e.target.closest("#s8")))return;
  /* Restrict desktop touch-camera navigation strictly to Founders' Frieze / About ascent; keep native scroll everywhere else */
  if(A.asc.v<=.02&&!aboutTenets){return}
  var flowSec=e.target.closest&&e.target.closest("#aboutPillarStage,#sServices,#sArgus,#sCoin,#sOlympus,#sWhyProof,#sConv,#s6,#s10");
  if(flowSec){return}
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
    if(desk()&&!up&&k===10&&typeof window.__handleRotundaArrow==="function"){
      if(window.__handleRotundaArrow(dir)){prevent();return}
    }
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
  appointed:[0,1,7,8,9,10,3,4,5,11,12,13,14,6], /* Court-Appointed: excludes private retention */
  retained:[2,7,8,9,10,3,4,5,11,12,13,14,6]    /* Privately Retained: excludes court-funding motions */
};
var GOAL_OPTS={
  appointed:[
    {b:0,t:"Initial Funding Order",s:"Motion, proposed order & scope"},
    {b:1,t:"Supplemental Funds",s:"Expanded scope & revised estimate"},
    {b:7,t:"Motion to Compel Discovery",s:"Native files, raw images, hash & WAL logs"},
    {b:8,t:"Preservation & Litigation Hold",s:"Prevent wiping, reset or log purge"},
    {b:9,t:"Independent Inspection & ESI",s:"Mirror imaging & privilege protocol"},
    {b:10,t:"Subpoena / Third-Party Rider",s:"Carrier, cloud & Rule 902 templates"},
    {b:3,t:"Transfer Evidence",s:"Pickup, seals & authorization"},
    {b:4,t:"Designate Expert",s:"CV, testimony list & disclosure draft"},
    {b:5,t:"Establish Reliability",s:"Method, QA & validation brief"},
    {b:11,t:"Opposing Lab Audit & Rebuttal",s:"Bench notes, validation & exclusion draft"},
    {b:12,t:"TSCM Custody & Police Handoff",s:"Recovered device log & discovery decl."},
    {b:13,t:"TSCM Tracker / SIM Subpoena",s:"IMEI, ICCID & vendor attribution rider"},
    {b:14,t:"TSCM TRO / Protective Order",s:"Factual declaration & redacted exhibits"},
    {b:6,t:"Single Document",s:"Choose one targeted draft"}
  ],
  retained:[
    {b:2,t:"Retain Privately",s:"Engagement letter & fee schedule"},
    {b:7,t:"Motion to Compel Discovery",s:"Native files, raw images, hash & WAL logs"},
    {b:8,t:"Preservation & Litigation Hold",s:"Prevent wiping, reset or log purge"},
    {b:9,t:"Independent Inspection & ESI",s:"Mirror imaging & privilege protocol"},
    {b:10,t:"Subpoena / Third-Party Rider",s:"Carrier, cloud & Rule 902 templates"},
    {b:3,t:"Transfer Evidence",s:"Pickup, seals & authorization"},
    {b:4,t:"Designate Expert",s:"CV, testimony list & disclosure draft"},
    {b:5,t:"Establish Reliability",s:"Method, QA & validation brief"},
    {b:11,t:"Opposing Lab Audit & Rebuttal",s:"Bench notes, validation & exclusion draft"},
    {b:12,t:"TSCM Custody & Police Handoff",s:"Recovered device log & discovery decl."},
    {b:13,t:"TSCM Tracker / SIM Subpoena",s:"IMEI, ICCID & vendor attribution rider"},
    {b:14,t:"TSCM TRO / Protective Order",s:"Factual declaration & redacted exhibits"},
    {b:6,t:"Single Document",s:"Choose one targeted draft"}
  ],
  all:[
    {b:0,t:"Appoint & Fund Expert",s:"Court-appointed defense"},
    {b:2,t:"Retain Privately",s:"Retained / civil / corporate"},
    {b:7,t:"Motion to Compel Discovery",s:"Native extractions & hash logs"},
    {b:8,t:"Preservation & Litigation Hold",s:"Devices, cloud, carrier & NVR"},
    {b:12,t:"TSCM Custody & Police Handoff",s:"Recovered device preservation"},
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
function applyTrackFilter(pruneSelection){
  var hasNeeds=(briefState.selectedNeeds&&briefState.selectedNeeds.length>0);
  var allowed=hasNeeds?briefState.selectedNeeds:(briefState.track?TRACK_BUNDLES[briefState.track]:(briefState.matter==="civil"?[2,3,4,5,6]:null));
  var visibleIds=[];
  $$("#objs li[data-b-row]").forEach(function(li){
    var btn=$("button[data-b]",li),bi=btn?+btn.getAttribute("data-b"):-1;
    var ok=!allowed||allowed.indexOf(bi)>=0;
    li.classList.toggle("is-excluded",!ok);
    li.classList.toggle("is-dimmed",false);
    if(ok&&bi>=0)visibleIds.push(bi);
  });
  $$("#objs li.objs-grp-hd").forEach(function(gh){
    var nxt=gh.nextElementSibling,anyVis=false;
    while(nxt&&!nxt.classList.contains("objs-grp-hd")){
      if(nxt.matches("[data-b-row]")&&!nxt.classList.contains("is-excluded")){anyVis=true;break}
      nxt=nxt.nextElementSibling;
    }
    gh.hidden=!anyVis;
  });
  if(pruneSelection){
    if(!briefState.matter||!briefState.track){
      selectedBundles=[];
    }else{
      selectedBundles=selectedBundles.filter(function(bi){return visibleIds.indexOf(bi)>=0});
      if(!selectedBundles.length&&visibleIds.length){
        selectedBundles=[visibleIds[0]];
        curBundleIdx=visibleIds[0];
      }else if(selectedBundles.length&&selectedBundles.indexOf(curBundleIdx)<0){
        curBundleIdx=selectedBundles[0];
      }
    }
    previewTab=0;
    showBundle(curBundleIdx,{keepMulti:true,allowEmpty:true});
  }else if(typeof syncBundleRailUi==="function"){
    syncBundleRailUi();
  }
  if(cmFilterLbl){
    if(!briefState.matter||!briefState.track){
      cmFilterLbl.textContent=!briefState.matter?"Step 1 first":"Step 2 first";
    }else{
      var selCnt=getActiveBundles().length;
      cmFilterLbl.textContent=selCnt+" of "+visibleIds.length+" selected";
    }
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
    :"Retained criminal case engagement and preservation scope.";
  var appCopy=isCivil
    ?"Court-appointed counsel, guardian ad litem, or court funding authorization."
    :"Indigent representation, public defender, CJA panel, or ex parte funding order.";
  jsFollowupEl.innerHTML=
    '<button type="button" class="jsf-back" data-js-reset-matter="1">← Change Case Type</button>'+
    '<div class="jsf-k">Step 2 of 3 · <span class="jsf-matter-lbl">'+(isCivil?"Civil Case":"Criminal Case")+'</span></div>'+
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
    '</div>';
}
function renderJsStep3(){
  if(!jsFollowupEl)return;
  var isCivil=(briefState.matter==="civil");
  var mLbl=isCivil?"Civil Case":"Criminal Case";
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
  var backBtnHtml=isCivil
    ?'<button type="button" class="jsf-back" data-js-reset-matter="1">← Change Case Type</button>'
    :'<button type="button" class="jsf-back" data-js-back-funding="1">← Change Funding Type</button>';
  var stepKickHtml=isCivil
    ?'<div class="jsf-k">Step 2 of 2 · <span class="jsf-matter-lbl">Civil Case</span></div>'
    :'<div class="jsf-k">Step 3 of 3 · <span class="jsf-matter-lbl">'+esc(mLbl)+'</span> · '+esc(tLbl)+'</div>';
  jsFollowupEl.innerHTML=
    backBtnHtml+
    stepKickHtml+
    '<h3 class="jsf-title">What do you need prepared?</h3>'+
    '<div class="jsf-needs-lbl">Select all that pertain — all draft fields are entered on the next page</div>'+
    '<div class="jsf-needs" role="group" aria-label="Pertinent case resource needs">'+rowsHtml+'</div>'+
    '<div class="jsf-next-wrap" id="jsfNextWrap"'+(sel.length?"":" hidden")+'>'+
      '<button type="button" class="ed-pri-btn jsf-continue" data-js-prepare="1">Prepare '+sel.length+(sel.length===1?' Suggested Packet →':' Suggested Packets →')+'</button>'+
    '</div>';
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
  if(jsTitleEl)jsTitleEl.textContent="Is this a civil case or a criminal case?";
  if(jsSubEl)jsSubEl.textContent="Pre-fill ready-to-file motion, order & engagement bundles from existing records (read solely in temporary browser memory via local client-side text extraction — nothing uploaded, transmitted, stored, or logged).";
  if(window.__atlasBalancePhysics)window.__atlasBalancePhysics.nudge(0);
  if(typeof syncBundleRailUi==="function")syncBundleRailUi();
  if(typeof applyTrackFilter==="function")applyTrackFilter();
  if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
  if(typeof window.__syncDockPos==="function")window.__syncDockPos();
}
function setCounselStage(stage){
  clearTimeout(jsTimer);
  if(!s8El)return;
  s8El.setAttribute("data-stage",stage==="weigh"?"weigh":"work");
  if(stage==="weigh"&&justiceStageEl){
    resetJsToStep1();
    return;
  }
  if(typeof ensureDefaultDraftPreview==="function"){
    ensureDefaultDraftPreview();
    if(typeof renderDocPreview==="function")renderDocPreview();
  }
  if(typeof syncBundleRailUi==="function")syncBundleRailUi();
  if(typeof applyTrackFilter==="function")applyTrackFilter();
  if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
  if(typeof window.__syncDockPos==="function")window.__syncDockPos();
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
      briefState.matter=matter;briefState.track=isLeft?"retained":null;briefState.selectedNeeds=[];briefState.balanced=false;briefState.step=isLeft?2:1;
      $$("[data-js-matter]",justiceStageEl).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-js-matter")===matter?"true":"false")});
      if(isLeft){
        renderJsStep3();
        justiceStageEl.setAttribute("data-qstep","3");
      }else{
        renderJsFollowup(matter);
        justiceStageEl.setAttribute("data-qstep","2");
      }
      if(jsFollowupEl)jsFollowupEl.hidden=false;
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
      briefState.selectedNeeds.sort(function(a,b){return a-b});
      selectedBundles=briefState.selectedNeeds.slice();
      var firstB=selectedBundles[0];
      briefState.goalIdx=firstB;briefState.step=3;briefState.balanced=true;
      showBundle(firstB,{keepMulti:true});applyTrackFilter();renderScaleTriage();
      if(typeof renderDocPreview==="function")renderDocPreview();
      justiceStageEl.setAttribute("data-tilt","center");
      justiceStageEl.removeAttribute("data-js-lit");
      if(jsBeamBar)jsBeamBar.style.setProperty("--jtilt","0deg");
      s8El.classList.add("has-preview");
      s8El.classList.add("triage-min");
      if(typeof ensureOcrState==="function")ensureOcrState();
      showBundle(firstB,{keepMulti:true});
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
    var isVm=(b.id==="vmTourBtn");
    if(tl)tl.textContent=tour.on?(isVm?"Pause Guided Walk":(hero?"Pause Guided Tour":"Pause Tour")):(isVm?"Play Guided Walk":(hero?"Start Guided Tour":"Play Tour"));
  });
}
function nextTourLeg(){
  if(!tour.on)return;
  var kCurT=Math.round(A.c.v);
  if(kCurT===10&&A.asc.v<.05&&typeof window.__getServicesStepNav==="function"){
    var sNav=window.__getServicesStepNav();
    if(sNav&&sNav.next&&typeof sNav.next.run==="function"){
      sNav.next.run();
      clearTimeout(tour.t);
      tour.t=setTimeout(nextTourLeg,6200);
      return;
    }
  }
  var seq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;
  var ni=snakeIdxFor(kCurT)+1;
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
var dockBackBtn=$("#dockBackBtn"),dockBackSub=$("#dockBackSub"),dockFwdBtn=$("#dockFwdBtn"),dockFwdSub=$("#dockFwdSub");
function labelForHash(h){
  var s=String(h||"#home").replace(/^#\/?/,"").toLowerCase().split("?")[0];
  var map={home:"Home",services:"Divisions","services/digital-forensics":"Digital Forensics","services/tscm-hub":"TSCM","services/express":"Express Legal","services/evidence":"Acquisition","services/argus":"Digital Forensics","services/tscm":"TSCM","services/custody":"Chain of Custody","services/discreet":"Discreet Matters","services/tscm-vehicle":"Vehicle TSCM","services/tscm-residential":"Residential TSCM","services/tscm-corporate":"Corporate TSCM","services/tscm-armory":"Equipment",why:"Why Atlas","why/sop":"Operating Procedures","why/advantage":"Atlas Advantage","why/readiness":"Research & Training","why/themis":"Themis Custody","why/methodology":"Methodology","why/evidence":"Evidence Handling","why/proof":"Evidence Handling","why/reports":"Reports & Exhibits","why/jury":"Jury Comparison","why/portal":"Atlas Advantage","why/argus":"Atlas Advantage",argus:"Atlas Advantage",conveniences:"Acquisition",team:"About Us","team/frieze":"Founders’ Frieze",counsel:"Ready-to-File Packets",partners:"Strategic Partners"};
  return map[s]||"Previous";
}
var dockPosValEl=$("#dockPosVal"),dockPosFillEl=$("#dockPosFill"),dockMidMetaEl=$("#dockMidMeta"),dockScrollRaf=0;
function syncDockPos(){
  if(!dockPosValEl)return;
  var kNow=typeof A!=="undefined"&&A.c?(desk()?Math.round(A.c.v):curStopMobile):0;
  var isUp=typeof A!=="undefined"&&A.asc&&A.asc.v>.5;
  var isAb=(kNow===0&&!isUp&&body.classList.contains("in-about-tenets"));
  var txt="",pct=0,tone="";
  var dLoc=$("#dockLocName");
  if(isUp){
    var fi=(typeof curFounderIdx==="number"&&curFounderIdx>=0)?curFounderIdx:0;
    var ft=(typeof FOUNDERS!=="undefined"&&FOUNDERS.length)?FOUNDERS.length:3;
    txt=(fi+1)+" of "+ft;
    pct=((fi+1)/ft)*100;
    if(dLoc)dLoc.textContent="Founders’ Frieze";
  }else if(isAb){
    var pEls=$$("#aboutPillarStage [data-pillar], #aboutPillarStage [data-ap-idx], #aboutPillarStage .ap-node, #aboutPillarStage .ap-pill, #aboutPillarStage .ap-tab");
    var pTot=pEls.length||7,pIdx=0;
    pEls.forEach(function(el,i){if(el.getAttribute("aria-pressed")==="true"||el.classList.contains("is-active")||el.classList.contains("on"))pIdx=i});
    txt=(pIdx+1)+" of "+pTot;
    pct=((pIdx+1)/pTot)*100;
    if(dLoc)dLoc.textContent="About Us · Pillars";
  }else if(kNow===10&&typeof window.__getServicesDockState==="function"){
    var st=window.__getServicesDockState();
    if(st&&st.cls){
      tone=st.cls==="tscm"?"tscm":(st.cls==="express"?"express":"");
      if(st.view==="tools"){
        var vTabs=$$("#sServices .av-tab");
        if(vTabs.length){
          var vtIdx=vTabs.findIndex(function(t){return t.getAttribute("aria-selected")==="true"||t.classList.contains("is-on")});
          if(vtIdx<0)vtIdx=0;
          txt=(vtIdx+1)+" of "+vTabs.length;
          pct=((vtIdx+1)/vTabs.length)*100;
        }else{
          txt="Tools";pct=100;
        }
      }else{
        var curSlide=Math.max(1,(st.idx||0)+2);
        var totSlides=Math.max(1,(st.count||0)+1);
        txt=curSlide+" of "+totSlides;
        pct=(curSlide/totSlides)*100;
      }
      if(dLoc&&st.label)dLoc.textContent=st.label;
    }else{
      var curSeqS=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;
      var dnS=snakeIdxFor(10)+1;
      txt=dnS+" of "+curSeqS.length;
      pct=(dnS/curSeqS.length)*100;
    }
  }else if(kNow===1||kNow===4||kNow===5){
    var pMap={1:{n:1,l:"Acquisition"},4:{n:2,l:"Chain of Custody"},5:{n:3,l:"Discreet Matters"}};
    var pm=pMap[kNow];
    txt=pm.n+" of 3";
    pct=(pm.n/3)*100;
    if(dLoc)dLoc.textContent=pm.l;
  }else if(kNow===9&&s8El){
    if(dLoc)dLoc.textContent="Ready-to-File Packets";
    if(s8El.getAttribute("data-stage")==="work"){
      var fst=typeof getFieldStats==="function"?getFieldStats():{filled:0,total:0};
      if(fst.total>0){
        txt=fst.filled+" of "+fst.total;
        pct=(fst.filled/fst.total)*100;
      }else{
        var stepNow=(typeof briefState!=="undefined"&&briefState.matter)?2:1;
        txt=stepNow+" of 5";
        pct=(stepNow/5)*100;
      }
    }else{
      var qs=+(justiceStageEl&&justiceStageEl.getAttribute("data-qstep")||1);
      qs=clamp(qs,1,3);
      txt=qs+" of 3";
      pct=(qs/3)*100;
    }
  }else{
    var flowId=kNow===6?"s6":(kNow===11?"s10":(kNow===12?"sArgus":null));
    var fEl=flowId?doc.getElementById(flowId):null;
    var maxF=fEl?Math.max(0,fEl.scrollHeight-fEl.clientHeight):0;
    if(fEl&&maxF>40){
      pct=clamp((fEl.scrollTop/maxF)*100,0,100);
      txt=Math.round(pct)+"%";
    }else{
      var curSeq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;
      var dn=snakeIdxFor(kNow)+1,dt=curSeq.length;
      txt=dn+" of "+dt;
      pct=(dn/dt)*100;
    }
  }
  dockPosValEl.textContent=txt;
  if(dockPosFillEl)dockPosFillEl.style.width=Math.max(4,Math.min(100,pct)).toFixed(1)+"%";
  if(dockMidMetaEl)dockMidMetaEl.setAttribute("data-tone",tone);
  if(kNow===10&&!inSyncBackBtn&&typeof syncBackBtn==="function")syncBackBtn();
}
var inSyncBackBtn=false;
window.__syncDockPos=syncDockPos;
window.__syncDockStepButtons=function(){if(typeof syncBackBtn==="function")syncBackBtn()};
["s6","s8","s10","sArgus"].forEach(function(fid){
  var el=doc.getElementById(fid);
  if(!el)return;
  el.addEventListener("scroll",function(){
    if(dockScrollRaf)return;
    dockScrollRaf=requestAnimationFrame(function(){dockScrollRaf=0;syncDockPos()});
  },{passive:true});
});
var apStageDock=$("#aboutPillarStage");
if(apStageDock)apStageDock.addEventListener("click",function(){setTimeout(syncDockPos,20)});
var svcStageDock=$("#sServices");
if(svcStageDock)svcStageDock.addEventListener("click",function(e){if(e.target.closest(".av-tab,.dtb-tab,.div-mcard"))setTimeout(syncDockPos,30)});
function syncBackBtn(){
  inSyncBackBtn=true;
  try{
    var canHistBack=navPos>=1&&navStack.length>1;
    var canHistFwd=navPos<navStack.length-1;
    var kNow=typeof A!=="undefined"&&A.c?Math.round(A.c.v):0;
    var isUp=typeof A!=="undefined"&&A.asc&&A.asc.v>.5;
    var seq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;
    var si=snakeIdxFor(kNow);
    var svcNav=(kNow===10&&!isUp&&typeof window.__getServicesStepNav==="function")?window.__getServicesStepNav():null;
    var prevSeqNode=(!isUp&&si>0)?seq[si-1]:null;
    var nextSeqNode=(!isUp&&si<seq.length-1)?seq[si+1]:null;
    var useSvcBack=!!(svcNav&&svcNav.prev);
    var useSvcFwd=!!(svcNav&&svcNav.next);
    var forceSeqFwd=(kNow===10&&!isUp&&!useSvcFwd);
    var l1=useSvcBack?svcNav.prev.label:(canHistBack?labelForHash(navStack[navPos-1]):(prevSeqNode?labelForHash(hashForStop(prevSeqNode.k,false)):(isUp?"About Us":"")));
    var f1=useSvcFwd?svcNav.next.label:((!forceSeqFwd&&canHistFwd)?labelForHash(navStack[navPos+1]):(nextSeqNode?labelForHash(hashForStop(nextSeqNode.k,false)):""));
    var canBack=useSvcBack||canHistBack||!!prevSeqNode||isUp;
    var canFwd=useSvcFwd||(!forceSeqFwd&&canHistFwd)||!!nextSeqNode;
    if(dockBackBtn){
      dockBackBtn.disabled=!canBack;
      if(dockBackSub)dockBackSub.textContent=canBack?l1:"Start";
      dockBackBtn.setAttribute("aria-label",canBack?("Go back to "+l1):"At start of path");
      dockBackBtn.title=canBack?("Back to "+l1):"At start of path";
      dockBackBtn.setAttribute("data-hist-mode",useSvcBack?"track":(canHistBack?"history":"seq"));
    }
    if(dockFwdBtn){
      dockFwdBtn.disabled=!canFwd;
      if(dockFwdSub)dockFwdSub.textContent=canFwd?f1:"End";
      dockFwdBtn.setAttribute("aria-label",canFwd?("Go forward to "+f1):"End of walkthrough");
      dockFwdBtn.title=canFwd?("Forward to "+f1):"End of walkthrough";
      dockFwdBtn.setAttribute("data-hist-mode",useSvcFwd?"track":((!forceSeqFwd&&canHistFwd)?"history":"seq"));
    }
    if(atlasBackBtn){
      atlasBackBtn.hidden=false;
      atlasBackBtn.disabled=!canHistBack;
      if(atlasBackLbl)atlasBackLbl.textContent=canHistBack?("· "+l1):"";
    }
    if(dockHistoryEl){
      dockHistoryEl.hidden=true;
      if(atlasBack1Btn){
        atlasBack1Btn.hidden=!canHistBack;
        if(atlasBack1Lbl)atlasBack1Lbl.textContent=l1;
      }
    }
    if(typeof syncDockPos==="function")syncDockPos();
  }finally{
    inSyncBackBtn=false;
  }
}
function stepVisitHistory(delta){
  var target=navPos+delta;
  if(target<0||target>=navStack.length)return;
  navStepDir=delta<0?-1:1;
  var prevPos=navPos;
  try{
    history.go(delta);
    setTimeout(function(){
      if(navPos===prevPos){
        navPos=target;
        navStepDir=delta<0?-1:1;
        applyHashRoute(navStack[target],false);
      }
    },180);
  }catch(e){
    navPos=target;
    applyHashRoute(navStack[target],false);
  }
}
if(dockBackBtn){
  dockBackBtn.addEventListener("click",function(){
    stopTour();
    var kB=typeof A!=="undefined"&&A.c?Math.round(A.c.v):0;
    var upB=typeof A!=="undefined"&&A.asc&&A.asc.v>.5;
    if(kB===10&&!upB&&typeof window.__getServicesStepNav==="function"){
      var sNavB=window.__getServicesStepNav();
      if(sNavB&&sNavB.prev&&typeof sNavB.prev.run==="function"){
        AtlasTelemetry.feature("track_back");
        sNavB.prev.run();
        return;
      }
    }
    if(navPos>=1&&navStack.length>1){AtlasTelemetry.feature("history_back");stepVisitHistory(-1);return}
    if(upB){navStepDir=-1;descend(false);return}
    navStepDir=-1;
    var seq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;
    var si=snakeIdxFor(kB);
    if(si>0)goSnakeNode(seq[si-1]);
  });
}
if(dockFwdBtn){
  dockFwdBtn.addEventListener("click",function(){
    stopTour();
    var kF=typeof A!=="undefined"&&A.c?Math.round(A.c.v):0;
    var upF=typeof A!=="undefined"&&A.asc&&A.asc.v>.5;
    if(kF===10&&!upF&&typeof window.__getServicesStepNav==="function"){
      var sNavF=window.__getServicesStepNav();
      if(sNavF&&sNavF.next&&typeof sNavF.next.run==="function"){
        AtlasTelemetry.feature("track_forward");
        sNavF.next.run();
        return;
      }
    }
    if(kF!==10&&navPos<navStack.length-1){AtlasTelemetry.feature("history_forward");stepVisitHistory(1);return}
    navStepDir=1;
    var seq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;
    var si=snakeIdxFor(kF);
    if(si<seq.length-1)goSnakeNode(seq[si+1]);
  });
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
/* Bottom location center is read-only in v47 so site-wide movement stays strictly Ribbon dropdowns, Search, and Back/Forward */
function syncMotionBtn(){
  var isStatic=reduced();
  root.classList.toggle("is-reduced-motion",isStatic);
  if(motionToggleBtn){
    motionToggleBtn.setAttribute("aria-pressed",isStatic?"true":"false");
    motionToggleBtn.title=isStatic?"No-motion static mode active — click to enable smooth gallery motion":"Smooth motion active — click to switch to static (no-motion) mode";
  }
  if(motionToggleLbl)motionToggleLbl.textContent=isStatic?"No Motion":"Motion";
  $$("[data-motion-set]").forEach(function(b){
    var m=b.getAttribute("data-motion-set");
    b.setAttribute("aria-pressed",(isStatic?(m==="static"):(m==="motion"))?"true":"false");
  });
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
    if(typeof closeViewMenu==="function")closeViewMenu(false);
    if(typeof closeSearchOverlay==="function")closeSearchOverlay(false);
    if(typeof closeDockJump==="function")closeDockJump(false);
    var divQ=(h.match(/[?&]div=(all|df|tscm)/i)||[])[1];
    h=h.split("?")[0];
    if(h==="why"&&divQ&&window.__setWhyDivFilter)window.__setWhyDivFilter(divQ.toLowerCase());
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
    if(h==="team/olympus"||h==="olympus"||h==="coin"||h.indexOf("coin/")===0||h.indexOf("coin?")===0){
      var fbK=(h.indexOf("olympus")>=0)?0:0;
      if(h.indexOf("olympus")>=0){if(desk())enterAboutTenets(!!instant);else{scrollToId("aboutPillarStage");updateNav(0,true)}return}
      if(desk())goStop(fbK,dur);else{scrollToId("s0");curStopMobile=0}
      updateNav(0,false);return;
    }
    if(h==="why/methodology"||h==="why-methodology"||h==="why/proof"||h==="why-proof"||h==="why/evidence"||h==="why-evidence"){
      if(desk())goStop(6,dur);else{scrollToId("s6");curStopMobile=6}
      updateNav(6,false);return;
    }
    if(h==="why/reports"||h==="why-reports"||h==="why/exhibits"||h==="why/reporting"||h==="why/jury"||h==="why-jury"){
      if(desk())goStop(6,dur);else{scrollToId("s6");curStopMobile=6}
      updateNav(6,false);return;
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
    var navDiv=function(cId,sId){
      if(typeof window.__navigateToDivision==="function"){window.__navigateToDivision(cId,sId||"",!!instant);return}
      desk()?goStop(10,dur):scrollToId("sServices");
      setTimeout(function(){window.__scrollSvcSec&&window.__scrollSvcSec(cId,sId)},90);
    };
    if(h==="services/digital-forensics"){navDiv("df","");return}
    if(h==="services/digital-forensics/sop"){navDiv("df","__sop");return}
    if(h==="services/tscm-hub"){navDiv("tscm","");return}
    if(h==="services/tscm-hub/sop"){navDiv("tscm","__sop");return}
    if(h==="services/express"){navDiv("express","");return}
    if(h==="services/evidence"||h==="s1"||h==="conveniences"){navDiv("df","__sop:0");return}
    if(h==="services/argus"||h==="s2"){navDiv("df","");return}
    if(h==="services/tscm"||h==="s3"){navDiv("tscm","");return}
    if(h==="services/custody"||h==="s4"){navDiv("df","__sop:1");return}
    if(h==="services/discreet"||h==="s5"){navDiv("df","__sop:3");return}
    if(h==="services/tscm-vehicle"){navDiv("tscm","veh");return}
    if(h==="services/tscm-residential"||h==="services/tscm-residence"){navDiv("tscm","res");return}
    if(h==="services/tscm-corporate"||h==="services/tscm-room"){navDiv("tscm","corp");return}
    if(h==="services/tscm-armory"){navDiv("tscm","");return}
    if(STOPOF[h]!==undefined){
      var k=STOPOF[h];
      var onRotNow=desk()&&Math.round(A.c.v)===10;
      if(h==="services"&&typeof window.__resetServicesToAgora==="function")window.__resetServicesToAgora(!!instant||!onRotNow);
      if(!desk()){
        if(h==="home"&&typeof window.__resetServicesToAgora==="function")window.__resetServicesToAgora(true);
        scrollToId(SECT[h]||"s0");curStopMobile=k;updateNav(k,false);
      }else{
        if(h==="home")setHomeFocus("none",true);
        goStop(k,dur).then(function(){
          if(h==="home"&&typeof window.__resetServicesToAgora==="function")window.__resetServicesToAgora(true);
        });
        updateNav(k,false);
      }
    }
  }finally{
    if(instant&&desk())render();
    hashLock=Math.max(0,hashLock-1);
    syncBackBtn();
  }
}
window.addEventListener("popstate",function(e){
  var prevP=navPos;
  if(e.state&&typeof e.state.idx==="number"){navPos=clamp(e.state.idx,0,Math.max(0,navStack.length-1))}
  else{var fi=navStack.lastIndexOf(location.hash||"#home");if(fi>=0)navPos=fi;else if(navPos>0)navPos--}
  navStepDir=(navPos<prevP)?-1:1;
  applyHashRoute((e.state&&e.state.atlasHash)||location.hash,reduced());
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
  if(typeof closeViewMenu==="function")closeViewMenu(false);
  if(typeof closeSearchOverlay==="function")closeSearchOverlay(false);
  if(typeof closeDockJump==="function")closeDockJump(false);
  if(r==="olympus")r="team";
  if(r==="coin")r="home";
  if(r==="conveniences"){navStepDir=1;pushRouteHash("#services/evidence");if(typeof window.__navigateToDivision==="function"){window.__navigateToDivision("df","__sop:0",false);return}desk()?goStop(10):scrollToId("sServices");return}
  navStepDir=1;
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
  if(r==="why-methodology"||r==="why-proof"||r==="why-evidence")r="why";
  if(r==="why-reports"||r==="why-jury"){
    pushRouteHash("#why");
    if(desk()){goStop(6);updateNav(6,false)}else{scrollToId("s6");curStopMobile=6;updateNav(6,false)}
    return;
  }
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
    if(A.asc.v>.01||A.asc.to>.01){descend(true);return}
    if(aboutTenets||aboutAnim.v>.01){exitAboutTenets(false);return}
  }
  if(r==="services"&&typeof window.__resetServicesToAgora==="function"){
    var alreadyOnRot=Math.round(A.c.v)===10&&A.asc.v<.02;
    window.__resetServicesToAgora(!alreadyOnRot);
  }
  if(r==="counsel"&&s8El&&(!src||!src.getAttribute||!src.getAttribute("data-open-packet"))){
    setCounselStage("weigh");
  }
  var k=STOPOF[r];if(k===undefined)return;
  updateNav(k,false);
  var pFocus=src&&src.getAttribute&&src.getAttribute("data-partner-focus");
  goStop(k).then(function(){
    if(r==="home"&&typeof window.__resetServicesToAgora==="function")window.__resetServicesToAgora(true);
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
  /* Keep Founders' Recess architectural elevation rock-steady on pointer movement (zero dizzying parallax) */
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
    defCut:"assets/atlas-body-cut.webp",defFb:"assets/atlas-museum.webp",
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
  counsel:{title:txtOf("#arT"),sub:txtOf("#s8 .counsel-menu .s-sub"),triageTitle:"Is this a civil case or a criminal case?",triageSub:"Select a side below to continue to retention options."},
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
    var loBox=loItem.closest(".loadout");
    var divKey=loBox?loBox.getAttribute("data-lo-div"):"";
    var liIdx=+(loItem.getAttribute("data-lo-idx")||0);
    var gObj=DIVS.filter(function(x){return x.id===divKey})[0];
    if(loBox&&gObj&&gObj.load[liIdx]){
      $$("li",loBox).forEach(function(x,xi){
        var on=(xi===liIdx);
        x.classList.toggle("is-m1-on",on);
        x.setAttribute("aria-pressed",on?"true":"false");
      });
      var elab=$(".lo-elab",loBox);
      var elInfo=(LOADOUT_ELAB[divKey]&&LOADOUT_ELAB[divKey][liIdx])||null;
      if(elab){
        $(".m1e-k",elab).textContent=gObj.short+" · Detail 0"+(liIdx+1);
        $(".m1e-t",elab).textContent=gObj.load[liIdx][1];
        $(".m1e-p",elab).textContent=elInfo?elInfo.text:gObj.load[liIdx][2];
        $(".m1e-tag",elab).textContent=elInfo?elInfo.tag:((liIdx+1)+" of "+gObj.load.length);
      }
      AtlasTelemetry.feature("walk_tile_elaborate",{slot:divKey+"_"+liIdx});
      return;
    }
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
    if(kind==="retained"){
      briefState.matter="civil";briefState.track="retained";briefState.selectedNeeds=[];
      showBundle(2);
      if(typeof applyTrackFilter==="function")applyTrackFilter();
    }else if(kind==="transfer"){
      briefState.matter=null;briefState.track="retained";briefState.selectedNeeds=[];
      showBundle(3);
      if(typeof applyTrackFilter==="function")applyTrackFilter();
    }else{
      briefState.matter="criminal";briefState.track="appointed";briefState.selectedNeeds=[];
      showBundle(0);
      if(typeof applyTrackFilter==="function")applyTrackFilter();
    }
    if(typeof syncDockPos==="function")syncDockPos();
    pushRouteHash("#counsel");
    if(!desk()){scrollToId("s8");curStopMobile=9;updateNav(9,false);return}
    goStop(9);return;
  }
  var sf=e.target.closest("[data-snake-flip]");
  if(sf){e.preventDefault();setSnakeTrack(snakeTrack==="tscm"?"df":"tscm");$$(".panel .svc-rail").forEach(function(nav){var sec=nav.closest(".stop");var sk=sec?+sec.getAttribute("data-k"):1;nav.outerHTML=svcRailHtml(sk)});toast("Snake scroll order set: "+(snakeTrack==="tscm"?"TSCM first → Digital Forensics → Why Atlas":"Digital Forensics first → TSCM → Why Atlas"));return}
  var ssc=e.target.closest("[data-svc-sec]");
  if(ssc){e.preventDefault();toggleMenu(false);closeSvcMenu(false);closeWhyMenu(false);closeTeamMenu(false);closeAttMenu(false);closeDockJump(false);stopTour();var secKey=ssc.getAttribute("data-svc-sec");var focusKey=ssc.getAttribute("data-svc-focus")||"";var hMap={df:"#services/digital-forensics",tscm:"#services/tscm-hub",express:"#services/express"};pushRouteHash(hMap[secKey]||"#services");if(typeof window.__navigateToDivision==="function"){window.__navigateToDivision(secKey,focusKey,false);return}if(!desk()){scrollToId("sServices");setTimeout(function(){window.__scrollSvcSec&&window.__scrollSvcSec(secKey,focusKey)},120);return}goStop(10).then(function(){window.__scrollSvcSec&&window.__scrollSvcSec(secKey,focusKey)});return}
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
  closeSvcMenu(false);closeTeamMenu(false);if(typeof closeAttMenu==="function")closeAttMenu(false);if(typeof closeViewMenu==="function")closeViewMenu(false);if(typeof closeSearchOverlay==="function")closeSearchOverlay(false);closeDockJump(false);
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
  closeWhyMenu(false);closeTeamMenu(false);if(typeof closeAttMenu==="function")closeAttMenu(false);if(typeof closeViewMenu==="function")closeViewMenu(false);if(typeof closeSearchOverlay==="function")closeSearchOverlay(false);closeDockJump(false);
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
  closeWhyMenu(false);closeSvcMenu(false);if(typeof closeAttMenu==="function")closeAttMenu(false);if(typeof closeViewMenu==="function")closeViewMenu(false);if(typeof closeSearchOverlay==="function")closeSearchOverlay(false);closeDockJump(false);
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

/* Permanent 50% 50% transform-origin math -> calm flat architectural pan/zoom anchored flush to bottom! */
function plateTransformForFounder(f){
  var pw=plate.offsetWidth,ph=plate.offsetHeight;
  var availH=(recessEl&&recessEl.clientHeight)?recessEl.clientHeight:H;
  var nicheCx=(f.box[0]+f.box[2]/2)/100;
  var nicheCy=((f.box[1]+87.5)/2)/100;
  var nicheHpx=ph*(49.0/100);
  var sc=clamp((availH*.72)/Math.max(120,nicheHpx),1.48,1.92);
  var cardW=Math.min(540,W*.45),rightGap=clamp(W*.034,24,54);
  var targetX=(W-cardW-rightGap)*.48;
  var targetY=availH*.48;
  /* Unscaled plate sits at left:50%; bottom:0 -> center is (W/2, availH - ph/2) */
  var tx=targetX-W*.50-(nicheCx-.5)*pw*sc;
  var ty=targetY-(availH-ph*.50)-(nicheCy-.5)*ph*sc;
  return "translate3d(calc(-50% + "+tx.toFixed(1)+"px),"+ty.toFixed(1)+"px,0) scale("+sc.toFixed(3)+")";
}
function zoomPlateToFounder(f,isSwitch,dir){
  if(!desk()||A.asc.v<.85)return;
  if(!plate.offsetWidth||!plate.offsetHeight)return;
  if(isSwitch){
    bioCar.orbitCount++;bioCar.lastDir=dir||1;
  }else if(f){
    /* Gentle directional push cue toward the chosen alcove (1.10x max — never pixelates the frieze before swapping to the dedicated high-res backdrop) */
    var nicheCx=(f.box[0]+f.box[2]/2)/100;
    var dx=((0.35-nicheCx)*plate.offsetWidth*0.26);
    plate.style.transition=reduced()?"none":"transform 520ms cubic-bezier(.32,0,.18,1)";
    plate.style.transform="translate3d(calc(-50% + "+dx.toFixed(1)+"px),14px,0) scale(1.10)";
  }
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
  curFounderSlug=slug;curFounderIdx=idx;if(typeof window.__syncDockPos==="function")window.__syncDockPos();
  clearTimeout(dosTimer);clearTimeout(revTimer);clearTimeout(orbitSwapT);bioCarStopTimers();
  $$(".niche,.niche-plate").forEach(function(n){n.classList.toggle("on",n.getAttribute("data-f")===slug)});
  /* Pre-decode dedicated full-frame per-founder close-up backdrop, then cross-dissolve smoothly with zero upscaling blur */
  ensureFounderColorLoaded(slug).then(function(){
    if(curFounderSlug!==slug)return;
    showFounderBackdrop(slug,!!instant);
    $$(".niche-stage",plate).forEach(function(st){
      var match=st.getAttribute("data-f")===slug;
      st.classList.toggle("is-lit",match);
      st.classList.toggle("is-dim",!match);
    });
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
      /* Sync dossier text swap cleanly with the dedicated dual-layer portrait cross-dissolve */
      orbitSwapT=setTimeout(function(){if(curFounderSlug===slug)applyCard(true)},140);
    }else if(!wasOpen&&!instant&&!reduced()){
      dosTimer=setTimeout(function(){applyCard(false)},180);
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
  hideFounderBackdrop(false);
  $$(".niche-stage",plate).forEach(function(st){st.classList.remove("is-alive","is-lit","is-dim")});
  plate.style.transition=reduced()?"none":"transform 480ms cubic-bezier(.32,0,.18,1)";
  plate.style.transform="translate3d(-50%,0,0) scale(1)";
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
            '<span class="wp-tag-draft" style="background:rgba(0,117,204,.12);border-color:rgba(0,117,204,.38);color:#0E4C80">Disciplined Process (Not a Guarantee)</span>'+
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
  /* Removed page-switch card overlay per user request */
  if(aabEl)aabEl.classList.remove("is-leaving","is-active");
  aabLast={active:false,dir:null,from:fromK,to:toK,reduced:reduced(),count:aabLast.count};
  return false;
}
function _unusedAtlasAdvBridge(fromK,toK){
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
    wifiShield:'<path d="M2 8.8a15 15 0 0 1 20 0M5 12.6a10 10 0 0 1 14 0M8.5 16.4a5 5 0 0 1 7 0"/><circle cx="12" cy="19.6" r="1.2"/>',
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
    chooser:'<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="9.5" y="4" width="5" height="16" rx="1"/><rect x="16" y="4" width="5" height="16" rx="1"/>',
    drive:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 15h4M15 9h2"/>',
    chain:'<path d="M10 13a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 11a4 4 0 0 0-5.7 0l-2.8 2.8a4 4 0 0 0 5.7 5.7l1-1"/>',
    shield:'<path d="M12 3l7 3v5c0 4.6-2.9 8.4-7 10-4.1-1.6-7-5.4-7-10V6l7-3z"/><circle cx="12" cy="11.5" r="2.2"/>',
    fileCheck:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 14l2 2 4-4"/>'
  };
  function ic(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(SH_IC[k]||"")+'</svg>'}
  window.__shIc=ic;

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
      foot:"Evidence-room standards & custody live under Why Atlas.",footBtn:"Operating Procedures →",footAttr:'data-go="why"',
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
      id:"express",roman:"II",num:"02",kick:"Center · Civil & Criminal Support",
      agoraHeadline:"Express Legal Solutions",
      agoraSub:"Civil & criminal case support via our investigative partners.",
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
      foot:"Observations only; no inspection guarantees detection.",footBtn:"Operating Procedures →",footAttr:'data-go="why"',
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

  function buildTabFootAction(col,it){
    var itemName=(it&&it.name)?it.name:(col?col.title:"Atlas Services");
    var isReserved=!!(it&&it.reserved);
    var objAttr=(col&&col.id==="tscm")?' data-obj="tscm"':"";
    if(isReserved){
      return '<button type="button" class="sh-marble-btn is-tab-cta" data-tab-foot-act="1" data-go="retain" data-intake-ctx="'+esc(itemName)+' · General Inquiry">Register Interest →</button>';
    }
    return '<button type="button" class="sh-marble-btn is-tab-cta" data-tab-foot-act="1" data-go="retain"'+objAttr+' data-intake-ctx="'+esc(itemName)+' · Service Inquiry">Inquire About This Service →</button>';
  }

  var _svcStepIcs=["magnifier","chain","dfHead","fileCheck"];
  function pickSvcCardIc(rawTitle,idx,colId,fallbackIc){
    var s=String(rawTitle||"").toLowerCase();
    if(/\b(delet|recover|undo|freelist|wal)/.test(s))return "trashUndo";
    if(/\b(active|app data|messag|sms|whatsapp|handset|mobile|phone|ios)/.test(s))return "phone";
    if(/\b(original|hash|protect|preserv|seal|custod|tamper|faraday)/.test(s))return "chain";
    if(/\b(write-block|mac|windows|laptop|workstation|computer)/.test(s))return "laptop";
    if(/\b(drive|storage|nvme|ssd|hdd|disk|media|internal|external)/.test(s))return "drive";
    if(/\b(history|timeline|clock|logs?|retention|timestamp|schedule)/.test(s))return "docClock";
    if(/\b(cloud|esp|account|backup|google|icloud|social|sync|warrant)/.test(s))return "cloud";
    if(/\b(router|network|packet|firewall|server|ssh|lan|vlan)/.test(s))return "network";
    if(/wi-fi|\b(wifi|bluetooth|wireless|cyber|rogue|access point|iot)/.test(s))return "wifiShield";
    if(/\b(tower|sector|cell|csli|cdr|carrier|timing)/.test(s))return "cellTower";
    if(/\b(map|location|route|gps|track|geofenc)/.test(s))return "timeline";
    if(/\b(report|document|court|defens|verif|review|discreet|written)/.test(s))return "fileCheck";
    if(/\b(power|obd|ports?|wiring|harness|battery|diagnostic)/.test(s))return "carChip";
    if(/\b(inside|undercarriage|vehicle|cabin|bumper|trunk)/.test(s))return "car";
    if(/\b(room|wall|home|resid|outlet|fixture|furnish|smoke|private)/.test(s))return "home";
    if(/\b(board|exec|office|corp|confer|suite|tenant|ceiling)/.test(s))return "building";
    if(/\b(line|wiretap|landline|telecom|voip|copper|pbx|jack)/.test(s))return "landline";
    if(/\b(rf|spectrum|signal|nljd|thermal|optical|lens|sweep|emit|freq|acoustic)/.test(s))return "tscmHead";
    if(/\b(scope|secur|privac|guard|shield|limit|auth)/.test(s))return "shield";
    return fallbackIc||(colId==="tscm"?"tscmHead":"dfHead");
  }
  function splitBoldLead(htmlStr){
    var m=String(htmlStr||"").match(/^\s*<(b|strong)>([\s\S]*?)<\/\1>\s*([\s\S]*)$/i);
    if(!m)return {title:"",body:String(htmlStr||"")};
    return {title:m[2].replace(/[:：]\s*$/,"").trim(),body:m[3].trim()};
  }
  function buildServicePanelTabsHtml(col,it,isCiv,activeIdx,headHtml,extraOvHtml,actsHtml,subFeatObj){
    var curTab=activeTabBySvc[it.id]||"overview";
    var iconGridHtml=headHtml||"";
    var capCards=[];
    if(subFeatObj){
      capCards.push({
        icKey:subFeatObj.ic||"trashUndo",
        badge:"Included",
        title:esc(subFeatObj.title.replace(/\s*\(Included Sub-Discipline\)/i,"")),
        body:esc(isCiv?subFeatObj.civ:subFeatObj.c),
        featured:true
      });
    }
    var featTitleNorm=capCards.length?capCards[0].title.toLowerCase().trim():"";
    (isCiv?it.bulletsCiv:it.bulletsC).forEach(function(b,bi){
      var sp=splitBoldLead(b);
      var cTitle=sp.title||esc(it.short||it.name);
      if(featTitleNorm&&cTitle.toLowerCase().trim()===featTitleNorm&&/database|sqlite|wal|freelist/i.test(sp.body)){
        cTitle="Deep Database Checks";
      }
      capCards.push({
        icKey:pickSvcCardIc(cTitle,bi,col.id,it.ic),
        badge:"0"+(bi+1),
        title:cTitle,
        body:sp.body,
        featured:false
      });
    });
    var qGridCls="svc-qgrid "+(capCards.length>=4?"is-quad":(capCards.length===3?"is-trio":"is-duo"));
    var capCardsHtml='<div class="'+qGridCls+'" role="list">'+capCards.map(function(c){
      return '<article class="svc-qcard'+(c.featured?" is-featured":"")+'" role="listitem">'+
        '<div class="sqc-top">'+
          '<span class="sqc-ic" aria-hidden="true">'+ic(c.icKey)+'</span>'+
          '<span class="sqc-tag">'+c.badge+'</span>'+
        '</div>'+
        '<h4 class="sqc-title">'+c.title+'</h4>'+
        '<p class="sqc-body">'+c.body+'</p>'+
      '</article>';
    }).join("")+'</div>';
    var rawSteps=(isCiv?it.stepsCiv:it.stepsC);
    var pGridCls="svc-pgrid "+(rawSteps.length===3?"is-trio":"is-quad");
    var stepCardsHtml='<ol class="'+pGridCls+'">'+rawSteps.map(function(st,si){
      var stIc=pickSvcCardIc(st[1],si,col.id,si===2?(col.id==="tscm"?"tscmHead":"dfHead"):_svcStepIcs[si%4]);
      return '<li class="svc-pcard">'+
        '<div class="sqc-top">'+
          '<span class="sqc-ic" aria-hidden="true">'+ic(stIc)+'</span>'+
          '<span class="sqc-tag">Step '+esc(st[0])+'</span>'+
        '</div>'+
        '<h4 class="sqc-title">'+st[1]+'</h4>'+
        '<p class="sqc-body">'+esc(st[2])+'</p>'+
      '</li>';
    }).join("")+'</ol>';
    var atlasResIc=col.id==="tscm"?"tscmHead":"shield";
    return '<div class="ag-sc-panel ag-fp-detail" data-pane-svc="'+it.id+'" data-cls="'+col.id+'">'+
      iconGridHtml+
      '<div class="sh-panel" role="tabpanel" data-panel="overview"'+(curTab==="overview"?"":" hidden")+'>'+
        (extraOvHtml||"")+
        capCardsHtml+
        '<p class="sh-limit-note"><strong>Scope &amp; limits:</strong> '+esc(it.limit)+'</p>'+
      '</div>'+
      '<div class="sh-panel" role="tabpanel" data-panel="process"'+(curTab==="process"?"":" hidden")+'>'+
        stepCardsHtml+
        '<p class="sh-limit-note">Written procedures reference published guidance (SWGDE; NIST CFTT where applicable). Tool outputs are observations reviewed by qualified examiners.</p>'+
      '</div>'+
      '<div class="sh-panel" role="tabpanel" data-panel="product"'+(curTab==="product"?"":" hidden")+'>'+
        '<div class="sh-dos-cmp">'+
          '<div class="sh-dos-box">'+
            '<div class="sqc-top"><span class="sqc-ic is-muted" aria-hidden="true">'+ic("docClock")+'</span><span class="sqc-tag">Baseline</span></div>'+
            '<strong>Industry Standard</strong>'+
            '<p>'+(isCiv?it.parCiv:it.parC)+'</p>'+
          '</div>'+
          '<div class="sh-dos-box is-atlas">'+
            '<div class="sqc-top"><span class="sqc-ic" aria-hidden="true">'+ic(atlasResIc)+'</span><span class="sqc-tag">'+(it.reserved?"Status":"Atlas Standard")+'</span></div>'+
            '<strong>'+(it.reserved?"Status Note · Placeholder":"+ Atlas Advantage")+'</strong>'+
            '<p>'+(isCiv?it.advCiv:it.advC)+'</p>'+
          '</div>'+
        '</div>'+
      '</div>'+
      '<div class="md-unravel" id="shInlineDossier_'+it.id+'" aria-live="polite"><div class="md-unravel-in"></div></div>'+
      (actsHtml||"")+
    '</div>';
  }

  var divViewMode={df:"overview",tscm:"overview",express:"overview"};
  var divSelTile={df:0,tscm:0,express:0};
  var divDfToolsSub="hardware";
  var activeSopPillarById={};
  var DIV_SOP_DATA={
    df:{
      kick:"Digital Forensics · Standard Operating Procedures",
      title:"Digital Forensics · Operating Procedures",
      descCounsel:"The end-to-end procedure governing how digital evidence moves through Atlas — from read-only acquisition and Faraday chain of custody to manual artifact verification, reporting, and discreet safety-sensitive handling. Select any protocol below or scroll down to walk through the full sequence.",
      descCiv:"Step-by-step protocol covering how phones, computers, drives, and records are collected, sealed, examined, and handled with discretion. Select any stage below or scroll down to review the full sequence.",
      foot:"Written procedures reference published guidance (SWGDE; NIST CFTT where applicable). Tool outputs are observations reviewed by qualified examiners.",
      items:[
        {
          id:"sop_df_acq",ic:"drive",short:"Acquisition",name:"Digital Evidence & Acquisition",
          sub:"Read-only imaging, discovery intake & logistics",partner:"Protocol I · Core Practice",
          leadC:DIVS[0].body,leadCiv:DIVS[0].body,caveat:DIVS[0].caveat,
          pillars:DIVS[0].load.map(function(ld,i){return {title:ld[1],sub:ld[2],tag:LOADOUT_ELAB.atlas[i].tag,text:LOADOUT_ELAB.atlas[i].text}})
        },
        {
          id:"sop_df_custody",ic:"chain",short:"Chain of Custody",name:"Chain of Custody & Preservation",
          sub:"Barcode-only Faraday isolation & SHA-256 logs",partner:"Protocol II · Standard Protocol",
          leadC:DIVS[3].body,leadCiv:DIVS[3].body,caveat:DIVS[3].caveat,
          pillars:DIVS[3].load.map(function(ld,i){return {title:ld[1],sub:ld[2],tag:LOADOUT_ELAB.themis[i].tag,text:LOADOUT_ELAB.themis[i].text}})
        },
        {
          id:"sop_df_analysis",ic:"fileCheck",short:"Analysis & Reporting",name:"Analysis, Verification & Reporting",
          sub:"Manual raw-artifact checks & Rule 702 / Daubert clarity",partner:"Protocol III · Examination Standard",
          leadC:"Validated forensic platforms paired with manual raw-artifact verification beneath automated flags. When authorized, discovery is briefed ahead of examination (or kept blinded on request) so timelines, timestamps, and deleted records are tested against competing hypotheses and documented in source-linked modular reports.",
          leadCiv:"We verify automated tool output manually inside the underlying records before stating observations — checking alternative technical explanations and summarizing results in plain-English, source-linked reports that clearly note any technical limits.",
          caveat:"Tool outputs are observations, not conclusions. Qualified examiners independently verify material artifacts and defend reported methodology.",
          pillars:[
            {title:"Pre-analysis briefing",sub:"Read & scoped first",tag:"Discovery alignment",text:"When authorized by counsel, pleadings, dates, and existing discovery are reviewed before analysis starts (or held back for blinded review on request) so examination stays targeted to the actual issues in dispute."},
            {title:"Raw artifact review",sub:"SQLite WAL & manual checks",tag:"Beyond push-button exports",text:"Material flags from commercial suites are checked manually against underlying SQLite write-ahead logs, freelists, plists, and file-system metadata to distinguish user deletion from OS cleanup or sync behavior."},
            {title:"Competing hypotheses",sub:"Alternative causes tested",tag:"Objective verification",text:"Every timeline and artifact sequence is tested against realistic alternative technical explanations — clock drift, background app telemetry, paired-device sync, or partial retention — before findings leave the bench."},
            {title:"Modular reporting",sub:"Source-linked · Rule 702",tag:"Courtroom clarity",text:"Reports separate verified observations, methodology, tool versions, and explicit limitations, citing back to native source records with optional plain-English timelines prepared for hearings and Rule 702 scrutiny."}
          ]
        },
        {
          id:"sop_df_discreet",ic:"shield",short:"Discreet Matters",name:"Discreet & Safety-Sensitive Matters",
          sub:"Client-set contact windows & neutral billing",partner:"Protocol IV · Confidential Intake",
          leadC:DIVS[4].body,leadCiv:DIVS[4].body,caveat:DIVS[4].caveat,
          pillars:DIVS[4].load.map(function(ld,i){return {title:ld[1],sub:ld[2],tag:LOADOUT_ELAB.soteria[i].tag,text:LOADOUT_ELAB.soteria[i].text}})
        }
      ]
    },
    tscm:{
      kick:"Counter-Surveillance · Standard Operating Procedures",
      title:"TSCM · Operating Procedures",
      descCounsel:"The four-stage inspection sequence governing physical and electronic counter-surveillance across vehicles, residences, offices, premises wiring, and local wireless networks — stating scope, instrumentation categories, and honest technical limits at every step. Select a stage or scroll down.",
      descCiv:"How a confidential counter-surveillance inspection runs from initial off-site contact through RF screening, hands-on physical inspection, and written documentation — with no inflated promises. Select a stage or scroll down.",
      foot:"No inspection guarantees detection of every device. Reports state scope, method, instrumentation category, and documented observations.",
      items:[
        {
          id:"sop_tscm_scope",ic:"shield",short:"Scoping & Brief",name:"Pre-Sweep Scoping & Threat Brief",
          sub:"Off-site intake, boundaries & authorized access",partner:"Protocol I · Confidential Intake",
          leadC:"Every counter-surveillance engagement starts from an uncompromised off-site channel to define inspection boundaries, confirm lawful property or vehicle authority, review suspected exposure history, and schedule discreet arrival without tipping routine occupancy.",
          leadCiv:"We begin with a quiet call placed away from the vehicle or space of concern to confirm permission, understand what triggered your concern, outline exactly what will be inspected, and set a discreet weekday window.",
          caveat:"Atlas only inspects spaces, vehicles, and systems under documented owner or authorized-party consent. Exact launch license numbers pending final publication with Phillip Jones.",
          pillars:[
            {title:"Off-site initial contact",sub:"Separate phone & channel",tag:"Operational discretion",text:"Scoping conversations are arranged outside the suspected room or vehicle and on channels chosen by the client or counsel so normal premises routines remain undisturbed ahead of inspection."},
            {title:"Boundary definition",sub:"Vehicles, rooms & lines",tag:"Written scope",text:"Each engagement enumerates exact rooms, vehicles, furnishings, accessible wiring terminations, and wireless networks covered — plus adjoining spaces outside authority that cannot be inspected."},
            {title:"Lawful authority check",sub:"Owner or counsel authorization",tag:"Documented consent",text:"Written authorization verifying ownership, lease control, or legal authority is recorded prior to arrival. Atlas does not conduct unlawful interception or counter-offense activities."},
            {title:"Threat & baseline context",sub:"Prior access & known hardware",tag:"Baseline context",text:"Recent repair visits, shared logins, routine IoT fixtures, and fleet/OEM telematics are cataloged beforehand so legitimate electronics can be separated cleanly from unexplained anomalies."}
          ]
        },
        {
          id:"sop_tscm_rf",ic:"tscmHead",short:"RF & Wireless",name:"Multi-Spectrum RF & Wireless Screening",
          sub:"Broadband spectrum baselining & active emitters",partner:"Protocol II · Electronic Sweep",
          leadC:"Ambient RF conditions are baselined and compared against targeted near-field probing around seating, conference tables, outlets, headliners, and trim, alongside local Wi-Fi and Bluetooth device review to flag unexplained active transmissions present during the sweep window.",
          leadCiv:"We measure the normal wireless backdrop around the area, then sweep closely along furniture, walls, outlets, or vehicle interiors and review nearby Wi-Fi and Bluetooth signals for unexplained active transmitters.",
          caveat:"RF and wireless screening characterizes signals active within inspected bands during the inspection window only. Dormant, burst, or offline recording devices may emit no signal.",
          pillars:[
            {title:"Ambient RF baseline",sub:"Reference trace captured",tag:"Spectrum comparison",text:"A comparative spectrum reference helps separate routine external broadcast, cellular, and neighboring office carriers from localized RF energy originating inside the inspected footprint."},
            {title:"Near-field probing",sub:"Close-range localization",tag:"Targeted sweep",text:"Directional and short-range probes trace elevated emissions down to specific desks, upholstery rails, cable bundles, dashboards, or undercarriage cavities rather than relying on broad room readings."},
            {title:"Wi-Fi & BLE review",sub:"Rogue APs & local clients",tag:"Wireless environment",text:"Local wireless broadcasts, Bluetooth beacons, and client-authorized routers are checked for unrecognized access points, misconfigured bridging, or unapproved paired hardware."},
            {title:"Time & band boundaries",sub:"Honest sweep limits",tag:"Stated scope",text:"Every spectrum observation records the time window and general frequency category checked. Store-and-forward transmitters inactive during inspection require physical and NLJD pairing."}
          ]
        },
        {
          id:"sop_tscm_phys",ic:"magnifier",short:"Physical & NLJD",name:"Physical, NLJD, Thermal & Optical Inspection",
          sub:"Cavities, dormant junctions, optics & line checks",partner:"Protocol III · Physical Inspection",
          leadC:"Electronic screening is paired with deliberate hands-on visual inspection, non-linear junction detection (NLJD) for powered or dormant unpowered semiconductor junctions, thermal gradient review, retro-reflective camera-lens optics, and accessible premises line checks.",
          leadCiv:"Because offline recorders and sleeping trackers send no wireless signal, we physically inspect likely hiding areas using specialized tools that locate concealed electronic circuits, faint heat spots, hidden camera lenses, and accessible wiring.",
          caveat:"Benign household electronics, corrosion, and reflections can trigger secondary responses; every physical, NLJD, thermal, or optical indicator requires direct verification.",
          pillars:[
            {title:"Hands-on cavity check",sub:"Fixtures, trim & upholstery",tag:"Deliberate visual sweep",text:"Outlets, ceiling tiles, vents, shelving seams, sofa rails, OBD-II ports, trunks, and undercarriage mounts are visually inspected using mirrors, illumination, and documented checklist discipline."},
            {title:"NLJD junction sweep",sub:"Powered or dormant electronics",tag:"Semiconductor screening",text:"Non-linear junction detection screens non-conductive surfaces, walls, cushions, and fixtures for concealed electronic junctions — even when a battery is dead or a recorder is switched off."},
            {title:"Thermal & optical scan",sub:"Heat & lens reflections",tag:"Secondary indicators",text:"Thermal imaging flags unusual warmth from active circuits concealed behind matte surfaces, paired with optical reflection screening directed toward private sightlines and disguised apertures."},
            {title:"Accessible line checks",sub:"Handsets, jacks & copper runs",tag:"Inside demarcation",text:"Where in scope, accessible telephone handsets, wall jacks, and indoor wiring are physically and electrically screened up to the premises demarcation point without carrier-side claims."}
          ]
        },
        {
          id:"sop_tscm_doc",ic:"fileCheck",short:"Documentation",name:"Verification, Preservation & Discreet Handling",
          sub:"In-place records, scope limits & handoff notes",partner:"Protocol IV · Reporting & Discretion",
          leadC:"If an unexplained item is observed, it is photographed and documented in place before disturbance so potential physical or digital evidence (such as SIM cards, serial numbers, or storage media) is preserved. Clients receive a factual written observation report with clear limits.",
          leadCiv:"If anything unusual is found, we photograph and document it before touching it so potential evidence is protected. Every client receives a clear written summary of what was checked, what was observed, and practical next steps.",
          caveat:"No sweep guarantees the complete absence of surveillance devices. Legal, employment, or personal safety decisions remain strictly with the client, counsel, law enforcement, or qualified advocates.",
          pillars:[
            {title:"In-place preservation",sub:"Photographed prior to removal",tag:"Evidentiary awareness",text:"Unexplained hardware is documented undisturbed with location photos and client/counsel notification first so fingerprints, installation wiring, and onboard media are not inadvertently lost."},
            {title:"Observation report",sub:"Scope, methods & limits",tag:"Objective record",text:"Written deliverables state inspected spaces, dates, general instrumentation categories, verified anomalies or cleared indicators, and explicit scope limitations — written strictly as factual observations."},
            {title:"Referral & DF handoff",sub:"Optional lab or LE path",tag:"Chain of custody",text:"With documented client authority, recovered storage media can transition into Atlas Digital Forensics under sealed chain of custody, or observation summaries can be prepared for counsel or law enforcement."},
            {title:"Discreet follow-up",sub:"Controlled windows & billing",tag:"Client safety first",text:"Delivery channels, call windows, and neutral billing descriptors follow client instruction. Safety planning for interpersonal or stalking concerns always stays with qualified survivor advocates."}
          ]
        }
      ]
    }
  };
  function getActiveTrackItems(col){
    if(!col)return [];
    if(divViewMode[col.id]==="sop"&&DIV_SOP_DATA[col.id])return DIV_SOP_DATA[col.id].items;
    return col.items||[];
  }
  function buildSopPanelHtml(col,it,isCiv,activeIdx,headHtml,actsHtml){
    var pIdx=clamp(activeSopPillarById[it.id]||0,0,Math.max(0,it.pillars.length-1));
    var curP=it.pillars[pIdx]||it.pillars[0];
    var objAttr=(col&&col.id==="tscm")?' data-obj="tscm"':"";
    var rowsHtml=it.pillars.map(function(p,i){
      var on=(i===pIdx);
      return '<button type="button" class="sop-pbtn'+(on?" is-active":"")+'" data-sop-pillar="'+i+'" aria-pressed="'+(on?"true":"false")+'">'+
        '<span class="sop-pnum">0'+(i+1)+'</span>'+
        '<span class="sop-ptxt"><b>'+esc(p.title)+'</b><small>'+esc(p.sub)+'</small></span>'+
      '</button>';
    }).join("");
    var dotsHtml=it.pillars.map(function(p,i){
      var on=(i===pIdx);
      return '<button type="button" class="acd-dot'+(on?" is-active":"")+'" data-cycle-dot="'+i+'" aria-label="'+esc(p.title)+' ('+(i+1)+' of '+it.pillars.length+')" aria-pressed="'+(on?"true":"false")+'" title="'+esc(p.title)+'"><span class="acd-fill"></span></button>';
    }).join("");
    return '<div class="ag-sc-panel ag-fp-detail is-sop-panel" data-pane-svc="'+it.id+'" data-pane-kind="sop" data-cls="'+col.id+'">'+
      headHtml+
      '<div class="sh-panel" role="region" aria-label="'+esc(it.name)+' standards">'+
        '<div class="sop-pillar-list" role="group" aria-label="Core protocol controls">'+rowsHtml+'</div>'+
        '<div class="sop-elab-box" data-sop-elab="1" aria-live="polite">'+
          '<strong>'+esc(curP.tag)+'</strong>'+
          '<p>'+esc(curP.text)+'</p>'+
        '</div>'+
        '<p class="sh-limit-note"><strong>Scope &amp; limits:</strong> '+esc(it.caveat)+'</p>'+
      '</div>'+
      (actsHtml||"")+
    '</div>';
  }
  var PANEL_CYCLE_MS=5500,panelCycleTimer=0,panelCycleHovered=false,panelCyclePinned=false;
  var SVC_TAB_ORDER=["overview","process","product"];
  var SVC_TAB_LABELS={overview:"Capabilities",process:"Procedure",product:"Results"};
  function stopPanelAutoCycle(){
    if(panelCycleTimer){clearTimeout(panelCycleTimer);panelCycleTimer=0}
    $$("#sServices .ag-cycle-dots.is-cycling").forEach(function(d){d.classList.remove("is-cycling")});
  }
  function setServicePaneTab(pane,tabKey,animateFade){
    if(!pane)return;
    var svcKey=pane.getAttribute("data-pane-svc");
    var clsKey=pane.getAttribute("data-cls")||focusedClass||"df";
    if(svcKey)activeTabBySvc[svcKey]=tabKey;
    $$(".sh-ptab",pane).forEach(function(b){b.setAttribute("aria-selected",b.getAttribute("data-ptab")===tabKey?"true":"false")});
    $$(".sh-panel",pane).forEach(function(p){
      var show=(p.getAttribute("data-panel")===tabKey);
      p.hidden=!show;
      if(show&&animateFade&&!reduced()){
        p.classList.remove("is-cycle-fade");void p.offsetWidth;p.classList.add("is-cycle-fade");
      }
    });
    var tLbl=SVC_TAB_LABELS[tabKey]||"Capabilities";
    var tpEl=$("[data-title-phase]",pane);
    if(tpEl)tpEl.textContent=" · "+tLbl;
    var dots=$(".ag-cycle-dots",pane);
    if(dots){
      $$(".acd-dot",dots).forEach(function(d){
        var on=(d.getAttribute("data-cycle-dot")===tabKey);
        d.classList.toggle("is-active",on);
        d.setAttribute("aria-selected",on?"true":"false");
        d.setAttribute("aria-pressed",on?"true":"false");
      });
    }
    var footSlot=$("[data-tab-foot-slot]",pane);
    if(footSlot){
      var cObjF=getCol(clsKey);
      var itObjF=cObjF&&cObjF.items.filter(function(x){return x.id===svcKey})[0];
      if(cObjF&&itObjF)footSlot.innerHTML=buildTabFootAction(cObjF,itObjF,tabKey);
    }
  }
  function findSopItem(clsKey,sopId){
    var d=DIV_SOP_DATA[clsKey];
    if(!d)return null;
    for(var i=0;i<d.items.length;i++){if(d.items[i].id===sopId)return d.items[i]}
    return null;
  }
  function setSopPanePillar(pane,pIdx,animateFade){
    if(!pane)return;
    var sopId=pane.getAttribute("data-pane-svc");
    var clsKey=pane.getAttribute("data-cls")||focusedClass||"df";
    var it=findSopItem(clsKey,sopId);
    if(!it||!it.pillars.length)return;
    var idx=clamp(pIdx,0,it.pillars.length-1);
    activeSopPillarById[sopId]=idx;
    var curP=it.pillars[idx];
    $$(".sop-pbtn",pane).forEach(function(b){
      var on=(+b.getAttribute("data-sop-pillar")===idx);
      b.classList.toggle("is-active",on);
      b.setAttribute("aria-pressed",on?"true":"false");
    });
    var box=$("[data-sop-elab]",pane);
    if(box){
      var st=$("strong",box),pp=$("p",box);
      if(st)st.textContent=curP.tag;
      if(pp)pp.textContent=curP.text;
      if(animateFade&&!reduced()){
        box.classList.remove("is-cycle-fade");void box.offsetWidth;box.classList.add("is-cycle-fade");
      }
    }
    var tpS=$("[data-title-phase]",pane);
    if(tpS)tpS.textContent=" · "+curP.title;
    var dots=$(".ag-cycle-dots",pane);
    if(dots){
      $$(".acd-dot",dots).forEach(function(d){
        var on=(+d.getAttribute("data-cycle-dot")===idx);
        d.classList.toggle("is-active",on);
        d.setAttribute("aria-selected",on?"true":"false");
        d.setAttribute("aria-pressed",on?"true":"false");
      });
    }
  }
  function restartPanelAutoCycle(resetManual){
    stopPanelAutoCycle();
    if(resetManual){panelCyclePinned=false;panelCycleHovered=false}
    if(panelCyclePinned||panelCycleHovered||reduced()||!focusedClass||divViewMode[focusedClass]==="tools"||activeThreadIdx<0)return;
    if(!body.classList.contains("on-rotunda"))return;
    var sEl=$("#sServices");if(!sEl)return;
    var actSec=sEl.querySelector('[data-thread-idx="'+activeThreadIdx+'"]');
    var pane=actSec&&$(".ag-sc-panel",actSec);
    var dots=pane&&$(".ag-cycle-dots",pane);
    if(!pane||!dots)return;
    dots.style.setProperty("--cycle-ms",PANEL_CYCLE_MS+"ms");
    void dots.offsetWidth;
    dots.classList.add("is-cycling");
    panelCycleTimer=setTimeout(function(){
      panelCycleTimer=0;
      if(panelCyclePinned||panelCycleHovered||reduced()||!focusedClass||activeThreadIdx<0||!body.classList.contains("on-rotunda"))return;
      var kind=dots.getAttribute("data-cycle-kind");
      if(kind==="sop"){
        var sopId=pane.getAttribute("data-pane-svc");
        var clsK=pane.getAttribute("data-cls")||focusedClass;
        var it=findSopItem(clsK,sopId);
        var len=(it&&it.pillars.length)||4;
        var curI=clamp(activeSopPillarById[sopId]||0,0,len-1);
        setSopPanePillar(pane,(curI+1)%len,true);
      }else{
        var svcId=pane.getAttribute("data-pane-svc");
        var curT=activeTabBySvc[svcId]||"overview";
        var ti=SVC_TAB_ORDER.indexOf(curT);
        setServicePaneTab(pane,SVC_TAB_ORDER[(ti+1)%SVC_TAB_ORDER.length],true);
      }
      restartPanelAutoCycle(false);
    },PANEL_CYCLE_MS);
  }
  window.__panelCycleState=function(){
    var sEl=$("#sServices");
    var actSec=(sEl&&activeThreadIdx>=0)?sEl.querySelector('[data-thread-idx="'+activeThreadIdx+'"]'):null;
    var dots=actSec&&$(".ag-cycle-dots",actSec);
    return {
      running:!!panelCycleTimer,
      hovered:panelCycleHovered,
      pinned:panelCyclePinned,
      kind:dots?dots.getAttribute("data-cycle-kind"):null,
      dotCount:dots?$$(".acd-dot",dots).length:0,
      activeDot:dots?$$(".acd-dot",dots).findIndex(function(d){return d.classList.contains("is-active")}):-1,
      label:dots&&$("[data-cycle-lbl]",dots)?$("[data-cycle-lbl]",dots).textContent:""
    };
  };
  window.__advancePanelCycleNow=function(){
    var sEl=$("#sServices");
    var actSec=(sEl&&activeThreadIdx>=0)?sEl.querySelector('[data-thread-idx="'+activeThreadIdx+'"]'):null;
    var pane=actSec&&$(".ag-sc-panel",actSec);
    var dots=pane&&$(".ag-cycle-dots",pane);
    if(!pane||!dots)return null;
    if(dots.getAttribute("data-cycle-kind")==="sop"){
      var sopId=pane.getAttribute("data-pane-svc"),clsK=pane.getAttribute("data-cls")||focusedClass;
      var it=findSopItem(clsK,sopId),len=(it&&it.pillars.length)||4;
      setSopPanePillar(pane,((activeSopPillarById[sopId]||0)+1)%len,true);
    }else{
      var svcId=pane.getAttribute("data-pane-svc"),ti=SVC_TAB_ORDER.indexOf(activeTabBySvc[svcId]||"overview");
      setServicePaneTab(pane,SVC_TAB_ORDER[(ti+1)%SVC_TAB_ORDER.length],true);
    }
    return window.__panelCycleState();
  };
  function renderDockBubbles(){
    /* v47: Keep discipline detail views focused with NO sibling sub-service map strip; visitors return cleanly to the division landing index. */
    var bub=$("#dockSvcBubbles");
    body.classList.toggle("has-svc-thread",!!focusedClass);
    if(bub){
      bub.classList.remove("is-open");
      bub.hidden=true;
      bub.innerHTML="";
    }
    if(typeof window.__syncDockLocNodes==="function")window.__syncDockLocNodes();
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

  /* ── v46/v47o · Per-Service Open-Third Focal-Centered Backdrop + Subject-Matched Da Vinci Contour Sketches ── */
  var SVC_SCENE_BG={
    veh:{src:"assets/tscm-loop-veh.webp",sketch:"assets/sketches/tscm-loop-veh-sketch.webp",pos:"25% 50%",cx:0.25,rich:true},
    res:{src:"assets/tscm-loop-res.webp",sketch:"assets/sketches/tscm-loop-res-sketch.webp",pos:"23% 50%",cx:0.23,rich:true,flipX:true},
    corp:{src:"assets/tscm-sweep-scene.webp",sketch:"assets/sketches/tscm-sweep-scene-sketch.webp",pos:"29% 50%",cx:0.29,rich:true,ar:1.7917,feather:0.20},
    wiretap:{src:"assets/tscm-loop-wiretap.webp",sketch:"assets/sketches/tscm-loop-wiretap-sketch.webp",pos:"22% 50%",cx:0.22,rich:true,flipX:true},
    cyber:{src:"assets/tscm-loop-cyber.webp",sketch:"assets/sketches/tscm-loop-cyber-sketch.webp",pos:"20% 50%",cx:0.20,rich:true},
    tscm_placeholder:null,
    mobile:{src:"assets/df-loop-mobile.webp",sketch:"assets/sketches/df-loop-mobile-sketch.webp",pos:"72% 50%",cx:0.72,rich:true,flipX:true},
    computer:{src:"assets/df-loop-computer.webp",sketch:"assets/sketches/df-loop-computer-sketch.webp",pos:"72% 50%",cx:0.72,rich:true},
    cloud:{src:"assets/df-loop-cloud.webp",sketch:"assets/sketches/df-loop-cloud-sketch.webp",pos:"63% 50%",cx:0.63,rich:true},
    netdf:{src:"assets/df-loop-network.webp",sketch:"assets/sketches/df-loop-network-sketch.webp",pos:"62% 50%",cx:0.62,rich:true},
    csli:{src:"assets/df-loop-csli.webp",sketch:"assets/sketches/df-loop-csli-sketch.webp",pos:"65% 50%",cx:0.65,rich:true},
    records:{src:"assets/archive-chamber-real.webp",pos:"80% 50%",rich:false},
    field:{src:"assets/sanctuary-nave-real.webp",pos:"22% 50%",rich:false},
    process:{src:"assets/atlas-museum.webp",sketch:"assets/sketches/atlas-museum-sketch.webp",pos:"82% 48%",rich:false},
    sop_df_acq:{src:"assets/atlas-museum.webp",sketch:"assets/sketches/atlas-museum-sketch.webp",pos:"84% 72%",rich:true,contain:true,ar:0.7467},
    sop_df_custody:{src:"assets/themis-statue.webp",sketch:"assets/sketches/themis-statue-sketch.webp",pos:"84% 72%",rich:true,contain:true,ar:0.7467},
    sop_df_analysis:{src:"assets/argus-museum.webp",sketch:"assets/sketches/argus-museum-sketch.webp",pos:"84% 72%",rich:true,contain:true,ar:0.7467},
    sop_df_discreet:{src:"assets/soteria-statue.webp",sketch:"assets/sketches/soteria-statue-sketch.webp",pos:"84% 72%",rich:true,contain:true,ar:0.7467},
    sop_tscm_scope:{src:"assets/tscm-landing-vertical.webp",sketch:"assets/sketches/tscm-landing-vertical-sketch.webp",pos:"18% 56%",rich:true,contain:true,ar:0.6667},
    sop_tscm_rf:{src:"assets/tscm-loop-cyber.webp",sketch:"assets/sketches/tscm-loop-cyber-sketch.webp",pos:"20% 50%",cx:0.20,rich:true},
    sop_tscm_phys:{src:"assets/tscm-loop-corp.webp",sketch:"assets/sketches/tscm-loop-corp-sketch.webp",pos:"26% 50%",cx:0.26,rich:true},
    sop_tscm_doc:{src:"assets/tscm-loop-veh.webp",sketch:"assets/sketches/tscm-loop-veh-sketch.webp",pos:"25% 50%",cx:0.25,rich:true}
  };
  var agsbEl=$("#agSceneBackdrop"),agsbSlot="a",agsbKey="",agsbPreloaded={},agsbBridgeT=0;
  function warmSceneBg(svcId){
    var cfg=svcId&&SVC_SCENE_BG[svcId];
    if(!cfg)return;
    if(!agsbPreloaded[cfg.src]){agsbPreloaded[cfg.src]=1;var im=new Image();im.decoding="async";im.src=cfg.src}
    if(cfg.sketch&&!agsbPreloaded[cfg.sketch]){agsbPreloaded[cfg.sketch]=1;var sk=new Image();sk.decoding="async";sk.src=cfg.sketch}
  }
  function applySceneLayerGeom(el,cfg,isPaneLeft){
    if(!el||!cfg)return;
    el.style.backgroundRepeat="no-repeat";
    var sw=Math.max(1,(agsbEl&&agsbEl.clientWidth)||W||window.innerWidth);
    var sh=Math.max(1,(agsbEl&&agsbEl.clientHeight)||Math.max(320,(H||window.innerHeight)-(ENT||118)));
    /* Mirror CSS --svc-panel-w: clamp(540px, calc(64.5vw - 92px), 1160px) anchored 74px from outer bubble rail edge */
    var panelW=clamp(sw*0.645-92,540,1160);
    var splitPx=clamp(74+panelW+18,620,sw-320);
    var openW=Math.max(260,sw-splitPx);
    if(cfg.contain){
      var sAr=cfg.ar||0.7467;
      var sH=sh*0.92,sW=sH*sAr;
      var tgtCx=isPaneLeft?(splitPx+openW*0.50):(openW*0.50);
      var lx=Math.round(clamp(tgtCx-sW*0.5,isPaneLeft?splitPx-sW*0.22:0,sw-sW*0.78));
      el.style.backgroundSize=Math.round(sW)+"px "+Math.round(sH)+"px";
      el.style.backgroundPosition=lx+"px 82%";
      el.style.backgroundColor="#020306";
      var cMask=isPaneLeft
        ?("linear-gradient(90deg,transparent "+Math.round(splitPx-48)+"px,#000 "+Math.round(splitPx+52)+"px,#000 100%)")
        :("linear-gradient(270deg,transparent "+Math.round(splitPx-48)+"px,#000 "+Math.round(splitPx+52)+"px,#000 100%)");
      el.style.webkitMaskImage=sw>900?cMask:"";
      el.style.maskImage=sw>900?cMask:"";
      return;
    }
    if(cfg.rich&&sw>900&&(sw/sh)>=1.05){
      var ar=cfg.ar||(16/9);
      var imgW=Math.max(openW+40,sh*ar);
      var visCx=(typeof cfg.cx==="number")?cfg.cx:(isPaneLeft?0.72:0.25);
      /* Compute exact visual left coordinate centering focal point visCx inside the open 1/3 vertical showcase */
      var openCenter=isPaneLeft?(splitPx+openW*0.50):(openW*0.50);
      var visLeft=openCenter-imgW*visCx;
      /* Clamp so image spans completely across the open 1/3 vertical showcase without gaps on outer or inner edge */
      if(isPaneLeft){visLeft=clamp(visLeft,sw-imgW,splitPx-48)}
      else{visLeft=clamp(visLeft,openW+48-imgW,0)}
      var localLeft=cfg.flipX?(sw-(visLeft+imgW)):visLeft;
      el.style.backgroundSize=Math.round(imgW)+"px "+Math.round(imgW/ar)+"px";
      el.style.backgroundPosition=Math.round(localLeft)+"px 50%";
      el.style.backgroundColor="#020407";
      var edgeStart=Math.max(0,Math.round(splitPx-56));
      var edgeEnd=Math.min(sw,Math.round(splitPx+Math.max(76,openW*(cfg.feather||0.19))));
      var maskFromLeft=cfg.flipX?!isPaneLeft:isPaneLeft;
      var mGrad=maskFromLeft
        ?("linear-gradient(90deg,transparent "+edgeStart+"px,#000 "+edgeEnd+"px,#000 100%)")
        :("linear-gradient(270deg,transparent "+edgeStart+"px,#000 "+edgeEnd+"px,#000 100%)");
      el.style.webkitMaskImage=mGrad;
      el.style.maskImage=mGrad;
      return;
    }
    el.style.backgroundSize="cover";
    el.style.backgroundPosition=cfg.pos||"50% 50%";
    el.style.backgroundColor=cfg.rich?"#020407":"";
    el.style.webkitMaskImage="";
    el.style.maskImage="";
  }
  function refreshActiveSceneBackdropGeom(){
    if(!agsbEl||agsbEl.getAttribute("data-on")!=="1")return;
    var isLeft=agsbEl.getAttribute("data-pane")==="left";
    $$(".agsb-layer,.agsb-sketch",agsbEl).forEach(function(l){
      var sid=l.getAttribute("data-svc-id");
      if(sid&&SVC_SCENE_BG[sid]){
        applySceneLayerGeom(l,SVC_SCENE_BG[sid],isLeft);
        if(l.classList.contains("agsb-sketch"))l.style.backgroundColor="transparent";
      }
    });
  }
  window.addEventListener("resize",refreshActiveSceneBackdropGeom,{passive:true});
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
      refreshActiveSceneBackdropGeom();
      return;
    }
    var wasOn=agsbEl.getAttribute("data-on")==="1";
    agsbKey=key;
    warmSceneBg(svcId);
    var inSlot=(agsbSlot==="a")?"b":"a";
    var inL=$(".agsb-layer.is-"+inSlot,agsbEl);
    var outL=$(".agsb-layer.is-"+agsbSlot,agsbEl);
    var inSk=$(".agsb-sketch.is-"+inSlot,agsbEl);
    var outSk=$(".agsb-sketch.is-"+agsbSlot,agsbEl);
    agsbSlot=inSlot;
    var flipIn=cfg.flipX?"scaleX(-1)":"translate3d(0,0,0)";
    var outFlip=(outL&&outL.getAttribute("data-flip-x")==="1")?"scaleX(-1)":"translate3d(0,0,0)";
    if(inL){
      inL.classList.remove("is-active","is-leaving","is-dv-mat");
      inL.setAttribute("data-flip-x",cfg.flipX?"1":"0");
      inL.setAttribute("data-svc-id",svcId);
      inL.setAttribute("data-sc-src",cfg.src);
      inL.style.transition="none";
      inL.style.backgroundImage='url("'+cfg.src+'")';
      applySceneLayerGeom(inL,cfg,isPaneLeft);
      inL.style.opacity="0";
      inL.style.transform=flipIn;
      void inL.offsetWidth;
      inL.style.transition="";
      inL.classList.add("is-active");
      if(cfg.sketch&&!reduced())inL.classList.add("is-dv-mat");
      inL.style.opacity="1";
      inL.style.transform=flipIn;
    }
    if(inSk){
      inSk.classList.remove("is-tracing");
      inSk.style.opacity="";
      inSk.style.animation="";
      if(cfg.sketch&&!reduced()){
        inSk.setAttribute("data-flip-x",cfg.flipX?"1":"0");
        inSk.setAttribute("data-svc-id",svcId);
        inSk.setAttribute("data-sk-src",cfg.sketch);
        inSk.style.backgroundImage='url("'+cfg.sketch+'")';
        applySceneLayerGeom(inSk,cfg,isPaneLeft);
        inSk.style.backgroundColor="transparent";
        inSk.style.transform=flipIn;
        void inSk.offsetWidth;
        inSk.classList.add("is-tracing");
      }else{
        inSk.style.backgroundImage="";
      }
    }
    if(outSk){outSk.classList.remove("is-tracing");outSk.style.opacity="0"}
    if(outL&&wasOn){
      outL.classList.remove("is-active");
      outL.classList.add("is-leaving");
      outL.style.opacity="0";
      outL.style.transform=outFlip;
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
    var fItems=getActiveTrackItems(fCol);
    if(fItems.length){
      for(var i=0;i<fItems.length;i++){
        if(fItems[i].id===svcId){
          if(fItems[i+1])warmSceneBg(fItems[i+1].id);
          if(fItems[i-1])warmSceneBg(fItems[i-1].id);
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
  function divSlotOf(clsId){
    return clsId==="df"?-1:(clsId==="tscm"?1:0);
  }
  var divPan={on:false,raf:0,timer:0,dir:0,from:null,to:null,progress:0,cleanup:null};
  function cancelDivPan(){
    if(divPan.raf){cancelAnimationFrame(divPan.raf);divPan.raf=0}
    if(divPan.timer){clearTimeout(divPan.timer);divPan.timer=0}
    if(typeof divPan.cleanup==="function"){var fn=divPan.cleanup;divPan.cleanup=null;fn()}
    divPan.on=false;divPan.dir=0;divPan.progress=0;
    var sEl=$("#sServices");
    if(sEl){
      sEl.classList.remove("is-div-panning","is-pan-left","is-pan-right","is-pan-depth");
      sEl.style.removeProperty("--pan-cue-op");
      $$(".div-pan-ghost",sEl).forEach(function(n){n.remove()});
    }
    clearPanSeams();
  }
  window.__cancelDivPan=cancelDivPan;
  window.__isDivPanning=function(){return !!divPan.on};
  window.__divPanMeta=function(){return {on:divPan.on,dir:divPan.dir,from:divPan.from,to:divPan.to,progress:Number(divPan.progress.toFixed(3))}};
  function getSceneBgForSvc(svcId){
    return (svcId&&SVC_SCENE_BG&&SVC_SCENE_BG[svcId])?SVC_SCENE_BG[svcId]:null;
  }
  function runDivPanTransition(prevCls,nextCls,mutateAndRender,opts){
    var instant=!!(opts&&opts.instant);
    var targetIdx=(opts&&typeof opts.targetIdx==="number")?opts.targetIdx:-1;
    var targetSvcId=(opts&&opts.targetSvcId)||"";
    cancelDivPan();
    var sEl=$("#sServices"),host=$("#svcHubRoot");
    if(instant||reduced()||!desk()||!sEl||!host||Math.abs(A.c.v-10)>=0.45||prevCls===nextCls){
      mutateAndRender(false);
      return;
    }
    if(typeof stopThrCam==="function")stopThrCam();
    prewarmDivEnsembles();
    var prevSlot=divSlotOf(prevCls),nextSlot=divSlotOf(nextCls);
    var delta=nextSlot-prevSlot;
    var dir=delta===0?0:(delta>0?1:-1);
    var span=Math.abs(delta);
    var dur=dir===0?580:(span>=2?760:640);
    function easeVelvet(t){
      t=clamp(t,0,1);
      return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    }

    /* Read true navePoseFor(10) start pose so background NEVER snaps or jumps */
    var pStart=navePoseFor(10,false);
    /* Snapshot outgoing viewport stage with frozen live geometry BEFORE mutateAndRender toggles .is-div-focused (prevents layout collapse & blank exit cuts) */
    var prevScrollTop=sEl.scrollTop||0;
    var sRect=sEl.getBoundingClientRect();
    var prevTopOff=ENT||Math.round(sRect.top)||118;
    var prevSrcEl=prevCls?$("#agFocusStage",host):$("#ag3Stage",host);
    var ghost=null,ghostImg=null;
    if(prevSrcEl){
      ghost=doc.createElement("div");
      ghost.className="div-pan-ghost"+(prevCls?" is-from-focused":" is-from-chooser");
      ghost.setAttribute("aria-hidden","true");
      if(prevCls){
        ghost.style.backgroundColor="#020407";
        var paneLeftPrev=isDivPaneLeft(prevCls);
        if(activeThreadIdx>=0&&agsbEl&&agsbEl.getAttribute("data-on")==="1"){
          var actL=$(".agsb-layer.is-active",agsbEl)||$(".agsb-layer.is-"+agsbSlot,agsbEl);
          if(actL&&actL.style.backgroundImage){
            var gBg=doc.createElement("div");
            gBg.className="dpg-bg";
            gBg.style.cssText="position:absolute;inset:0;z-index:1;pointer-events:none;background-color:#020407;background-repeat:no-repeat;";
            gBg.style.backgroundImage=actL.style.backgroundImage;
            gBg.style.backgroundPosition=actL.style.backgroundPosition||"50% 50%";
            gBg.style.backgroundSize=actL.style.backgroundSize||"cover";
            if(actL.getAttribute("data-flip-x")==="1")gBg.style.transform="scaleX(-1)";
            if(actL.style.webkitMaskImage)gBg.style.webkitMaskImage=actL.style.webkitMaskImage;
            if(actL.style.maskImage)gBg.style.maskImage=actL.style.maskImage;
            ghost.appendChild(gBg);
          }
          var gVeil=doc.createElement("div");
          gVeil.style.cssText="position:absolute;inset:0;z-index:2;pointer-events:none;background:"+(paneLeftPrev
            ?"linear-gradient(90deg,rgba(2,4,7,.98) 0%,rgba(2,4,7,.96) 57%,rgba(2,4,7,.70) 63%,rgba(2,4,7,.14) 68%,transparent 73%)"
            :"linear-gradient(270deg,rgba(2,4,7,.98) 0%,rgba(2,4,7,.96) 57%,rgba(2,4,7,.70) 63%,rgba(2,4,7,.14) 68%,transparent 73%)")+";";
          ghost.appendChild(gVeil);
          var actPane=$(".ag-thr-scene.is-in-view .ag-sc-panel",prevSrcEl)||$('[data-thread-idx="'+activeThreadIdx+'"] .ag-sc-panel',prevSrcEl);
          if(actPane){
            var apr=actPane.getBoundingClientRect();
            var pWrap=doc.createElement("div");
            pWrap.className="ag-thr-scene is-unified-detail is-top-anchored is-in-view";
            pWrap.style.cssText="position:absolute;z-index:5;visibility:visible;opacity:1;padding:0;margin:0;transform:none;pointer-events:none;left:"+Math.round(apr.left)+"px;top:"+Math.round(apr.top-prevTopOff)+"px;width:"+Math.round(apr.width)+"px;height:"+Math.round(apr.height)+"px;";
            var pCl=actPane.cloneNode(true);
            pCl.removeAttribute("id");
            $$("[id]",pCl).forEach(function(n){n.removeAttribute("id")});
            pCl.style.cssText="position:relative;width:100%;height:100%;margin:0;display:flex;flex-direction:column;gap:11px;opacity:1;visibility:visible;";
            var oHd=$(".ag-sc-head",actPane),cHd=$(".ag-sc-head",pCl);
            if(oHd&&cHd){
              var hrF=oHd.getBoundingClientRect();
              cHd.style.cssText="display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:9px;width:100%;height:"+Math.round(hrF.height)+"px;padding:0 0 10px;margin:0;border-bottom:1px solid rgba(206,222,240,.16);background:none;flex:0 0 auto;";
              var oRg=$(".dtb-right-grp",oHd),cRg=$(".dtb-right-grp",cHd);
              if(oRg&&cRg)cRg.style.cssText="display:flex;flex-direction:column;align-items:flex-start;gap:8px;width:100%;max-width:none;";
              var oLd=$(".dtb-desc",oHd),cLd=$(".dtb-desc",cHd);
              if(oLd&&cLd)cLd.style.cssText="text-align:left;width:100%;max-width:78ch;margin:0;";
            }
            var oPn=$(".sh-panel:not([hidden])",actPane),cPn=$(".sh-panel:not([hidden])",pCl);
            if(oPn&&cPn)cPn.style.cssText="display:block;flex:0 1 auto;padding:6px 0 8px;margin:0;opacity:1;visibility:visible;";
            var oAc=$(".dtb-top-acts",actPane),cAc=$(".dtb-top-acts",pCl);
            if(oAc&&cAc){
              var acCs=getComputedStyle(oAc);
              cAc.style.cssText="display:flex;align-items:center;gap:16px;width:100%;margin-top:auto;padding:10px 0 4px;flex-direction:"+acCs.flexDirection+";justify-content:flex-start;";
            }
            pWrap.appendChild(pCl);
            ghost.appendChild(pWrap);
          }
        }else{
          var heroEl=$(".ag-thr-hero",prevSrcEl);
          var ebEl=heroEl&&$(".div-ens-bg",heroEl);
          if(ebEl){
            var origImg=$("img.div-ens-img",ebEl);
            if(origImg&&(origImg.currentSrc||origImg.src)){
              var ir=origImg.getBoundingClientRect();
              var flatImg=doc.createElement("div");
              flatImg.style.cssText="position:absolute;z-index:1;pointer-events:none;background-repeat:no-repeat;background-size:100% 100%;opacity:1;left:"+Math.round(ir.left)+"px;top:"+Math.round(ir.top-prevTopOff)+"px;width:"+Math.round(ir.width)+"px;height:"+Math.round(ir.height)+"px;";
              flatImg.style.backgroundImage='url("'+(origImg.currentSrc||origImg.src)+'")';
              ghost.appendChild(flatImg);
              ghostImg=flatImg;
              var gLV=doc.createElement("div");
              gLV.style.cssText="position:absolute;inset:0;z-index:2;pointer-events:none;background:"+(paneLeftPrev
                ?"linear-gradient(90deg,#020407 0%,#020407 58%,rgba(2,4,7,.82) 63.5%,rgba(2,4,7,.14) 69%,transparent 74%)"
                :"linear-gradient(270deg,#020407 0%,#020407 58%,rgba(2,4,7,.82) 63.5%,rgba(2,4,7,.14) 69%,transparent 74%)")+";";
              ghost.appendChild(gLV);
            }else{
              var ebCl=ebEl.cloneNode(true);
              ebCl.removeAttribute("id");
              $$("[id]",ebCl).forEach(function(n){n.removeAttribute("id")});
              var er=ebEl.getBoundingClientRect();
              ebCl.style.cssText="position:absolute;z-index:1;left:"+Math.round(er.left)+"px;top:"+Math.round(er.top-prevTopOff)+"px;width:"+Math.round(er.width)+"px;height:"+Math.round(er.height)+"px;overflow:hidden;opacity:1;visibility:visible;";
              var origRat=$(".av-ratio-box",ebEl),clRat=$(".av-ratio-box",ebCl);
              if(origRat&&clRat){
                clRat.style.setProperty("transition","none","important");
                clRat.style.transform=getComputedStyle(origRat).transform;
                clRat.style.width=origRat.offsetWidth+"px";
                clRat.style.height=origRat.offsetHeight+"px";
                var gArmV=doc.createElement("div");
                gArmV.style.cssText="position:absolute;inset:0;z-index:8;pointer-events:none;background:"+(paneLeftPrev
                  ?"linear-gradient(90deg,#020407 0%,#020407 58%,rgba(2,4,7,.84) 63.5%,rgba(2,4,7,.14) 68.5%,transparent 73%)"
                  :"linear-gradient(270deg,#020407 0%,#020407 58%,rgba(2,4,7,.84) 63.5%,rgba(2,4,7,.14) 68.5%,transparent 73%)")+";";
                ebCl.appendChild(gArmV);
              }
              ghost.appendChild(ebCl);
            }
          }
          var tbEl=heroEl&&$(".div-top-band",heroEl);
          if(tbEl){
            var tbr=tbEl.getBoundingClientRect();
            var tbWrap=doc.createElement("div");
            tbWrap.className="ag-thr-hero is-ensemble-landing "+(paneLeftPrev?"is-split-left":"is-split-right");
            tbWrap.style.cssText="position:absolute;inset:0;z-index:5;pointer-events:none;background:none;";
            var tbCl=tbEl.cloneNode(true);
            tbCl.removeAttribute("id");
            $$("[id]",tbCl).forEach(function(n){n.removeAttribute("id")});
            tbCl.style.cssText="position:absolute;left:"+Math.round(tbr.left)+"px;top:"+Math.round(tbr.top-prevTopOff)+"px;width:"+Math.round(tbr.width)+"px;height:"+Math.round(tbr.height)+"px;margin:0;padding:0;opacity:1;visibility:visible;background:none;";
            var origCs=getComputedStyle(tbEl);
            tbCl.style.paddingTop=origCs.paddingTop;tbCl.style.paddingRight=origCs.paddingRight;tbCl.style.paddingBottom=origCs.paddingBottom;tbCl.style.paddingLeft=origCs.paddingLeft;
            tbWrap.appendChild(tbCl);
            ghost.appendChild(tbWrap);
          }
        }
      }else{
        var clone=prevSrcEl.cloneNode(true);
        clone.removeAttribute("id");
        $$("[id]",clone).forEach(function(n){n.removeAttribute("id")});
        $$(".is-img-loading,.is-beaming,.atlas-holo-fx,.svc-sample-ov",clone).forEach(function(n){n.classList.remove("is-img-loading","is-beaming")});
        if(prevScrollTop>0)clone.style.marginTop=(-prevScrollTop)+"px";
        ghost.appendChild(clone);
      }
    }

    var savedFocusD=rotFocusDepth,savedBay=rotActiveBay;
    rotFocusDepth=nextCls?1:0;
    rotActiveBay=nextCls||"df";
    var pEnd=navePoseFor(10,false);
    rotFocusDepth=savedFocusD;rotActiveBay=savedBay;

    stopHoloPulse();
    clearHoloFx();
    divPan.on=true;divPan.dir=dir;divPan.from=prevCls;divPan.to=nextCls;divPan.progress=0;
    mutateAndRender(true);

    var nextEl=nextCls?$("#agFocusStage",host):$("#ag3Stage",host);
    if(!nextEl){
      divPan.on=false;
      if(ghost&&ghost.parentNode)ghost.remove();
      return;
    }
    var targetTop=0;
    var targetSceneEl=null,inBgTmp=null;
    if(nextCls&&targetIdx>=0){
      targetSceneEl=sEl.querySelector('[data-thread-idx="'+targetIdx+'"]');
      targetTop=targetSceneEl?Math.max(0,targetSceneEl.offsetTop):0;
      var scCfg=getSceneBgForSvc(targetSvcId);
      if(targetSceneEl&&scCfg){
        inBgTmp=doc.createElement("div");
        inBgTmp.className="dpg-bg";
        inBgTmp.style.cssText="position:absolute;inset:0;z-index:0;pointer-events:none;";
        inBgTmp.style.backgroundImage='url("'+scCfg.src+'")';
        applySceneLayerGeom(inBgTmp,scCfg,isDivPaneLeft(nextCls));
        if(scCfg.flipX)inBgTmp.style.transform="scaleX(-1)";
        targetSceneEl.insertBefore(inBgTmp,targetSceneEl.firstChild);
      }
      if(agsbEl)agsbEl.style.visibility="hidden";
      sEl.scrollTop=0;
      nextEl.style.marginTop=targetTop>0?(-targetTop+"px"):"";
    }else{
      sEl.scrollTop=0;
      if(agsbEl)agsbEl.setAttribute("data-on","0");
    }

    sEl.classList.add("is-div-panning",dir<0?"is-pan-left":(dir>0?"is-pan-right":"is-pan-depth"));
    if(ghost)sEl.appendChild(ghost);

    var inEnsImg=$(".div-ens-img",nextEl);
    var inTopBand=$(".div-top-band",nextEl);
    var inFootCue=$(".div-ens-foot",nextEl);
    var inCue=$("#rotBackCue",sEl);
    var inRail=$("#divSideRail",sEl);
    /* Direct GPU layer promotion — zero per-frame CSS variable writes so style recalc stays at zero */
    nextEl.style.willChange="transform,opacity";
    if(ghost)ghost.style.willChange="transform,opacity";
    if(inEnsImg)inEnsImg.style.willChange="transform";
    if(inTopBand)inTopBand.style.willChange="transform,opacity";
    if(inCue){inCue.style.transition="none";inCue.style.opacity="0"}
    if(inRail){inRail.style.transition="none";inRail.style.opacity="0";inRail.style.visibility="visible"}

    var enteringCenter=(dir===0&&nextCls==="express");
    var shiftPct=span>=2?3.4:2.4;
    if(typeof window.__resetDivEdgePortal==="function")window.__resetDivEdgePortal();
    function applyFrame(f){
      var e=easeVelvet(f),r=1-e;
      divPan.progress=f;
      /* Fully separated dark-velvet fade windows so outgoing & incoming headlines and statues NEVER overlap */
      var opOut=1-smoothBand(0.0,0.42,e);
      var opIn=smoothBand(0.49,1.0,e);
      if(dir!==0){
        if(ghost){
          ghost.style.opacity=opOut.toFixed(3);
          ghost.style.transform="translate3d("+(-dir*e*shiftPct).toFixed(3)+"%,0,0)";
        }
        nextEl.style.opacity=opIn.toFixed(3);
        nextEl.style.transform=r<0.0004?"none":"translate3d("+(dir*r*shiftPct).toFixed(3)+"%,0,0)";
        if(inTopBand){
          inTopBand.style.transform="";
          inTopBand.style.opacity="1";
        }
        if(inFootCue)inFootCue.style.opacity=smoothBand(0.45,0.96,e).toFixed(3);
      }else{
        if(ghost){
          var gSc=enteringCenter?(1+e*0.014):(1-e*0.012);
          ghost.style.transform="scale("+gSc.toFixed(4)+")";
          ghost.style.opacity=opOut.toFixed(3);
        }
        var nSc=enteringCenter?(0.988+e*0.012):(1.012-e*0.012);
        nextEl.style.transform=r<0.0004?"none":"scale("+nSc.toFixed(4)+")";
        nextEl.style.opacity=opIn.toFixed(3);
      }
      if(bgNave){
        var nx=pStart.x+(pEnd.x-pStart.x)*e;
        var ny=pStart.y+(pEnd.y-pStart.y)*e;
        var sc=pStart.scale+(pEnd.scale-pStart.scale)*e;
        bgNave.style.transform="translate3d("+nx.toFixed(1)+"px,"+ny.toFixed(1)+"px,0) scale("+sc.toFixed(4)+")";
      }
      var chromeOp=smoothBand(0.46,0.98,e).toFixed(3);
      if(inCue)inCue.style.setProperty("opacity",chromeOp,"important");
      if(inRail)inRail.style.setProperty("opacity",chromeOp,"important");
    }

    divPan.cleanup=function(){
      nextEl.style.transform="";nextEl.style.opacity="";nextEl.style.willChange="";nextEl.style.marginTop="";
      if(inEnsImg){inEnsImg.style.transform="";inEnsImg.style.willChange=""}
      if(inTopBand){inTopBand.style.transform="";inTopBand.style.opacity="";inTopBand.style.willChange=""}
      if(inFootCue)inFootCue.style.opacity="";
      if(inCue){inCue.style.removeProperty("opacity");inCue.style.transition=""}
      if(inRail){inRail.style.removeProperty("opacity");inRail.style.visibility="";inRail.style.transition=""}
      if(inBgTmp&&inBgTmp.parentNode)inBgTmp.remove();
      if(agsbEl)agsbEl.style.visibility="";
      if(ghost&&ghost.parentNode)ghost.remove();
    };

    applyFrame(0);
    var started=false;
    function beginLoop(){
      if(started||!divPan.on)return;
      started=true;
      if(divPan.timer){clearTimeout(divPan.timer);divPan.timer=0}
      /* Wait one clean committed paint after innerHTML/decode so frame 1 absorbs zero upload jump */
      divPan.raf=requestAnimationFrame(function(){
        if(!divPan.on)return;
        var t0=0;
        function tick(now){
          if(!divPan.on)return;
          if(!t0)t0=now;
          var f=clamp((now-t0)/dur,0,1);
          applyFrame(f);
          if(f<1){divPan.raf=requestAnimationFrame(tick)}
          else{
            cancelDivPan();
            if(nextCls&&targetIdx>=0){
              sEl.scrollTop=targetTop;
              scrollToThreadIdx(targetIdx,true);
            }else if(nextCls){
              sEl.scrollTop=0;
              syncThreadScroll();
            }
            if(desk()&&Math.abs(A.c.v-10)<1.0)render();
            if(typeof syncDockLocNodes==="function")syncDockLocNodes();
            if(typeof window.__syncDockPos==="function")window.__syncDockPos();
          }
        }
        divPan.raf=requestAnimationFrame(tick);
      });
    }
    if(inEnsImg&&!inEnsImg.complete&&typeof inEnsImg.decode==="function"){
      divPan.timer=setTimeout(beginLoop,220);
      inEnsImg.decode().then(beginLoop,beginLoop);
    }else{
      divPan.raf=requestAnimationFrame(beginLoop);
    }
  }
  function exitDivisionToDivisions(instant){
    if(typeof window.__closeSvcSample==="function")window.__closeSvcSample();
    if(!focusedClass)return;
    var prevCls=focusedClass;
    divLoopExitCooldown=Date.now()+850;
    loopExitAcc=0;
    clearTimeout(loopExitDecayT);
    setLoopExitProgress(0);
    cancelTopReturnDwell();
    navStepDir=divSlotOf(prevCls)<0?1:(divSlotOf(prevCls)>0?-1:-1);
    if(typeof pushRouteHash==="function")pushRouteHash("#services");
    runDivPanTransition(prevCls,null,function(){
      focusedClass=null;activeThreadIdx=-1;activeSvc="chooser";
      var sEl=$("#sServices");if(sEl)sEl.scrollTop=0;
      syncSceneBackdrop(null,null,false,-1);
      renderServicesHub(-1,true);
    },{instant:!!instant});
    if(typeof updateNav==="function")updateNav(10,false);
  }

  function isDivPaneLeft(clsId){return clsId!=="tscm"}
  window.__syncDockBubblesVis=function(isOnRot){
    var bub=$("#dockSvcBubbles");
    if(bub){bub.hidden=true;bub.classList.remove("is-open")}
    if(!isOnRot||!focusedClass||activeThreadIdx<0){
      syncSceneBackdrop(null,null,false,1);
      stopPanelAutoCycle();
    }else if(focusedClass){
      var fCol=getCol(focusedClass),fItems=getActiveTrackItems(fCol),it=fItems[activeThreadIdx];
      if(it)syncSceneBackdrop(fCol.id,it.id,isDivPaneLeft(fCol.id),1);
      restartPanelAutoCycle(false);
    }
  };

  var thrGlideRaf=0,directThrRaf=0,thrWheelLock=0,thrWheelAcc=0,thrWheelResetT=0;
  var thrCam={v:-1,to:-1,vel:0,base:null,idleT:0,endAcc:0,endDecayT:0,omega:6.4,lastT:0};
  var thrDollyMeta={on:false,v:-1,to:-1,from:-1,dir:1,progress:0};
  window.__thrDollyState=function(){return Object.assign({},thrDollyMeta,{v:Number(thrCam.v.toFixed(3)),to:Number(thrCam.to.toFixed(3)),base:thrCam.base})};
  function isDollyStageActive(){
    return !!(desk()&&focusedClass&&divViewMode[focusedClass]!=="tools");
  }
  function stopThrCam(snapIdx){
    if(thrGlideRaf){cancelAnimationFrame(thrGlideRaf);thrGlideRaf=0}
    if(directThrRaf){cancelAnimationFrame(directThrRaf);directThrRaf=0}
    if(thrCam.idleT){clearTimeout(thrCam.idleT);thrCam.idleT=0}
    if(thrCam.endDecayT){clearTimeout(thrCam.endDecayT);thrCam.endDecayT=0}
    thrCam.vel=0;thrCam.base=null;thrCam.endAcc=0;
    if(typeof snapIdx==="number"){thrCam.v=snapIdx;thrCam.to=snapIdx}
  }
  function clearBackdropScrub(){
    if(!agsbEl)return;
    agsbEl.style.transition="";
    agsbEl.style.opacity="";
    $$(".agsb-layer,.agsb-sketch",agsbEl).forEach(function(l){l.style.transition=""});
    $$(".agsb-sketch",agsbEl).forEach(function(s){if(!s.classList.contains("is-tracing"))s.style.opacity="0"});
  }
  /* ── v47j · Division Holographic Transition Canvas (DF triangular polygons · TSCM amber RF particles) ── */
  var holoPulseRaf=0;
  var HOLO_SEEDS=(function(){
    var s=133791;
    function rnd(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
    var tris=[];
    for(var i=0;i<56;i++){
      var col=i%7,row=Math.floor(i/7);
      var bx=0.455+(col/6)*0.485+(rnd()-0.5)*0.055;
      var by=0.11+(row/7)*0.78+(rnd()-0.5)*0.065;
      /* Concentrate facet density toward upper torso / workbench silhouette */
      var sz=0.022+rnd()*0.036;
      var a0=rnd()*Math.PI*2;
      var a1=a0+1.55+rnd()*1.05;
      var a2=a1+1.55+rnd()*1.05;
      var dx=(bx-0.71)+(rnd()-0.5)*0.32;
      var dy=(by-0.48)+(rnd()-0.5)*0.26;
      tris.push({bx:bx,by:by,sz:sz,a0:a0,a1:a1,a2:a2,dx:dx,dy:dy,rot:(rnd()-0.5)*2.1,ph:rnd(),lit:rnd()<0.34,bright:rnd()<0.18});
    }
    var pts=[];
    for(var j=0;j<136;j++){
      var ring=Math.sqrt(rnd());
      var ang=rnd()*Math.PI*2;
      var px=0.29+Math.cos(ang)*ring*0.255;
      var py=0.49+Math.sin(ang)*ring*0.415;
      pts.push({
        bx:px,by:py,ang:ang,ring:ring,
        rad:1.05+rnd()*2.25,
        spread:0.04+rnd()*0.145,
        swirl:(rnd()<0.5?-1:1)*(0.35+rnd()*0.95),
        ph:rnd(),
        ivory:rnd()<0.28,
        streak:rnd()<0.22
      });
    }
    return {tris:tris,pts:pts};
  })();
  function stopHoloPulse(){
    if(holoPulseRaf){cancelAnimationFrame(holoPulseRaf);holoPulseRaf=0}
  }
  function clearHoloFx(){
    var cv=$("#atlasHoloFx");
    if(!cv)return;
    cv.style.opacity="0";
    var ctx=cv.getContext("2d");
    if(ctx)ctx.clearRect(0,0,cv.width,cv.height);
  }
  function drawHoloFx(){clearHoloFx()}
  function _legacyDrawHoloFxUnused(clsId,tRaw,dir,scanPos){
    var cv=$("#atlasHoloFx");
    if(!cv||!clsId||reduced()){clearHoloFx();return}
    var t=clamp(tRaw,0,1);
    var env=Math.sin(t*Math.PI);
    if(env<0.015){clearHoloFx();return}
    var dpr=Math.min(window.devicePixelRatio||1,2);
    var cw=Math.max(1,Math.round(cv.clientWidth||W));
    var ch=Math.max(1,Math.round(cv.clientHeight||(H-ENT)));
    if(cv.width!==Math.round(cw*dpr)||cv.height!==Math.round(ch*dpr)){
      cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);
    }
    var ctx=cv.getContext("2d");
    if(!ctx)return;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,cw,ch);
    cv.style.opacity="1";
    var sgn=dir<0?-1:1;
    var disp=Math.pow(env,1.08);
    if(clsId==="df"){
      /* Matrix / Animus-style vertical memory-corridor hex-byte rain + coordinate lattice sweep (strictly right of live panel) */
      var dfPanel=$("#sServices .ag-thr-scene.is-in-view .ag-sc-panel")||$("#sServices .ag-thr-hero .div-top-band");
      var dfPr=dfPanel?dfPanel.getBoundingClientRect().right:cw*0.64;
      var leftX=clamp(Math.max(cw*0.56,dfPr-6),cw*0.48,cw*0.74);
      var spanW=Math.max(120,cw-leftX);
      var sy=(typeof scanPos==="number"?scanPos:(sgn>0?t:1-t))*ch;
      var bandH=Math.max(140,ch*0.30);
      var topY=Math.max(0,sy-bandH*0.86),botY=Math.min(ch,sy+bandH*0.34);
      ctx.save();
      ctx.beginPath();ctx.rect(leftX,topY,spanW,Math.max(1,botY-topY));ctx.clip();
      var wash=ctx.createLinearGradient(0,sy-bandH*0.82,0,sy+bandH*0.28);
      wash.addColorStop(0,"rgba(0,118,230,0)");
      wash.addColorStop(0.58,"rgba(14,148,255,"+(env*0.10).toFixed(3)+")");
      wash.addColorStop(0.84,"rgba(146,216,255,"+(env*0.17).toFixed(3)+")");
      wash.addColorStop(1,"rgba(0,118,230,0)");
      ctx.fillStyle=wash;
      ctx.fillRect(leftX,topY,spanW,Math.max(1,botY-topY));
      var cellX=56,cellY=42;
      ctx.lineWidth=0.65;
      for(var gx=Math.ceil(leftX/cellX)*cellX;gx<cw;gx+=cellX){
        var gf=clamp((gx-leftX)/96,0,1)*clamp((cw-gx)/44,0,1);
        ctx.strokeStyle="rgba(104,198,255,"+(env*gf*0.22).toFixed(3)+")";
        ctx.beginPath();ctx.moveTo(gx,topY);ctx.lineTo(gx,botY);ctx.stroke();
      }
      for(var gy=Math.floor(topY/cellY)*cellY;gy<=botY;gy+=cellY){
        var dyG=Math.abs(gy-sy)/bandH;
        var ga=clamp(1-dyG*1.45,0,1)*env*0.24;
        if(ga>0.008){
          var hg=ctx.createLinearGradient(leftX,0,cw,0);
          hg.addColorStop(0,"rgba(104,198,255,0)");
          hg.addColorStop(0.16,"rgba(116,206,255,"+ga.toFixed(3)+")");
          hg.addColorStop(0.86,"rgba(168,226,255,"+(ga*1.12).toFixed(3)+")");
          hg.addColorStop(1,"rgba(104,198,255,0)");
          ctx.strokeStyle=hg;
          ctx.beginPath();ctx.moveTo(leftX,gy);ctx.lineTo(cw,gy);ctx.stroke();
        }
      }
      /* Micro Animus crosshair ticks at sweeping lattice nodes */
      ctx.lineWidth=0.9;
      for(var tx=Math.ceil(leftX/cellX)*cellX;tx<cw;tx+=cellX){
        var tf=clamp((tx-leftX)/96,0,1);
        for(var ty=Math.floor(topY/cellY)*cellY;ty<=botY;ty+=cellY){
          if(((Math.round(tx/cellX)+Math.round(ty/cellY))&1)!==0)continue;
          var ta=clamp(1-Math.abs(ty-sy)/(bandH*0.58),0,1)*env*tf*0.48;
          if(ta>0.02){
            ctx.strokeStyle="rgba(218,242,255,"+ta.toFixed(3)+")";
            ctx.beginPath();
            ctx.moveTo(tx-3.2,ty);ctx.lineTo(tx+3.2,ty);
            ctx.moveTo(tx,ty-3.2);ctx.lineTo(tx,ty+3.2);
            ctx.stroke();
          }
        }
      }
      /* Vertical cascading forensic hex-byte streams fading smoothly behind the sync line */
      var hexChars="0123456789ABCDEF";
      var colStep=26,rowStep=15,nCols=Math.floor(spanW/colStep);
      ctx.font='600 10.5px ui-monospace,SFMono-Regular,Consolas,"Courier New",monospace';
      ctx.textAlign="center";
      ctx.textBaseline="middle";
      for(var ci=0;ci<nCols;ci++){
        var hx=leftX+ci*colStep+13;
        var hFade=clamp((hx-leftX)/104,0,1)*clamp((cw-hx)/38,0,1);
        if(hFade<=0.03)continue;
        var seed=(ci*2654435761)>>>0;
        var phase=(seed%97)/97;
        var speed=0.85+(seed%7)*0.16;
        var headY=sy+(phase-0.46)*bandH*0.44+sgn*(t-0.5)*28*speed;
        var tailLen=6+(seed%8);
        for(var ri2=0;ri2<tailLen;ri2++){
          var ry=headY-sgn*ri2*rowStep;
          if(ry<topY||ry>botY)continue;
          var distRatio=1-(ri2/tailLen);
          var bandFade=clamp(1-Math.abs(ry-sy)/(bandH*0.86),0,1);
          var alH=env*hFade*distRatio*distRatio*bandFade*(ri2===0?0.92:0.62);
          if(alH<0.025)continue;
          var tick=Math.floor(t*14*speed+ri2*3+(seed%19));
          var h0=hexChars[(seed+tick*7+ri2*11)&15];
          var h1=hexChars[((seed>>>4)+tick*13+ri2*5)&15];
          ctx.fillStyle=ri2===0
            ?("rgba(232,248,255,"+alH.toFixed(3)+")")
            :(ri2<=2?("rgba(116,208,255,"+alH.toFixed(3)+")"):("rgba(28,154,255,"+alH.toFixed(3)+")"));
          ctx.fillText(h0+h1,hx,ry);
        }
      }
      ctx.restore();
      /* Crisp Animus sync horizon hairline + restrained electric-blue bloom */
      var glow=ctx.createLinearGradient(0,sy-16,0,sy+16);
      glow.addColorStop(0,"rgba(40,166,255,0)");
      glow.addColorStop(0.5,"rgba(96,200,255,"+(env*0.26).toFixed(3)+")");
      glow.addColorStop(1,"rgba(40,166,255,0)");
      ctx.fillStyle=glow;
      ctx.fillRect(leftX,sy-16,spanW,32);
      var sg=ctx.createLinearGradient(leftX,0,cw,0);
      sg.addColorStop(0,"rgba(0,140,255,0)");
      sg.addColorStop(0.14,"rgba(88,194,255,"+(env*0.58).toFixed(3)+")");
      sg.addColorStop(0.58,"rgba(232,247,255,"+(env*0.82).toFixed(3)+")");
      sg.addColorStop(1,"rgba(0,140,255,0)");
      ctx.fillStyle=sg;
      ctx.fillRect(leftX,sy-0.9,spanW,1.8);
    }else if(clsId==="tscm"){
      var tscmPanel=$("#sServices .ag-thr-scene.is-in-view .ag-sc-panel")||$("#sServices .ag-thr-hero .div-top-band");
      var tscmRightRatio=tscmPanel?clamp((tscmPanel.getBoundingClientRect().left+6)/cw,0.26,0.52):0.36;
      var pts=HOLO_SEEDS.pts,ox=cw*(tscmRightRatio*0.5),oy=ch*0.49,baseR=Math.min(cw*(tscmRightRatio*0.48),ch*0.48);
      /* Subtle concentric harmonic RF sweep wavefront arcs behind the particles */
      for(var ri=0;ri<4;ri++){
        var rp=(t*1.15+ri*0.24)%1;
        var rr=baseR*(0.24+rp*0.92);
        var ra=env*(1-rp)*0.34;
        if(ra>0.01){
          ctx.beginPath();
          ctx.arc(ox,oy,rr,0,Math.PI*2);
          ctx.lineWidth=ri===0?1.15:0.75;
          ctx.strokeStyle="rgba(238,178,86,"+ra.toFixed(3)+")";
          ctx.stroke();
        }
      }
      for(var j=0;j<pts.length;j++){
        var pt=pts[j];
        var ang=pt.ang+pt.swirl*disp*0.72*sgn;
        var push=disp*pt.spread*(0.65+0.35*Math.sin(t*Math.PI+pt.ph*5));
        var px=(pt.bx*(tscmRightRatio/0.58)+Math.cos(ang)*push)*cw;
        var py=(pt.by+Math.sin(ang)*push*0.82-sgn*(t-0.5)*0.045)*ch;
        var rightFade=clamp((tscmRightRatio-px/cw)/0.09,0,1);
        if(rightFade<=0.02)continue;
        var twinkle=0.52+0.48*Math.sin((t*3.1+pt.ph*2)*Math.PI);
        var al2=env*rightFade*twinkle;
        var colStr=pt.ivory
          ?("rgba(255,240,206,"+(al2*0.86).toFixed(3)+")")
          :("rgba(236,166,64,"+(al2*0.78).toFixed(3)+")");
        if(pt.streak){
          ctx.strokeStyle=colStr;
          ctx.lineWidth=0.95;
          ctx.beginPath();
          ctx.moveTo(px-Math.cos(ang)*10*disp,py-Math.sin(ang)*8*disp);
          ctx.lineTo(px,py);
          ctx.stroke();
        }
        ctx.fillStyle=colStr;
        ctx.beginPath();
        ctx.arc(px,py,pt.rad*(0.75+0.45*env),0,Math.PI*2);
        ctx.fill();
      }
    }else{
      var epts=HOLO_SEEDS.pts;
      for(var e=0;e<48;e++){
        var ep=epts[e];
        var ex=(0.48+(ep.bx/0.58)*0.48)*cw;
        var ey=(ep.by-sgn*(t-0.5)*0.05)*ch;
        ctx.fillStyle="rgba(232,240,250,"+(env*0.42*(0.5+0.5*ep.ph)).toFixed(3)+")";
        ctx.beginPath();ctx.arc(ex,ey,ep.rad*0.8,0,Math.PI*2);ctx.fill();
      }
    }
  }
  function pulseHoloFx(){
    stopHoloPulse();
    clearHoloFx();
  }
  window.__demoHoloFx=function(clsId,tVal){
    stopHoloPulse();
    clearHoloFx();
    return false;
  };
  window.__demoDaVinciSketch=function(on){
    if(!agsbEl)return false;
    var actL=$(".agsb-layer.is-active",agsbEl)||$(".agsb-layer.is-"+agsbSlot,agsbEl);
    var actSk=$(".agsb-sketch.is-"+agsbSlot,agsbEl);
    if(!actL||!actSk)return false;
    if(on){
      var sid=actL.getAttribute("data-svc-id"),cfg=sid&&SVC_SCENE_BG[sid];
      var isL=agsbEl.getAttribute("data-pane")==="left";
      if(cfg&&cfg.sketch){
        actSk.style.backgroundImage='url("'+cfg.sketch+'")';
        applySceneLayerGeom(actSk,cfg,isL);
        actSk.style.backgroundColor="transparent";
        actSk.style.transform=actL.style.transform||(cfg.flipX?"scaleX(-1)":"none");
      }
      actSk.classList.remove("is-tracing");
      actSk.style.animation="none";
      actSk.style.setProperty("opacity","0.96","important");
      actL.style.setProperty("transition","none","important");
      actL.style.setProperty("opacity","0.16","important");
    }else{
      actSk.style.animation="";
      actSk.style.removeProperty("opacity");
      actL.style.removeProperty("transition");
      actL.style.setProperty("opacity","1");
    }
    return true;
  };

  function clearRailScrub(){
    var rail=$("#divSideRail");
    if(!rail)return;
    rail.style.transition="";
    rail.style.opacity="";
    rail.style.transform="";
    rail.style.visibility="";
    rail.style.pointerEvents="";
  }
  function clearDollyStyles(sEl){
    if(!sEl)return;
    sEl.classList.remove("is-scene-gliding");
    $$("[data-thread-idx]",sEl).forEach(function(sec){
      sec.classList.remove("is-dolly-out","is-dolly-in","is-leaving-up","is-leaving-dn");
      sec.style.opacity="";
      sec.style.visibility="";
      sec.style.transform="";
      sec.style.filter="";
      sec.style.removeProperty("background");
      var tb=$(".div-top-band",sec),eb=$(".div-ens-bg",sec);
      if(tb){tb.style.opacity="";tb.style.visibility="";tb.style.pointerEvents="";tb.style.transform="";tb.style.filter=""}
      if(eb){eb.style.opacity="";eb.style.transform="";eb.style.transition=""}
    });
    clearBackdropScrub();
    clearRailScrub();
    thrDollyMeta.on=false;thrDollyMeta.progress=1;
  }
  function applyScrubLayer(el,cfg,svcId,isPaneLeft,op,sc,yPct){
    if(!el)return;
    if(!cfg||op<=0.004){
      el.style.transition="none";
      el.style.opacity="0";
      el.classList.remove("is-active","is-leaving");
      return;
    }
    var urlStr='url("'+cfg.src+'")';
    if(el.getAttribute("data-sc-src")!==cfg.src){
      el.setAttribute("data-sc-src",cfg.src);
      el.style.backgroundImage=urlStr;
    }
    if(svcId)el.setAttribute("data-svc-id",svcId);
    applySceneLayerGeom(el,cfg,isPaneLeft);
    el.setAttribute("data-flip-x",cfg.flipX?"1":"0");
    var fl=cfg.flipX?" scaleX(-1)":"";
    el.style.transition="none";
    el.style.opacity=op.toFixed(3);
    el.style.transform="translate3d(0,"+yPct.toFixed(2)+"%,0) scale("+sc.toFixed(4)+")"+fl;
    el.classList.toggle("is-active",op>0.45);
    el.classList.remove("is-leaving");
  }
  function scrubSceneBackdrop(clsId,trackItems,pos,isPaneLeft){
    if(!agsbEl)return;
    var onRot=body.classList.contains("on-rotunda");
    if(!onRot||!clsId||!trackItems.length||pos<=-0.999){
      agsbEl.style.transition="none";
      agsbEl.style.opacity="0";
      agsbEl.setAttribute("data-on","0");
      agsbKey="";
      return;
    }
    var lA=$(".agsb-layer.is-a",agsbEl),lB=$(".agsb-layer.is-b",agsbEl);
    var skA=$(".agsb-sketch.is-a",agsbEl),skB=$(".agsb-sketch.is-b",agsbEl);
    function applySk(el,cfg,sid,op,sc,yPct){
      if(!el)return;
      el.classList.remove("is-tracing");
      el.style.transition="none";
      if(!cfg||!cfg.sketch||reduced()||op<=0.01){el.style.opacity="0";return}
      if(el.getAttribute("data-sk-src")!==cfg.sketch){
        el.setAttribute("data-sk-src",cfg.sketch);
        el.style.backgroundImage='url("'+cfg.sketch+'")';
      }
      if(sid)el.setAttribute("data-svc-id",sid);
      applySceneLayerGeom(el,cfg,isPaneLeft);
      el.style.backgroundColor="transparent";
      el.style.opacity=clamp(op,0,0.92).toFixed(3);
      el.style.transform="translate3d(0,"+yPct.toFixed(2)+"%,0) scale("+sc.toFixed(4)+")"+(cfg.flipX?" scaleX(-1)":"");
    }
    var paneSide=isPaneLeft?"left":"right";
    var nearIdx=clamp(Math.round(pos),0,trackItems.length-1);
    var nearCfg=SVC_SCENE_BG[trackItems[nearIdx].id]||null;
    agsbEl.setAttribute("data-cls",clsId);
    agsbEl.setAttribute("data-pane",paneSide);
    agsbEl.setAttribute("data-rich",(nearCfg&&nearCfg.rich)?"1":"0");
    agsbEl.setAttribute("data-on","1");
    agsbEl.style.transition="none";
    agsbEl.style.opacity="1";
    /* Cohesive single-breath Da Vinci contour-to-marble envelope: incoming marble pours directly into its locked sketch lines with ZERO dark valley or scale/rotate wobble */
    function dvInSketch(u){
      if(u<=0.12||u>=0.96)return 0;
      return (u<0.46)?smoothBand(0.12,0.46,u)*0.68:(1-smoothBand(0.46,0.96,u))*0.68;
    }
    function dvOutSketch(u){
      if(u<=0.0||u>=0.58)return 0;
      return Math.sin(clamp(u/0.58,0,1)*Math.PI)*0.42;
    }
    var i0=Math.floor(pos),i1=clamp(i0+1,0,trackItems.length-1),t=clamp(pos-i0,0,1);
    if(i0<0){
      var id0=trackItems[0].id,c0=SVC_SCENE_BG[id0]||null;
      warmSceneBg(id0);
      if(trackItems[1])warmSceneBg(trackItems[1].id);
      var p0=clamp(pos+1,0,1);
      var mat0=smoothBand(0.18,0.86,p0);
      applyScrubLayer(lA,c0,id0,isPaneLeft,mat0,1.0,0);
      applySk(skA,c0,id0,dvInSketch(p0),1.0,0);
      applyScrubLayer(lB,null,"",isPaneLeft,0,1,0);
      applySk(skB,null,"",0,1,0);
    }else{
      var ida=trackItems[i0].id,idb=(i1!==i0)?trackItems[i1].id:"";
      var ca=SVC_SCENE_BG[ida]||null;
      var cb=idb?(SVC_SCENE_BG[idb]||null):null;
      if(trackItems[i0-1])warmSceneBg(trackItems[i0-1].id);
      if(trackItems[i1])warmSceneBg(trackItems[i1].id);
      if(trackItems[i1+1])warmSceneBg(trackItems[i1+1].id);
      if(i1===i0||t<0.001){
        applyScrubLayer(lA,ca,ida,isPaneLeft,1,1.0,0);
        applySk(skA,ca,ida,0,1.0,0);
        applyScrubLayer(lB,null,"",isPaneLeft,0,1,0);
        applySk(skB,null,"",0,1,0);
      }else{
        var ua=1-smoothBand(0.06,0.66,t);
        var ub=smoothBand(0.20,0.86,t);
        applyScrubLayer(lA,ca,ida,isPaneLeft,ua,1.0,0);
        applySk(skA,ca,ida,dvOutSketch(t),1.0,0);
        applyScrubLayer(lB,cb,idb,isPaneLeft,ub,1.0,0);
        applySk(skB,cb,idb,dvInSketch(t),1.0,0);
      }
    }
    agsbSlot="a";
    agsbKey=clsId+":"+trackItems[nearIdx].id+":"+paneSide+":scrub";
  }
  function renderDirectPairMorph(clsId,trackItems,fromIdx,toIdx,u,isPaneLeft){
    var sEl=$("#sServices");if(!sEl||!agsbEl)return;
    var lA=$(".agsb-layer.is-a",agsbEl),lB=$(".agsb-layer.is-b",agsbEl);
    var skA=$(".agsb-sketch.is-a",agsbEl),skB=$(".agsb-sketch.is-b",agsbEl);
    function setSk(el,cfg,sid,op){
      if(!el)return;
      el.classList.remove("is-tracing");
      el.style.transition="none";
      if(!cfg||!cfg.sketch||reduced()||op<=0.008){el.style.opacity="0";return}
      if(el.getAttribute("data-sk-src")!==cfg.sketch){
        el.setAttribute("data-sk-src",cfg.sketch);
        el.style.backgroundImage='url("'+cfg.sketch+'")';
      }
      if(sid)el.setAttribute("data-svc-id",sid);
      applySceneLayerGeom(el,cfg,isPaneLeft);
      el.style.backgroundColor="transparent";
      el.style.opacity=clamp(op,0,0.72).toFixed(3);
      el.style.transform=cfg.flipX?"scaleX(-1)":"translate3d(0,0,0)";
    }
    var skOut=(u>0&&u<0.58)?Math.sin(clamp(u/0.58,0,1)*Math.PI)*0.42:0;
    var skIn=(u>0.12&&u<0.96)?((u<0.46)?smoothBand(0.12,0.46,u)*0.68:(1-smoothBand(0.46,0.96,u))*0.68):0;
    var opOut=1-smoothBand(0.06,0.66,u);
    var opIn=smoothBand(0.20,0.86,u);
    var heroSec=sEl.querySelector('[data-thread-idx="-1"]');
    var heroEb=heroSec&&$(".div-ens-bg",heroSec);
    var heroTb=heroSec&&$(".div-top-band",heroSec);
    var idA=fromIdx>=0&&trackItems[fromIdx]?trackItems[fromIdx].id:"";
    var idB=toIdx>=0&&trackItems[toIdx]?trackItems[toIdx].id:"";
    var cA=idA?(SVC_SCENE_BG[idA]||null):null;
    var cB=idB?(SVC_SCENE_BG[idB]||null):null;
    var paneSide=isPaneLeft?"left":"right";
    agsbEl.setAttribute("data-cls",clsId);
    agsbEl.setAttribute("data-pane",paneSide);
    agsbEl.setAttribute("data-rich",((cB&&cB.rich)||(cA&&cA.rich))?"1":"0");
    agsbEl.setAttribute("data-on","1");
    agsbEl.style.transition="none";
    agsbEl.style.opacity="1";
    if(fromIdx<0&&cB){
      /* Division landing -> target service: keep hero shell transparent so #agSceneBackdrop gleams continuously underneath */
      if(heroSec){heroSec.style.visibility="visible";heroSec.style.opacity="1";heroSec.style.transform="none";heroSec.style.setProperty("background","transparent","important")}
      if(heroTb){heroTb.style.opacity="0";heroTb.style.visibility="hidden";heroTb.style.pointerEvents="none"}
      if(heroEb){heroEb.style.transition="none";heroEb.style.opacity=opOut.toFixed(3);heroEb.style.transform="none"}
      applyScrubLayer(lA,cB,idB,isPaneLeft,opIn,1.0,0);
      setSk(skA,cB,idB,skIn);
      applyScrubLayer(lB,null,"",isPaneLeft,0,1,0);
      setSk(skB,null,"",0);
    }else if(toIdx<0&&cA){
      /* Any service -> Division landing: keep hero shell transparent so outgoing service sculpture melts straight into the landing portrait */
      if(heroSec){heroSec.style.visibility="visible";heroSec.style.opacity="1";heroSec.style.transform="none";heroSec.style.setProperty("background","transparent","important")}
      if(heroTb){heroTb.style.opacity="1";heroTb.style.visibility="visible";heroTb.style.pointerEvents="auto"}
      if(heroEb){heroEb.style.transition="none";heroEb.style.opacity=opIn.toFixed(3);heroEb.style.transform="none"}
      applyScrubLayer(lA,cA,idA,isPaneLeft,opOut,1.0,0);
      setSk(skA,cA,idA,skOut);
      applyScrubLayer(lB,null,"",isPaneLeft,0,1,0);
      setSk(skB,null,"",0);
    }else if(cA&&cB){
      applyScrubLayer(lA,cA,idA,isPaneLeft,opOut,1.0,0);
      setSk(skA,cA,idA,skOut);
      applyScrubLayer(lB,cB,idB,isPaneLeft,opIn,1.0,0);
      setSk(skB,cB,idB,skIn);
    }
  }
  function lockSettledBackdropSlot(clsId,trackItems,finalIdx){
    if(!agsbEl)return;
    var lA=$(".agsb-layer.is-a",agsbEl),lB=$(".agsb-layer.is-b",agsbEl);
    var skA=$(".agsb-sketch.is-a",agsbEl),skB=$(".agsb-sketch.is-b",agsbEl);
    if(skA){skA.classList.remove("is-tracing");skA.style.transition="none";skA.style.opacity="0"}
    if(skB){skB.classList.remove("is-tracing");skB.style.transition="none";skB.style.opacity="0"}
    var isPaneLeft=isDivPaneLeft(clsId);
    var paneSide=isPaneLeft?"left":"right";
    if(finalIdx>=0&&trackItems[finalIdx]&&SVC_SCENE_BG[trackItems[finalIdx].id]){
      var sid=trackItems[finalIdx].id,cfg=SVC_SCENE_BG[sid];
      applyScrubLayer(lA,cfg,sid,isPaneLeft,1,1.0,0);
      applyScrubLayer(lB,null,"",isPaneLeft,0,1,0);
      agsbEl.setAttribute("data-cls",clsId);
      agsbEl.setAttribute("data-pane",paneSide);
      agsbEl.setAttribute("data-rich",cfg.rich?"1":"0");
      agsbEl.setAttribute("data-on","1");
      agsbEl.style.opacity="1";
      agsbSlot="a";
      agsbKey=clsId+":"+sid+":"+paneSide;
    }else{
      applyScrubLayer(lA,null,"",isPaneLeft,0,1,0);
      applyScrubLayer(lB,null,"",isPaneLeft,0,1,0);
      agsbEl.setAttribute("data-on","0");
      agsbEl.style.opacity="";
      agsbSlot="a";
      agsbKey="";
    }
  }
  function startDirectThreadAnim(fromIdx,toIdx,durMs){
    var sEl=$("#sServices");
    if(!sEl||!focusedClass)return;
    var fCol=getCol(focusedClass),trackItems=getActiveTrackItems(fCol);
    var isPaneLeft=isDivPaneLeft(fCol.id);
    stopThrCam();
    stopHoloPulse();
    clearHoloFx();
    stopPanelAutoCycle();
    var clsSnap=fCol.id,dir=(toIdx>=fromIdx)?1:-1;
    if(toIdx>=0&&trackItems[toIdx]){
      warmSceneBg(trackItems[toIdx].id);
      if(trackItems[toIdx+1])warmSceneBg(trackItems[toIdx+1].id);
      activeSvcByClass[clsSnap]=trackItems[toIdx].id;
      activeSvc=trackItems[toIdx].id;
      divSelTile[clsSnap]=toIdx;
    }else{
      activeSvc=divViewMode[clsSnap]==="sop"?"sop":"landing";
    }
    activeThreadIdx=toIdx;
    thrCam.from=fromIdx;thrCam.to=toIdx;thrCam.v=fromIdx;
    thrDollyMeta={on:true,v:fromIdx,to:toIdx,from:fromIdx,dir:dir,progress:0};
    sEl.scrollTop=0;
    sEl.classList.add("is-scene-gliding");
    /* Switch active text panel cleanly on click — never lag behind the incoming Da Vinci outline */
    $$("[data-thread-idx]",sEl).forEach(function(sec){
      var si=+sec.getAttribute("data-thread-idx");
      var isCur=(si===toIdx);
      sec.classList.toggle("is-in-view",isCur);
      sec.style.visibility=isCur?"visible":"hidden";
      sec.style.opacity=isCur?"1":"0";
      sec.style.transform="none";
      sec.style.filter="none";
    });
    syncSideRailState(fromIdx,toIdx,true);
    syncRotBackCueLabel();
    var dLoc=$("#dockLocName");
    if(dLoc&&Math.round(A.c.v)===10)dLoc.textContent=getServicesDockLabel();
    if(typeof window.__syncDockPos==="function")window.__syncDockPos();
    if(typeof window.__syncDivEdgePortal==="function")window.__syncDivEdgePortal();
    var dur=durMs||640;
    var t0=0;
    renderDirectPairMorph(clsSnap,trackItems,fromIdx,toIdx,0,isPaneLeft);
    function step(now){
      if(!focusedClass||focusedClass!==clsSnap||!isDollyStageActive()){directThrRaf=0;return}
      if(!t0)t0=now;
      var f=clamp((now-t0)/dur,0,1);
      var u=f<0.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;
      thrCam.v=fromIdx+(toIdx-fromIdx)*u;
      thrDollyMeta.v=thrCam.v;
      thrDollyMeta.progress=Number(f.toFixed(3));
      renderDirectPairMorph(clsSnap,trackItems,fromIdx,toIdx,u,isPaneLeft);
      if(f<1){
        directThrRaf=requestAnimationFrame(step);
      }else{
        directThrRaf=0;
        thrCam.v=toIdx;thrCam.to=toIdx;thrCam.vel=0;
        clearDollyStyles(sEl);
        $$("[data-thread-idx]",sEl).forEach(function(sec){
          sec.classList.toggle("is-in-view",+sec.getAttribute("data-thread-idx")===toIdx);
        });
        lockSettledBackdropSlot(clsSnap,trackItems,toIdx);
        syncThreadScroll();
        restartPanelAutoCycle(true);
      }
    }
    directThrRaf=requestAnimationFrame(step);
  }
  function scrubSideRail(clsId,pos){
    var rail=$("#divSideRail");
    if(!rail)return;
    rail.setAttribute("data-open","1");
    rail.setAttribute("aria-hidden","false");
    rail.style.transition="none";
    rail.style.visibility="visible";
    rail.style.opacity="1";
    rail.style.transform="translate3d(0,-50%,0)";
    rail.style.pointerEvents="auto";
    var hi=Math.round(pos);
    var homeB=$("[data-dsr-div-home]",rail);
    if(homeB){
      var onHome=(hi<0);
      homeB.classList.toggle("is-active",onHome);
      homeB.setAttribute("aria-current",onHome?"page":"false");
    }
    var btns=$$(".dsr-btn[data-dsr-idx]",rail);
    for(var i=0;i<btns.length;i++){
      var on=(hi>=0&&+btns[i].getAttribute("data-dsr-idx")===hi);
      btns[i].classList.toggle("is-active",on);
      btns[i].setAttribute("aria-current",on?"step":"false");
    }
  }
  function renderThrDollyAt(pos){
    var sEl=$("#sServices");
    if(!sEl||!focusedClass)return;
    var fCol=getCol(focusedClass),trackItems=getActiveTrackItems(fCol);
    var maxI=trackItems.length-1;
    pos=clamp(pos,-1,maxI);
    sEl.scrollTop=0;
    sEl.classList.add("is-scene-gliding");
    var dirBias=(thrDollyMeta.dir>=0)?0.64:0.36;
    var roundIdx=clamp(Math.floor(pos+dirBias),-1,maxI);
    if(roundIdx!==activeThreadIdx&&typeof window.__closeSvcSample==="function")window.__closeSvcSample();
    var blendLanding=(pos>-0.999&&pos<0);
    var landU=blendLanding?clamp(pos+1,0,1):0;
    var landFade=1-smoothBand(0.06,0.66,landU);
    $$("[data-thread-idx]",sEl).forEach(function(sec){
      var si=+sec.getAttribute("data-thread-idx");
      var tb=$(".div-top-band",sec),eb=$(".div-ens-bg",sec);
      sec.classList.remove("is-dolly-out","is-dolly-in");
      if(si===-1&&blendLanding){
        /* Cross-glide landing backdrop artwork smoothly while swapping foreground column/panel instantaneously */
        var onLand=(roundIdx===-1);
        sec.classList.toggle("is-in-view",onLand);
        sec.style.visibility="visible";
        sec.style.opacity="1";
        sec.style.transform="none";
        sec.style.filter="none";
        if(tb){
          tb.style.opacity=onLand?"1":"0";
          tb.style.visibility=onLand?"visible":"hidden";
          tb.style.pointerEvents=onLand?"auto":"none";
          tb.style.transform="none";
          tb.style.filter="none";
        }
        if(eb){
          eb.style.transition="none";
          eb.style.opacity=landFade.toFixed(3);
          eb.style.transform="none";
        }
      }else{
        var isCur=(si===roundIdx);
        sec.classList.toggle("is-in-view",isCur);
        sec.style.visibility=isCur?"visible":"hidden";
        sec.style.opacity=isCur?"1":"0";
        sec.style.transform="none";
        sec.style.filter="none";
        if(tb){tb.style.opacity="";tb.style.visibility="";tb.style.pointerEvents="";tb.style.transform="";tb.style.filter=""}
        if(eb){eb.style.transition="none";eb.style.opacity="1";eb.style.transform="none"}
      }
    });
    scrubSceneBackdrop(fCol.id,trackItems,pos,isDivPaneLeft(fCol.id));
    scrubSideRail(fCol.id,pos);
    var hFrac=pos-Math.floor(pos);
    stopHoloPulse();
    if(hFrac>0.028&&hFrac<0.972){drawHoloFx(fCol.id,hFrac,thrDollyMeta.dir||1)}
    else{clearHoloFx()}
    var roundIdx=clamp(Math.round(pos),-1,maxI);
    if(roundIdx!==activeThreadIdx&&typeof window.__closeSvcSample==="function")window.__closeSvcSample();
    if(roundIdx!==activeThreadIdx){
      activeThreadIdx=roundIdx;
      if(roundIdx>=0&&trackItems[roundIdx]){
        activeSvcByClass[fCol.id]=trackItems[roundIdx].id;
        activeSvc=trackItems[roundIdx].id;
        divSelTile[fCol.id]=roundIdx;
      }else{
        activeSvc=divViewMode[focusedClass]==="sop"?"sop":"landing";
      }
      syncRotBackCueLabel();
      var dLoc=$("#dockLocName");
      if(dLoc&&Math.round(A.c.v)===10)dLoc.textContent=getServicesDockLabel();
      if(typeof window.__syncDockPos==="function")window.__syncDockPos();
    }
    rotScrollP=clamp((pos+1)/Math.max(1,trackItems.length),0,1);
    var thrEl=$("#agThreadStage");
    if(thrEl)thrEl.style.setProperty("--thr-p",rotScrollP.toFixed(4));
    thrDollyMeta.on=true;
    thrDollyMeta.progress=Number(clamp(Math.abs(pos-thrCam.from)/Math.max(1e-3,Math.abs(thrCam.to-thrCam.from)),0,1).toFixed(3));
  }
  function finishThrCamSettle(){
    var sEl=$("#sServices");
    if(!sEl||!focusedClass)return;
    var fCol=getCol(focusedClass),trackItems=getActiveTrackItems(fCol);
    var finalIdx=clamp(Math.round(thrCam.to),-1,trackItems.length-1);
    thrCam.v=finalIdx;thrCam.to=finalIdx;thrCam.vel=0;thrCam.base=null;
    activeThreadIdx=finalIdx;
    $$("[data-thread-idx]",sEl).forEach(function(sec){
      sec.classList.toggle("is-in-view",+sec.getAttribute("data-thread-idx")===finalIdx);
    });
    clearDollyStyles(sEl);
    stopHoloPulse();
    clearHoloFx();
    if(finalIdx>=0&&trackItems[finalIdx]){
      activeSvcByClass[fCol.id]=trackItems[finalIdx].id;
      activeSvc=trackItems[finalIdx].id;
      divSelTile[fCol.id]=finalIdx;
    }else{
      activeSvc=divViewMode[focusedClass]==="sop"?"sop":"landing";
    }
    lockSettledBackdropSlot(fCol.id,trackItems,finalIdx);
    syncSideRailState(finalIdx,finalIdx,true);
    syncRotBackCueLabel();
    var dLoc=$("#dockLocName");
    if(dLoc&&Math.round(A.c.v)===10)dLoc.textContent=getServicesDockLabel();
    if(typeof window.__syncDockPos==="function")window.__syncDockPos();
    syncThreadScroll();
    restartPanelAutoCycle(true);
  }
  function startThrCamLoop(){
    if(thrGlideRaf)return;
    thrCam.lastT=performance.now();
    stopPanelAutoCycle();
    function tickCam(now){
      var dt=clamp((now-thrCam.lastT)/1000,0.004,0.04);
      thrCam.lastT=now;
      if(!isDollyStageActive()){thrGlideRaf=0;return}
      /* Critically damped museum-weight spring (zero cheap bounce, rich inertial drag) */
      var w=thrCam.omega||6.4;
      var diff=thrCam.v-thrCam.to;
      var exp=Math.exp(-w*dt);
      var tmp=(thrCam.vel+w*diff)*dt;
      thrCam.vel=(thrCam.vel-w*tmp)*exp;
      thrCam.v=thrCam.to+(diff+tmp)*exp;
      renderThrDollyAt(thrCam.v);
      if(thrCam.base===null&&Math.abs(thrCam.v-thrCam.to)<0.008&&Math.abs(thrCam.vel)<0.025){
        thrGlideRaf=0;
        finishThrCamSettle();
        return;
      }
      thrGlideRaf=requestAnimationFrame(tickCam);
    }
    thrGlideRaf=requestAnimationFrame(tickCam);
  }
  function settleThrCam(){
    thrCam.idleT=0;
    if(thrCam.base===null||!focusedClass)return;
    var maxI=getActiveTrackItems(getCol(focusedClass)).length-1;
    var d=thrCam.to-thrCam.base;
    var tgt=d>0.18?thrCam.base+1:(d<-0.18?thrCam.base-1:thrCam.base);
    tgt=clamp(tgt,-1,maxI);
    thrCam.from=thrCam.base;
    thrCam.base=null;
    thrCam.to=tgt;
    thrCam.omega=3.6;
    thrDollyMeta.dir=tgt>=thrCam.v?1:-1;
    thrDollyMeta.to=tgt;
    startThrCamLoop();
  }
  function feedThrWheel(dy){
    if(!focusedClass||!isDollyStageActive())return;
    var fItems=getActiveTrackItems(getCol(focusedClass));
    var maxI=fItems.length-1;
    if(reduced()){
      var now=Date.now();
      if(now<thrWheelLock||Math.abs(dy)<4)return;
      thrWheelLock=now+420;
      var nxt=activeThreadIdx+(dy>0?1:-1);
      if(nxt<-1)return;
      if(nxt>maxI){exitDivisionToDivisions();return}
      scrollToThreadIdx(nxt,true);
      return;
    }
    /* Heavy museum-weight scroll give so architectural backdrops travel unhurriedly and resist accidental jumps */
    var s=clamp(dy*0.00088,-0.145,0.145);
    if(!s)return;
    /* Stay cleanly anchored at the final service instead of abruptly ejecting back to Divisions */
    if(thrCam.v>=maxI-0.005&&s>0&&(thrCam.base===null||thrCam.base===maxI)){thrCam.endAcc=0;return}
    thrCam.endAcc=0;
    if(thrCam.v<=-0.995&&s<0&&(thrCam.base===null||thrCam.base===-1))return;
    if(thrCam.base===null){
      thrCam.base=clamp(Math.round(thrCam.v),-1,maxI);
      thrCam.from=thrCam.base;
      thrCam.to=thrCam.v;
    }
    thrCam.to=clamp(thrCam.to+s,Math.max(-1,thrCam.base-1),Math.min(maxI,thrCam.base+1));
    thrCam.omega=4.4;
    thrDollyMeta.from=thrCam.base;
    thrDollyMeta.to=thrCam.to;
    thrDollyMeta.dir=s>=0?1:-1;
    startThrCamLoop();
    clearTimeout(thrCam.idleT);
    thrCam.idleT=setTimeout(settleThrCam,520);
  }
  function syncRotBackCueLabel(){
    var cue=$("#rotBackCue");
    if(!cue||!focusedClass)return;
    var fCol=getCol(focusedClass);
    var lbl=$("span",cue);
    var cShort=fCol.id==="tscm"?"TSCM":fCol.shortLbl;
    var isSop=(divViewMode[focusedClass]==="sop");
    if(activeThreadIdx>=0){
      if(lbl)lbl.textContent=isSop?(cShort+" · SOP"):cShort;
      cue.setAttribute("aria-label","Back to "+fCol.title+(isSop?" Operating Procedures":" landing"));
      cue.setAttribute("data-back-mode","landing");
    }else if(divViewMode[focusedClass]==="tools"){
      if(lbl)lbl.textContent=cShort;
      cue.setAttribute("aria-label","Back to "+fCol.title+" services");
      cue.setAttribute("data-back-mode","overview");
    }else{
      if(lbl)lbl.textContent="Divisions";
      cue.setAttribute("aria-label","Back to Divisions");
      cue.setAttribute("data-back-mode","divisions");
    }
  }

  function cancelTopReturnDwell(){
    if(topRetTimer){clearTimeout(topRetTimer);topRetTimer=0}
    var tz=$("#agTopReturnZone");
    if(tz)tz.classList.remove("is-dwelling");
  }

  function scrollToThreadIdx(idx,instant){
    var sEl=$("#sServices");if(!sEl||!focusedClass)return;
    cancelTopReturnDwell();
    var prevPos=isDollyStageActive()?thrCam.v:activeThreadIdx;
    var prevIdx=activeThreadIdx;
    var fCol=getCol(focusedClass);
    var trackItems=getActiveTrackItems(fCol);
    var maxIdx=trackItems.length-1;
    idx=clamp(idx,-1,maxIdx);
    if(idx!==prevIdx&&typeof window.__closeSvcSample==="function")window.__closeSvcSample();
    if(divViewMode[focusedClass]==="tools"){
      divViewMode[focusedClass]="overview";
      renderServicesHub(idx>=0?idx:-1,true);
      return;
    }
    var useDolly=isDollyStageActive();
    var dir=(idx>=prevIdx)?1:-1;
    if(idx===-1){topRetCooldown=Date.now()+750}
    if(useDolly){
      if(instant||reduced()||Math.abs(idx-prevPos)<0.004){
        stopThrCam(idx);
        activeThreadIdx=idx;
        sEl.scrollTop=0;
        clearDollyStyles(sEl);
        $$("[data-thread-idx]",sEl).forEach(function(sec){
          sec.classList.toggle("is-in-view",+sec.getAttribute("data-thread-idx")===idx);
        });
        if(idx>=0&&trackItems[idx]){
          activeSvcByClass[fCol.id]=trackItems[idx].id;
          activeSvc=trackItems[idx].id;
          divSelTile[fCol.id]=idx;
          syncSceneBackdrop(fCol.id,trackItems[idx].id,isDivPaneLeft(fCol.id),dir);
        }else{
          activeSvc=divViewMode[focusedClass]==="sop"?"sop":"landing";
          syncSceneBackdrop(null,null,false,-1);
        }
        syncSideRailState(prevIdx,idx,true);
        syncRotBackCueLabel();
        var dLoc0=$("#dockLocName");
        if(dLoc0&&Math.round(A.c.v)===10)dLoc0.textContent=getServicesDockLabel();
        if(typeof window.__syncDockPos==="function")window.__syncDockPos();
        thrDollyMeta={on:false,v:idx,to:idx,from:prevIdx,dir:dir,progress:1};
        syncThreadScroll();
        restartPanelAutoCycle(true);
        return;
      }
      /* All click/bubble jumps (adjacent, multi-stop, landing -> service, or service -> landing) run one steady cohesive direct morph with zero intermediate strobing or hard cuts */
      var startFrom=clamp(Math.round(prevPos),-1,maxIdx);
      if(startFrom===idx)startFrom=prevIdx;
      startDirectThreadAnim(startFrom,idx,idx===-1?580:640);
      return;
    }
    if(thrGlideRaf){cancelAnimationFrame(thrGlideRaf);thrGlideRaf=0;clearDollyStyles(sEl)}
    var targetM=sEl.querySelector('[data-thread-idx="'+idx+'"]');
    var topY=targetM?Math.max(0,targetM.offsetTop):0;
    if(idx===-1)topY=0;
    activeThreadIdx=idx;
    if(idx>=0&&trackItems[idx]){
      activeSvcByClass[fCol.id]=trackItems[idx].id;
      activeSvc=trackItems[idx].id;
      divSelTile[fCol.id]=idx;
      syncSceneBackdrop(fCol.id,trackItems[idx].id,isDivPaneLeft(fCol.id),dir);
    }else{
      activeSvc=divViewMode[focusedClass]==="sop"?"sop":"landing";
      syncSceneBackdrop(null,null,false,-1);
    }
    syncRotBackCueLabel();
    var dLoc=$("#dockLocName");
    if(dLoc&&Math.round(A.c.v)===10)dLoc.textContent=getServicesDockLabel();
    syncSideRailState(prevIdx,idx,!!instant);
    if(typeof window.__syncDockPos==="function")window.__syncDockPos();
    $$("[data-thread-idx]",sEl).forEach(function(sec){
      sec.classList.toggle("is-in-view",+sec.getAttribute("data-thread-idx")===idx);
    });
    sEl.scrollTop=topY;
    syncThreadScroll();
    restartPanelAutoCycle(true);
  }

  function syncThreadScroll(){
    var sEl=$("#sServices");
    if(!sEl||!focusedClass){
      rotScrollP=0;
      return;
    }
    var fColD=getCol(focusedClass),fItemsD=getActiveTrackItems(fColD);
    if(isDollyStageActive()){
      var totalSteps=Math.max(1,fItemsD.length);
      rotScrollP=activeThreadIdx<0?0:clamp((activeThreadIdx+1)/totalSteps,0,1);
      var thrD=$("#agThreadStage");
      if(thrD)thrD.style.setProperty("--thr-p",rotScrollP.toFixed(4));
      if(sEl.scrollTop!==0)sEl.scrollTop=0;
      if(activeThreadIdx>=0&&fItemsD[activeThreadIdx]){
        if(agsbEl&&agsbEl.getAttribute("data-on")!=="1"){
          syncSceneBackdrop(fColD.id,fItemsD[activeThreadIdx].id,isDivPaneLeft(fColD.id),1);
        }
      }else{
        syncSceneBackdrop(null,null,false,-1);
        if(fItemsD[0])warmSceneBg(fItemsD[0].id);
      }
      if(!thrGlideRaf){
        $$("[data-thread-idx]",sEl).forEach(function(sec){
          var si=+sec.getAttribute("data-thread-idx");
          sec.classList.toggle("is-in-view",si===activeThreadIdx);
          sec.style.setProperty("--sy",si===activeThreadIdx?"0":(si<activeThreadIdx?"-1":"1"));
          sec.style.setProperty("--sp",si===activeThreadIdx?"1":"0");
        });
      }
      if(typeof window.__syncEdgeQuads==="function")window.__syncEdgeQuads(Math.round(A.c.v),A.asc.v>.5);
      if(desk()&&Math.abs(A.c.v-10)<.5&&!agoraWalk.on)render();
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
      var prevBest=activeThreadIdx;
      activeThreadIdx=bestIdx;
      if(bestIdx>=0&&fItemsD[bestIdx]){
        activeSvcByClass[fColD.id]=fItemsD[bestIdx].id;
        activeSvc=fItemsD[bestIdx].id;
        syncSceneBackdrop(fColD.id,fItemsD[bestIdx].id,isDivPaneLeft(fColD.id),bestIdx>=prevIdx?1:-1);
      }else{
        activeSvc=divViewMode[focusedClass]==="sop"?"sop":"landing";
        syncSceneBackdrop(null,null,false,-1);
        if(fItemsD[0])warmSceneBg(fItemsD[0].id);
      }
      if(Date.now()>=railLockUntil)syncSideRailState(prevBest,bestIdx,false);
      updateDockBubbleHighlights();
      restartPanelAutoCycle(true);
    }else if(bestIdx>=0&&agsbEl&&agsbEl.getAttribute("data-on")!=="1"){
      var it0=fItemsD[bestIdx];
      if(it0){
        syncSceneBackdrop(fColD.id,it0.id,isDivPaneLeft(fColD.id),1);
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

  var dsrFlipT=0,railLockUntil=0;
  function captureLandingIconRects(){
    var sEl=$("#sServices");if(!sEl)return null;
    var cards=$$(".div-mcard[data-div-tile] .dmc-ic",sEl);
    if(!cards.length)return null;
    var out=[];
    for(var i=0;i<cards.length;i++){
      var r=cards[i].getBoundingClientRect();
      if(r.width<=0||r.bottom<0||r.top>H)return null;
      out.push({cx:r.left+r.width/2,cy:r.top+r.height/2,w:r.width,h:r.height});
    }
    return out;
  }
  function captureRailBubbleRects(){
    var rail=$("#divSideRail");
    if(!rail||rail.getAttribute("data-open")!=="1")return null;
    var bubs=$$(".dsr-btn[data-dsr-idx] .dsr-bubble",rail);
    if(!bubs.length)return null;
    var out=[];
    for(var i=0;i<bubs.length;i++){
      var r=bubs[i].getBoundingClientRect();
      if(r.width<=0)return null;
      out.push({cx:r.left+r.width/2,cy:r.top+r.height/2,w:r.width,h:r.height});
    }
    return out;
  }
  var pendingRailFrom=null;
  function syncSideRailState(prevIdx,nextIdx){
    var sEl=$("#sServices"),rail=$("#divSideRail");
    if(!rail||!sEl)return;
    var show=!!focusedClass;
    var isTools=(focusedClass&&divViewMode[focusedClass]==="tools");
    pendingRailFrom=null;
    var homeB=$("[data-dsr-div-home]",rail);
    if(homeB){
      var onHome=(show&&!isTools&&nextIdx<0);
      homeB.classList.toggle("is-active",onHome);
      homeB.setAttribute("aria-current",onHome?"page":"false");
    }
    var btns=$$(".dsr-btn[data-dsr-idx]",rail);
    for(var i=0;i<btns.length;i++){
      var bi=+btns[i].getAttribute("data-dsr-idx");
      var on=(show&&!isTools&&bi===nextIdx);
      btns[i].classList.toggle("is-active",on);
      btns[i].setAttribute("aria-current",on?"step":"false");
    }
    rail.setAttribute("data-open",show?"1":"0");
    rail.setAttribute("aria-hidden",show?"false":"true");
    if(!show){
      rail.setAttribute("data-expanded","0");
      var tgl=$("[data-dsr-toggle]",rail);
      if(tgl)tgl.setAttribute("aria-expanded","false");
    }
  }
  window.__divSideRailState=function(){
    var rail=$("#divSideRail");
    if(!rail)return null;
    var r=rail.getBoundingClientRect();
    var bubs=$$(".dsr-btn[data-dsr-idx]",rail).map(function(b){
      var br=b.querySelector(".dsr-bubble").getBoundingClientRect();
      return {idx:+b.getAttribute("data-dsr-idx"),active:b.classList.contains("is-active"),x:Math.round(br.left),y:Math.round(br.top),r:Math.round(br.right),w:Math.round(br.width),h:Math.round(br.height)};
    });
    return {
      cls:rail.getAttribute("data-cls"),
      side:rail.getAttribute("data-side"),
      open:rail.getAttribute("data-open")==="1",
      expanded:rail.getAttribute("data-expanded")==="1",
      flipping:rail.classList.contains("is-flipping"),
      rect:{x:Math.round(r.left),y:Math.round(r.top),r:Math.round(r.right),w:Math.round(r.width),h:Math.round(r.height)},
      bubs:bubs
    };
  };
  function buildDivSideRailHtml(col,isTools){
    if(!col)return "";
    var side=(col.id==="tscm")?"right":"left";
    var shortDiv=col.id==="tscm"?"TSCM":col.shortLbl;
    var isSop=(divViewMode[col.id]==="sop"&&!!DIV_SOP_DATA[col.id]);
    var list=getActiveTrackItems(col);
    var itemsHtml=list.map(function(it,idx){
      var n="0"+(idx+1);
      return '<button type="button" class="dsr-btn" role="listitem" data-dsr-idx="'+idx+'" data-thread-jump="'+idx+'" aria-current="false" aria-label="'+n+' · '+esc(it.name)+'">'+
        '<span class="dsr-bubble" aria-hidden="true">'+ic(it.ic)+'</span>'+
        '<span class="dsr-label"><i class="dsr-n">'+n+'</i><b>'+esc(it.short||it.name)+'</b></span>'+
      '</button>';
    }).join("");
    return '<nav class="div-side-rail" id="divSideRail" data-cls="'+col.id+'" data-side="'+side+'" data-open="1" aria-hidden="false" aria-label="'+esc(shortDiv)+(isSop?' procedure':' service')+' quick switcher">'+
      '<button type="button" class="dsr-btn dsr-div-top'+(isTools?'':' is-active')+'" data-dsr-div-home="1" data-thread-jump="-1" aria-current="'+(isTools?'false':'page')+'" aria-label="'+esc(shortDiv)+' overview" title="'+esc(shortDiv)+' overview">'+
        '<span class="dsr-bubble is-div-top" aria-hidden="true">'+ic(col.ic)+'</span>'+
        '<span class="dsr-label"><i class="dsr-n">•</i><b>'+esc(shortDiv)+'</b></span>'+
      '</button>'+
      '<span class="dsr-sep" aria-hidden="true"></span>'+
      '<div class="dsr-list" role="list">'+itemsHtml+'</div>'+
      '<span class="dsr-sep" aria-hidden="true"></span>'+
      '<button type="button" class="dsr-btn dsr-compass" data-dsr-services="1" aria-label="All Divisions — return to Services landing" title="All Divisions">'+
        '<span class="dsr-bubble is-compass" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.2"/><polygon points="16.24 7.76 14.08 14.08 7.76 16.24 9.92 9.92 16.24 7.76"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/></svg></span>'+
        '<span class="dsr-label"><i class="dsr-n">ALL</i><b>Divisions</b></span>'+
      '</button>'+
    '</nav>';
  }

  function renderServicesHub(jumpToIdx,instantJump){
    var host=$("#svcHubRoot"),sEl=$("#sServices");if(!host)return;
    stopThrCam((focusedClass&&typeof jumpToIdx==="number"&&jumpToIdx>=0)?jumpToIdx:-1);
    stopPanelAutoCycle();
    clearBackdropScrub();
    var isCiv=(root.getAttribute("data-audience")==="civilian");
    var isToolsFocused=!!(focusedClass&&divViewMode[focusedClass]==="tools");
    if(sEl){
      sEl.classList.toggle("is-div-focused",!!focusedClass);
      sEl.classList.toggle("is-tools-active",isToolsFocused);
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
      var curModeKey=divViewMode[fCol.id]||"overview";
      var hasTools=(fCol.id==="df"||fCol.id==="tscm");
      var isSopMode=(hasTools&&curModeKey==="sop"&&!!DIV_SOP_DATA[fCol.id]);
      var sopCfg=isSopMode?DIV_SOP_DATA[fCol.id]:null;
      var trackList=getActiveTrackItems(fCol);
      tot=trackList.length;
      totStr=(tot<10?"0":"")+tot;
      var renderMarbleRow=function(){
        var list=trackList;
        var selIdx=clamp(divSelTile[fCol.id]||0,0,Math.max(0,list.length-1));
        divSelTile[fCol.id]=selIdx;
        var tiles=list.map(function(it,idx){
          var match=(isSopMode||curMatter==="all"||(it.tags&&it.tags.indexOf(curMatter)>=0));
          var subLine=it.sub||(it.reserved?(it.id==="process"?"Reserved placeholder":"Pending review"):"");
          return '<button type="button" class="div-mcard'+(match?"":" is-dimmed")+(it.reserved?" is-reserved":"")+'" data-div-tile="'+idx+'">'+
            '<span class="dmc-num">0'+(idx+1)+'</span>'+
            '<span class="dmc-ic" aria-hidden="true">'+ic(it.ic)+'</span>'+
            '<span class="dmc-txt"><b class="dmc-t">'+esc(it.name||it.short)+'</b>'+
            (subLine?'<small class="dmc-s">'+esc(subLine)+'</small>':'')+'</span>'+
            '<span class="dmc-go" aria-hidden="true">→</span>'+
          '</button>';
        }).join("");
        return '<div class="div-mrow-block is-top-dir is-vert-stack">'+
          '<div class="div-mrow is-vert-list" data-cnt="'+list.length+'" data-cls="'+fCol.id+'" role="group" aria-label="'+esc(fCol.title)+(isSopMode?' operating procedures':' services')+'">'+tiles+'</div>'+
        '</div>';
      };
      var groupedHtml=renderMarbleRow();
      var divModeBar=hasTools
        ?'<div class="div-mode-bar" role="navigation" aria-label="'+esc(fCol.shortLbl)+' view switcher">'+
            '<div class="dmb-seg" role="tablist">'+
              '<button type="button" role="tab" data-div-mode="overview" aria-selected="'+(curModeKey==="overview"?"true":"false")+'">Services</button>'+
              '<button type="button" role="tab" data-div-mode="tools" aria-selected="'+(curModeKey==="tools"?"true":"false")+'">Tools &amp; Capabilities</button>'+
              '<button type="button" role="tab" data-div-mode="sop" aria-selected="'+(curModeKey==="sop"?"true":"false")+'">Operating Procedures</button>'+
            '</div>'+
          '</div>'
        :'';
      var divBotLink=hasTools
        ?''
        :'<div class="div-bot-sop"><a class="dmb-sop" href="#partners" data-go="partners">Strategic Partners Map →</a></div>';
      var divEnsembleMap={
        df:{bg:"assets/df-lab-vertical.webp",pos:"100% 50%"},
        tscm:{bg:"assets/tscm-landing-vertical.webp",pos:"0% 50%"},
        express:{bg:"assets/sanctuary-nave-real.webp",pos:"64% 44%"}
      };
      var ens=divEnsembleMap[fCol.id]||divEnsembleMap.df;

      var landingStatue='<div class="ag-f-statue'+(fCol.statueCls?" "+fCol.statueCls:"")+'" data-cls="'+fCol.id+'" aria-hidden="true">'+
        '<span class="ag3-halo is-focus" aria-hidden="true"></span>'+
        '<div class="ag-f-ghost is-corner-mark">'+ic(fCol.ic)+'</div>'+
        buildStatueWireframeSvg(fCol.id)+
        '<img src="'+fCol.statue+'" alt="">'+
      '</div>';
      var tscmIntro=isCiv
        ?"Physical and electronic counter-surveillance across five core sectors — Vehicle, Residential, Corporate, Wiretap / Line Inspection, and Cyber &amp; Network — combining broadband RF spectrum baselining, NLJD, thermal, and optical inspection. Led in the field with Phillip Jones (REI counter-surveillance training; exact title and license numbers pending final launch publication)."
        :"Dedicated physical and electronic counter-surveillance across five core sectors — Vehicle, Residential, Corporate, Wiretap / Line Inspection, and Cyber &amp; Network — combining broadband RF spectrum analysis, NLJD, thermal imaging, optical lens checks, line testing, and local network screening. Field leadership includes Phillip Jones (REI training; exact Atlas title, license numbers &amp; entity disclosures pending final launch verification).";
      var divKickMap=curModeKey==="tools"
        ?{tscm:"Counter-Surveillance · Instrumentation & Methods",df:"Digital Forensics · Equipment & Hardware",express:"Express Legal · Partner Coordination"}
        :(isSopMode
          ?{tscm:DIV_SOP_DATA.tscm.kick,df:DIV_SOP_DATA.df.kick,express:"Express Legal · Partner Coordination"}
          :{tscm:"Counter-Surveillance · Core Division",df:"Digital Forensics · Core Division",express:"Express Legal · Partner Coordination"});
      var divTitleMap=curModeKey==="tools"
        ?{tscm:"TSCM · Tools & Capabilities",df:"Digital Forensics · Tools & Capabilities",express:fCol.title}
        :(isSopMode
          ?{tscm:DIV_SOP_DATA.tscm.title,df:DIV_SOP_DATA.df.title,express:fCol.title}
          :{tscm:"Technical Surveillance Countermeasures",df:"Digital Forensic Services",express:fCol.title});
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
      var ensembleLayer=(curModeKey==="tools")
        ?'<div class="div-ens-bg is-armory-host" id="divArmoryBgHost" data-cls="'+fCol.id+'"></div>'
        :'<div class="div-ens-bg'+(fCol.id==="express"?" is-express-bg":"")+'" aria-hidden="true">'+
          '<img class="div-ens-img" src="'+ens.bg+'" style="object-position:'+ens.pos+'" alt="" loading="eager" decoding="async">'+
          (fCol.id==="express"?'<img class="div-ens-hermes" src="'+fCol.statue+'" alt="">':'')+
          '<div class="div-ens-scrim"></div>'+
        '</div>';
      var toolsDescTxt=fCol.id==="tscm"
        ?"Illustrative counter-surveillance categories — hover any item or node to inspect. No instrument guarantees detection of every device."
        :"Unbranded acquisition, write-protection &amp; imaging gear — hover any item or node to inspect.";
      var topDirBand='<div class="div-top-band'+(curModeKey==="tools"?' is-tools-open':'')+'" data-cls="'+fCol.id+'" role="region" aria-label="'+esc(divTitleMap[fCol.id]||fCol.title)+' directory">'+
        '<div class="dtb-head-row">'+
          '<div class="dtb-title-grp">'+
            '<div class="dtb-kick-row">'+
              '<span class="dtb-div-ic is-'+fCol.id+'" aria-hidden="true">'+ic(fCol.ic)+'</span>'+
              '<span class="ag-tl-kick">'+esc(divKickMap[fCol.id]||fCol.partner)+'</span>'+
            '</div>'+
            '<h2 id="shTitle">'+esc(divTitleMap[fCol.id]||fCol.title)+'</h2>'+
          '</div>'+
          '<div class="dtb-right-grp">'+
            divModeBar+
            '<p class="dtb-desc">'+(curModeKey==="tools"?toolsDescTxt:(isSopMode?esc(isCiv?sopCfg.descCiv:sopCfg.descCounsel):(isTscmLanding?"Physical &amp; electronic counter-surveillance across five core sectors — led in the field with Phillip Jones (REI training; licenses pending final launch publication).":(isCiv?fCol.descCiv:fCol.descCounsel))))+'</p>'+
          '</div>'+
        '</div>'+
        (curModeKey==="tools"
          ?'<div class="div-tools-stage" id="divToolsMount" data-av-mode="'+fCol.id+'" data-av-sub="'+divDfToolsSub+'"></div>'
          :groupedHtml)+
        divBotLink+
      '</div>';
      var ensFootCue=(curModeKey==="tools")?""
        :'<div class="div-ens-foot">'+
          '<span class="def-cav">'+esc(divCavMap[fCol.id]||fCol.foot)+'</span>'+
          '<span class="def-scroll-hint" aria-hidden="true">Scroll to step through disciplines ↓</span>'+
        '</div>';
      var initActiveIdx=(typeof jumpToIdx==="number"&&jumpToIdx>=0)?jumpToIdx:-1;
      var landingSec='<section class="ag-thr-hero is-ensemble-landing is-split-'+(isTscmLanding?'right':'left')+(isTscmLanding?' is-tscm-landing':'')+(curModeKey==="tools"?' is-tools-view':'')+(isSopMode?' is-sop-view':'')+(initActiveIdx===-1?' is-in-view':'')+'" data-thread-idx="-1" data-cls="'+fCol.id+'" aria-label="'+esc(divTitleMap[fCol.id]||fCol.title)+' landing">'+
        ensembleLayer+topDirBand+ensFootCue+
      '</section>';

      var seqSecs=(curModeKey==="tools")?"":trackList.map(function(it,idx){
        var numStr=(idx<9?"0":"")+(idx+1);
        var match=(isSopMode||curMatter==="all"||(it.tags&&it.tags.indexOf(curMatter)>=0));
        var mtags=isSopMode?"":it.tags.map(function(t){return '<span class="sh-sl-pill">'+(t==="criminal"?"Criminal Case":"Civil &amp; Family")+'</span>'}).join("");
        var subFeatHtml=(!isSopMode&&it.subFeat)
          ?'<div class="sh-sub-feat">'+ic(it.subFeat.ic)+'<div><b>'+esc(it.subFeat.title)+'</b><small>'+esc(isCiv?it.subFeat.civ:it.subFeat.c)+'</small></div></div>'
          :"";
        var chipsHtml=(!isSopMode&&it.chips)
          ?'<div class="sh-media-chips" aria-label="Supported platforms and drive formats">'+it.chips.map(function(ch){return '<span>'+esc(ch)+'</span>'}).join("")+'</div>'
          :"";
        /* Lock every service & SOP detail panel in ONE fixed top-anchored slot on its division's matching side (DF/Express top-left beside left bubble rail; TSCM top-right beside right bubble rail) */
        var paneLeft=isDivPaneLeft(fCol.id);
        var hasRichBg=!!(SVC_SCENE_BG[it.id]&&SVC_SCENE_BG[it.id].rich);
        var headTag=(fCol.id==="tscm"?"TSCM":fCol.shortLbl)+(isSopMode?" · Operating Procedures":(it.reserved?(it.id==="process"?" · Reserved":" · Placeholder"):""));
        var initPhaseLbl=isSopMode
          ?((it.pillars[clamp(activeSopPillarById[it.id]||0,0,Math.max(0,it.pillars.length-1))]||it.pillars[0]||{}).title||"")
          :(SVC_TAB_LABELS[activeTabBySvc[it.id]||"overview"]||"Capabilities");
        var initCurTab=activeTabBySvc[it.id]||"overview";
        var objAttrH=(fCol.id==="tscm")?' data-obj="tscm"':"";
        var panelActsHtml=isSopMode
          ?('<div class="dtb-top-acts is-bottom-corner">'+
              '<button type="button" class="sh-marble-btn is-tab-cta" data-go="retain"'+objAttrH+' data-intake-ctx="'+esc(it.name)+' · Protocol Inquiry">Inquire About This Process →</button>'+
              '<button type="button" class="ssv-text-lnk" data-open-svc-sample="'+esc(it.id)+'" data-sample-cls="'+esc(fCol.id)+'" data-sample-wide="1">Sample Work Product</button>'+
            '</div>')
          :('<div class="dtb-top-acts is-bottom-corner">'+
              '<span data-tab-foot-slot="1">'+buildTabFootAction(fCol,it,initCurTab)+'</span>'+
              '<button type="button" class="ssv-text-lnk" data-open-svc-sample="'+esc(it.id)+'" data-sample-cls="'+esc(fCol.id)+'" data-sample-wide="0">Sample Work Product</button>'+
            '</div>');
        var inlineModeStrip=isSopMode
          ?('<div class="div-mode-bar has-top-acts" data-svc-mode-bar="1">'+
              '<div class="sh-sl-meta"><span>'+esc(it.partner)+'</span>'+mtags+'</div>'+
            '</div>')
          :('<div class="div-mode-bar has-top-acts" data-svc-mode-bar="1">'+
              '<div class="dmb-seg" role="tablist" aria-label="Details for '+esc(it.name)+'">'+
                '<button type="button" class="sh-ptab" role="tab" data-ptab="overview" aria-selected="'+(initCurTab==="overview"?"true":"false")+'">Capabilities</button>'+
                '<button type="button" class="sh-ptab" role="tab" data-ptab="process" aria-selected="'+(initCurTab==="process"?"true":"false")+'">Procedure</button>'+
                '<button type="button" class="sh-ptab" role="tab" data-ptab="product" aria-selected="'+(initCurTab==="product"?"true":"false")+'">Results</button>'+
              '</div>'+
            '</div>');
        var headHtml='<header class="ag-sc-head is-in-panel dtb-head-row is-unified-twin">'+
          '<div class="dtb-title-grp">'+
            '<div class="dtb-kick-row">'+
              '<span class="dtb-div-ic is-'+fCol.id+'" aria-hidden="true">'+ic(it.ic||fCol.ic)+'</span>'+
              '<span class="ag-tl-kick">'+numStr+' / '+totStr+' · '+esc(headTag)+'</span>'+
            '</div>'+
            '<h3><span>'+esc(it.name)+'</span>'+(initPhaseLbl?'<em class="svc-phase-tag" data-title-phase="1"> · '+esc(initPhaseLbl)+'</em>':'')+'</h3>'+
          '</div>'+
          '<div class="dtb-right-grp">'+
            inlineModeStrip+
            '<p class="dtb-desc ag-sc-lead">'+(isCiv?it.leadCiv:it.leadC)+'</p>'+
          '</div>'+
        '</header>';
        var ghostCol='<div class="ag-sc-visual is-open-subject'+(hasRichBg?' has-rich-bg':'')+'" aria-hidden="true"></div>';
        var panelCol=isSopMode
          ?buildSopPanelHtml(fCol,it,isCiv,idx,headHtml,panelActsHtml)
          :buildServicePanelTabsHtml(fCol,it,isCiv,idx,headHtml,chipsHtml,panelActsHtml,(!isSopMode&&it.subFeat)?it.subFeat:null);
        return '<article class="ag-thr-scene is-unified-detail '+(paneLeft?'is-pane-left is-top-left-locked':'is-pane-right is-top-right-locked')+' is-top-anchored'+(initActiveIdx===idx?' is-in-view':'')+(hasRichBg?' has-rich-bg':'')+(isSopMode?' is-sop-scene':'')+(match?'':' is-dimmed')+(it.reserved?' is-reserved':'')+'" data-thread-idx="'+idx+'" data-thread-svc="'+it.id+'" aria-label="'+esc(it.name)+'">'+
            '<div class="ag-sc-grid">'+(paneLeft?(panelCol+ghostCol):(ghostCol+panelCol))+'</div>'+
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
        '<div class="ag-thr-track" id="agThreadStage" data-cls="'+fCol.id+'" style="--thr-p:0">'+landingSec+seqSecs+'</div>';
    }

    var retLbl=fColRef?("Back to "+(fColRef.id==="tscm"?"TSCM":fColRef.shortLbl)+" Landing"):"Back to Division Landing";
    var sideRailMarkup=focusedClass?buildDivSideRailHtml(fColRef,(divViewMode[focusedClass]==="tools")):"";
    var hudMarkup=
      '<div class="ag-hud-sticky">'+
        '<div class="rot-back-vig" aria-hidden="true"></div>'+
        '<button type="button" class="rot-back-cue is-single" id="rotBackCue" data-sh-back-rotunda aria-label="Back to Divisions">'+
          '<i aria-hidden="true">←</i><span>Divisions</span>'+
        '</button>'+
        '<canvas id="atlasHoloFx" class="atlas-holo-fx" aria-hidden="true"></canvas>'+
        '<aside id="svcSampleOv" class="svc-sample-ov" role="dialog" aria-modal="false" aria-labelledby="ssvTitle" data-side="right" data-cls="df" data-wide="0" hidden>'+
          '<div class="ssv-bar">'+
            '<span class="ssv-sub" id="ssvSub">SYNTHETIC SAMPLE · REDACTED FORMAT</span>'+
            '<h4 class="ssv-title" id="ssvTitle">Sample Work Product</h4>'+
            '<button type="button" class="ssv-close" data-close-svc-sample aria-label="Close sample work product">×</button>'+
          '</div>'+
          '<div class="ssv-sheet" id="ssvSheet" tabindex="0" aria-label="Sample work product pages"></div>'+
          '<div class="ssv-controls">'+
            '<div class="ssv-nav-row">'+
              '<button type="button" class="ssv-nav-btn is-doc" id="ssvDocPrev" data-ssv-nav="doc-prev" aria-label="Previous document in packet" title="Previous document">«</button>'+
              '<button type="button" class="ssv-nav-btn" id="ssvPgPrev" data-ssv-nav="pg-prev" aria-label="Previous page" title="Previous page">‹</button>'+
              '<span class="ssv-nav-pos" id="ssvNavPos" aria-live="polite">Pg <b>1</b><i>/</i>3 <i>·</i> Doc <b>1</b><i>/</i>2</span>'+
              '<button type="button" class="ssv-nav-btn" id="ssvPgNext" data-ssv-nav="pg-next" aria-label="Next page" title="Next page">›</button>'+
              '<button type="button" class="ssv-nav-btn is-doc" id="ssvDocNext" data-ssv-nav="doc-next" aria-label="Next document in packet" title="Next document">»</button>'+
            '</div>'+
            '<div class="ssv-foot">'+
              '<span>Illustrative synthetic format · Zero client data · Tool outputs are observations</span>'+
              '<button type="button" data-close-svc-sample>Close Preview</button>'+
            '</div>'+
          '</div>'+
        '</aside>'+
        sideRailMarkup+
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
    var dtMount=$("#divToolsMount",host);
    if(dtMount&&typeof window.__mountAtlasArmoryVault==="function"){
      window.__mountAtlasArmoryVault(dtMount,dtMount.getAttribute("data-av-mode")||"df",divDfToolsSub,function(sub){divDfToolsSub=sub});
    }
    syncRotBackCueLabel();
    renderDockBubbles();
    var _skipBeam=!!window.__suppressHubBeamOnce;
    window.__suppressHubBeamOnce=false;
    wireStatuePreloaders(host,!_skipBeam&&!!focusedClass&&!(typeof jumpToIdx==="number"&&jumpToIdx>=0));
    if(focusedClass&&typeof window.__prewarmArmoryBg==="function")window.__prewarmArmoryBg(focusedClass);
    if(typeof window.__syncDivEdgePortal==="function")window.__syncDivEdgePortal();
    if(focusedClass&&typeof jumpToIdx==="number"&&jumpToIdx>=0){
      activeThreadIdx=jumpToIdx;
      if(instantJump){
        var tgtImm=sEl&&sEl.querySelector('[data-thread-idx="'+jumpToIdx+'"]');
        if(sEl)sEl.scrollTop=tgtImm?Math.max(0,tgtImm.offsetTop):0;
        if(!divPan.on)scrollToThreadIdx(jumpToIdx,true);
      }else{
        requestAnimationFrame(function(){scrollToThreadIdx(jumpToIdx,false)});
      }
    }else if(focusedClass){
      activeThreadIdx=-1;
      if(sEl)sEl.scrollTop=0;
      if(!instantJump)requestAnimationFrame(syncThreadScroll);
      if(!isToolsFocused&&!divPan.on&&!pageGlide.on)requestAnimationFrame(function(){pulseHoloFx(focusedClass,1,820)});
    }
    if(desk()&&Math.abs(A.c.v-10)<1.0)render();
    if(typeof syncDockLocNodes==="function")syncDockLocNodes();
    if(typeof window.__syncEdgeQuads==="function")window.__syncEdgeQuads(Math.round(A.c.v),A.asc.v>.5);
  }

  function swapFocusedService(svcId){
    if(!focusedClass)return;
    var fItems=getActiveTrackItems(getCol(focusedClass));
    var idx=-1;
    fItems.forEach(function(x,i){if(x.id===svcId)idx=i});
    if(idx<0)return;
    scrollToThreadIdx(idx,false);
  }

  /* Pause panel auto-cycling while pointer rests over or focus sits inside an active service/SOP info panel */
  var sSvcHoverHost=$("#sServices");
  if(sSvcHoverHost){
    sSvcHoverHost.addEventListener("pointerover",function(e){
      if(e.target&&e.target.closest&&e.target.closest(".ag-sc-panel")&&!panelCycleHovered){
        panelCycleHovered=true;
        stopPanelAutoCycle();
      }
    });
    sSvcHoverHost.addEventListener("pointerout",function(e){
      var pn=e.target&&e.target.closest&&e.target.closest(".ag-sc-panel");
      if(pn&&(!e.relatedTarget||!pn.contains(e.relatedTarget))&&panelCycleHovered){
        panelCycleHovered=false;
        restartPanelAutoCycle(false);
      }
    });
    sSvcHoverHost.addEventListener("focusin",function(e){
      if(e.target&&e.target.closest&&e.target.closest(".ag-sc-panel")){
        panelCycleHovered=true;
        stopPanelAutoCycle();
      }
    });
    sSvcHoverHost.addEventListener("focusout",function(e){
      var pn=e.target&&e.target.closest&&e.target.closest(".ag-sc-panel");
      if(pn&&(!e.relatedTarget||!pn.contains(e.relatedTarget))){
        panelCycleHovered=false;
        restartPanelAutoCycle(false);
      }
    });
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
      if(!desk())return;
      if(e.target&&e.target.closest&&e.target.closest("#svcSampleOv")){e.stopPropagation();return}
      if(Date.now()<divLoopExitCooldown){e.preventDefault();e.stopPropagation();return}
      if(!focusedClass||Math.round(A.c.v)!==10)return;
      if(divViewMode[focusedClass]==="tools"){e.preventDefault();e.stopPropagation();return}
      var innerScroll=e.target&&e.target.closest&&e.target.closest(".sh-panel:not([hidden]),.md-unravel.is-open");
      if(innerScroll&&innerScroll.scrollHeight>innerScroll.clientHeight+6){
        var atTop=innerScroll.scrollTop<=1;
        var atBot=innerScroll.scrollTop+innerScroll.clientHeight>=innerScroll.scrollHeight-2;
        if((e.deltaY<0&&!atTop)||(e.deltaY>0&&!atBot))return;
      }
      e.preventDefault();
      e.stopPropagation();
      var dyW=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?H:1);
      feedThrWheel(dyW);
    },{passive:false});
    sSvcScrollEl.addEventListener("touchstart",function(e){
      svcTouchY=(e.touches&&e.touches[0])?e.touches[0].clientY:null;
    },{passive:true});
    sSvcScrollEl.addEventListener("touchmove",function(e){
      if(svcTouchY===null||!focusedClass||divViewMode[focusedClass]==="tools"||!e.touches||!e.touches[0])return;
      var ny=e.touches[0].clientY,dy=svcTouchY-ny;
      svcTouchY=ny;
      feedThrWheel(dy*1.4);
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
  function buildDockLocSpec(){
    /* v47: Zero non-primary floating node buttons above #dock — keep the bottom strictly ← Back | Location | Forward → */
    return null;
  }
  function _retiredBuildDockLocSpec(k,up,isAbout,whyChild){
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
              {id:"needs",lbl:"Matter Needs",ic:"doc",tone:briefState.track==="retained"?"tscm":"df",active:true,attrs:'aria-disabled="true"'}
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
            {id:"criminal",lbl:"Criminal Case",ic:"pillars",tone:"df",active:jsL==="right"||briefState.matter==="criminal",attrs:'data-dpn-matter="criminal"'}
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
    var fc=SH_COLS.find(function(x){return x.id===focusedClass});
    var items=getActiveTrackItems(fc);
    if(fc&&activeThreadIdx>=0&&items[activeThreadIdx])return items[activeThreadIdx].name;
    var vm=divViewMode[focusedClass]||"overview";
    if(vm==="sop")return focusedClass==="df"?"Digital Forensics · SOP":"TSCM · SOP";
    if(vm==="tools")return focusedClass==="df"?"Digital Forensics · Armory":"TSCM · Armory";
    return focusedClass==="df"?"Digital Forensic Services":(focusedClass==="tscm"?"TSCM":"Express Legal Services");
  }
  window.__getServicesDockLabel=getServicesDockLabel;
  window.__getServicesDockState=function(){
    if(!focusedClass)return null;
    var fc=SH_COLS.find(function(x){return x.id===focusedClass});
    var items=getActiveTrackItems(fc);
    return {
      cls:focusedClass,
      idx:activeThreadIdx,
      count:items.length,
      view:divViewMode[focusedClass]||"overview",
      label:getServicesDockLabel()
    };
  };
  function itemsForDivMode(dc,mode){
    var c=getCol(dc);
    if(!c)return [];
    if(mode==="sop"&&DIV_SOP_DATA[dc])return DIV_SOP_DATA[dc].items||[];
    return c.items||[];
  }
  function divShortTitle(dc){
    if(dc==="df")return "Digital Forensics";
    if(dc==="tscm")return "TSCM";
    var c=getCol(dc);
    return c?(c.shortLbl||c.title):"Divisions";
  }
  function openOrganicDivStep(dc,mode,targetIdx,dirHint){
    if(divPan.on||agoraWalk.on||pageGlide.on)return;
    var hashMap={df:"#services/digital-forensics",tscm:"#services/tscm-hub",express:"#services/express"};
    if(!dc){
      exitDivisionToDivisions(false);
      if(typeof window.__syncDockStepButtons==="function")window.__syncDockStepButtons();
      return;
    }
    var m=(mode==="sop"||mode==="tools")?mode:"overview";
    var list=itemsForDivMode(dc,m);
    var ti=clamp(typeof targetIdx==="number"?targetIdx:-1,-1,list.length-1);
    var tHash=(hashMap[dc]||"#services")+(m==="sop"?"/sop":(m==="tools"?"/tools":""));
    if(focusedClass===dc){
      if((divViewMode[dc]||"overview")!==m){
        divViewMode[dc]=m;
        activeThreadIdx=ti;
        activeSvc=ti>=0&&list[ti]?list[ti].id:(m==="overview"?"landing":m);
        syncSceneBackdrop(null,null,false,-1);
        var sSame=$("#sServices");if(sSame)sSame.scrollTop=0;
        if(typeof pushRouteHash==="function")pushRouteHash(tHash);
        renderServicesHub(ti,true);
        if(typeof window.__syncDockStepButtons==="function")window.__syncDockStepButtons();
        return;
      }
      scrollToThreadIdx(ti,false);
      if(typeof window.__syncDockStepButtons==="function")window.__syncDockStepButtons();
      return;
    }
    var prevDc=focusedClass;
    navStepDir=dirHint||1;
    if(typeof pushRouteHash==="function")pushRouteHash(tHash);
    var tSvcId=(ti>=0&&list[ti])?list[ti].id:null;
    runDivPanTransition(prevDc,dc,function(panning){
      divViewMode[dc]=m;
      focusedClass=dc;
      activeThreadIdx=ti;
      activeSvc=tSvcId||(m==="overview"?"landing":m);
      var sEl=$("#sServices");if(sEl)sEl.scrollTop=0;
      renderServicesHub(ti,panning||ti>=0);
      if(typeof window.__syncDockStepButtons==="function")window.__syncDockStepButtons();
    },tSvcId?{targetIdx:ti,targetSvcId:tSvcId}:undefined);
    if(typeof updateNav==="function")updateNav(10,false);
  }
  window.__getServicesStepNav=function(){
    /* Organic linear walkthrough: Divisions -> DF landing -> DF 01..N -> TSCM landing -> TSCM 01..N -> Why Atlas.
       Inside Operating Procedures: steps through each SOP bubble, then returns to that division's main Services landing. */
    if(!focusedClass){
      return {
        prev:null,
        next:{label:"Digital Forensics",run:function(){openOrganicDivStep("df","overview",-1,1)}}
      };
    }
    var dc=focusedClass;
    var mode=divViewMode[dc]||"overview";
    var dLbl=divShortTitle(dc);
    if(mode==="tools"){
      var backMain={label:dLbl,run:function(){openOrganicDivStep(dc,"overview",-1,1)}};
      return {prev:backMain,next:backMain};
    }
    var items=itemsForDivMode(dc,mode);
    var curIdx=(thrGlideRaf&&thrCam.base===null)?clamp(Math.round(thrCam.to),-1,items.length-1):activeThreadIdx;
    var nextAct=null,prevAct=null;
    if(curIdx<items.length-1){
      var ni=curIdx+1,nIt=items[ni];
      nextAct={label:nIt.short||nIt.name,run:function(){openOrganicDivStep(dc,mode,ni,1)}};
    }else if(mode==="sop"){
      nextAct={label:dLbl,run:function(){openOrganicDivStep(dc,"overview",-1,1)}};
    }else if(dc==="df"){
      nextAct={label:"TSCM",run:function(){openOrganicDivStep("tscm","overview",-1,1)}};
    }
    if(curIdx>0){
      var pi=curIdx-1,pIt=items[pi];
      prevAct={label:pIt.short||pIt.name,run:function(){openOrganicDivStep(dc,mode,pi,-1)}};
    }else if(curIdx===0){
      var topLbl=(mode==="sop")?(dc==="df"?"DF · SOP":"TSCM · SOP"):dLbl;
      prevAct={label:topLbl,run:function(){openOrganicDivStep(dc,mode,-1,-1)}};
    }else if(mode==="sop"){
      prevAct={label:dLbl,run:function(){openOrganicDivStep(dc,"overview",-1,-1)}};
    }else if(dc==="tscm"){
      var dfList=itemsForDivMode("df","overview");
      var dfLast=dfList.length-1;
      prevAct={label:(dfLast>=0?(dfList[dfLast].short||dfList[dfLast].name):"Digital Forensics"),run:function(){openOrganicDivStep("df","overview",Math.max(-1,dfLast),-1)}};
    }else{
      prevAct={label:"Divisions",run:function(){openOrganicDivStep(null,"overview",-1,-1)}};
    }
    return {prev:prevAct,next:nextAct};
  };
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

  /* ── v47m · Real-Time 3D Z-Sorted Gyroscopic Carrara Marble Armillary Core inside Atlas's static grip ── */
  (function initAtlasGyroPhysics(){
    var cv=$("#atlasGyroCv");
    if(!cv)return;
    var ctx=cv.getContext("2d");
    if(!ctx)return;
    var Wc=520,Hc=520,CX=260,CY=260,BASE_R=218;
    var maskCv=doc.createElement("canvas");maskCv.width=Wc;maskCv.height=Hc;
    var maskCtx=maskCv.getContext("2d");
    var marbleTex=new Image();
    marbleTex.decoding="async";
    var stoneCanvas=doc.createElement("canvas");stoneCanvas.width=256;stoneCanvas.height=256;
    var marblePat=null,grainPat=null;
    function buildWeatheredStonePats(img){
      try{
        var octx=stoneCanvas.getContext("2d");
        octx.clearRect(0,0,256,256);
        if(img){
          octx.filter="grayscale(1) contrast(1.92) brightness(0.96)";
          octx.drawImage(img,0,0,256,256);
          octx.filter="none";
        }else{
          octx.fillStyle="#c8cacd";octx.fillRect(0,0,256,256);
        }
        /* Deterministic weathered limestone blotches, diagonal mineral fissures & fine carved tooth matching atlas-cut.png */
        var sd=48271;
        function rnd(){sd=(sd*16807)%2147483647;return (sd-1)/2147483646}
        for(var b=0;b<54;b++){
          var bx=rnd()*256,by=rnd()*256,br=10+rnd()*36,dk=rnd()>0.40;
          var gr=octx.createRadialGradient(bx,by,1,bx,by,br);
          gr.addColorStop(0,dk?("rgba(34,36,40,"+(0.10+rnd()*0.18).toFixed(2)+")"):("rgba(246,247,249,"+(0.09+rnd()*0.14).toFixed(2)+")"));
          gr.addColorStop(1,"rgba(128,128,128,0)");
          octx.fillStyle=gr;octx.beginPath();octx.arc(bx,by,br,0,Math.PI*2);octx.fill();
        }
        for(var v=0;v<18;v++){
          var vx=rnd()*256,vy=rnd()*256;
          octx.strokeStyle="rgba(26,28,32,"+(0.14+rnd()*0.20).toFixed(2)+")";
          octx.lineWidth=0.6+rnd()*1.6;
          octx.beginPath();octx.moveTo(vx,vy);
          for(var s=0;s<6;s++){vx+=14+rnd()*26;vy+=(rnd()-0.44)*24;octx.lineTo(vx,vy)}
          octx.stroke();
        }
        for(var p=0;p<2400;p++){
          var px=rnd()*256,py=rnd()*256,al=(0.06+rnd()*0.14).toFixed(2);
          octx.fillStyle=(p%3===0)?"rgba(248,249,250,"+al+")":"rgba(20,22,25,"+al+")";
          octx.fillRect(px,py,1+(p%2)*0.7,1);
        }
        marblePat=ctx.createPattern(stoneCanvas,"repeat");
        grainPat=marblePat;
      }catch(e){}
    }
    buildWeatheredStonePats(null);
    marbleTex.onload=function(){buildWeatheredStonePats(marbleTex);drawGyro()};
    marbleTex.src="assets/marble-carrara-white.webp";
    /* Upper-right museum spotlight + deep chiaroscuro tuned straight to original carved atlas-cut.png */
    var L1=[0.42,-0.76,0.49],L2=[-0.38,-0.20,0.90];
    /* Authentic upper-left -> lower-right celestial polar axis matching original carved Atlas sculpture (~39 deg) */
    function mMul(a,b){
      return [
        a[0]*b[0]+a[1]*b[3]+a[2]*b[6], a[0]*b[1]+a[1]*b[4]+a[2]*b[7], a[0]*b[2]+a[1]*b[5]+a[2]*b[8],
        a[3]*b[0]+a[4]*b[3]+a[5]*b[6], a[3]*b[1]+a[4]*b[4]+a[5]*b[7], a[3]*b[2]+a[4]*b[5]+a[5]*b[8],
        a[6]*b[0]+a[7]*b[3]+a[8]*b[6], a[6]*b[1]+a[7]*b[4]+a[8]*b[7], a[6]*b[2]+a[7]*b[5]+a[8]*b[8]
      ];
    }
    function mRotX(t){var c=Math.cos(t),s=Math.sin(t);return [1,0,0, 0,c,-s, 0,s,c]}
    function mRotY(t){var c=Math.cos(t),s=Math.sin(t);return [c,0,s, 0,1,0, -s,0,c]}
    function mRotZ(t){var c=Math.cos(t),s=Math.sin(t);return [c,-s,0, s,c,0, 0,0,1]}
    var M_AXIS_BASE=mMul(mRotY(0.14),mMul(mRotX(0.19),mRotZ(-0.68)));
    /* Outermost internal colure ring stays 100% STATIC and passes mathematically through both polar pivot bosses */
    var M_STATIC_OUTER=mMul(M_AXIS_BASE,mRotY(0.54));
    var M_STATIC_CROSS=mMul(M_AXIS_BASE,mRotY(0.54+Math.PI*0.5));
    function tPt(m,p){return [m[0]*p[0]+m[1]*p[1]+m[2]*p[2], m[3]*p[0]+m[4]*p[1]+m[5]*p[2], m[6]*p[0]+m[7]*p[1]+m[8]*p[2]]}
    function proj(p){
      var f=1380/(1380-p[2]*BASE_R);
      return [CX+p[0]*BASE_R*f, CY+p[1]*BASE_R*f, p[2], f];
    }
    function shadeMarble(n,pos,vein,kind){
      var d1=Math.max(0,n[0]*L1[0]+n[1]*L1[1]+n[2]*L1[2]);
      var d2=Math.max(0,n[0]*L2[0]+n[1]*L2[1]+n[2]*L2[2]);
      /* True dramatic sculptural depth: deep recessed rear hemisphere + shadow cast beneath the static outer horizontal horizon beam & Atlas's lower-left arm */
      var backOcc=clamp(0.32+0.78*((pos[2]+0.90)/1.80),0.26,1.12);
      var botOcc=1-0.36*clamp((pos[1]-0.08)/0.82,0,1);
      var leftArmOcc=1-0.32*clamp((-pos[0]-0.05)/0.85,0,1)*clamp((pos[1]+0.12)/0.95,0,1);
      var horizonCast=Math.exp(-Math.pow((pos[1]-0.06+pos[0]*0.06)/0.16,2))*(pos[2]<0.55?0.42:0.14);
      var topArch=Math.exp(-Math.pow((pos[1]+0.78)/0.14,2))*(pos[2]<0.08?0.28:0.06);
      var occ=backOcc*botOcc*leftArmOcc*(1-horizonCast)*(1-topArch);
      var base=(kind==="inner"?0.15:(kind==="rim"?0.32:0.23));
      var spec=Math.pow(Math.max(0,n[0]*0.26+n[1]*(-0.56)+n[2]*0.79),10)*0.28;
      var v=(base+d1*0.92+d2*0.18+spec)*occ-vein*0.115;
      var g=clamp(Math.round(v*262),26,246);
      var hi=clamp(g+48,68,254);
      var lo=clamp(g-62,10,168);
      return {
        fill:"rgb("+g+","+g+","+clamp(g+1,26,246)+")",
        hi:"rgba("+hi+","+hi+","+clamp(hi+1,68,254)+",0.86)",
        lo:"rgba("+lo+","+lo+","+clamp(lo+1,10,168)+",0.88)"
      };
    }
    function pushRing(list,M,rOut,rIn,halfW,segs,style,zOff){
      var zo=zOff||0;
      for(var i=0;i<segs;i++){
        var a0=(i/segs)*Math.PI*2,a1=((i+1)/segs)*Math.PI*2,am=(a0+a1)*0.5;
        var c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1),cm=Math.cos(am),sm=Math.sin(am);
        var vein=0.5+0.5*Math.sin(am*5.0+rOut*13)*Math.cos(am*9.0-rIn*11);
        var zf=zo+halfW,zb=zo-halfW;
        var po0f=tPt(M,[c0*rOut,s0*rOut,zf]),po1f=tPt(M,[c1*rOut,s1*rOut,zf]);
        var pi0f=tPt(M,[c0*rIn,s0*rIn,zf]),pi1f=tPt(M,[c1*rIn,s1*rIn,zf]);
        var po0b=tPt(M,[c0*rOut,s0*rOut,zb]),po1b=tPt(M,[c1*rOut,s1*rOut,zb]);
        var pi0b=tPt(M,[c0*rIn,s0*rIn,zb]),pi1b=tPt(M,[c1*rIn,s1*rIn,zb]);
        var nf=tPt(M,[0,0,1]),nb=tPt(M,[0,0,-1]),no=tPt(M,[cm,sm,0]),ni=tPt(M,[-cm,-sm,0]);
        var faces=[
          [po0f,po1f,pi1f,pi0f,nf,"rim",false],
          [po1b,po0b,pi0b,pi1b,nb,"rim",false],
          [po0b,po1b,po1f,po0f,no,"outer",style==="ecliptic"||style==="ticks"],
          [pi0f,pi1f,pi1b,pi0b,ni,"inner",false]
        ];
        for(var k=0;k<4;k++){
          var fc=faces[k],n=fc[4];
          if(n[2]<-0.04)continue;
          var p0=proj(fc[0]),p1=proj(fc[1]),p2=proj(fc[2]),p3=proj(fc[3]);
          var mx=(fc[0][0]+fc[1][0]+fc[2][0]+fc[3][0])*0.25;
          var my=(fc[0][1]+fc[1][1]+fc[2][1]+fc[3][1])*0.25;
          var mz=(fc[0][2]+fc[1][2]+fc[2][2]+fc[3][2])*0.25;
          var sh=shadeMarble(n,[mx,my,mz],vein,fc[5]);
          var mark=0;
          if(fc[6]){
            if(style==="ecliptic"){
              if(i%8===4)mark=3;
              else if(i%8===0)mark=2;
              else if(i%2===0)mark=1;
            }else{
              if(i%12===0)mark=2;
              else if(i%4===0)mark=1;
            }
          }
          list.push({k:0,z:mz,pts:[p0,p1,p2,p3],col:sh.fill,hi:sh.hi,lo:sh.lo,kind:fc[5],groove:(style==="ecliptic"||style==="ticks")&&fc[5]==="outer",mark:mark,gid:Math.floor(i/8)%12,visSide:n[2]});
        }
      }
    }
    /* Solid cylindrical rod transformed directly by its parent ring matrix M so BOTH ends remain mathematically anchored */
    function pushRodSeg(list,M,yStart,yEnd,segs,wPx){
      for(var i=0;i<segs;i++){
        var y0=yStart+(i/segs)*(yEnd-yStart),y1=yStart+((i+1)/segs)*(yEnd-yStart),ym=(y0+y1)*0.5;
        var a=tPt(M,[0,y0,0]),b=tPt(M,[0,y1,0]);
        var pa=proj(a),pb=proj(b),mz=(a[2]+b[2])*0.5;
        var backOcc=clamp(0.60+0.44*((mz+0.9)/1.8),0.52,1.04);
        var lum=clamp(Math.round((0.76-0.18*clamp(ym,0,1))*backOcc*236),64,232);
        var shL=clamp(lum-58,22,172);
        list.push({k:1,z:mz,ax:pa[0],ay:pa[1],bx:pb[0],by:pb[1],w:wPx*pa[3],col:"rgb("+lum+","+lum+","+(lum+1)+")",shCol:"rgb("+shL+","+shL+","+(shL+1)+")"});
      }
    }
    function pushFerrule(list,M,yPos,rPx,zBias){
      var c3=tPt(M,[0,yPos,0]),p=proj(c3);
      var backOcc=clamp(0.60+0.44*((c3[2]+0.9)/1.8),0.52,1.04);
      var lum=clamp(Math.round(202*backOcc),64,224);
      list.push({k:3,z:c3[2]+(zBias||0.008),x:p[0],y:p[1],r:rPx*p[3],col:"rgb("+lum+","+lum+","+(lum+1)+")",dk:"rgb("+clamp(lum-64,14,132)+","+clamp(lum-64,14,132)+","+clamp(lum-63,14,133)+")"});
    }
    function drawCenterOrb(M){
      var rPx=0.198*BASE_R;
      ctx.save();
      ctx.beginPath();ctx.arc(CX,CY,rPx,0,Math.PI*2);ctx.clip();
      var g=ctx.createRadialGradient(CX+rPx*0.32,CY-rPx*0.34,rPx*0.04,CX-rPx*0.18,CY+rPx*0.24,rPx*1.16);
      g.addColorStop(0,"#ECEEEF");
      g.addColorStop(0.28,"#BFC2C6");
      g.addColorStop(0.58,"#71757B");
      g.addColorStop(0.84,"#3B3E43");
      g.addColorStop(1,"#202226");
      ctx.fillStyle=g;
      ctx.fillRect(CX-rPx-2,CY-rPx-2,rPx*2+4,rPx*2+4);
      if(grainPat){
        ctx.save();
        ctx.translate(Math.round(st.globe*38),0);
        ctx.globalCompositeOperation="multiply";
        ctx.globalAlpha=0.52;
        ctx.fillStyle=grainPat;
        ctx.fillRect(CX-rPx-90,CY-rPx-2,rPx*2+180,rPx*2+4);
        ctx.restore();
      }
      /* Subtle upper-horizon cast shadow across globe matching atlas-cut.png */
      var hg=ctx.createLinearGradient(CX,CY-rPx,CX,CY+rPx);
      hg.addColorStop(0,"rgba(14,16,18,.12)");
      hg.addColorStop(0.46,"rgba(14,16,18,.34)");
      hg.addColorStop(0.70,"rgba(14,16,18,.10)");
      hg.addColorStop(1,"rgba(14,16,18,.42)");
      ctx.fillStyle=hg;
      ctx.fillRect(CX-rPx-2,CY-rPx-2,rPx*2+4,rPx*2+4);
      /* Faint weathered carved latitude/longitude lines matching original monochrome marble globe */
      ctx.strokeStyle="rgba(26,28,31,.20)";
      ctx.lineWidth=0.95;
      for(var mi=0;mi<6;mi++){
        var phi=(mi/6)*Math.PI;
        ctx.beginPath();var open=false;
        for(var s=0;s<=32;s++){
          var th=(s/32)*Math.PI*2;
          var q=tPt(M,[Math.sin(th)*Math.cos(phi)*0.199,Math.cos(th)*0.199,Math.sin(th)*Math.sin(phi)*0.199]);
          if(q[2]>=0){var pq=proj(q);if(!open){ctx.moveTo(pq[0],pq[1]);open=true}else{ctx.lineTo(pq[0],pq[1])}}
          else{open=false}
        }
        ctx.stroke();
      }
      var lats=[-0.44,0,0.44];
      for(var li=0;li<lats.length;li++){
        var la=lats[li],cyL=Math.sin(la)*0.199,crL=Math.cos(la)*0.199;
        ctx.beginPath();var op2=false;
        for(var s2=0;s2<=36;s2++){
          var ph2=(s2/36)*Math.PI*2;
          var q2=tPt(M,[Math.cos(ph2)*crL,cyL,Math.sin(ph2)*crL]);
          if(q2[2]>=0){var pq2=proj(q2);if(!op2){ctx.moveTo(pq2[0],pq2[1]);op2=true}else{ctx.lineTo(pq2[0],pq2[1])}}
          else{op2=false}
        }
        ctx.stroke();
      }
      /* Subtle contact shadow sockets where the polar axis rod enters the globe */
      var pN=tPt(M,[0,-0.195,0]),pS=tPt(M,[0,0.195,0]);
      [pN,pS].forEach(function(pp){
        if(pp[2]>-0.08){
          var sp=proj(pp);
          ctx.fillStyle="rgba(18,20,22,.56)";
          ctx.beginPath();ctx.arc(sp[0],sp[1],3.8,0,Math.PI*2);ctx.fill();
        }
      });
      ctx.restore();
      ctx.strokeStyle="rgba(16,18,20,.56)";
      ctx.lineWidth=1.1;
      ctx.beginPath();ctx.arc(CX,CY,rPx,0,Math.PI*2);ctx.stroke();
    }
    /* Heavy carved-marble initial rest pose echoing atlas-cut.png: wide ecliptic diagonal lower-left -> upper-right */
    var BASE_ANGLE=0.22;
    var st={angle:BASE_ANGLE,va:0,globe:0,vg:0,mx:0,my:0,phase:0,manual:false};
    var gRaf=0,lastNow=0;
    function drawGyro(){
      ctx.clearRect(0,0,Wc,Hc);
      var drawList=[];
      /* 1 · STATIC outer colure meridians seated solidly into Atlas's fixed cradle (ZERO movement whatsoever) */
      pushRing(drawList,M_STATIC_OUTER,0.936,0.856,0.036,92,"ticks",0);
      pushRing(drawList,M_STATIC_CROSS,0.916,0.844,0.026,84,"plain",0);
      /* Fixed cylindrical axle trunnions & collar bosses anchoring the inner cage strictly into the static outer ring's inner rim (0.844..0.936) */
      pushRodSeg(drawList,M_AXIS_BASE,-0.892,-0.778,3,5.0);
      pushRodSeg(drawList,M_AXIS_BASE,0.778,0.892,3,5.0);
      pushFerrule(drawList,M_AXIS_BASE,-0.842,5.6,0.014);
      pushFerrule(drawList,M_AXIS_BASE,0.842,5.6,0.014);

      /* 2 · SUBTLY PIVOTING inner celestial armillary cage (rotates strictly around M_AXIS_BASE's pinned polar axle -> zero disconnection ever!) */
      var M_CAGE=mMul(M_AXIS_BASE,mRotY(st.angle));
      var M_MERID_A=mMul(M_CAGE,mRotY(0.10));
      var M_MERID_B=mMul(M_CAGE,mRotY(0.10+Math.PI*0.5));
      var M_EQUAT=mMul(M_CAGE,mRotX(Math.PI*0.5));
      var M_ECLIP=mMul(M_EQUAT,mRotY(0.42));
      var M_GLOBE=mMul(M_CAGE,mRotY(st.globe));

      /* Dual orthogonal inner meridian rings fused onto both pinned diagonal poles */
      pushRing(drawList,M_MERID_A,0.808,0.730,0.031,92,"ticks",0);
      pushRing(drawList,M_MERID_B,0.790,0.720,0.024,80,"plain",0);
      /* Wide signature diagonal carved ecliptic / zodiac band with double rim grooves & classical engraved glyphs */
      pushRing(drawList,M_ECLIP,0.806,0.726,0.074,96,"ecliptic",0);
      /* Celestial equator band perpendicular to the polar axis rod */
      pushRing(drawList,M_EQUAT,0.752,0.692,0.028,84,"ticks",0);
      /* Parallel northern & southern tropic bands seated mathematically flush onto the meridian sphere (r = sqrt(0.754^2 - 0.31^2)) */
      pushRing(drawList,M_EQUAT,0.710,0.658,0.019,72,"plain",0.310);
      pushRing(drawList,M_EQUAT,0.710,0.658,0.019,72,"plain",-0.310);
      /* Subtle upper & lower polar circles bracing the upper/lower dome like the original sculpture */
      pushRing(drawList,M_EQUAT,0.520,0.474,0.016,56,"plain",0.562);
      pushRing(drawList,M_EQUAT,0.520,0.474,0.016,56,"plain",-0.562);

      /* Polar axis rod ("the stick") rooted solidly INSIDE Ring B/B2's inner walls (y = +/-0.766 > rIn 0.720) with flush socket ferrules at rings & globe */
      pushRodSeg(drawList,M_CAGE,-0.766,-0.194,10,3.2);
      pushRodSeg(drawList,M_CAGE,0.194,0.766,10,3.2);
      pushFerrule(drawList,M_CAGE,-0.722,4.4,0.012);
      pushFerrule(drawList,M_CAGE,0.722,4.4,0.012);
      pushFerrule(drawList,M_CAGE,-0.198,3.9,0.010);
      pushFerrule(drawList,M_CAGE,0.198,3.9,0.010);

      /* Central sculpted Carrara marble sphere rotating quietly on its rooted polar axis rod */
      drawList.push({k:2,z:0,M:M_GLOBE});
      drawList.sort(function(a,b){return a.z-b.z});

      for(var i=0;i<drawList.length;i++){
        var d=drawList[i];
        if(d.k===0){
          var p=d.pts;
          ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);ctx.lineTo(p[1][0],p[1][1]);ctx.lineTo(p[2][0],p[2][1]);ctx.lineTo(p[3][0],p[3][1]);ctx.closePath();
          ctx.fillStyle=d.col;ctx.fill();
          ctx.strokeStyle=d.col;ctx.lineWidth=0.55;ctx.stroke();
          /* Chiseled outer bevel catchlight & deep undercut shadow edge for authentic carved marble thickness */
          if(d.kind==="rim"){
            ctx.strokeStyle=d.hi;ctx.lineWidth=1.35;
            ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);ctx.lineTo(p[1][0],p[1][1]);ctx.stroke();
            ctx.strokeStyle=d.lo;ctx.lineWidth=1.15;
            ctx.beginPath();ctx.moveTo(p[2][0],p[2][1]);ctx.lineTo(p[3][0],p[3][1]);ctx.stroke();
          }else if(d.groove){
            /* Carved double recessed longitudinal channel lines + crisp raised chisel ridges framing engraved bands */
            var gIn=0.14,gOut=0.86;
            ctx.strokeStyle=d.lo;ctx.lineWidth=1.15;
            ctx.beginPath();
            ctx.moveTo(p[0][0]+(p[3][0]-p[0][0])*gIn,p[0][1]+(p[3][1]-p[0][1])*gIn);
            ctx.lineTo(p[1][0]+(p[2][0]-p[1][0])*gIn,p[1][1]+(p[2][1]-p[1][1])*gIn);
            ctx.moveTo(p[0][0]+(p[3][0]-p[0][0])*gOut,p[0][1]+(p[3][1]-p[0][1])*gOut);
            ctx.lineTo(p[1][0]+(p[2][0]-p[1][0])*gOut,p[1][1]+(p[2][1]-p[1][1])*gOut);
            ctx.stroke();
            ctx.strokeStyle=d.hi;ctx.lineWidth=0.85;
            ctx.beginPath();
            ctx.moveTo(p[0][0]+(p[3][0]-p[0][0])*0.05,p[0][1]+(p[3][1]-p[0][1])*0.05);
            ctx.lineTo(p[1][0]+(p[2][0]-p[1][0])*0.05,p[1][1]+(p[2][1]-p[1][1])*0.05);
            ctx.moveTo(p[0][0]+(p[3][0]-p[0][0])*0.20,p[0][1]+(p[3][1]-p[0][1])*0.20);
            ctx.lineTo(p[1][0]+(p[2][0]-p[1][0])*0.20,p[1][1]+(p[2][1]-p[1][1])*0.20);
            ctx.stroke();
            ctx.strokeStyle=d.lo;ctx.lineWidth=0.95;
            ctx.beginPath();
            ctx.moveTo(p[2][0],p[2][1]);ctx.lineTo(p[3][0],p[3][1]);
            ctx.stroke();
          }else{
            ctx.strokeStyle=d.hi;ctx.lineWidth=0.8;
            ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);ctx.lineTo(p[1][0],p[1][1]);ctx.stroke();
            ctx.strokeStyle=d.lo;ctx.lineWidth=0.95;
            ctx.beginPath();ctx.moveTo(p[2][0],p[2][1]);ctx.lineTo(p[3][0],p[3][1]);ctx.stroke();
          }
          if(d.mark===1||d.mark===2){
            var ki=d.mark===2?0.15:0.25;
            ctx.strokeStyle=d.mark===2?"rgba(12,14,16,.74)":"rgba(18,20,24,.44)";
            ctx.lineWidth=d.mark===2?1.25:0.75;
            ctx.beginPath();
            ctx.moveTo(p[0][0]+(p[3][0]-p[0][0])*ki,p[0][1]+(p[3][1]-p[0][1])*ki);
            ctx.lineTo(p[3][0]-(p[3][0]-p[0][0])*ki,p[3][1]-(p[3][1]-p[0][1])*ki);
            ctx.stroke();
          }else if(d.mark===3&&d.visSide>0.26){
            /* Intaglio carved classical celestial glyph mark (recessed shadow stroke + crisp bright chisel rim) */
            var gx=(p[0][0]+p[1][0]+p[2][0]+p[3][0])*0.25;
            var gy=(p[0][1]+p[1][1]+p[2][1]+p[3][1])*0.25;
            var ux=(p[1][0]-p[0][0])*0.52,uy=(p[1][1]-p[0][1])*0.52;
            var vx=(p[3][0]-p[0][0])*0.21,vy=(p[3][1]-p[0][1])*0.21;
            var strokeGlyph=function(ox,oy,colS,lw){
              ctx.strokeStyle=colS;ctx.lineWidth=lw;ctx.beginPath();
              if(d.gid%4===0){
                ctx.moveTo(gx+ox-ux,gy+oy-uy);ctx.lineTo(gx+ox+vx,gy+oy+vy);ctx.lineTo(gx+ox+ux,gy+oy+uy);ctx.lineTo(gx+ox-vx,gy+oy-vy);ctx.closePath();
              }else if(d.gid%4===1){
                ctx.moveTo(gx+ox-vx*1.2,gy+oy-vy*1.2);ctx.lineTo(gx+ox+vx*1.2,gy+oy+vy*1.2);
                ctx.moveTo(gx+ox-ux,gy+oy-uy-vy*0.45);ctx.lineTo(gx+ox+ux,gy+oy+uy+vy*0.45);
              }else if(d.gid%4===2){
                ctx.moveTo(gx+ox-ux*0.95,gy+oy-uy*0.95);ctx.lineTo(gx+ox+ux*0.95,gy+oy+uy*0.95);
                ctx.moveTo(gx+ox+Math.max(2.2,Math.hypot(vx,vy)*0.88),gy+oy);
                ctx.arc(gx+ox,gy+oy,Math.max(2.2,Math.hypot(vx,vy)*0.88),0,Math.PI*2);
              }else{
                ctx.moveTo(gx+ox-ux*0.9,gy+oy-uy*0.9);ctx.lineTo(gx+ox+ux*0.9,gy+oy+uy*0.9);
                ctx.moveTo(gx+ox-vx,gy+oy-vy);ctx.lineTo(gx+ox+vx,gy+oy+vy);
                ctx.moveTo(gx+ox-ux*0.5-vx*0.65,gy+oy-uy*0.5-vy*0.65);ctx.lineTo(gx+ox+ux*0.5+vx*0.65,gy+oy+uy*0.5+vy*0.65);
              }
              ctx.stroke();
            };
            strokeGlyph(0.8,0.85,d.hi,0.75);
            strokeGlyph(0,0,"rgba(14,16,19,.72)",1.2);
          }
        }else if(d.k===1){
          ctx.lineCap="butt";
          ctx.strokeStyle=d.shCol;ctx.lineWidth=d.w+1.9;
          ctx.beginPath();ctx.moveTo(d.ax+0.9,d.ay+1.0);ctx.lineTo(d.bx+0.9,d.by+1.0);ctx.stroke();
          ctx.strokeStyle=d.col;ctx.lineWidth=d.w;
          ctx.beginPath();ctx.moveTo(d.ax,d.ay);ctx.lineTo(d.bx,d.by);ctx.stroke();
          ctx.strokeStyle="rgba(246,247,249,.46)";ctx.lineWidth=Math.max(0.7,d.w*0.26);
          ctx.beginPath();ctx.moveTo(d.ax-0.65,d.ay-0.75);ctx.lineTo(d.bx-0.65,d.by-0.75);ctx.stroke();
        }else if(d.k===3){
          ctx.fillStyle=d.dk;
          ctx.beginPath();ctx.arc(d.x+0.8,d.y+1.0,d.r+0.5,0,Math.PI*2);ctx.fill();
          ctx.fillStyle=d.col;
          ctx.beginPath();ctx.arc(d.x-0.25,d.y-0.3,d.r*0.86,0,Math.PI*2);ctx.fill();
        }else{
          drawCenterOrb(d.M);
        }
      }
      /* Composite high-contrast weathered Carrara veining & limestone grain locked inside rendered stone alpha — tracks inner cage angle subtly so texture moves with the stone */
      if(marblePat&&maskCtx){
        maskCtx.clearRect(0,0,Wc,Hc);
        maskCtx.drawImage(cv,0,0);
        var texOx=Math.round((st.angle-BASE_ANGLE)*82);
        var texOy=Math.round((st.angle-BASE_ANGLE)*26);
        ctx.save();
        ctx.translate(texOx,texOy);
        ctx.globalCompositeOperation="multiply";
        ctx.globalAlpha=0.58;
        ctx.fillStyle=marblePat;
        ctx.fillRect(-texOx,-texOy,Wc,Hc);
        ctx.globalCompositeOperation="overlay";
        ctx.globalAlpha=0.18;
        ctx.fillRect(-texOx,-texOy,Wc,Hc);
        ctx.setTransform(1,0,0,1,0,0);
        ctx.globalCompositeOperation="destination-in";
        ctx.globalAlpha=1;
        ctx.drawImage(maskCv,0,0);
        ctx.restore();
      }
      /* Soft top-to-bottom interior vignette darkening crevices behind Atlas's static horizontal horizon bar */
      ctx.save();
      ctx.globalCompositeOperation="source-atop";
      var ao=ctx.createLinearGradient(0,CY-BASE_R,0,CY+BASE_R);
      ao.addColorStop(0,"rgba(8,10,12,.14)");
      ao.addColorStop(0.28,"rgba(8,10,12,0)");
      ao.addColorStop(0.51,"rgba(6,8,10,.18)");
      ao.addColorStop(0.62,"rgba(6,8,10,.02)");
      ao.addColorStop(1,"rgba(6,8,10,.22)");
      ctx.fillStyle=ao;
      ctx.fillRect(0,0,Wc,Hc);
      ctx.restore();
    }
    function isGyroVisible(){
      if(!desk())return false;
      /* Strictly active on the calm Home screen — paused at 0% CPU on What We Stand For, Frieze, and during page transitions */
      return A.c.v<0.45&&A.asc.v<0.05&&!aboutTenets&&aboutAnim.v<0.02&&!agoraWalk.on&&!pageGlide.on&&!divPan.on&&!doc.hidden;
    }
    function stepGyro(now){
      gRaf=0;
      var dt=lastNow?clamp((now-lastNow)/1000,0.004,0.04):0.016;
      lastNow=now;
      if(!st.manual&&!reduced()){
        st.phase+=dt;
        /* Heavy overdamped carved-marble movement: ultra-subtle +/-6.8 deg tilt + whisper-slow +/-1.3 deg drift */
        var tgtA=BASE_ANGLE+st.mx*0.118-st.my*0.036+Math.sin(st.phase*0.24)*0.022;
        st.va+=((tgtA-st.angle)*2.8-st.va*3.9)*dt;
        st.angle+=st.va*dt;
        /* Quiet secondary turn of the central marble sphere strictly around the rooted polar rod */
        var tgtG=st.phase*0.032+st.mx*0.14;
        st.vg+=((tgtG-st.globe)*2.0-st.vg*3.2)*dt;
        st.globe+=st.vg*dt;
      }
      drawGyro();
      if(!st.manual&&!reduced()&&isGyroVisible()){
        gRaf=requestAnimationFrame(stepGyro);
      }
    }
    function wakeGyro(){
      if(gRaf||!isGyroVisible())return;
      lastNow=performance.now();
      gRaf=requestAnimationFrame(stepGyro);
    }
    window.__wakeAtlasGyro=wakeGyro;
    doc.addEventListener("pointermove",function(e){
      if(reduced()||!isGyroVisible())return;
      st.manual=false;
      var r=cv.getBoundingClientRect();
      var ox=r.width>0?(r.left+r.width*0.5):W*0.15;
      var oy=r.height>0?(r.top+r.height*0.5):H*0.42;
      st.mx=clamp((e.clientX-ox)/Math.max(W*0.72,560),-1,1);
      st.my=clamp((e.clientY-oy)/Math.max(H*0.72,460),-1,1);
      wakeGyro();
    },{passive:true});
    doc.addEventListener("pointerleave",function(){st.mx=0;st.my=0});
    doc.addEventListener("visibilitychange",function(){if(!doc.hidden)wakeGyro()});
    window.addEventListener("hashchange",function(){setTimeout(wakeGyro,160)});
    drawGyro();
    if(!reduced())wakeGyro();
    window.__atlasGyroPhysics={
      setPose:function(a,g){
        st.manual=true;if(gRaf){cancelAnimationFrame(gRaf);gRaf=0}
        st.angle=(typeof a==="number"&&isFinite(a))?a:BASE_ANGLE;
        st.globe=(typeof g==="number"&&isFinite(g))?g:0;
        st.va=0;st.vg=0;
        drawGyro();
        return this.state();
      },
      resume:function(){st.manual=false;wakeGyro();return this.state()},
      state:function(){return {angle:+st.angle.toFixed(4),globe:+st.globe.toFixed(4),running:!!gRaf,visible:isGyroVisible()}}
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

  var armoryImgCache={};
  var ARMORY_BG_URLS={df:"assets/df-armory-vault.webp",tscm:"assets/tscm-armory-real.webp"};
  function prewarmArmoryBg(clsId){
    var u=ARMORY_BG_URLS[clsId];
    if(!u)return Promise.resolve();
    var im=armoryImgCache[clsId];
    if(!im){im=new Image();im.decoding="async";im.src=u;armoryImgCache[clsId]=im}
    if(im.complete&&im.naturalWidth>0)return Promise.resolve();
    if(typeof im.decode==="function"){
      return Promise.race([im.decode().catch(function(){}),new Promise(function(r){setTimeout(r,240)})]);
    }
    return new Promise(function(r){
      var done=function(){r()};
      im.addEventListener("load",done,{once:true});
      im.addEventListener("error",done,{once:true});
      setTimeout(done,240);
    });
  }
  window.__prewarmArmoryBg=prewarmArmoryBg;
  var modeSwitchSeq=0;
  /* Full-height outer-edge mouse-proximity vignette & Divisions return portal (TSCM left edge, DF right edge) */
  (function initDivEdgePortal(){
    var sRoot=$("#sServices");
    if(!sRoot||$("#divEdgePortal"))return;
    var wrap=doc.createElement("div");
    wrap.id="divEdgePortal";
    wrap.className="div-edge-portal";
    wrap.setAttribute("data-side","right");
    wrap.setAttribute("data-active","0");
    wrap.innerHTML=
      '<div class="dep-vig" aria-hidden="true"></div>'+
      '<button type="button" class="dep-btn" aria-label="Return to Divisions" tabindex="-1">'+
        '<span class="dep-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polygon points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6"/></svg></span>'+
        '<span class="dep-lbl">Divisions</span>'+
      '</button>';
    sRoot.appendChild(wrap);
    var vigEl=$(".dep-vig",wrap),btnEl=$(".dep-btn",wrap);
    var curP=0,tgtP=0,pRaf=0,lastX=-1,lastY=-1;
    function canShowPortal(){
      if(!desk()||!body.classList.contains("on-rotunda")||!focusedClass)return false;
      if(focusedClass!=="df"&&focusedClass!=="tscm")return false;
      if(divPan.on)return false;
      var smp=$("#svcSampleOv");
      if(smp&&!smp.hidden)return false;
      return true;
    }
    function paintPortal(){
      curP+=(tgtP-curP)*0.22;
      if(Math.abs(tgtP-curP)<0.004)curP=tgtP;
      vigEl.style.opacity=curP.toFixed(3);
      var cueOp=clamp((curP-0.06)/0.86,0,1);
      btnEl.style.opacity=cueOp.toFixed(3);
      var hitOn=curP>0.38&&canShowPortal();
      btnEl.style.pointerEvents=hitOn?"auto":"none";
      btnEl.setAttribute("tabindex",hitOn?"0":"-1");
      wrap.setAttribute("data-active",curP>0.02?"1":"0");
      if(Math.abs(tgtP-curP)>=0.004){pRaf=requestAnimationFrame(paintPortal)}
      else{pRaf=0}
    }
    function drivePortal(x,y){
      if(!canShowPortal()||x<0||y<(ENT||118)){
        tgtP=0;
      }else{
        var isLeft=(focusedClass==="tscm");
        wrap.setAttribute("data-side",isLeft?"left":"right");
        wrap.setAttribute("data-cls",focusedClass);
        var vw=window.innerWidth||1440;
        var dist=isLeft?x:(vw-x);
        var zone=clamp(vw*0.185,180,280);
        var raw=clamp(1-(dist-18)/Math.max(80,zone-18),0,1);
        tgtP=reduced()?(raw>0.55?1:0):Math.pow(raw,1.32);
      }
      if(!pRaf&&Math.abs(tgtP-curP)>=0.004)pRaf=requestAnimationFrame(paintPortal);
    }
    doc.addEventListener("pointermove",function(ev){
      lastX=ev.clientX;lastY=ev.clientY;
      drivePortal(lastX,lastY);
    },{passive:true});
    doc.addEventListener("pointerleave",function(){lastX=-1;lastY=-1;tgtP=0;if(!pRaf&&curP>0)pRaf=requestAnimationFrame(paintPortal)},{passive:true});
    btnEl.addEventListener("click",function(ev){
      ev.preventDefault();ev.stopPropagation();
      curP=0;tgtP=0;vigEl.style.opacity="0";btnEl.style.opacity="0";btnEl.style.pointerEvents="none";
      exitDivisionToDivisions(false);
    });
    window.__syncDivEdgePortal=function(){
      if(!canShowPortal()){tgtP=0;if(!pRaf&&curP>0)pRaf=requestAnimationFrame(paintPortal);return}
      wrap.setAttribute("data-side",focusedClass==="tscm"?"left":"right");
      wrap.setAttribute("data-cls",focusedClass);
      drivePortal(lastX,lastY);
    };
    window.__resetDivEdgePortal=function(){
      curP=0;tgtP=0;lastX=-1;lastY=-1;
      if(pRaf){cancelAnimationFrame(pRaf);pRaf=0}
      vigEl.style.opacity="0";btnEl.style.opacity="0";btnEl.style.pointerEvents="none";
      wrap.setAttribute("data-active","0");
    };
    window.__setDivEdgeTestX=function(x){lastX=x;lastY=Math.round((window.innerHeight||900)*0.5);drivePortal(lastX,lastY);curP=tgtP;paintPortal();return {p:Number(curP.toFixed(3)),side:wrap.getAttribute("data-side"),cls:wrap.getAttribute("data-cls"),hit:btnEl.style.pointerEvents}};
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
    if(back){
      e.preventDefault();
      var bMode=back.getAttribute("data-back-mode");
      if(bMode==="landing"&&activeThreadIdx>=0){scrollToThreadIdx(-1,false);return}
      if(bMode==="overview"&&focusedClass){divViewMode[focusedClass]="overview";renderServicesHub(-1);return}
      exitDivisionToDivisions();return;
    }
    var openToolsBtn=e.target.closest("[data-open-div-tools]");
    if(openToolsBtn){
      e.preventDefault();
      var tc=openToolsBtn.getAttribute("data-open-div-tools")||focusedClass||"df";
      var prevTc=focusedClass;
      runDivPanTransition(prevTc,tc,function(panning){
        focusedClass=tc;divViewMode[tc]="tools";activeThreadIdx=-1;activeSvc="tools";
        var sElT=$("#sServices");if(sElT)sElT.scrollTop=0;
        syncSceneBackdrop(null,null,false,-1);
        renderServicesHub(-1,panning);
      });
      return;
    }
    var dsrSvc=e.target.closest&&e.target.closest("#divSideRail [data-dsr-services]");
    if(dsrSvc){
      e.preventDefault();e.stopPropagation();
      exitDivisionToDivisions(false);
      return;
    }
    var dsrTgl=e.target.closest&&e.target.closest("#divSideRail [data-dsr-toggle]");
    if(dsrTgl){
      e.preventDefault();e.stopPropagation();
      var railEl=$("#divSideRail");
      if(railEl){
        var nxtExp=railEl.getAttribute("data-expanded")==="1"?"0":"1";
        railEl.setAttribute("data-expanded",nxtExp);
        dsrTgl.setAttribute("aria-expanded",nxtExp==="1"?"true":"false");
      }
      return;
    }
    var openRail=$("#divSideRail[data-expanded=\"1\"]");
    if(openRail&&(!e.target.closest||!e.target.closest("#divSideRail"))){
      openRail.setAttribute("data-expanded","0");
      var otb=$("[data-dsr-toggle]",openRail);if(otb)otb.setAttribute("aria-expanded","false");
    }
    var dtBtn=e.target.closest("#sServices [data-div-tile]");
    if(dtBtn&&focusedClass){
      e.preventDefault();
      var di2=+dtBtn.getAttribute("data-div-tile");
      divSelTile[focusedClass]=di2;
      pendingRailFrom=captureLandingIconRects();
      AtlasTelemetry.feature("division_tile_select",{slot:focusedClass+"_"+di2});
      scrollToThreadIdx(di2,false);
      return;
    }
    var dmBtn=e.target.closest("#sServices [data-div-mode]");
    if(dmBtn&&focusedClass){
      e.preventDefault();
      var rawM=dmBtn.getAttribute("data-div-mode");
      var nextM=(rawM==="tools"||rawM==="sop")?rawM:"overview";
      if(divViewMode[focusedClass]===nextM)return;
      var clsSnapM=focusedClass;
      var mySeq=++modeSwitchSeq;
      if(typeof window.__closeSvcSample==="function")window.__closeSvcSample();
      stopThrCam(-1);
      var readyP=(nextM==="tools")?prewarmArmoryBg(clsSnapM):Promise.resolve();
      readyP.then(function(){
        if(mySeq!==modeSwitchSeq||focusedClass!==clsSnapM)return;
        var sRootM=$("#sServices");
        var prevHero=sRootM&&$(".ag-thr-hero",sRootM);
        var prevEb=prevHero&&$(".div-ens-bg",prevHero);
        var bgGhost=null;
        if(prevEb&&!reduced()){
          bgGhost=doc.createElement("div");
          bgGhost.className="div-mode-xfade";
          bgGhost.setAttribute("aria-hidden","true");
          var ebSnap=prevEb.cloneNode(true);
          ebSnap.removeAttribute("id");
          $$("[id]",ebSnap).forEach(function(n){n.removeAttribute("id")});
          var oImg=$("img.div-ens-img",prevEb),cImg=$("img.div-ens-img",ebSnap);
          if(oImg&&cImg){
            var erM=prevEb.getBoundingClientRect(),irM=oImg.getBoundingClientRect();
            cImg.style.cssText="position:absolute;left:"+Math.round(irM.left-erM.left)+"px;top:"+Math.round(irM.top-erM.top)+"px;width:"+Math.round(irM.width)+"px;height:"+Math.round(irM.height)+"px;max-width:none;object-fit:contain;opacity:1;";
          }
          var oRat=$(".av-ratio-box",prevEb),cRat=$(".av-ratio-box",ebSnap);
          if(oRat&&cRat){
            cRat.style.transition="none";
            cRat.style.transform=getComputedStyle(oRat).transform;
            cRat.style.width=oRat.offsetWidth+"px";
            cRat.style.height=oRat.offsetHeight+"px";
          }
          bgGhost.appendChild(ebSnap);
        }
        divViewMode[clsSnapM]=nextM;
        activeThreadIdx=-1;
        activeSvc=nextM==="overview"?"landing":nextM;
        syncSceneBackdrop(null,null,false,-1);
        AtlasTelemetry.feature("division_view_mode",{slot:clsSnapM+"_"+nextM});
        window.__suppressHubBeamOnce=true;
        renderServicesHub(-1,true);
        if(bgGhost&&sRootM){
          var newEb=$(".ag-thr-hero .div-ens-bg",sRootM);
          if(newEb){
            newEb.appendChild(bgGhost);
            requestAnimationFrame(function(){
              requestAnimationFrame(function(){
                if(bgGhost)bgGhost.style.opacity="0";
              });
            });
            setTimeout(function(){if(bgGhost&&bgGhost.parentNode)bgGhost.remove()},320);
          }
        }
        if(typeof window.__syncDockStepButtons==="function")window.__syncDockStepButtons();
      });
      return;
    }
    var whyDivLnk=e.target.closest("[data-open-why-div]");
    if(whyDivLnk){
      e.preventDefault();
      var wd=whyDivLnk.getAttribute("data-open-why-div")||"all";
      if((wd==="df"||wd==="tscm")&&typeof window.__navigateToDivision==="function"){
        pushRouteHash(wd==="df"?"#services/digital-forensics/sop":"#services/tscm-hub/sop");
        window.__navigateToDivision(wd,"__sop",false);
        return;
      }
      if(window.__setWhyDivFilter)window.__setWhyDivFilter(wd);
      navStepDir=1;
      pushRouteHash("#why?div="+wd);
      if(desk()){goStop(6);updateNav(6,false)}else{scrollToId("s6");curStopMobile=6;updateNav(6,false)}
      return;
    }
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
      var rExp=$("#divSideRail");
      if(rExp&&rExp.getAttribute("data-expanded")==="1"){
        rExp.setAttribute("data-expanded","0");
        var rtb=$("[data-dsr-toggle]",rExp);if(rtb)rtb.setAttribute("aria-expanded","false");
      }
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
      var prevCid=focusedClass;
      runDivPanTransition(prevCid,cid,function(panning){
        divViewMode[cid]="overview";
        focusedClass=cid;activeSvcByClass[cid]=sid;activeSvc=sid;divSelTile[cid]=sIdx;
        renderServicesHub(sIdx,panning);
      },{targetIdx:sIdx,targetSvcId:sid});
      return;
    }
    var openD=e.target.closest("[data-sh-open-div]");
    if(openD){
      if(agoraWalk.on||pageGlide.on||Math.abs(A.c.v-10)>=.45)return;
      e.preventDefault();
      var dc=openD.getAttribute("data-sh-open-div");
      var dMapO={df:"#services/digital-forensics",tscm:"#services/tscm-hub",express:"#services/express"};
      if(typeof pushRouteHash==="function")pushRouteHash(dMapO[dc]||"#services");
      var prevDc=focusedClass;
      navStepDir=divSlotOf(dc)||1;
      runDivPanTransition(prevDc,dc,function(panning){
        divViewMode[dc]="overview";
        focusedClass=dc;activeThreadIdx=-1;activeSvc="landing";
        var sEl=$("#sServices");if(sEl)sEl.scrollTop=0;
        renderServicesHub(-1,panning);
      });
      if(typeof updateNav==="function")updateNav(10,false);
      return;
    }
    var pt=e.target.closest("#sServices .sh-ptab[data-ptab]");
    if(pt){
      e.preventDefault();
      var pane=pt.closest("[data-pane-svc]");if(!pane)return;
      panelCyclePinned=true;stopPanelAutoCycle();
      setServicePaneTab(pane,pt.getAttribute("data-ptab"),true);
      return;
    }
    var spBtn=e.target.closest("#sServices .sop-pbtn[data-sop-pillar]");
    if(spBtn){
      e.preventDefault();
      var spPane=spBtn.closest("[data-pane-svc]");if(!spPane)return;
      panelCyclePinned=true;stopPanelAutoCycle();
      setSopPanePillar(spPane,+spBtn.getAttribute("data-sop-pillar"),true);
      return;
    }
    var cDot=e.target.closest("#sServices .acd-dot[data-cycle-dot]");
    if(cDot){
      e.preventDefault();
      var cPane=cDot.closest("[data-pane-svc]");if(!cPane)return;
      var cWrap=cDot.closest(".ag-cycle-dots");
      panelCyclePinned=true;stopPanelAutoCycle();
      if(cWrap&&cWrap.getAttribute("data-cycle-kind")==="sop"){
        setSopPanePillar(cPane,+cDot.getAttribute("data-cycle-dot"),true);
      }else{
        setServicePaneTab(cPane,cDot.getAttribute("data-cycle-dot"),true);
      }
      return;
    }
    var smp=e.target.closest("#sServices [data-read]");
    if(smp){e.preventDefault();e.stopPropagation();unravelSpecimenInline(smp.getAttribute("data-read"),smp);return}
  },true);

  doc.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&focusedClass&&Math.round(A.c.v)===10&&!modalOpen()){
      var expRail=$("#divSideRail[data-expanded=\"1\"]");
      if(expRail){
        expRail.setAttribute("data-expanded","0");
        var etb=$("[data-dsr-toggle]",expRail);if(etb)etb.setAttribute("aria-expanded","false");
        return;
      }
      if(activeThreadIdx>=0){scrollToThreadIdx(-1,false)}
      else{exitDivisionToDivisions(false)}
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
  window.__resetServicesToAgora=function(instant){
    if(!focusedClass)return;
    var prevR=focusedClass;
    runDivPanTransition(prevR,null,function(panning){
      focusedClass=null;activeThreadIdx=-1;activeSvc="chooser";
      var sEl=$("#sServices");if(sEl)sEl.scrollTop=0;
      syncSceneBackdrop(null,null,false,-1);
      renderServicesHub(-1,panning);
    },{instant:!!instant});
    if(typeof updateNav==="function"&&Math.round(A.c.v)===10)updateNav(10,false);
  };
  window.__exitRotundaStep=function(){
    if(!focusedClass)return false;
    if(activeThreadIdx>=0){scrollToThreadIdx(-1,false);return true}
    exitDivisionToDivisions(false);
    return true;
  };
  window.__stepRotundaDiv=function(dir){
    if(!focusedClass)return false;
    var order=["df","express","tscm"];
    var cur=order.indexOf(focusedClass);
    var next=order[clamp(cur+dir,0,order.length-1)];
    if(!next||next===focusedClass)return false;
    var prevS=focusedClass;
    var dMapS={df:"#services/digital-forensics",tscm:"#services/tscm-hub",express:"#services/express"};
    if(typeof pushRouteHash==="function")pushRouteHash(dMapS[next]||"#services");
    runDivPanTransition(prevS,next,function(panning){
      divViewMode[next]="overview";
      focusedClass=next;activeThreadIdx=-1;activeSvc="landing";
      var sEl=$("#sServices");if(sEl)sEl.scrollTop=0;
      syncSceneBackdrop(null,null,false,-1);
      renderServicesHub(-1,panning);
    });
    if(typeof updateNav==="function")updateNav(10,false);
    return true;
  };
  window.__handleRotundaArrow=function(dir){
    if(focusedClass)return window.__stepRotundaDiv(dir);
    var target=dir<0?"df":"tscm";
    var dMapA={df:"#services/digital-forensics",tscm:"#services/tscm-hub"};
    if(typeof pushRouteHash==="function")pushRouteHash(dMapA[target]);
    window.__scrollSvcSec(target,"",false);
    return true;
  };
  function parseSvcTarget(col,svcId){
    var isTools=(svcId==="__tools"||svcId==="__software");
    var isSop=(typeof svcId==="string"&&svcId.indexOf("__sop")===0&&!!DIV_SOP_DATA[col.id]);
    var sIdx=-1,resolved="";
    if(isSop){
      var sopItems=DIV_SOP_DATA[col.id].items;
      var m=svcId.match(/^__sop:(\d+)$/);
      if(m){sIdx=clamp(+m[1],0,sopItems.length-1);resolved=sopItems[sIdx].id}
      else if(svcId.indexOf("__sop:")===0){
        var key=svcId.slice(6);
        sopItems.forEach(function(x,i){if(x.id===key){sIdx=i;resolved=x.id}});
      }
    }else if(!isTools&&svcId){
      col.items.forEach(function(x,i){if(x.id===svcId){sIdx=i;resolved=x.id}});
    }
    return {isTools:isTools,isSop:isSop,sIdx:sIdx,resolvedSvcId:resolved};
  }
  window.__scrollSvcSec=function(clsId,svcId,instant){
    var col=getCol(clsId||"df");
    var prevCls=focusedClass;
    var parsed=parseSvcTarget(col,svcId||"");
    var sIdx=parsed.sIdx,resolvedSvcId=parsed.resolvedSvcId;
    runDivPanTransition(prevCls,col.id,function(panning){
      focusedClass=col.id;
      if(svcId==="__tools"){
        divViewMode[col.id]="tools";
        activeSvc="tools";activeThreadIdx=-1;
        syncSceneBackdrop(null,null,false,-1);
        renderServicesHub(-1,panning||!!instant);
        return;
      }
      if(svcId==="__software"){
        divViewMode[col.id]="tools";
        divDfToolsSub="hardware";
        activeSvc="tools";activeThreadIdx=-1;
        syncSceneBackdrop(null,null,false,-1);
        renderServicesHub(-1,panning||!!instant);
        return;
      }
      if(parsed.isSop){
        divViewMode[col.id]="sop";
        if(sIdx>=0){
          activeSvcByClass[col.id]=resolvedSvcId;
          divSelTile[col.id]=sIdx;
        }
        activeSvc=sIdx>=0?resolvedSvcId:"sop";
        renderServicesHub(sIdx,panning||!!instant);
        return;
      }
      divViewMode[col.id]="overview";
      if(sIdx>=0){
        activeSvcByClass[col.id]=resolvedSvcId;
        divSelTile[col.id]=sIdx;
      }
      activeSvc=sIdx>=0?resolvedSvcId:"landing";
      renderServicesHub(sIdx,panning||!!instant);
    },{instant:!!instant,targetIdx:sIdx,targetSvcId:resolvedSvcId});
    if(typeof updateNav==="function"&&Math.round(A.c.v)===10)updateNav(10,false);
  };
  window.__navigateToDivision=function(clsId,svcId,instant){
    var col=getCol(clsId||"df");
    var parsedN=parseSvcTarget(col,svcId||"");
    prewarmDivEnsembles();
    if(!desk()){
      scrollToId("sServices");
      window.__scrollSvcSec(col.id,svcId||"",true);
      return Promise.resolve();
    }
    var fromK=Math.round(A.c.v);
    var inRec=(A.asc.v>.01||A.asc.to>.01);
    if(fromK===10&&!inRec&&!(aboutTenets||aboutAnim.v>.01)){
      window.__scrollSvcSec(col.id,svcId||"",!!instant);
      return Promise.resolve();
    }
    hydrateForStop(10);
    window.__scrollSvcSec(col.id,svcId||"",true);
    var wingDir=divSlotOf(col.id);
    if(instant||reduced()||inRec||wingDir===0){
      return goStop(10,instant?0:undefined).then(function(){
        if(desk())render();
        if(parsedN.sIdx>=0)scrollToThreadIdx(parsedN.sIdx,true);
        if(typeof syncDockLocNodes==="function")syncDockLocNodes();
      });
    }
    var fromAbout=!!(aboutTenets||aboutAnim.v>.01);
    var scBg=(!parsedN.isTools&&parsedN.resolvedSvcId)?getSceneBgForSvc(parsedN.resolvedSvcId):null;
    var sElN=$("#sServices");
    var ensImgN=sElN?$(".div-ens-img",sElN):null;
    var launch=function(){
      return runPageGlide(fromK,10,740,wingDir,{fullSlide:true,tone:col.id,sceneBg:scBg}).then(function(){
        if(fromAbout){
          aboutTenets=false;aboutAnim.v=0;aboutAnim.to=0;
          root.style.setProperty("--ab","0");
          body.classList.remove("in-about-tenets","is-about-glide");
          var apC=$("#aboutPillarStage");if(apC)apC.setAttribute("aria-hidden","true");
          render();
        }
        if(parsedN.sIdx>=0&&sElN){
          scrollToThreadIdx(parsedN.sIdx,true);
        }
        if(typeof focusStopHeading==="function")focusStopHeading(10);
        if(typeof syncDockLocNodes==="function")syncDockLocNodes();
      });
    };
    if(ensImgN&&!ensImgN.complete&&typeof ensImgN.decode==="function"){
      return new Promise(function(res){
        var done=false;
        var go=function(){if(done)return;done=true;launch().then(res)};
        setTimeout(go,65);
        ensImgN.decode().then(go,go);
      });
    }
    return launch();
  };
  /* ── v47m · Multi-Page Service & SOP Sample Work Product Viewer (covers open image plane; mirrors Ready-to-File Packets controls) ── */
  function buildSampleCocDoc(cls,caseId,itemDesc,exDate){
    var isT=(cls==="tscm");
    return {
      code:"Exhibit B",
      title:isT?"Inspection Authorization & In-Place Preservation Log":"Chain of Custody & Integrity Verification Sheet",
      sub:"SYNTHETIC SAMPLE · EXHIBIT B · REDACTED FORMAT",
      pages:[
        {
          k:isT?"Authorization & Space Boundaries":"Evidence Intake & Transfer Ledger",
          h:isT?"Pre-Inspection Consent & Access Record":"Chronological Custody Handoff Log",
          meta:[["Matter Ref",caseId],["Intake Date",exDate],["Subject / Scope",itemDesc],["Custodian",'<span class="ssv-redact">REDACTED · PII</span>']],
          cols:isT?["Time (UTC)","Zone / Asset","Condition Observed","Authorized Rep"]:["Time (UTC)","Transfer Event","Seal / Storage","Verified By"],
          rows:isT?[
            ["08:15","Off-site consent signed","Owner / counsel verified",'<span class="ssv-redact">REDACTED · AC</span>'],
            ["09:02","Baseline ambient RF log","Reference trace captured","Examiner A · Badge #04"],
            ["10:18","Target interior sweep","No disturbance prior to photo","Examiner A / B"],
            ["11:44","Closeout walkthrough","All panels restored intact",'<span class="ssv-redact">REDACTED · AC</span>']
          ]:[
            ["09:10","Courier intake pickup","Faraday pouch · Seal #AF-7741",'<span class="ssv-redact">REDACTED · AC</span>'],
            ["09:58","Lab vault check-in","Barcode-only tag · Shelf B-14","Intake Tech · #02"],
            ["10:25","Write-blocked imaging","Hardware blocker verified","Examiner A · #04"],
            ["15:40","Working copy return","Original resealed #AF-7742","Vault Log · Verified"]
          ],
          note:isT?"Atlas conducts counter-surveillance strictly under documented owner, leaseholder, or lawful authority consent. Adjoining areas outside consent remain excluded from scope.":"Synthetic transfer sequence formatted after Themis (tentative internal name) evidence logs. Every transfer pairs timestamp, seal number, and dual-party acknowledgment."
        },
        {
          k:isT?"Limitations & Handoff Sign-Off":"Cryptographic Digest & Sign-Off",
          h:isT?"Disposition & Referrals Schedule":"Multi-Stage SHA-256 Match Record",
          meta:[["Matter Ref",caseId],["Review Status","Peer-Reviewed (Sample)"],["Classification","Confidential · Counsel"],["Billing Label","Neutral Descriptor"]],
          cols:isT?["Check Stage","Indicator Outcome","Preservation Action","Notes"]:["Verification Stage","Algorithm","Truncated Digest (Synthetic)","Status"],
          rows:isT?[
            ["Visual / Cavity","Benign OEM fixtures","Photographed in place","Baseline cataloged"],
            ["RF / Wireless","Authorized Wi-Fi only","Spectrum trace archived","Active window only"],
            ["NLJD Screening","Expected fixture PCBs","Secondary check cleared","Verified visually"],
            ["Evidence Handoff","None recovered","Client exit briefing logged","Optional DF path"]
          ]:[
            ["Primary Acquisition","SHA-256","9f4c8e1a7d602b...c81e","MATCH"],
            ["Working Copy Mount","SHA-256","9f4c8e1a7d602b...c81e","MATCH"],
            ["Export Production","SHA-256","3a71d05c84e19f...4b02","VERIFIED"],
            ["Final Return Check","Seal #AF-7742","Intact · tamper-free","CONFIRMED"]
          ],
          note:"All names, identifiers, timestamps, and cryptographic digests shown above are 100% synthetic formatting samples created to preview deliverable structure. Zero client data appears on this site."
        }
      ]
    };
  }
  function buildSampleReportDoc(spec){
    return {
      code:"Exhibit A",
      title:spec.title,
      sub:"SYNTHETIC SAMPLE · EXHIBIT A · REDACTED FORMAT",
      pages:[
        {
          k:spec.k1,
          h:spec.h1,
          meta:[["Matter Ref",spec.cid],["Report Date","2027-03-18 (Synthetic)"],["Exhibit / Scope",spec.scope],["Retaining Party",'<span class="ssv-redact">REDACTED · AC</span>']],
          cols:["Parameter","Recorded Detail"],
          rows:spec.p1Rows,
          note:spec.p1Note
        },
        {
          k:spec.k2,
          h:spec.h2,
          meta:[["Matter Ref",spec.cid],["Timezone Standard","UTC (ISO-8601)"],["Verification","Manual Raw-Record Check"],["Status","Synthetic Excerpt"]],
          cols:spec.p2Cols,
          rows:spec.p2Rows,
          note:spec.p2Note
        },
        {
          k:"Methodology, Limitations & Sign-Off",
          h:"Technical Boundaries & Examiner Attestation",
          meta:[["Matter Ref",spec.cid],["Guidance Cited",spec.guid],["Peer Review","Completed (Sample)"],["Examiner",'<span class="ssv-redact">REDACTED · SIG</span>']],
          cols:["Boundary / Control","Documented Statement"],
          rows:spec.p3Rows,
          note:spec.p3Note
        }
      ]
    };
  }
  var SVC_SAMPLE_SPECS={
    mobile:{cid:"SYN-2027-014",cls:"df",scope:"EX-001 · Smartphone (Full File System)",title:"Mobile Device Examination Report",
      k1:"Page 1 · Executive Scope & Acquisition",h1:"Device Identification & Preservation Summary",
      p1Rows:[["Acquisition Class","Authorized full file-system extraction (airplane mode / Faraday intake)"],["Hardware State","Intact glass; passcode supplied under written owner authorization"],["Primary Stores Parsed","SMS/iMessage (sms.db), SQLite WAL/SHM journals, call history, photos metadata"],["Excluded / Encrypted","Third-party vault container without credentials (documented as unexamined)"]],
      p1Note:"Tool outputs are observations, not conclusions. Underlying database tables and write-ahead logs were checked manually beneath automated suite indicators.",
      k2:"Page 2 · Verified Artifact Excerpt",h2:"Cross-Checked Messaging & WAL Sequence",
      p2Cols:["Record ID","UTC Timestamp","Source Table","Observed Status"],
      p2Rows:[["ROWID 4819","2027-03-14 14:19:18Z","sms.db / message","Intact · inbound thread"],["ROWID 4820","2027-03-14 14:21:04Z","sms.db / message","Intact · outbound reply"],["ROWID 4821","2027-03-14 14:22:31Z","sms.db-wal (frame 114)","Recovered · WAL pending checkpoint"],["ROWID 4822","2027-03-14 14:24:13Z","sms.db / message","Intact · follow-up attachment"]],
      p2Note:"Presence of ROWID 4821 inside sms.db-wal reflects database journaling state at extraction and does not alone establish user intent or deletion mechanism without corroborating context.",
      guid:"SWGDE Mobile Device Guidance; NIST CFTT",
      p3Rows:[["Alternative Hypotheses","Evaluated paired-device sync, OS retention cleanup, and local clock offset (0 s drift vs. carrier reference)"],["Unrecoverable Data","Overwritten flash pages and end-to-end encrypted server content unavailable offline"],["Attribution Limit","Device records reflect account/handset activity, not independently who physically held the device"]],
      p3Note:"Prepared as an objective, source-linked synthetic preview. Actual reports include full tool-version tables and native artifact exports authorized for production."
    },
    computer:{cid:"SYN-2027-022",cls:"df",scope:"EX-004 · 1 TB M.2 NVMe SSD (Write-Blocked)",title:"Computer & Storage Media Examination Report",
      k1:"Page 1 · Media Intake & Read-Only Imaging",h1:"Drive Geometry & Hardware Write-Blocker Record",
      p1Rows:[["Submitted Media","1 TB M.2 PCIe NVMe SSD removed with ESD controls from laptop chassis"],["Write Protection","Hardware forensic bridge confirmed read-only block count 0 writes"],["Image Container","Verified forensic bitstream container + independent SHA-256 log"],["File System","NTFS (Windows 11 volume) — BitLocker unlocked via custodian recovery key"]],
      p1Note:"Original SSD remained unmodified throughout imaging and was immediately returned to anti-static, tamper-evident vault storage.",
      k2:"Page 2 · File-System & USB Activity Excerpt",h2:"Correlated Execution & Removable-Media Timeline",
      p2Cols:["UTC Timestamp","Artifact Source","Observed Entry","Manual Check"],
      p2Rows:[["2027-02-09 21:04:12Z","SYSTEM / USBSTOR","External SSD SN-SYN88412 connected","MountPoints2 match"],["2027-02-09 21:06:47Z","$USNJrnl ($J)","Archive_Draft.zip created (42.8 MB)","$MFT seq #4091"],["2027-02-09 21:08:19Z","LNK / JumpList","E:\\Export\\Archive_Draft.zip opened","Volume GUID match"],["2027-02-09 21:11:03Z","EventLog 2100/2102","Controlled device removal logged","Consistent duration"]],
      p2Note:"TRIM/garbage collection on active solid-state media can clear unallocated blocks automatically; absence of a deleted file cannot confirm a file never existed.",
      guid:"SWGDE Digital Audio/Computer Forensics; NIST CFTT",
      p3Rows:[["Timestamp Precision","NTFS $STANDARD_INFORMATION cross-checked against $FILE_NAME to flag timestomping or copy behavior"],["Encryption Scope","Volume decrypted only with lawful recovery key; separate cloud placeholders noted"],["Attribution Limit","Artifacts tie activity to an authenticated local profile rather than an identified operator"]],
      p3Note:"Synthetic report layout preview. Modular appendices deliver full file-listing CSVs, hash manifests, and exhibit screenshots."
    },
    cloud:{cid:"SYN-2027-031",cls:"df",scope:"EX-009 · Authorized Cloud & ESP Return Package",title:"Cloud & Electronic Service Provider Analysis",
      k1:"Page 1 · Return Scope & Provenance Check",h1:"Provider Export Intake & Integrity Baseline",
      p1Rows:[["Sources Reviewed","Authorized account export archives (messaging, photo archive, login audit JSON)"],["Authorization Basis","Written account-holder consent / subpoena return provided by counsel"],["Archive Verification","SHA-256 recorded immediately upon receipt prior to parsing & normalization"],["Timezone Normalization","Provider local-offset strings preserved alongside normalized UTC column"]],
      p1Note:"Atlas preserves raw provider ZIP/JSON manifests unchanged and annotates every field discrepancy against native export schemas.",
      k2:"Page 2 · Normalized Access & IP Session Log",h2:"Synthetic Authentication & Export Correlation",
      p2Cols:["UTC Timestamp","Event Type","Source IP (RFC 5737)","Session Note"],
      p2Rows:[["2027-01-28 03:12:44Z","OAuth Token Issued","192.0.2.14","New mobile client header"],["2027-01-28 03:15:09Z","Archive Requested","192.0.2.14","Self-service download job"],["2027-01-28 06:41:22Z","Session Revoked","198.51.100.42","Account holder device"],["2027-01-28 06:43:05Z","Password Reset","198.51.100.42","MFA challenge passed"]],
      p2Note:"IP addresses above are reserved RFC 5737 documentation fixtures. IP geolocation approximates routing nodes, not a precise street address or physical person.",
      guid:"SWGDE Cloud & Provider Return Guidance",
      p3Rows:[["Retention Limits","Provider records reflect server retention windows in effect at preservation time"],["Ephemeral Messaging","Disappearing or unbacked media unavailable unless present on an endpoint device"],["IP / NAT Caveat","Carrier-grade NAT and VPN gateways may aggregate multiple subscribers under one IP"]],
      p3Note:"Synthetic format sample illustrating normalized timelines combining multiple electronic service provider formats."
    },
    netdf:{cid:"SYN-2027-039",cls:"df",scope:"EX-012 · Edge Router Syslog & Packet Capture",title:"Network & Router Log Forensics Report",
      k1:"Page 1 · Collection Method & Command Audit",h1:"Read-Only SSH Log Preservation & PCAP Summary",
      p1Rows:[["Target System","Authorized premises edge router (192.0.2.1 · management VLAN)"],["Collection Channel","Key-authenticated SSH session; full command transcript logged"],["Captured Files","router-syslog-20270314.log, capture-eth0.pcapng, running-config digest"],["Integrity Hash","SHA-256 generated on collection host immediately following transfer"]],
      p1Note:"Passive log pull performed without restarting routing interfaces or modifying active firewall tables.",
      k2:"Page 2 · Correlated Flow & Authentication Table",h2:"Synthetic Outbound Transfer & Login Entries",
      p2Cols:["UTC Window","Src → Dst (RFC 5737)","Protocol / Port","Observed Volume"],
      p2Rows:[["18:02:11Z","192.0.2.18 → 192.0.2.1","SSH / 22","3 failed, 1 key auth"],["18:05:40Z","192.0.2.18 → 198.51.100.27","HTTPS / 443","TLS 1.3 · 1.42 GiB"],["18:19:02Z","192.0.2.18 → 203.0.113.8","DNS / 53","TXT query burst (48 req)"],["18:22:55Z","192.0.2.18 → 198.51.100.27","HTTPS / 443","Session FIN/ACK closed"]],
      p2Note:"Encrypted TLS payloads are not inspected without authorized keys; observations address packet timing, flow volume, SNI headers where unencrypted, and system logs.",
      guid:"SWGDE Network & Log Forensics Guidance",
      p3Rows:[["Clock Synchronization","NTP stratum offset checked (+140 ms vs. reference pool at collection)"],["Log Rotation","Circular buffer retained 11 prior days; earlier entries overwritten before engagement"],["Attribution Limit","MAC/IP bindings identify a network interface on the LAN at that instant"]],
      p3Note:"Synthetic report layout. All IPv4 endpoints belong strictly to RFC 5737 documentation blocks."
    },
    csli:{cid:"SYN-2027-044",cls:"df",scope:"EX-015 · Carrier CDRs & Historical Cell-Site List",title:"Carrier Records & CSLI Mapping Report",
      k1:"Page 1 · Carrier Return & Tower Table Audit",h1:"Historical Call Detail & Timing-Advance Baseline",
      p1Rows:[["Records Provided","30-day voice/SMS CDR workbook + historical cell-site azimuth/beamwidth list"],["Record Count","1,842 entries reviewed; 19 entries within scoped 4-hour incident window"],["Timing Advance / RTT","Available on 11 LTE data records (distance ring bands labeled separately)"],["Mapping Principle","Wide theoretical sector wedges plotted — zero pinpoint dot claims"]],
      p1Note:"Historical CSLI shows which cell tower and antenna sector handled a connection, never an exact GPS location or precise street address.",
      k2:"Page 2 · Sector Sequence Table (Synthetic)",h2:"Chronological Switching & Coverage Arcs",
      p2Cols:["UTC Timestamp","Event Type","Tower / Sector","Azimuth · Width"],
      p2Rows:[["20:11:08Z","Voice Out (42 s)","Site SYN-402 · Sec B","120° · 120° wide"],["20:27:49Z","SMS In","Site SYN-408 · Sec A","000° · 120° wide"],["20:44:15Z","LTE Data / RTT","Site SYN-415 · Sec C","240° · 120° wide"],["21:03:52Z","Voice In (118 s)","Site SYN-415 · Sec C","240° · 120° wide"]],
      p2Note:"RF handoffs depend on signal load, terrain, buildings, weather, and antenna downtilt — a handset does not always connect to the geographically nearest tower.",
      guid:"SWGDE Historical Cell-Site Analysis Guidance",
      p3Rows:[["Coverage Not Exact","Sector arcs illustrate nominal directionality only; actual RF footprint is irregular"],["No Drive Test Implied","Where no RF propagation survey was performed, maps omit claimed hard range limits"],["Rule 702 Clarity","Assumptions, missing tower-list revisions, and excluded non-location rows listed openly"]],
      p3Note:"Synthetic exhibit sample demonstrating scientifically honest sector representation paired with tabular CDR citations."
    },
    veh:{cid:"SYN-2027-051",cls:"tscm",scope:"VEH-01 · Passenger SUV (Undercarriage & Cabin)",title:"Vehicle TSCM Observation Report",
      k1:"Page 1 · Inspection Scope & Instrumentation",h1:"Authorized Vehicle & Counter-Surveillance Summary",
      p1Rows:[["Vehicle Inspected","4-door SUV · VIN [REDACTED · SER] · inspected on indoor lift under daylight/LED"],["Consent Basis","Written registered-owner authorization confirmed prior to staging"],["Methods Applied","Physical mirror/borescope sweep, near-field RF, BLE/Wi-Fi review, OBD-II & harness check"],["Baseline Telematics","Factory OEM cellular module & infotainment Bluetooth paired list documented"]],
      p1Note:"No counter-surveillance inspection guarantees the detection of every device. Findings document observed conditions during the scheduled inspection window only.",
      k2:"Page 2 · Zone-by-Zone Inspection Log",h2:"Undercarriage, Interior & Harness Checklist",
      p2Cols:["Vehicle Zone","Inspection Method","Observed Result","Verification"],
      p2Rows:[["Wheel Wells & Frame","Visual + articulated mirror","OEM clips intact; no foreign magnets","Photographed"],["OBD-II & Under-Dash","Visual + pin-tap check","No inline splitter or parasitic tap","Cleared"],["Bumper Cavities","Borescope + NLJD probe","Factory radar sensor only (OEM P/N)","Confirmed OEM"],["RF / BLE Sweep","Near-field probe + scanner","1 factory TPMS / OEM BLE beacon","Logged trace"]],
      p2Note:"Unpowered, battery-depleted, or store-and-forward hardware removed prior to arrival or sealed inside inaccessible welded structural sections falls outside observable scope.",
      guid:"Documented TSCM Inspection Protocol · Launch licenses pending founder verification",
      p3Rows:[["Time-Window Limit","Characterizes emissions and installed hardware present strictly during the sweep window"],["No Legal Advice","If unexplained hardware is found, client/counsel controls law-enforcement or removal steps"],["Optional DF Path","Recovered SIM/SD media may transfer to Atlas Digital Forensics under sealed custody"]],
      p3Note:"Synthetic formatting preview. Zero real client vehicles, serial numbers, or locations shown."
    },
    res:{cid:"SYN-2027-056",cls:"tscm",scope:"RES-01 · Primary Residence (Scoped Rooms)",title:"Residential TSCM Observation Report",
      k1:"Page 1 · Pre-Sweep Scope & Room Boundaries",h1:"Inspected Footprint & Baseline Electronics",
      p1Rows:[["Scoped Spaces","Primary suite, home office, living area, entry foyer, accessible network closet"],["Excluded Areas","Locked attic crawlspace & neighboring detached structure (outside written scope)"],["Methods Applied","Ambient RF baseline, near-field probing, NLJD, thermal gradient & optical lens scan"],["Known IoT Catalog","2 smart speakers, 1 Wi-Fi mesh router, 3 smoke/CO detectors logged as benign"]],
      p1Note:"Off-site scheduling, discreet plain-label arrival, and neutral billing descriptor maintained per client safety instructions.",
      k2:"Page 2 · Room-by-Room Observation Table",h2:"Electronic, NLJD, Thermal & Optical Results",
      p2Cols:["Room / Fixture","Checks Performed","Observation","Resolution"],
      p2Rows:[["Home Office Desk","RF near-field + NLJD","2nd/3rd harmonic near USB hub","Opened · benign PCB"],["Living Bookshelf","Optical retro-reflection","Glint from glass frame corner","Visually verified"],["Primary Suite Outlets","Thermal + faceplate visual","Uniform ambient temperature","No anomaly noted"],["Router / Wi-Fi Closet","SSID & client table check","Only client-recognized MACs","Snapshot archived"]],
      p2Note:"Secondary indicators (NLJD harmonics, reflections, slight warmth) occur routinely on benign household electronics and require direct visual confirmation.",
      guid:"Documented TSCM Inspection Protocol · Launch licenses pending founder verification",
      p3Rows:[["No Guarantee","No inspection guarantees complete absence of concealed or dormant recording devices"],["Cloud Account Scope","Physical sweeps do not audit remote phone/cloud logins unless separately engaged in DF"],["Safety Support","Personal safety planning remains strictly with qualified survivor advocates or counsel"]],
      p3Note:"Synthetic format preview built for discreet, plain-English client delivery."
    },
    corp:{cid:"SYN-2027-063",cls:"tscm",scope:"CORP-01 · Executive Boardroom & Adjacent Suites",title:"Corporate TSCM Observation Report",
      k1:"Page 1 · Facility Footprint & Threat Context",h1:"Boardroom & Sensitive Suite Inspection Summary",
      p1Rows:[["Covered Footprint","Suite 1400 boardroom, CEO office, GC office, dedicated AV credenza & IDF patch rack"],["Timing Window","Scheduled off-hours window coordinated solely with General Counsel"],["Methods Applied","Multi-spectrum RF baselining, near-field sweep, NLJD, thermal, optical & VoIP jack check"],["Known AV Baseline","Tabletop mic puck, ceiling projector, wall display & badge reader cataloged"]],
      p1Note:"Reports state strictly factual observations, inspected boundaries, instrumentation categories, and actionable physical-security hygiene notes.",
      k2:"Page 2 · Comparative Spectrum & Fixture Log",h2:"Boardroom Sweep Verification Excerpt",
      p2Cols:["Target Element","Method Category","Observed Reading","Status"],
      p2Rows:[["Conference Table Rail","NLJD + physical cavity","Expected AV control conduit only","Cleared visually"],["Ceiling Plenum Grid","Optical + thermal + mirror","HVAC damper actuator heat spot","Benign · logged"],["AV Credenza & HDMI","Physical inline check","Factory switcher; no inline capture","Photographed"],["2.4 / 5 / 6 GHz Band","Spectrum + WIDS review","1 neighboring tenant AP (hallway)","External · noted"]],
      p2Note:"Neighboring leased suites outside the client's tenancy cannot be physically entered; RF baselines distinguish corridor attenuation patterns only.",
      guid:"Documented TSCM Inspection Protocol · Launch licenses pending founder verification",
      p3Rows:[["Active-Window RF","Spectrum screening measures transmissions active during the sweep period only"],["Burst / Offline Risk","Delayed-burst or sleeping devices require physical & NLJD pairing to reduce blind spots"],["Zero Guarantees","No TSCM engagement warrants a facility permanently 'clean' after staff re-entry"]],
      p3Note:"Synthetic executive summary + tabular detail format. Full photo logs accompany formal engagements."
    },
    wiretap:{cid:"SYN-2027-068",cls:"tscm",scope:"LINE-01 · Premises Handsets, Jacks & Demarcation",title:"Premises Line & Wiring Inspection Report",
      k1:"Page 1 · Demarcation Scope & Line Inventory",h1:"Accessible Indoor Cabling & Endpoint Summary",
      p1Rows:[["Covered Circuits","6 analog wall jacks, 4 VoIP desktop handsets, accessible horizontal copper to IDF"],["Hard Boundary","Inside premises demarcation block only (excludes external utility/carrier plant)"],["Methods Applied","Physical connector/handset check, line-pair electrical screen & TDR continuity check"],["Authorization","Written facility-control authorization signed prior to disconnecting test ports"]],
      p1Note:"Atlas tests strictly up to the accessible indoor demarcation point and makes zero claims regarding carrier-side switching or lawful-intercept infrastructure.",
      k2:"Page 2 · Port & Termination Inspection Table",h2:"Jack, Handset & Patch-Panel Observations",
      p2Cols:["Port / Line ID","Physical Check","Electrical / TDR","Status"],
      p2Rows:[["IDF-P01 / Exec Line","No stray bridge clips","Nominal on/off-hook voltage","Cleared"],["Jack 14B-Voice","Faceplate removed; clean","Expected open-pair length","No tap observed"],["VoIP Set #04","Handset cord & pass-thru","No inline hardware dongle","Photographed"],["Spare Pair #19–20","Unused terminated block","Dry / unterminated verified","Tagged dormant"]],
      p2Note:"Physical wiring checks detect accessible unauthorized taps or splices within tested runs; they cannot assess remote PBX software, SIP trunks, or carrier networks.",
      guid:"Documented TSCM Line-Check Protocol · Launch licenses pending founder verification",
      p3Rows:[["Carrier Boundary","Outside plant beyond demarcation belongs to the utility and is outside inspection authority"],["VoIP / Cloud PBX","Remote call-forwarding rules require separate IT administrator or DF audit"],["Honest Limit","No line check guarantees absence of upstream, remote, or dormant interception"]],
      p3Note:"Synthetic formatting preview demonstrating demarcation transparency and port-level traceability."
    },
    cyber:{cid:"SYN-2027-072",cls:"tscm",scope:"WLAN-01 · Authorized Office Wi-Fi & BLE Space",title:"Wi-Fi, Bluetooth & Local Wireless Review",
      k1:"Page 1 · Wireless Environment & Authorization",h1:"Authorized SSID Baseline & Rogue-Emitter Screen",
      p1Rows:[["Authorized Networks","2 corporate SSIDs (WPA3-Enterprise), 1 isolated guest SSID (verified by IT admin)"],["Bands Surveyed","2.4 GHz, 5 GHz, 6 GHz WLAN beacons plus local Bluetooth / BLE advertisements"],["Methods Applied","Passive multi-band frame capture, directional RSSI check & router config review"],["Out of Scope","Neighboring tenant wireless clients & remote cloud SaaS tenants"]],
      p1Note:"Passive wireless monitoring observes broadcast management frames and authorized network settings strictly with owner consent.",
      k2:"Page 2 · Broadcast & Beacon Audit Excerpt",h2:"Synthetic BSSID & BLE Anomaly Triage",
      p2Cols:["Observed Emitter","Band / RSSI","Classification","Disposition"],
      p2Rows:[["CORP-MAIN (3 APs)","5/6 GHz · -44 dBm","Authorized · matching MAC OUI","Baseline OK"],["Printer-Direct-9F","2.4 GHz · -58 dBm","Unmonitored Wi-Fi Direct radio","Recommend disable"],["BLE Beacon #SYN-3","2.4 GHz · -69 dBm","Known conference room sensor","Verified physical"],["Tenant-Guest-15F","5 GHz · -79 dBm","Adjacent floor (attenuated)","External · logged"]],
      p2Note:"Wireless auditing surfaces unauthorized access points, ad-hoc bridges, and misconfigured local radios observed during the survey window only.",
      guid:"Documented Wireless Screening Protocol · Launch licenses pending founder verification",
      p3Rows:[["Transient Emitters","Devices powered off or out of range during the visit will not appear in passive captures"],["Not a Full Pen-Test","Distinct from enterprise penetration testing or endpoint malware forensics"],["Optional Escalation","Suspected rogue devices can be transferred to Atlas DF if authorized for imaging"]],
      p3Note:"Synthetic deliverable sample prepared for technical IT leadership and counsel alike."
    }
  };
  var ssvState={open:false,svcId:"",cls:"df",docs:[],docIdx:0,pgIdx:0,opener:null};
  function getSvcSampleDocs(svcId,cls){
    var key=SVC_SAMPLE_SPECS[svcId]?svcId:(svcId&&svcId.indexOf("sop_tscm_")===0?"corp":(cls==="tscm"?"corp":"mobile"));
    var spec=SVC_SAMPLE_SPECS[key];
    return [buildSampleReportDoc(spec),buildSampleCocDoc(spec.cls,spec.cid,spec.scope,"2027-03-14 (Synthetic)")];
  }
  function syncSvcSampleControls(){
    var ov=$("#svcSampleOv");if(!ov||ov.hidden)return;
    var docObj=ssvState.docs[ssvState.docIdx];if(!docObj)return;
    var nDocs=ssvState.docs.length,nPgs=docObj.pages.length;
    var posEl=$("#ssvNavPos",ov);
    if(posEl)posEl.innerHTML='Pg <b>'+(ssvState.pgIdx+1)+'</b><i>/</i>'+nPgs+' <i>·</i> Doc <b>'+(ssvState.docIdx+1)+'</b><i>/</i>'+nDocs;
    var dp=$("#ssvDocPrev",ov),dn=$("#ssvDocNext",ov),pp=$("#ssvPgPrev",ov),pn=$("#ssvPgNext",ov);
    if(dp)dp.disabled=(ssvState.docIdx<=0);
    if(dn)dn.disabled=(ssvState.docIdx>=nDocs-1);
    if(pp)pp.disabled=(ssvState.pgIdx<=0&&ssvState.docIdx<=0);
    if(pn)pn.disabled=(ssvState.pgIdx>=nPgs-1&&ssvState.docIdx>=nDocs-1);
  }
  function renderSvcSample(scrollPg){
    var ov=$("#svcSampleOv");if(!ov)return;
    var docObj=ssvState.docs[ssvState.docIdx];if(!docObj)return;
    var subEl=$("#ssvSub",ov),tEl=$("#ssvTitle",ov),shEl=$("#ssvSheet",ov);
    if(subEl)subEl.textContent=docObj.sub;
    if(tEl)tEl.textContent=docObj.title;
    if(shEl){
      shEl.innerHTML=docObj.pages.map(function(pg,i){
        var metaH=pg.meta.map(function(m){return '<div><b>'+esc(m[0])+'</b><span>'+m[1]+'</span></div>'}).join("");
        var thH=pg.cols.map(function(c){return '<th>'+esc(c)+'</th>'}).join("");
        var tbH=pg.rows.map(function(r){return '<tr>'+r.map(function(cell){return '<td>'+cell+'</td>'}).join("")+'</tr>'}).join("");
        return '<article class="ssv-page" data-ssv-pg="'+i+'">'+
          '<div class="ssv-pg-head">'+
            '<span class="ssv-pg-brand">ATLAS FORENSICS · '+esc(pg.k)+'</span>'+
            '<span class="ssv-pg-stamp">SYNTHETIC SAMPLE</span>'+
          '</div>'+
          '<h5 class="ssv-pg-h">'+esc(pg.h)+'</h5>'+
          '<div class="ssv-meta-grid">'+metaH+'</div>'+
          '<table class="ssv-tbl"><thead><tr>'+thH+'</tr></thead><tbody>'+tbH+'</tbody></table>'+
          '<p class="ssv-note">'+pg.note+'</p>'+
          '<div class="ssv-pg-foot"><span>'+esc(docObj.code)+' · '+esc(docObj.title)+'</span><span>Page '+(i+1)+' of '+docObj.pages.length+'</span></div>'+
        '</article>';
      }).join("");
      shEl.onscroll=function(){
        var cards=$$(".ssv-page",shEl);
        var best=0,bestD=1e9,topRef=shEl.scrollTop+36;
        for(var ci=0;ci<cards.length;ci++){
          var d=Math.abs(cards[ci].offsetTop-topRef);
          if(d<bestD){bestD=d;best=ci}
        }
        if(best!==ssvState.pgIdx){ssvState.pgIdx=best;syncSvcSampleControls()}
      };
      if(scrollPg){
        var tgt=$('.ssv-page[data-ssv-pg="'+ssvState.pgIdx+'"]',shEl);
        shEl.scrollTop=tgt?Math.max(0,tgt.offsetTop-14):0;
      }else{
        shEl.scrollTop=0;
      }
    }
    syncSvcSampleControls();
  }
  function openSvcSample(svcId,cls,isWide,opener){
    var ov=$("#svcSampleOv");if(!ov)return;
    if(ssvState.open&&ssvState.svcId===svcId){closeSvcSample(true);return}
    var cId=(cls==="tscm"||cls==="express")?cls:"df";
    ssvState.open=true;
    ssvState.svcId=svcId||"mobile";
    ssvState.cls=cId;
    ssvState.docs=getSvcSampleDocs(ssvState.svcId,cId);
    ssvState.docIdx=0;
    ssvState.pgIdx=0;
    ssvState.opener=opener||null;
    ov.setAttribute("data-cls",cId);
    ov.setAttribute("data-side",cId==="tscm"?"left":"right");
    ov.setAttribute("data-wide",isWide?"1":"0");
    ov.hidden=false;
    stopPanelAutoCycle();
    renderSvcSample(false);
    AtlasTelemetry.feature("sample_work_product_open",{slot:cId+"_"+ssvState.svcId});
    var shEl=$("#ssvSheet",ov);
    if(shEl)try{shEl.focus({preventScroll:true})}catch(e){}
  }
  function closeSvcSample(restoreFocus){
    var ov=$("#svcSampleOv");
    if(ov)ov.hidden=true;
    var op=ssvState.opener;
    ssvState.open=false;
    ssvState.opener=null;
    if(restoreFocus&&op&&typeof op.focus==="function")try{op.focus({preventScroll:true})}catch(e){}
    if(focusedClass&&activeThreadIdx>=0&&!panelCycleHovered)restartPanelAutoCycle(false);
  }
  function jumpSvcSample(action){
    if(!ssvState.open||!ssvState.docs.length)return;
    var nDocs=ssvState.docs.length,curDoc=ssvState.docs[ssvState.docIdx],nPgs=curDoc.pages.length;
    if(action==="doc-prev"&&ssvState.docIdx>0){ssvState.docIdx--;ssvState.pgIdx=0;renderSvcSample(false);return}
    if(action==="doc-next"&&ssvState.docIdx<nDocs-1){ssvState.docIdx++;ssvState.pgIdx=0;renderSvcSample(false);return}
    if(action==="pg-prev"){
      if(ssvState.pgIdx>0){ssvState.pgIdx--}
      else if(ssvState.docIdx>0){ssvState.docIdx--;ssvState.pgIdx=ssvState.docs[ssvState.docIdx].pages.length-1;renderSvcSample(true);return}
      else return;
    }else if(action==="pg-next"){
      if(ssvState.pgIdx<nPgs-1){ssvState.pgIdx++}
      else if(ssvState.docIdx<nDocs-1){ssvState.docIdx++;ssvState.pgIdx=0;renderSvcSample(false);return}
      else return;
    }
    var shEl=$("#ssvSheet"),tgt=shEl&&$('.ssv-page[data-ssv-pg="'+ssvState.pgIdx+'"]',shEl);
    if(shEl&&tgt)shEl.scrollTo({top:Math.max(0,tgt.offsetTop-14),behavior:reduced()?"auto":"smooth"});
    syncSvcSampleControls();
  }
  window.__closeSvcSample=function(){closeSvcSample(false)};
  window.__svcSampleState=function(){return {open:ssvState.open,svcId:ssvState.svcId,cls:ssvState.cls,docIdx:ssvState.docIdx,pgIdx:ssvState.pgIdx,docCount:ssvState.docs.length,pgCount:(ssvState.docs[ssvState.docIdx]?ssvState.docs[ssvState.docIdx].pages.length:0)}};
  window.__easeCorridorSample=function(f){return Number(easeCorridor(f).toFixed(5))};
  doc.addEventListener("click",function(e){
    var openB=e.target&&e.target.closest&&e.target.closest("[data-open-svc-sample]");
    if(openB){
      e.preventDefault();
      e.stopPropagation();
      openSvcSample(openB.getAttribute("data-open-svc-sample"),openB.getAttribute("data-sample-cls"),openB.getAttribute("data-sample-wide")==="1",openB);
      return;
    }
    if(e.target&&e.target.closest&&e.target.closest("[data-close-svc-sample]")){
      e.preventDefault();
      e.stopPropagation();
      closeSvcSample(true);
      return;
    }
    var navB=e.target&&e.target.closest&&e.target.closest("[data-ssv-nav]");
    if(navB){
      e.preventDefault();
      e.stopPropagation();
      jumpSvcSample(navB.getAttribute("data-ssv-nav"));
    }
  });
  doc.addEventListener("keydown",function(e){
    if(!ssvState.open)return;
    var tag=(e.target&&e.target.tagName)||"";
    if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT")return;
    if(e.key==="Escape"){e.preventDefault();e.stopPropagation();closeSvcSample(true)}
    else if(e.key==="ArrowLeft"){e.preventDefault();e.stopPropagation();jumpSvcSample("pg-prev")}
    else if(e.key==="ArrowRight"){e.preventDefault();e.stopPropagation();jumpSvcSample("pg-next")}
  },true);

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
    if(typeof closeViewMenu==="function")closeViewMenu(false);
    if(typeof closeSearchOverlay==="function")closeSearchOverlay(false);
    if(typeof closeDockJump==="function")closeDockJump(false);
    var divQ=(h.match(/[?&]div=(all|df|tscm)/i)||[])[1];
    h=h.split("?")[0];
    if(h==="why"&&divQ&&window.__setWhyDivFilter)window.__setWhyDivFilter(divQ.toLowerCase());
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

/* ── v47 · Reusable Restrained V1 Dual-Division Armory Vault, DF Software Lab, View Popover, Local RAM Search & Collapsible Bundle Rail ── */
(function initV47Modules(){
  var VAULT_DATA={
    df:{
      bg:"assets/df-armory-vault.webp",
      def:4,
      cav:"Unbranded Digital Forensics hardware vault. Hover any node to inspect equipment (stays open until switched or dismissed).",
      items:[
        {n:"01",bay:"Bay I · Write Protection",short:"Write-Blocker",title:"Hardware Write-Blocker",box:[12.1,30.6,8.1,20.0],anchor:[1,0.28],side:"r",dy:-16,
          use:"Enforces hardware-level read-only bus access between original media and the lab rig during imaging.",
          rel:"Prevents accidental writes or timestamp shifts so original-media integrity stays defensible."},
        {n:"02",bay:"Bay I · Storage Media",short:"NVMe & HDDs",title:"NVMe, SSD & HDD Adapters",box:[10.4,52.8,11.6,24.4],anchor:[1,0.42],side:"r",dy:-34,
          use:"Connects bare M.2 NVMe, PCIe, 2.5″ SSD, and 3.5″ HDD drives across Mac, Windows, and Linux.",
          rel:"Recovers full images from damaged or non-booting machines — not partial live exports."},
        {n:"03",bay:"Bay II · Mobile Capture",short:"Mobile Docks",title:"Mobile Acquisition Docks",box:[32.2,31.2,12.8,14.5],anchor:[1,0.34],side:"r",dy:-14,
          use:"Stabilized extraction mounts with dedicated cabling for authorized iOS and Android imaging.",
          rel:"Preserves native message databases, WAL files, photos, and metadata cleanly."},
        {n:"04",bay:"Bay II · RF Isolation",short:"Faraday Pouch",title:"RF-Shielded Faraday Pouch",box:[33.4,67.8,10.8,9.2],anchor:[1,0.35],side:"r",dy:-48,
          use:"Isolates handsets from cellular, Wi-Fi, and Bluetooth networks during pickup, transit, and staging.",
          rel:"Guards against remote wipes and incoming sync traffic altering volatile evidence."},
        {n:"05",bay:"Bay III · Verification",short:"Forensic Imager",title:"Forensic Imager & Hasher",box:[54.8,50.8,13.4,17.2],anchor:[0,0.26],side:"l",dy:-34,
          use:"Performs repeatable bit-stream imaging with hardware SHA-256 verification to sealed target media.",
          rel:"Generates matching hashes at acquisition, working-copy load, and delivery."},
        {n:"06",bay:"Bay IV · Field & Seal Kit",short:"Tools & Seals",title:"ESD Tooling, Loupe & Seals",box:[78.0,33.0,12.8,55.2],anchor:[0,0.38],side:"l",dy:-24,
          use:"Anti-static micro-drivers, PCB inspection optics, serialized tamper seals, and hard transport case.",
          rel:"Documents intake condition and protects hardware through pickup, lab work, and return."}
      ]
    },
    tscm:{
      bg:"assets/tscm-armory-real.webp",
      def:3,
      cav:"Illustrative equipment categories only; specific models and calibration logs pending confirmation with Phillip Jones. No instrument guarantees detection of every device.",
      items:[
        {n:"01",bay:"Bay I · Dormant Hardware",short:"NLJD Wand",title:"Non-Linear Junction Detector",box:[8.7,34.0,5.4,45.8],anchor:[1,0.20],side:"r",dy:-16,
          use:"Screens walls, fixtures, upholstery, and vehicles for hidden semiconductors — even when powered off.",
          rel:"Addresses sleep-mode trackers and SD-card-only recorders emitting no RF signal."},
        {n:"02",bay:"Bay I · Audio Isolation",short:"Headphones",title:"Monitoring Headphones",box:[14.4,44.8,5.8,26.6],anchor:[1,0.28],side:"r",dy:-24,
          use:"Isolated audio monitoring for demodulated RF, NLJD harmonics, and line-check cues on site.",
          rel:"Enables discreet anomaly evaluation inside quiet homes, offices, and counsel suites."},
        {n:"03",bay:"Bay II · Localization",short:"RF Antennas",title:"Directional & Near-Field RF",box:[32.6,41.2,11.6,27.8],anchor:[1,0.32],side:"r",dy:-24,
          use:"Sweeps close to outlets, desks, headliners, and trim panels to localize unexplained transmissions.",
          rel:"Separates distant benign traffic from emitters actually inside the room or vehicle."},
        {n:"04",bay:"Bay III · RF Baseline",short:"Spectrum Analyzer",title:"Broadband Spectrum Analyzer",box:[56.8,54.8,9.6,12.8],anchor:[0,0.28],side:"l",dy:-38,
          use:"Records and compares ambient RF baselines across inspected bands to flag irregular activity.",
          rel:"Supports objective, repeatable baselines documented directly in the observation report."},
        {n:"05",bay:"Bay IV · Visual / Heat",short:"Optical & Thermal",title:"Optical & Thermal Imagers",box:[79.8,39.8,10.6,13.6],anchor:[0,0.34],side:"l",dy:-18,
          use:"Checks vents, clocks, detectors, and fixtures for covert lens optics and abnormal residual heat.",
          rel:"Surfaces concealed cameras or active circuits recessed behind matte panels or trim."},
        {n:"06",bay:"Bay IV · Lines & Transit",short:"Lines & Case",title:"Line Diagnostics & Transport",box:[80.2,54.6,11.0,32.0],anchor:[0,0.28],side:"l",dy:-34,
          use:"Tests accessible handsets, jacks, and indoor copper wiring to demarcation, plus protective case.",
          rel:"Documents exact premises wiring checked without making carrier-side claims."}
      ]
    }
  };
  var GEAR_IC={
    df:["drive","laptop","phone","shield","fileCheck","magnifier"],
    tscm:["magnifier","landline","tscmHead","network","wifiShield","drive"]
  };
  var DF_SOFT_ITEMS=[
    {n:"01",ic:"laptop",short:"Commercial Suites",title:"Licensed, Industry-Validated Suites",sub:"SWGDE & NIST CFTT aligned platforms",
      k:"Category 01 · Validated Platforms",custom:false,
      p:"Core acquisition and examination rely on established commercial digital-forensics platforms aligned with published SWGDE guidance and NIST CFTT tool-testing methodologies.",
      bullets:[
        "Mobile, filesystem, APFS/NTFS, cloud-export, and carrier CDR extraction & parsing",
        "Repeatable tool version, configuration, and SHA-256 hash documentation per exhibit",
        "Independent dual-tool corroboration when material artifacts are contested"
      ],
      note:"Specific vendor names are published only once confirmed licensed under Atlas Forensics’ distinct operating entity."},
    {n:"02",ic:"fileCheck",short:"Atlas Custom Tools",title:"Atlas Custom Parsing Utilities",sub:"SQLite WAL, timelines & discovery indexing",
      k:"Category 02 · Atlas Internal Engineering",custom:true,
      p:"Where push-button commercial exports stop short or bury key context, Atlas develops targeted internal utilities to parse, correlate, and illustrate preserved records transparently.",
      bullets:[
        "SQLite WAL, freelist, and database schema parsers for manual recovery & verification",
        "Unified UTC timeline normalization across devices, cloud logs, and carrier records",
        "Large-production discovery indexing and clear, source-linked visual exhibit builders"
      ],
      note:"Rule 702 / Daubert discipline: automated and custom tool outputs are treated strictly as observations and independently verified against underlying raw artifacts."}
  ];
  function mountAtlasArmoryVault(host,mode,subMode,onSubChange){
    if(!host)return;
    var m=(mode==="tscm")?"tscm":"df";
    var sub="hardware";
    host.setAttribute("data-av-sub","hardware");
    var d=VAULT_DATA[m];
    var icFn=window.__shIc||function(){return ""};
    var bgHost=doc.getElementById("divArmoryBgHost");
    var subBar="";
    if(bgHost){
      if(sub==="software"){
        var activeSoft=0;
        var sRows=DF_SOFT_ITEMS.map(function(si,i){
          return '<button type="button" class="div-mcard is-gear-row'+(i===0?" is-selected":"")+'" data-av-soft="'+i+'">'+
            '<span class="dmc-num">'+si.n+'</span>'+
            '<span class="dmc-ic" aria-hidden="true">'+icFn(si.ic)+'</span>'+
            '<span class="dmc-txt"><b class="dmc-t">'+esc(si.title)+'</b><small class="dmc-s">'+esc(si.sub)+'</small></span>'+
            '<span class="dmc-go" aria-hidden="true">→</span>'+
          '</button>';
        }).join("");
        host.innerHTML=subBar+'<div class="div-mrow-block is-top-dir is-vert-stack"><div class="div-mrow is-vert-list" data-cls="df" role="group" aria-label="Digital Forensics software categories">'+sRows+'</div></div>';
        function renderSoftBg(idx){
          var si=DF_SOFT_ITEMS[idx]||DF_SOFT_ITEMS[0];
          activeSoft=idx;
          $$("[data-av-soft]",host).forEach(function(b,i){b.classList.toggle("is-selected",i===idx)});
          bgHost.innerHTML=
            '<div class="av-soft-bg-stage">'+
              '<img src="assets/df-lab-chamber.webp" alt="" loading="eager" decoding="async">'+
              '<div class="av-soft-veil" aria-hidden="true"></div>'+
              '<div class="av-soft-card'+(si.custom?" is-custom":"")+'">'+
                '<span class="av-sk">'+esc(si.k)+'</span>'+
                '<h4>'+esc(si.title)+'</h4>'+
                '<p>'+esc(si.p)+'</p>'+
                '<ul>'+si.bullets.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>'+
                '<small class="av-snote">'+esc(si.note)+'</small>'+
              '</div>'+
            '</div>';
        }
        renderSoftBg(activeSoft);
        $$("[data-av-soft]",host).forEach(function(b){
          b.addEventListener("pointerenter",function(){renderSoftBg(+b.getAttribute("data-av-soft"))});
          b.addEventListener("focus",function(){renderSoftBg(+b.getAttribute("data-av-soft"))});
          b.addEventListener("click",function(){renderSoftBg(+b.getAttribute("data-av-soft"))});
        });
      }else{
        var gIcons=GEAR_IC[m]||GEAR_IC.df;
        var gRows=d.items.map(function(it,i){
          return '<button type="button" class="div-mcard is-gear-row" data-av-item="'+i+'">'+
            '<span class="dmc-num">'+it.n+'</span>'+
            '<span class="dmc-ic" aria-hidden="true">'+icFn(gIcons[i]||"drive")+'</span>'+
            '<span class="dmc-txt"><b class="dmc-t">'+esc(it.title)+'</b><small class="dmc-s">'+esc(it.bay)+'</small></span>'+
            '<span class="dmc-go" aria-hidden="true">→</span>'+
          '</button>';
        }).join("");
        host.innerHTML=subBar+
          '<div class="div-mrow-block is-top-dir is-vert-stack">'+
            '<div class="div-mrow is-vert-list" data-cls="'+m+'" role="group" aria-label="'+esc(m==="tscm"?"TSCM":"Digital Forensics")+' equipment and gear">'+gRows+'</div>'+
          '</div>';
        bgHost.innerHTML=
          '<div class="av-vault is-anchored-bg" data-m="'+m+'">'+
            '<div class="av-ratio-box">'+
              '<div class="av-bg" style="background-image:url(\''+d.bg+'\')" aria-hidden="true"></div>'+
              '<div class="av-vig" aria-hidden="true"></div>'+
              '<div class="av-brk" aria-hidden="true"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i></div>'+
              '<svg class="av-svg" viewBox="0 0 728 406" preserveAspectRatio="none" aria-hidden="true">'+
                '<polyline class="av-lmain" points=""/>'+
                '<polyline class="av-lflash" points=""/>'+
                '<circle class="av-ljoint" cx="0" cy="0" r="2.2"/>'+
              '</svg>'+
              '<div class="av-hits">'+d.items.map(function(it,i){
                return '<button type="button" class="av-hit" data-i="'+i+'" style="left:'+it.box[0]+'%;top:'+it.box[1]+'%;width:'+it.box[2]+'%;height:'+it.box[3]+'%" aria-label="'+esc(it.title)+'">'+
                  '<span class="av-pin" style="left:'+(it.anchor[0]*100)+'%;top:'+(it.anchor[1]*100)+'%" aria-hidden="true"></span>'+
                '</button>';
              }).join("")+'</div>'+
            '</div>'+
            '<div class="av-col-scrim" aria-hidden="true"></div>'+
            '<div class="av-card is-corner-docked" role="region" aria-live="polite">'+
              '<div class="av-chd"><span class="av-ck"></span><button type="button" class="av-cx" aria-label="Close readout">×</button></div>'+
              '<h4 class="av-ct"></h4>'+
              '<div class="av-cs"><small>Use Case</small><p class="av-cu"></p></div>'+
              '<div class="av-cs"><small>Case Relevance</small><p class="av-cr"></p></div>'+
            '</div>'+
          '</div>';
        var vaultA=$(".av-vault",bgHost),ratioA=$(".av-ratio-box",bgHost),brkA=$(".av-brk",bgHost),lMainA=$(".av-lmain",bgHost),lFlashA=$(".av-lflash",bgHost),lJointA=$(".av-ljoint",bgHost),cardA=$(".av-card",bgHost);
        var curPanX=0,curPanY=-16,activeVaIdx=-1;
        function computeArmoryPan(cxFrac,cyFrac){
          var vw=vaultA.clientWidth||window.innerWidth||1440;
          var vh=vaultA.clientHeight||Math.max(520,(window.innerHeight||900)-ENT);
          var rw=ratioA.offsetWidth||Math.round(vh*1.14*(728/406));
          var rh=ratioA.offsetHeight||Math.round(vh*1.14);
          var colEl=$("#sServices .div-top-band");
          var colR=colEl?Math.round(colEl.getBoundingClientRect().right):Math.round(vw*0.645);
          var colL=colEl?Math.round(colEl.getBoundingClientRect().left):Math.round(vw*0.355);
          var openW=(m==="tscm")?Math.max(320,colL):Math.max(320,vw-colR);
          var tgtX=(m==="tscm")?(openW*0.50):(colR+openW*0.50);
          var minX=(m==="tscm")?Math.min(0,openW-rw):Math.min(0,vw-rw);
          var maxX=(m==="tscm")?0:Math.max(0,colR);
          var px=clamp(tgtX-cxFrac*rw,minX,maxX);
          /* Frame vertically so upper hardware shelves sit cleanly beneath the compact top-cornice readout while tall bays stay inside the viewport */
          var py=clamp(vh*0.57-cyFrac*rh,Math.min(0,vh-rh),0);
          return {x:px,y:py,vw:vw,vh:vh,rw:rw,rh:rh,openL:(m==="tscm")?0:colR,openR:(m==="tscm")?openW:vw};
        }
        function applyArmoryPan(x,y,instant){
          curPanX=x;curPanY=y;
          if(instant||reduced()){
            ratioA.style.setProperty("transition","none","important");
            ratioA.style.transform="translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,0)";
            void ratioA.offsetWidth;
            ratioA.style.removeProperty("transition");
          }else{
            ratioA.style.transform="translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,0)";
          }
          vaultA.setAttribute("data-pan-x",String(Math.round(x)));
        }
        function clearVA(){
          activeVaIdx=-1;
          brkA.classList.remove("on");lMainA.classList.remove("on");lJointA.classList.remove("on");cardA.classList.remove("on");
          cardA.classList.remove("is-dock-bottom","is-dock-inner");
          $$(".av-hit",bgHost).forEach(function(h){h.classList.remove("on")});
          $$("[data-av-item]",host).forEach(function(r){r.classList.remove("is-selected")});
        }
        function pickVA(idx,instant){
          var it=d.items[idx];if(!it)return;
          if(!instant&&idx===activeVaIdx&&cardA.classList.contains("on"))return;
          var wasOpen=cardA.classList.contains("on");
          activeVaIdx=idx;
          $$(".av-hit",bgHost).forEach(function(h,i){h.classList.toggle("on",i===idx)});
          $$("[data-av-item]",host).forEach(function(r,i){r.classList.toggle("is-selected",i===idx)});
          var bx=it.box[0],by=it.box[1],bw=it.box[2],bh=it.box[3];
          var cxF=(bx+bw*0.5)/100;
          var vwC=vaultA.clientWidth||window.innerWidth||1440;
          var vhC=vaultA.clientHeight||Math.max(520,(window.innerHeight||900)-ENT);
          var rwC=ratioA.offsetWidth||Math.round(vhC*1.14*(728/406));
          var rhC=ratioA.offsetHeight||Math.round(vhC*1.14);
          var colElC=$("#sServices .div-top-band");
          var colRC=colElC?Math.round(colElC.getBoundingClientRect().right):Math.round(vwC*0.645);
          var colLC=colElC?Math.round(colElC.getBoundingClientRect().left):Math.round(vwC*0.355);
          var openL=(m==="tscm")?0:colRC;
          var openR=(m==="tscm")?Math.max(280,colLC):vwC;
          var itemL=curPanX+(bx/100)*rwC,itemR=curPanX+((bx+bw)/100)*rwC;
          var padVis=26;
          var pan={x:curPanX,y:curPanY,vw:vwC,vh:vhC,rw:rwC,rh:rhC};
          if(instant||itemL<openL+padVis||itemR>openR-padVis){
            pan=computeArmoryPan(cxF,0.52);
            applyArmoryPan(pan.x,pan.y,!!instant);
          }
          var px=bx+bw*it.anchor[0],py=by+bh*it.anchor[1];
          var noAnim=!!instant||reduced();
          brkA.classList.toggle("instant",noAnim);
          brkA.style.left=bx+"%";brkA.style.top=by+"%";brkA.style.width=bw+"%";brkA.style.height=bh+"%";
          brkA.classList.add("on");
          $(".av-ck",cardA).textContent=it.bay;
          $(".av-ct",cardA).textContent=it.title;
          $(".av-cu",cardA).textContent=it.use;
          $(".av-cr",cardA).textContent=it.rel;
          /* Prefer steady upper-cornice dock; shift away ONLY when the readout rectangle would actually touch the active hardware bracket */
          var edgePad=20,cardBotPad=20,clearGap=14;
          cardA.classList.remove("is-dock-bottom","is-dock-inner");
          var cardTopPad=parseFloat(getComputedStyle(cardA).top);
          if(!isFinite(cardTopPad))cardTopPad=54;
          var cardWpx=cardA.offsetWidth||340;
          var cardHpx=cardA.offsetHeight||142;
          var itemTopV=pan.y+(by/100)*pan.rh;
          var itemBotV=pan.y+((by+bh)/100)*pan.rh;
          var itemLeftV=pan.x+(bx/100)*pan.rw;
          var itemRightV=pan.x+((bx+bw)/100)*pan.rw;
          var cardLeftV=(m==="tscm")?edgePad:(pan.vw-edgePad-cardWpx);
          var cardRightV=cardLeftV+cardWpx;
          var horizHits=(itemRightV>cardLeftV-10)&&(itemLeftV<cardRightV+10);
          var dockMode="top";
          if(horizHits&&itemTopV<cardTopPad+cardHpx+clearGap){
            if(itemBotV<=pan.vh-cardBotPad-cardHpx-clearGap){
              dockMode="bottom";
              cardA.classList.add("is-dock-bottom");
            }else{
              dockMode="inner";
              cardA.classList.add("is-dock-inner");
            }
          }
          var Wv=728,Hv=406;
          var x0=+(Wv*px/100).toFixed(1),y0=+(Hv*py/100).toFixed(1);
          var cardCxView=cardLeftV+cardWpx*0.5;
          var tx,ty,x1,y1,pts;
          if(dockMode==="inner"){
            var inRect=cardA.getBoundingClientRect(),vRect=vaultA.getBoundingClientRect();
            var inEdgeX=(m==="tscm")?(inRect.left-vRect.left):(inRect.right-vRect.left);
            var inMidY=(inRect.top-vRect.top)+(inRect.height*0.48);
            tx=clamp((inEdgeX-pan.x)/pan.rw*Wv,10,Wv-10);
            ty=clamp((inMidY-pan.y)/pan.rh*Hv,14,Hv-14);
            x1=+(x0+(tx-x0)*0.48).toFixed(1);
            y1=+ty.toFixed(1);
            pts=x0+","+y0+" "+x1+","+y1+" "+tx.toFixed(1)+","+ty.toFixed(1);
          }else if(dockMode==="bottom"){
            tx=clamp((cardCxView-pan.x)/pan.rw*Wv,18,Wv-18);
            ty=clamp(((pan.vh-cardBotPad-cardHpx)-pan.y)/pan.rh*Hv,18,Hv-10);
            x1=+(x0+(tx-x0)*0.44).toFixed(1);
            y1=+(ty-Math.min(28,Math.max(12,(ty-y0)*0.26))).toFixed(1);
            pts=x0+","+y0+" "+x1+","+y1+" "+tx.toFixed(1)+","+y1+" "+tx.toFixed(1)+","+ty.toFixed(1);
          }else{
            tx=clamp((cardCxView-pan.x)/pan.rw*Wv,18,Wv-18);
            ty=clamp(((cardTopPad+cardHpx)-pan.y)/pan.rh*Hv,10,Hv-34);
            x1=+(x0+(tx-x0)*0.44).toFixed(1);
            y1=+(ty+Math.min(28,Math.max(12,(y0-ty)*0.26))).toFixed(1);
            pts=x0+","+y0+" "+x1+","+y1+" "+tx.toFixed(1)+","+y1+" "+tx.toFixed(1)+","+ty.toFixed(1);
          }
          lFlashA.classList.remove("go");
          lMainA.classList.toggle("instant",noAnim||wasOpen);
          cardA.classList.toggle("instant",noAnim||wasOpen);
          lMainA.setAttribute("points",pts);lFlashA.setAttribute("points",pts);
          lJointA.setAttribute("cx",x1);lJointA.setAttribute("cy",y1);
          lMainA.classList.add("on");lJointA.classList.add("on");cardA.classList.add("on");
        }
        /* Open Armory already framed cleanly on Bay I so hovering first-bay items keeps the camera completely stationary */
        var b0=d.items[0],b1=d.items[1];
        var bay1Cx=(b0&&b1&&b0.bay.split("·")[0]===b1.bay.split("·")[0])
          ?(((b0.box[0]+b0.box[2]*0.5)+(b1.box[0]+b1.box[2]*0.5))/200)
          :(b0?(b0.box[0]+b0.box[2]*0.5)/100:0.16);
        var initPan=computeArmoryPan(bay1Cx,0.52);
        applyArmoryPan(initPan.x,initPan.y,true);
        $$("[data-av-item]",host).forEach(function(r){
          r.addEventListener("pointerenter",function(){pickVA(+r.getAttribute("data-av-item"),false)});
          r.addEventListener("focus",function(){pickVA(+r.getAttribute("data-av-item"),false)});
          r.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();pickVA(+r.getAttribute("data-av-item"),false)});
        });
        $$(".av-hit",bgHost).forEach(function(h){
          h.addEventListener("pointerenter",function(){pickVA(+h.getAttribute("data-i"),false)});
          h.addEventListener("focus",function(){pickVA(+h.getAttribute("data-i"),false)});
          h.addEventListener("click",function(ev){ev.stopPropagation();pickVA(+h.getAttribute("data-i"),false)});
        });
        var cxBA=$(".av-cx",bgHost);if(cxBA)cxBA.addEventListener("click",function(ev){ev.stopPropagation();clearVA()});
        vaultA.addEventListener("click",function(ev){if(!ev.target.closest(".av-hit,.av-card"))clearVA()});
        clearVA();
      }
      $$("[data-av-sub-btn]",host).forEach(function(b){
        b.addEventListener("click",function(){
          var ns=b.getAttribute("data-av-sub-btn");
          if(onSubChange)onSubChange(ns);
          mountAtlasArmoryVault(host,m,ns,onSubChange);
        });
      });
      return;
    }
    if(sub==="software"){
      host.innerHTML=subBar+
        '<div class="av-soft-stage">'+
          '<img class="av-soft-img" src="assets/df-lab-chamber.webp" alt="" loading="eager" decoding="async">'+
          '<div class="av-soft-veil" aria-hidden="true"></div>'+
          '<div class="av-soft-cols">'+
            '<div class="av-soft-col">'+
              '<span class="av-sk">Category 01 · Validated Platforms</span>'+
              '<h4>Licensed, Industry-Validated Commercial Suites</h4>'+
              '<p>Core acquisition and examination rely on established commercial digital-forensics platforms aligned with published <strong>SWGDE</strong> guidance and <strong>NIST CFTT</strong> tool-testing methodologies.</p>'+
              '<ul>'+
                '<li>Mobile, filesystem, APFS/NTFS, cloud-export, and carrier CDR extraction &amp; parsing</li>'+
                '<li>Repeatable tool version, configuration, and SHA-256 hash documentation per exhibit</li>'+
                '<li>Independent dual-tool corroboration when material artifacts are contested</li>'+
              '</ul>'+
              '<small class="av-snote">Specific vendor names are published only once confirmed licensed under Atlas Forensics’ distinct operating entity.</small>'+
            '</div>'+
            '<div class="av-soft-col is-custom">'+
              '<span class="av-sk">Category 02 · Atlas Internal Engineering</span>'+
              '<h4>Atlas Custom Software &amp; Parsing Utilities</h4>'+
              '<p>Where push-button commercial exports stop short or bury key context, Atlas develops targeted internal utilities to parse, correlate, and illustrate preserved records transparently.</p>'+
              '<ul>'+
                '<li>SQLite WAL, freelist, and database schema parsers for manual recovery &amp; verification</li>'+
                '<li>Unified UTC timeline normalization across devices, cloud logs, and carrier records</li>'+
                '<li>Large-production discovery indexing and clear, source-linked visual exhibit builders</li>'+
              '</ul>'+
              '<small class="av-snote">Rule 702 / Daubert discipline: automated and custom tool outputs are treated strictly as <em>observations</em> and independently verified against underlying raw artifacts. Specific prior admissibility rulings are cited only where founder-verified.</small>'+
            '</div>'+
          '</div>'+
        '</div>';
    }else{
      host.innerHTML=subBar+
        '<div class="av-vault" data-m="'+m+'">'+
          '<div class="av-bg" style="background-image:url(\''+d.bg+'\')" aria-hidden="true"></div>'+
          '<div class="av-vig" aria-hidden="true"></div>'+
          '<div class="av-brk" aria-hidden="true"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i></div>'+
          '<svg class="av-svg" viewBox="0 0 728 406" preserveAspectRatio="none" aria-hidden="true">'+
            '<polyline class="av-lmain" points=""/>'+
            '<polyline class="av-lflash" points=""/>'+
            '<circle class="av-ljoint" cx="0" cy="0" r="2.2"/>'+
          '</svg>'+
          '<div class="av-hits">'+d.items.map(function(it,i){
            return '<button type="button" class="av-hit" data-i="'+i+'" style="left:'+it.box[0]+'%;top:'+it.box[1]+'%;width:'+it.box[2]+'%;height:'+it.box[3]+'%" aria-label="'+esc(it.title)+'">'+
              '<span class="av-pin" style="left:'+(it.anchor[0]*100)+'%;top:'+(it.anchor[1]*100)+'%" aria-hidden="true"></span>'+
            '</button>';
          }).join("")+'</div>'+
          '<div class="av-card" role="region" aria-live="polite">'+
            '<div class="av-chd"><span class="av-ck"></span><button type="button" class="av-cx" aria-label="Close readout">×</button></div>'+
            '<h4 class="av-ct"></h4>'+
            '<div class="av-cs"><small>Use Case</small><p class="av-cu"></p></div>'+
            '<div class="av-cs"><small>Case Relevance</small><p class="av-cr"></p></div>'+
          '</div>'+
        '</div>'+
        '<div class="av-tabs" role="tablist" aria-label="'+esc(m==="tscm"?"TSCM":"Digital Forensics")+' instrumentation bays">'+
          d.items.map(function(it,i){
            return '<button type="button" class="av-tb" data-i="'+i+'" data-m="'+m+'" role="tab" aria-selected="false"><span>'+it.n+'</span>'+esc(it.short)+'</button>';
          }).join("")+
        '</div>'+
        '<p class="av-cav">'+esc(d.cav)+'</p>';
      var vault=$(".av-vault",host),brk=$(".av-brk",host),lMain=$(".av-lmain",host),lFlash=$(".av-lflash",host),lJoint=$(".av-ljoint",host),card=$(".av-card",host);
      function clearV(){
        brk.classList.remove("on");lMain.classList.remove("on");lJoint.classList.remove("on");card.classList.remove("on");
        $$(".av-hit",host).forEach(function(h){h.classList.remove("on")});
        $$(".av-tb",host).forEach(function(t){t.classList.remove("on");t.setAttribute("aria-selected","false")});
      }
      function pickV(idx,instant){
        var it=d.items[idx];if(!it)return;
        $$(".av-hit",host).forEach(function(h,i){h.classList.toggle("on",i===idx)});
        $$(".av-tb",host).forEach(function(t,i){t.classList.toggle("on",i===idx);t.setAttribute("aria-selected",i===idx?"true":"false")});
        var bx=it.box[0],by=it.box[1],bw=it.box[2],bh=it.box[3];
        var px=bx+bw*it.anchor[0],py=by+bh*it.anchor[1];
        var noAnim=!!instant||reduced();
        brk.classList.toggle("instant",noAnim);
        brk.style.left=bx+"%";brk.style.top=by+"%";brk.style.width=bw+"%";brk.style.height=bh+"%";
        brk.classList.add("on");
        var Wv=728,Hv=406,dir=it.side==="r"?1:-1;
        var x0=+(Wv*px/100).toFixed(1),y0=+(Hv*py/100).toFixed(1);
        var x1=+(x0+dir*34).toFixed(1);
        var y1=Math.max(112,Math.min(222,+(y0+it.dy).toFixed(1)));
        var cardW=238;
        var x2=dir===1?Math.min(Wv-cardW-14,x1+30):Math.max(cardW+14,x1-30);
        var pts=x0+","+y0+" "+x1+","+y1+" "+x2+","+y1;
        lFlash.classList.remove("go");
        lMain.classList.toggle("instant",noAnim);card.classList.toggle("instant",noAnim);
        lMain.classList.remove("on");lJoint.classList.remove("on");
        lMain.setAttribute("points",pts);lFlash.setAttribute("points",pts);
        lJoint.setAttribute("cx",x1);lJoint.setAttribute("cy",y1);
        $(".av-ck",card).textContent=it.bay;
        $(".av-ct",card).textContent=it.title;
        $(".av-cu",card).textContent=it.use;
        $(".av-cr",card).textContent=it.rel;
        card.style.left=(dir===1?(x2/Wv*100):((x2-cardW)/Wv*100)).toFixed(2)+"%";
        card.style.top=(y1/Hv*100).toFixed(2)+"%";
        void lMain.getBoundingClientRect();
        lMain.classList.add("on");lJoint.classList.add("on");card.classList.add("on");
        if(!noAnim)lFlash.classList.add("go");
      }
      $$(".av-hit",host).forEach(function(h){
        h.addEventListener("pointerenter",function(){pickV(+h.getAttribute("data-i"),false)});
        h.addEventListener("focus",function(){pickV(+h.getAttribute("data-i"),false)});
        h.addEventListener("click",function(ev){ev.stopPropagation();pickV(+h.getAttribute("data-i"),false)});
      });
      $$(".av-tb",host).forEach(function(t){
        t.addEventListener("pointerenter",function(){pickV(+t.getAttribute("data-i"),false)});
        t.addEventListener("click",function(){pickV(+t.getAttribute("data-i"),false)});
      });
      var cxB=$(".av-cx",host);if(cxB)cxB.addEventListener("click",function(ev){ev.stopPropagation();clearV()});
      vault.addEventListener("click",function(ev){if(!ev.target.closest(".av-hit,.av-card"))clearV()});
      clearV();
    }
    $$("[data-av-sub-btn]",host).forEach(function(b){
      b.addEventListener("click",function(){
        var ns=b.getAttribute("data-av-sub-btn");
        if(onSubChange)onSubChange(ns);
        mountAtlasArmoryVault(host,m,ns,onSubChange);
      });
    });
  }
  window.__mountAtlasArmoryVault=mountAtlasArmoryVault;
  var whyMount=$("#whyArmoryMount"),whyVaultMode="df",whyDfSub="hardware";
  if(whyMount){
    mountAtlasArmoryVault(whyMount,whyVaultMode,whyDfSub,function(s){whyDfSub=s});
    $$("[data-why-vault]").forEach(function(b){
      b.addEventListener("click",function(){
        whyVaultMode=b.getAttribute("data-why-vault")==="tscm"?"tscm":"df";
        $$("[data-why-vault]").forEach(function(x){
          var on=(x.getAttribute("data-why-vault")===whyVaultMode);
          x.classList.toggle("is-on",on);x.setAttribute("aria-selected",on?"true":"false");
        });
        mountAtlasArmoryVault(whyMount,whyVaultMode,whyDfSub,function(s){whyDfSub=s});
      });
    });
  }
  window.__setWhyDivFilter=function(div){
    var d=(div==="df"||div==="tscm")?div:"all";
    var s6=$("#s6");if(s6)s6.setAttribute("data-why-div",d);
    $$("[data-why-div]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-why-div")===d?"true":"false")});
    if(d==="df"||d==="tscm"){
      whyVaultMode=d;
      $$("[data-why-vault]").forEach(function(x){
        var on=(x.getAttribute("data-why-vault")===d);
        x.classList.toggle("is-on",on);x.setAttribute("aria-selected",on?"true":"false");
      });
      if(whyMount)mountAtlasArmoryVault(whyMount,d,whyDfSub,function(s){whyDfSub=s});
    }
    var sub=$("#s6 .why-subline");
    if(sub){sub.textContent=d==="df"?"Digital Forensics":(d==="tscm"?"Technical Surveillance Countermeasures":"No Stone Unturned");sub.hidden=false;}
  };
  $$("#whyDivFilter [data-why-div]").forEach(function(b){
    b.addEventListener("click",function(){window.__setWhyDivFilter(b.getAttribute("data-why-div"))});
  });

  doc.addEventListener("keydown",function(e){
    if(e.key==="Enter"||e.key===" "){
      var li=e.target&&e.target.closest&&e.target.closest(".panel .loadout li[data-lo-idx]");
      if(li){e.preventDefault();li.click()}
    }
  });

  /* View Preferences Popover (#viewMenu · C1: Nomenclature, Visual / Era, Motion, Guided Walk) */
  var viewBtn=$("#viewMenuBtn"),viewMenu=$("#viewMenu");
  function positionViewMenu(){
    if(!viewBtn||!viewMenu)return;
    var er=ent?ent.getBoundingClientRect():{bottom:118};
    var br=viewBtn.getBoundingClientRect();
    viewMenu.style.top=Math.round(er.bottom+6)+"px";
    viewMenu.style.right=Math.max(12,Math.round(window.innerWidth-br.right))+"px";
  }
  function closeViewMenu(retFocus){
    if(!viewMenu)return;
    viewMenu.classList.remove("is-open");viewMenu.hidden=true;
    if(viewBtn){viewBtn.setAttribute("aria-expanded","false");if(retFocus)viewBtn.focus({preventScroll:true})}
  }
  function openViewMenu(){
    if(!viewMenu)return;
    if(typeof closeWhyMenu==="function")closeWhyMenu(false);
    if(typeof closeSvcMenu==="function")closeSvcMenu(false);
    if(typeof closeTeamMenu==="function")closeTeamMenu(false);
    if(typeof closeAttMenu==="function")closeAttMenu(false);
    closeSearchOverlay(false);
    positionViewMenu();
    syncMotionBtn();
    var vtLbl=$("#vmTourLbl"),vtBtn=$("#vmTourBtn");
    if(vtLbl)vtLbl.textContent=tour.on?"Pause Guided Walk":"Play Guided Walk";
    if(vtBtn)vtBtn.setAttribute("aria-pressed",tour.on?"true":"false");
    viewMenu.hidden=false;
    requestAnimationFrame(function(){viewMenu.classList.add("is-open")});
    if(viewBtn)viewBtn.setAttribute("aria-expanded","true");
  }
  window.closeViewMenu=closeViewMenu;
  if(viewBtn){
    viewBtn.addEventListener("click",function(e){e.stopPropagation();if(viewMenu.hidden)openViewMenu();else closeViewMenu(false)});
  }
  doc.addEventListener("click",function(e){
    if(viewMenu&&!viewMenu.hidden&&!e.target.closest("#viewMenu,#viewMenuBtn"))closeViewMenu(false);
    var ms=e.target.closest&&e.target.closest("[data-motion-set]");
    if(ms){
      var wantStatic=ms.getAttribute("data-motion-set")==="static";
      motionPref=wantStatic?"static":"motion";
      optInMotion=!wantStatic;
      if(wantStatic&&tour.on)stopTour();
      syncMotionBtn();
      if(typeof tourButtons==="function")tourButtons();
      toast(wantStatic?"Static mode (instant navigation) enabled.":"Smooth motion enabled.");
    }
    if(e.target.closest&&e.target.closest("#vmTourBtn")){
      setTimeout(function(){
        var vtLbl=$("#vmTourLbl"),vtBtn=$("#vmTourBtn");
        if(vtLbl)vtLbl.textContent=tour.on?"Pause Guided Walk":"Play Guided Walk";
        if(vtBtn)vtBtn.setAttribute("aria-pressed",tour.on?"true":"false");
      },60);
    }
  });
  window.addEventListener("resize",function(){if(viewMenu&&!viewMenu.hidden)positionViewMenu()});

  /* Local Instant RAM-Only Site Search (#atlasSearchOverlay, hotkey '/') — ZERO query logging, storage, or transmission */
  var sBtn=$("#atlasSearchBtn"),sOv=$("#atlasSearchOverlay"),sInp=$("#atlasSearchInput"),sRes=$("#atlasSearchResults"),sCls=$("#atlasSearchClose");
  var sActIdx=0,sMatches=[];
  var SEARCH_INDEX=[
    {t:"Home",cat:"Main",kw:"start landing gallery rotunda",desc:"Main sanctuary entry and navigation hub.",run:function(){route("home")}},
    {t:"Services · Three Divisions",cat:"Services",kw:"explore solutions forum agora divisions",desc:"Digital Forensics, Express Legal Services, and TSCM.",run:function(){route("services")}},
    {t:"Digital Forensics",cat:"Division",kw:"df evidence phone computer cloud network csli argus",desc:"Preservation, acquisition, analysis & expert testimony across five disciplines.",run:function(){pushRouteHash("#services/digital-forensics");window.__navigateToDivision("df","",false)}},
    {t:"Mobile Device Imaging & Analysis",cat:"Digital Forensics",kw:"iphone ios android phone text sms deleted extraction",desc:"iOS & Android preservation, native messaging apps & deleted artifact recovery.",run:function(){pushRouteHash("#services/digital-forensics");window.__navigateToDivision("df","mobile",false)}},
    {t:"Computer Imaging & Analysis",cat:"Digital Forensics",kw:"mac windows pc laptop hdd ssd nvme m2 hard drive external",desc:"Mac & Windows desktops, laptops, HDDs, SSDs, M.2 NVMe & external drives.",run:function(){pushRouteHash("#services/digital-forensics");window.__navigateToDivision("df","computer",false)}},
    {t:"Cloud Account Analysis",cat:"Digital Forensics",kw:"icloud google m365 microsoft email gmail drive export",desc:"Authorized iCloud, Google, M365, email & account exports.",run:function(){pushRouteHash("#services/digital-forensics");window.__navigateToDivision("df","cloud",false)}},
    {t:"Network Analysis",cat:"Digital Forensics",kw:"router firewall logs ip traffic access correlation",desc:"Router/firewall logs, IP context & network access correlation.",run:function(){pushRouteHash("#services/digital-forensics");window.__navigateToDivision("df","netdf",false)}},
    {t:"Carrier Records & CSLI",cat:"Digital Forensics",kw:"cell tower sector mapping cdr call detail records utc location",desc:"Mobile CDRs, cell-site sector coverage mapping & UTC timelines.",run:function(){pushRouteHash("#services/digital-forensics");window.__navigateToDivision("df","csli",false)}},
    {t:"Digital Forensics · Tools & Capabilities",cat:"Equipment",kw:"tools capabilities equipment software custom scripts daubert rule 702 swgde nist cftt",desc:"Equipment overview and separation of validated commercial suites vs. Atlas custom utilities.",run:function(){pushRouteHash("#services/digital-forensics");window.__navigateToDivision("df","__tools",false)}},
    {t:"Technical Surveillance Countermeasures (TSCM)",cat:"Division",kw:"counter surveillance unauthorized monitoring wiretap tracker camera",desc:"Physical and electronic counter-surveillance across five core sectors.",run:function(){pushRouteHash("#services/tscm-hub");window.__navigateToDivision("tscm","",false)}},
    {t:"Vehicle TSCM",cat:"TSCM",kw:"car truck gps tracker obd harness cavity inspection",desc:"Physical, RF, thermal & diagnostic tracker inspection for vehicles.",run:function(){pushRouteHash("#services/tscm-hub");window.__navigateToDivision("tscm","veh",false)}},
    {t:"Residential TSCM",cat:"TSCM",kw:"home house apartment bedroom family privacy camera microphone",desc:"Private residence inspections for personal, civil, and family matters.",run:function(){pushRouteHash("#services/tscm-hub");window.__navigateToDivision("tscm","res",false)}},
    {t:"Corporate TSCM",cat:"TSCM",kw:"office boardroom conference suite executive meeting",desc:"Offices, boardrooms, chambers & executive suites.",run:function(){pushRouteHash("#services/tscm-hub");window.__navigateToDivision("tscm","corp",false)}},
    {t:"Wiretap / Line Inspection",cat:"TSCM",kw:"landline telephone handset jack copper wiring tap",desc:"Landline handset, premises wiring & demarcation line checks.",run:function(){pushRouteHash("#services/tscm-hub");window.__navigateToDivision("tscm","wiretap",false)}},
    {t:"Cyber & Network TSCM",cat:"TSCM",kw:"wifi wi-fi rogue ap router iot wireless network",desc:"Wi-Fi spectrum, rogue access points, router & local network review.",run:function(){pushRouteHash("#services/tscm-hub");window.__navigateToDivision("tscm","cyber",false)}},
    {t:"TSCM · Tools & Capabilities",cat:"Equipment",kw:"tools capabilities equipment nljd non linear junction detector spectrum analyzer thermal optical",desc:"TSCM instrumentation categories and capability overview inside the TSCM division.",run:function(){pushRouteHash("#services/tscm-hub");window.__navigateToDivision("tscm","__tools",false)}},
    {t:"Express Legal Services",cat:"Division",kw:"records retrieval field investigation subpoena process service hermes",desc:"Urgent legal support coordinated via independent strategic partners.",run:function(){pushRouteHash("#services/express");window.__navigateToDivision("express","",false)}},
    {t:"Strategic Partners Map",cat:"Express Legal",kw:"guardian legal solutions gls principled investigations group pig hermes",desc:"Independent partner directory coordinated under Express Legal.",run:function(){route("partners")}},
    {t:"Atlas Operating Procedures",cat:"Why Atlas",kw:"sop standard industry advantage parity table",desc:"Industry standard compared alongside the Atlas Advantage.",run:function(){route("why")}},
    {t:"I · Digital Evidence & Acquisition",cat:"DF · SOP",kw:"sop courier pickup logistics property room dropoff intake hash write blocker operating procedures",desc:"Digital Forensics SOP · Read-only preservation, discovery intake & pickup logistics.",run:function(){pushRouteHash("#services/evidence");window.__navigateToDivision("df","__sop:0",false)}},
    {t:"II · Chain of Custody & Preservation",cat:"DF · SOP",kw:"sop faraday barcode seal vault transfer sha256 hash log operating procedures",desc:"Digital Forensics SOP · Barcode-only isolation, encrypted storage & signed transfer logs.",run:function(){pushRouteHash("#services/custody");window.__navigateToDivision("df","__sop:1",false)}},
    {t:"III · Analysis, Verification & Reporting",cat:"DF · SOP",kw:"sop sqlite wal raw artifact manual verification competing hypothesis rule 702 daubert report",desc:"Digital Forensics SOP · Manual verification beneath automated flags & modular reports.",run:function(){pushRouteHash("#services/digital-forensics/sop");window.__navigateToDivision("df","__sop:2",false)}},
    {t:"IV · Discreet & Safety-Sensitive Matters",cat:"DF · SOP",kw:"sop confidential domestic advocate neutral billing contact window loaner",desc:"Digital Forensics SOP · Client-controlled contact windows & advocate coordination.",run:function(){pushRouteHash("#services/discreet");window.__navigateToDivision("df","__sop:3",false)}},
    {t:"TSCM · Operating Procedures",cat:"TSCM · SOP",kw:"sop counter surveillance sweep scoping rf spectrum nljd thermal optical verification",desc:"Four-stage TSCM inspection sequence with explicit technical limits (no guarantees).",run:function(){pushRouteHash("#services/tscm-hub/sop");window.__navigateToDivision("tscm","__sop",false)}},
    {t:"Atlas Advantage · ARGUS Portal & Themis",cat:"Why Atlas",kw:"portal case management status updates correspondence research training peer review",desc:"Logged status, Themis custody ledger & ongoing examiner readiness.",run:function(){route("why-portal")}},
    {t:"About Us · Founding Pillars (I–VII)",cat:"About Us",kw:"values virtues stand for integrity defensibility transparency trust",desc:"The seven classical virtues guiding Atlas Forensics.",run:function(){pushRouteHash("#team");enterAboutTenets(false)}},
    {t:"Founders’ Frieze · Leadership",cat:"About Us",kw:"team nathan goldman phillip jones seth wechsler bio cv",desc:"Meet Nathan Goldman, Phillip Jones, and Seth Wechsler.",run:function(){ascendToFrieze(960)}},
    {t:"Attorney Resources · Ready-to-File Packets",cat:"Attorney Tools",kw:"motion funding order court appointed privately retained cja civil criminal ocr prefill local pdf",desc:"Local browser-only motion, order & engagement packets (zero upload).",run:function(){route("counsel")}},
    {t:"Open a Case · Contact Intake",cat:"Action",kw:"retain schedule call zoom consultation pickup urgent",desc:"Confidential consultation request — call, Zoom, or office conference.",run:function(){route("retain")}}
  ];
  function renderSearch(q){
    if(!sRes)return;
    var terms=String(q||"").toLowerCase().trim().split(/\s+/).filter(Boolean);
    sMatches=terms.length?SEARCH_INDEX.filter(function(it){
      var hay=(it.t+" "+it.cat+" "+it.kw+" "+it.desc).toLowerCase();
      return terms.every(function(w){return hay.indexOf(w)>=0});
    }):SEARCH_INDEX.slice(0,10);
    sActIdx=0;
    if(!sMatches.length){
      sRes.innerHTML='<div class="as-empty">No matching destinations. Try “mobile”, “vehicle TSCM”, “equipment”, “funding motion”, or “founders”.</div>';
      return;
    }
    sRes.innerHTML=sMatches.map(function(it,i){
      return '<button type="button" class="as-item'+(i===0?' is-act':'')+'" data-si="'+i+'" role="option" aria-selected="'+(i===0?'true':'false')+'">'+
        '<span class="asi-main"><b>'+esc(it.t)+'</b><small>'+esc(it.desc)+'</small></span>'+
        '<span class="asi-cat">'+esc(it.cat)+'</span>'+
      '</button>';
    }).join("");
  }
  function openSearchOverlay(){
    if(!sOv)return;
    if(typeof closeWhyMenu==="function")closeWhyMenu(false);
    if(typeof closeSvcMenu==="function")closeSvcMenu(false);
    if(typeof closeTeamMenu==="function")closeTeamMenu(false);
    if(typeof closeAttMenu==="function")closeAttMenu(false);
    closeViewMenu(false);
    sOv.hidden=false;
    if(sInp){sInp.value="";renderSearch("")}
    requestAnimationFrame(function(){sOv.classList.add("is-open");sInp&&sInp.focus()});
    AtlasTelemetry.feature("search_open");
  }
  function closeSearchOverlay(retFocus){
    if(!sOv||sOv.hidden)return;
    sOv.classList.remove("is-open");sOv.hidden=true;
    if(sInp)sInp.value="";
    if(retFocus&&sBtn)sBtn.focus({preventScroll:true});
  }
  window.closeSearchOverlay=closeSearchOverlay;
  if(sBtn)sBtn.addEventListener("click",function(e){e.stopPropagation();openSearchOverlay()});
  if(sCls)sCls.addEventListener("click",function(){closeSearchOverlay(true)});
  if(sOv)sOv.addEventListener("click",function(e){
    if(e.target===sOv){closeSearchOverlay(true);return}
    var item=e.target.closest&&e.target.closest(".as-item[data-si]");
    if(item){
      var hit=sMatches[+item.getAttribute("data-si")];
      closeSearchOverlay(false);
      if(hit&&hit.run)hit.run();
    }
  });
  if(sInp){
    sInp.addEventListener("input",function(){renderSearch(sInp.value)});
    sInp.addEventListener("keydown",function(e){
      if(e.key==="Escape"){e.preventDefault();closeSearchOverlay(true);return}
      if(!sMatches.length)return;
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){
        e.preventDefault();
        sActIdx=(sActIdx+(e.key==="ArrowDown"?1:-1)+sMatches.length)%sMatches.length;
        $$(".as-item",sRes).forEach(function(b,i){
          b.classList.toggle("is-act",i===sActIdx);
          b.setAttribute("aria-selected",i===sActIdx?"true":"false");
          if(i===sActIdx)b.scrollIntoView({block:"nearest"});
        });
      }else if(e.key==="Enter"){
        e.preventDefault();
        var hit=sMatches[sActIdx];
        closeSearchOverlay(false);
        if(hit&&hit.run)hit.run();
      }
    });
  }
  doc.addEventListener("keydown",function(e){
    if(e.key==="Escape"){
      if(sOv&&!sOv.hidden){e.preventDefault();closeSearchOverlay(true);return}
      if(viewMenu&&!viewMenu.hidden){e.preventDefault();closeViewMenu(true);return}
    }
    var t=e.target;
    if(e.key==="/"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!(t&&t.matches&&t.matches("input,select,textarea,[contenteditable]"))){
      e.preventDefault();openSearchOverlay();
    }
  },true);

  /* Collapsible Left Grouped Bundle Library Rail (#s8 Stage 2) */
  var cw=$("#counselWorkspace"),cColBtn=$("#cmCollapseBtn"),cExpTab=$("#cmExpandTab"),cRailBody=$("#cmRailBody");
  function setCounselRailCollapsed(collapsed){
    if(!cw)return;
    cw.classList.toggle("is-rail-collapsed",!!collapsed);
    if(cColBtn)cColBtn.setAttribute("aria-expanded",collapsed?"false":"true");
    if(cExpTab){cExpTab.hidden=!collapsed;cExpTab.setAttribute("aria-expanded",collapsed?"false":"true")}
    if(cRailBody)cRailBody.hidden=!!collapsed;
  }
  if(cColBtn)cColBtn.addEventListener("click",function(){setCounselRailCollapsed(true)});
  if(cExpTab)cExpTab.addEventListener("click",function(){setCounselRailCollapsed(false)});

  /* Subtle hover/focus Peek Window ("window into the place you're going" before committing to jump) */
  var peekEl=doc.createElement("aside");
  peekEl.id="atlasPeekCard";
  peekEl.setAttribute("role","tooltip");
  peekEl.hidden=true;
  doc.body.appendChild(peekEl);
  var PEEK_MAP={
    "tools:df":{k:"Window · Digital Forensics Vault",t:"Hardware Vault & Equipment",thumb:"assets/df-armory-vault.webp",tone:"df",
      d:"Inspect all 6 write-protection, imaging, mobile dock, and Faraday bays — plus our Daubert / Rule 702 split of validated commercial suites vs. Atlas custom internal utilities.",
      foot:"Click to open in-place · ← Digital Forensics returns"},
    "tools:tscm":{k:"Window · TSCM Vault",t:"TSCM Instrumentation Categories",thumb:"assets/tscm-armory-real.webp",tone:"tscm",
      d:"Explore all 6 counter-surveillance bays: NLJD wand, monitoring headphones, directional RF antennas, broadband spectrum analyzer, optical/thermal imagers & line diagnostics.",
      foot:"Click to open in-place · ← TSCM returns"},
    "why:df":{k:"Window · Operating Procedures",t:"Atlas Operating Procedures (DF Focus)",tone:"df",
      d:"Side-by-side table comparing charitable industry standards against the Atlas Advantage across 5 engagement stages, pre-focused on Digital Forensics.",
      foot:"Click to jump — ← Back returns here"},
    "why:tscm":{k:"Window · Operating Procedures",t:"Atlas Operating Procedures (TSCM Focus)",tone:"tscm",
      d:"Five engagement stages comparing baseline expectations against Atlas procedures, pre-focused on Technical Surveillance Countermeasures.",
      foot:"Click to jump — ← Back returns here"},
    "why:all":{k:"Window · Why Atlas",t:"Atlas Operating Procedures",tone:"gold",
      d:"“No Stone Left Unturned” — 5-stage Industry Standard vs. Atlas Advantage ledger.",
      foot:"Click to jump — ← Back returns here"},
    "why:portal":{k:"Window · Atlas Advantage",t:"ARGUS Portal, Themis & Readiness",tone:"df",
      d:"Logged case status and correspondence in ARGUS, serialized tamper-evident handoffs in Themis Custody, plus examiner research, training & peer review.",
      foot:"Click to jump — ← Back returns here"},
    "why:reports":{k:"Window · Redacted Sample Library",t:"Anonymized Case Files & Exhibits",tone:"gold",
      d:"Browse 4 synthetic, redacted work-product folios — Examination Report, Chain-of-Custody Log, Expert Declaration, and TSCM Observations — with interactive redaction codes.",
      foot:"Click to jump — ← Back returns here"},
    "partners":{k:"Window · Express Legal",t:"Strategic Partners Map",tone:"exp",
      d:"Independent partner entities coordinated under Express Legal: Guardian Legal Solutions, Principled Investigations Group, and the reserved Hermes slot.",
      foot:"Click to jump — ← Back returns here"},
    "stop:1":{k:"Window · Why Atlas Protocol I",t:"Digital Evidence & Acquisition",tone:"df",
      d:"Read-only write-blocked imaging across phones, Mac/Windows drives, cloud exports, plus large-production intake, courier pickup & property-room scheduling.",
      foot:"Click to jump — ← Back returns here"},
    "stop:4":{k:"Window · Why Atlas Protocol II",t:"Chain of Custody & Preservation",tone:"df",
      d:"Barcode-only Faraday isolation, hardware write-blockers, access-controlled encrypted vaults, and UTC transfer logs verified with SHA-256 hashes.",
      foot:"Click to jump — ← Back returns here"},
    "stop:5":{k:"Window · Why Atlas Protocol III",t:"Discreet & Safety-Sensitive Matters",tone:"gold",
      d:"Client-controlled call windows, neutral billing descriptors, advocate coordination, minimized identifiers, and proposed hardened loaner handsets.",
      foot:"Click to jump — ← Back returns here"},
    "sample:sp-report":{k:"Window · Redacted Folio I (A-01)",t:"Sample Examination Report",tone:"df",
      d:"Anonymized digital forensics report showing SHA-256 hashes, messaging/WAL recovery distinctions, and explicit methodological limits.",
      foot:"Click to open preview inline right below"},
    "sample:sp-custody":{k:"Window · Redacted Folio II (A-02)",t:"Sample Chain-of-Custody Log",tone:"df",
      d:"Synthetic UTC handoff ledger covering pickup, Faraday seal numbers, vault storage, examiner checkout, peer review & return.",
      foot:"Click to open preview inline right below"},
    "sample:sp-decl":{k:"Window · Redacted Folio III (A-03)",t:"Sample Expert Declaration",tone:"exp",
      d:"Structured declaration draft pairing qualifications, item references, and tool versions with attorney-editable review markers.",
      foot:"Click to open preview inline right below"},
    "sample:sp-tscm":{k:"Window · Redacted Folio IV (A-04)",t:"Sample TSCM Observation Report",tone:"tscm",
      d:"Anonymized inspection record noting exact spaces checked, NLJD/RF/thermal/optical/line methods used, physical verification & no-guarantee limitation.",
      foot:"Click to open preview inline right below"},
    "term:swgde":{k:"Quick Reference · Standard",t:"SWGDE Guidelines",tone:"df",d:"Scientific Working Group on Digital Evidence — consensus peer-reviewed best practices for acquiring, preserving, and examining digital and multimedia evidence.",foot:"Reference note · stays on this page"},
    "term:cftt":{k:"Quick Reference · Standard",t:"NIST CFTT Program",tone:"df",d:"National Institute of Standards and Technology Computer Forensics Tool Testing — independent methodology establishing how forensic tools are tested and validated.",foot:"Reference note · stays on this page"},
    "term:nljd":{k:"Quick Reference · TSCM Instrument",t:"Non-Linear Junction Detector (NLJD)",tone:"tscm",d:"Detects semiconductor junctions inside walls, fixtures, upholstery, and vehicles even when a concealed device is powered off, dormant, or not transmitting RF.",foot:"Reference note · stays on this page"},
    "term:wal":{k:"Quick Reference · Database Artifact",t:"SQLite WAL (Write-Ahead Log)",tone:"df",d:"Temporary companion database file holding recent mobile/app changes before checkpointing — manual parsing often clarifies whether messages were deleted or synced.",foot:"Reference note · stays on this page"},
    "term:csli":{k:"Quick Reference · Carrier Records",t:"Cell-Site Location Information (CSLI)",tone:"df",d:"Carrier-logged tower and directional antenna sector records showing approximate service area (not pinpoint GPS), always mapped with explicit coverage-gap boundaries.",foot:"Reference note · stays on this page"},
    "term:sha256":{k:"Quick Reference · Integrity",t:"SHA-256 Cryptographic Hash",tone:"df",d:"Unique mathematical fingerprint computed over preserved bytes — even a single altered bit produces a completely different hash, verifying unaltered copies.",foot:"Reference note · stays on this page"},
    "term:faraday":{k:"Quick Reference · Signal Isolation",t:"RF-Shielded Faraday Enclosure",tone:"tscm",d:"Conductive shielded pouch/enclosure blocking cellular, Wi-Fi, and Bluetooth signals so seized or staged devices cannot be remotely wiped or synced in transit.",foot:"Reference note · stays on this page"}
  };
  var peekT=0,peekHideT=0,peekAnchor=null;
  function resolvePeekKey(el){
    if(!el||!el.getAttribute)return null;
    if(el.hasAttribute("data-peek"))return el.getAttribute("data-peek");
    if(el.hasAttribute("data-open-div-tools"))return "tools:"+(el.getAttribute("data-open-div-tools")==="tscm"?"tscm":"df");
    if(el.hasAttribute("data-open-why-div"))return "why:"+(el.getAttribute("data-open-why-div")||"all");
    if(el.hasAttribute("data-read"))return "sample:"+el.getAttribute("data-read");
    if(el.hasAttribute("data-stop-jump"))return "stop:"+el.getAttribute("data-stop-jump");
    var dg=el.getAttribute("data-go");
    if(dg==="why")return "why:all";
    if(dg==="why-portal")return "why:portal";
    if(dg==="why-reports")return "why:reports";
    if(dg==="partners")return "partners";
    return null;
  }
  function hidePeek(){
    clearTimeout(peekT);clearTimeout(peekHideT);
    peekAnchor=null;
    peekEl.classList.remove("is-on");
    peekEl.hidden=true;
  }
  function showPeek(el,key){
    /* Floating peek card overlay removed per user request */
    return;
  }
  function _unusedShowPeek(el,key){
    var info=PEEK_MAP[key];if(!info||!desk())return;
    /* Do not double-overlay inside open dropdown menus or the top ribbon itself */
    if(el.closest("#ent,#svcMenu,#whyMenu,#teamMenu,#attMenu,#viewMenu,#atlasSearchOverlay,#dock"))return;
    peekAnchor=el;
    peekEl.setAttribute("data-tone",info.tone||"df");
    peekEl.innerHTML=(info.thumb?'<div class="apk-thumb" style="background-image:url(\''+info.thumb+'\')" aria-hidden="true"></div>':'')+
      '<div class="apk-body">'+
        '<span class="apk-k">'+esc(info.k)+'</span>'+
        '<strong class="apk-t">'+esc(info.t)+'</strong>'+
        '<p class="apk-d">'+esc(info.d)+'</p>'+
        '<span class="apk-f">'+esc(info.foot)+'</span>'+
      '</div>';
    peekEl.hidden=false;
    var r=el.getBoundingClientRect();
    var pw=294,ph=peekEl.offsetHeight||136;
    var left=clamp(r.left+(r.width-pw)*0.25,14,window.innerWidth-pw-14);
    var top=(r.top-ph-12>ENT+8)?(r.top-ph-12):Math.min(window.innerHeight-ph-14,r.bottom+12);
    peekEl.style.left=Math.round(left)+"px";
    peekEl.style.top=Math.round(top)+"px";
    requestAnimationFrame(function(){peekEl.classList.add("is-on")});
  }
  var PEEK_SEL="[data-peek],[data-open-div-tools],[data-open-why-div],[data-read],[data-stop-jump],.dmb-sop,.whg-card,.wws-step,.th-link,.aa-jump-chip";
  doc.addEventListener("pointerover",function(e){
    if(e.target&&e.target.closest&&e.target.closest("#atlasPeekCard")){clearTimeout(peekHideT);return}
    var el=e.target&&e.target.closest&&e.target.closest(PEEK_SEL);
    if(!el)return;
    var key=resolvePeekKey(el);if(!key||!PEEK_MAP[key])return;
    clearTimeout(peekHideT);
    if(peekAnchor===el&&!peekEl.hidden)return;
    clearTimeout(peekT);
    peekT=setTimeout(function(){showPeek(el,key)},210);
  });
  doc.addEventListener("pointerout",function(e){
    var el=e.target&&e.target.closest&&(e.target.closest(PEEK_SEL)||e.target.closest("#atlasPeekCard"));
    if(!el)return;
    var rel=e.relatedTarget;
    if(rel&&rel.closest&&(rel.closest("#atlasPeekCard")||rel.closest(PEEK_SEL)===peekAnchor))return;
    clearTimeout(peekT);
    peekHideT=setTimeout(hidePeek,160);
  });
  doc.addEventListener("focusin",function(e){
    var el=e.target&&e.target.closest&&e.target.closest(PEEK_SEL);
    var key=el&&resolvePeekKey(el);
    if(key&&PEEK_MAP[key]){clearTimeout(peekHideT);peekT=setTimeout(function(){showPeek(el,key)},240)}
  });
  doc.addEventListener("focusout",function(){clearTimeout(peekT);peekHideT=setTimeout(hidePeek,120)});
  doc.addEventListener("pointerdown",hidePeek,true);
  doc.addEventListener("wheel",hidePeek,{passive:true});

  /* Subtle inline term annotation inside focused service detail panels (hoverable blips without leaving the scene) */
  function annotateInlineRefs(rootEl){
    if(!rootEl)return;
    var rules=[
      [/\b(SWGDE)\b/g,"term:swgde"],
      [/\b(NIST CFTT)\b/g,"term:cftt"],
      [/\b(NLJD)\b/g,"term:nljd"],
      [/\b(SQLite WAL|WAL)\b/g,"term:wal"],
      [/\b(CSLI)\b/g,"term:csli"],
      [/\b(SHA-256)\b/g,"term:sha256"],
      [/\b(Faraday)\b/g,"term:faraday"]
    ];
    $$(".sh-ov-list li,.sh-proc-steps small,.sh-limit-note,.ag-sc-lead",rootEl).forEach(function(node){
      if(node.getAttribute("data-refs-done")==="1")return;
      node.setAttribute("data-refs-done","1");
      var h=node.innerHTML,seen={};
      rules.forEach(function(rl){
        if(seen[rl[1]])return;
        var replaced=false;
        h=h.replace(rl[0],function(m){
          if(replaced)return m;
          replaced=true;seen[rl[1]]=1;
          return '<span class="atlas-ref" tabindex="0" data-peek="'+rl[1]+'">'+m+'</span>';
        });
      });
      node.innerHTML=h;
    });
  }
  var svcObsRoot=$("#svcHubRoot");
  if(svcObsRoot&&window.MutationObserver){
    new MutationObserver(function(){annotateInlineRefs(svcObsRoot)}).observe(svcObsRoot,{childList:true,subtree:true});
    annotateInlineRefs(svcObsRoot);
  }

  if(typeof syncBackBtn==="function")syncBackBtn();
  window.__v47Debug={openSearch:openSearchOverlay,closeSearch:closeSearchOverlay,openView:openViewMenu,closeView:closeViewMenu,setRailCollapsed:setCounselRailCollapsed,setWhyDiv:window.__setWhyDivFilter,showPeekKey:function(sel){var e=$(sel);var k=resolvePeekKey(e);if(e&&k)showPeek(e,k);return {ok:!!(e&&k),key:k}},hidePeek:hidePeek,searchCount:function(){return SEARCH_INDEX.length}};
})();

/* test hook (read-only + QA helpers): exposes camera, colorway & layout variation state */
window.__atlasWalk={state:function(){return {c:A.c.v,asc:A.asc.v,target:cT,base:gBase,tour:tour.on,tscmMode:curMode,snakeTrack:snakeTrack,optIn:optInMotion,stone:root.getAttribute("data-stone"),whyVar:whyVar,inTeam:body.classList.contains("in-team"),homeFocus:homeFocus,homeHover:homeHover,page:activeRouteKey(),sky:curSky.state,prefs:Object.assign({},varPrefs)}},go:function(k,d,f){return goStop(k,d,f)},step:function(d){var seq=SNAKE_ORDER[snakeTrack]||SNAKE_ORDER.df;var ni=clamp(snakeIdxFor(Math.round(A.c.v))+d,0,seq.length-1);var nd=seq[ni];if(nd.k===8&&nd.tm)setTscmMode(nd.tm);A.c.v=nd.k;A.c.to=nd.k;A.c.mode=null;cT=nd.k;render();syncSnakePills()},setSnake:function(t){setSnakeTrack(t)},snap:function(){measure();render()},team:function(){return ascend()},tscm:function(m){return setTscmMode(m)},stone:function(m){return setStone(m)},whyVar:function(v){return setWhyVar(v)},setVar:function(p,v){return applyPageVariant(p,v,true,false)},resetVars:function(){return resetAllVariants(false)},homeFocus:function(w){return setHomeFocus(w)},homeHover:function(w){return setHomeHover(w)},setWeather:function(s,src,persist){setOfficeWeather(s,src||"preview fixture",!!persist);return Object.assign({},curSky)},weatherState:function(){return Object.assign({office:OFFICE_WEATHER_CFG.officeLabel,endpointConfigured:!!OFFICE_WEATHER_CFG.endpoint,usesVisitorLocation:false},curSky)},testStalledWeather:function(timeoutMs){setOfficeWeather("neutral","neutral default",true);return fetchOfficeWeatherWithTimeout(function(sig){return new Promise(function(_,rej){if(sig)sig.addEventListener("abort",function(){rej(Object.assign(new Error("aborted"),{name:"AbortError"}))})})},timeoutMs||220)},bridgeState:function(){return Object.assign({},aabLast)},openWhyMenu:function(on){if(on)openWhyMenu(false);else closeWhyMenu(false);return !whyMenu.hidden},openSvcMenu:function(on){if(on)openSvcMenu(false);else closeSvcMenu(false);return !svcMenu.hidden},openTeamMenu:function(on){if(on)openTeamMenu(false);else closeTeamMenu(false);return !teamMenu.hidden},openAttMenu:function(on){if(on)openAttMenu(false);else closeAttMenu(false);return !attMenu.hidden},demoPageLoader:function(on,msg){setPageLoader(on,msg);return aplEl?aplEl.classList.contains("is-on"):false},rotundaState:function(){return window.__rotundaState?window.__rotundaState():null},openDockJump:function(on){toggleDockJump(on);return !dockJumpMenu.hidden},setMotionStatic:function(st){motionPref=st?"static":"motion";optInMotion=!st;syncMotionBtn();return reduced()},openMobileNav:function(on){toggleMenu(on);return !mobDrawer.hidden},bioCarState:function(){return {slug:curFounderSlug,idx:curFounderIdx,phase:bioCar.phase,pausedManual:bioCar.pausedManual,pausedBy:Array.from(bioCar.pausedBy),orbitCount:bioCar.orbitCount,lastDir:bioCar.lastDir,forceLongBio:bioCar.forceLongBio}},setBioLong:function(on){bioCar.forceLongBio=!!on;if(curFounderSlug)openDossier(curFounderSlug,null,true,0,true)},stepFounder:function(d){stepFounder(d,"api")},checkRibbon:function(){syncRibbonCompactMode();var er=ent.getBoundingClientRect();var fr=$("#ent .frieze").getBoundingClientRect();var compact=root.classList.contains("nav-compact");var items=compact?[]:$$("#navList>li>a").map(function(a){var r=a.getBoundingClientRect();return {txt:a.textContent.trim(),top:Math.round(r.top),bot:Math.round(r.bottom),left:Math.round(r.left),right:Math.round(r.right),h:Math.round(r.height),fs:parseFloat(getComputedStyle(a).fontSize),clipped:a.scrollWidth>a.clientWidth+2||r.right>fr.right+1}});var rows=items.length?(items.reduce(function(acc,x){if(!acc.some(function(y){return Math.abs(y-x.top)<=6}))acc.push(x.top);return acc},[]).length):1;var mb=menuBtn.getBoundingClientRect();return {innerW:window.innerWidth,entH:Math.round(er.height),compact:compact,itemCount:items.length,rows:compact?1:rows,anyClipped:compact?(mb.right>window.innerWidth+1):items.some(function(x){return x.clipped}),minFontPx:items.length?Math.min.apply(null,items.map(function(x){return x.fs})):parseFloat(getComputedStyle(menuBtn).fontSize),menuBtnVisible:compact&&(mb.width>0&&mb.right<=window.innerWidth+1),whyMenuOpen:whyMenu?!whyMenu.hidden:false,svcMenuOpen:svcMenu?!svcMenu.hidden:false,mobileDrawerOpen:mobDrawer?!mobDrawer.hidden:false,items:items}},demoWait:function(action,sel,text){var el=$(sel||"#sweepPlate");if(!el)return false;if(action==="begin"){AtlasWait.begin(el,text||"Loading Residential TSCM scene…");return true}if(action==="end"){AtlasWait.end(el);return true}if(action==="error"){AtlasWait.error(el,text||"Scene image unavailable. Fallback preserved.");return true}return AtlasWait.isShowing(el)}};
})();
