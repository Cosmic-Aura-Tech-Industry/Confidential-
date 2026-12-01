export type EvidenceArtifactType =
  | "batarang"
  | "toxin_vial"
  | "cipher_cube"
  | "arkham_helmet";

export interface TimelineEvent {
  progress: number; // 0 - 100
  timestamp: string;
  label: string;
  detail: string;
}

export interface CaseFile {
  id: string;
  code: string;
  title: string;
  district: string;
  status: "ACTIVE RECONSTRUCTION" | "ENCRYPTED SURVEILLANCE" | "CASE CLOSED";
  threatLevel: "CRITICAL" | "ELEVATED" | "CONTAINED";
  artifact: EvidenceArtifactType;
  artifactName: string;
  summary: string;
  forensicFindings: string[];
  trajectoryVelocity: string;
  chemicalSignature: string;
  timeline: TimelineEvent[];
}

export interface AgencyDivision {
  id: string;
  protocolCode: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  clearance: string;
  responseTime: string;
}

export interface GothamDistrict {
  id: string;
  name: string;
  sector: string;
  threatIndex: number; // 0 - 100
  status: "LOCKDOWN" | "PATROL ACTIVE" | "CONTAINED" | "ANOMALY DETECTED";
  incidents24h: number;
  assetAssigned: string;
  eta: string;
  coords: { x: number; y: number }; // percentage on tactical radar
  brief: string;
}

export interface Operative {
  id: string;
  codename: string;
  role: string;
  clearance: string;
  specialty: string;
  status: "ON OVERWATCH" | "COMMS ONLINE" | "STANDBY";
  bio: string;
  metrics: { label: string; value: string }[];
}

export const AGENCY_DIVISIONS: AgencyDivision[] = [
  {
    id: "forensics",
    protocolCode: "PRT-01 // FORENSICS",
    title: "Crime Scene & Ballistic Reconstruction",
    subtitle: "Sub-millimeter 3D trajectory & cellular residue mapping",
    description:
      "Inspired by WayneTech Detective Vision optics, our forensic suite reconstructs shattered glass vectors, ballistic ricochets, and micro-particle DNA traces in real time without disturbing physical evidence.",
    capabilities: [
      "3D Impact Vector Rewind",
      "Trace Chemical Spectrometry",
      "Acoustic Echo Triangulation",
    ],
    clearance: "LEVEL 5 - BATCOMPUTER",
    responseTime: "< 4 MIN GOTHAM-WIDE",
  },
  {
    id: "cyber",
    protocolCode: "PRT-02 // ORACLE NET",
    title: "Cyber-Infiltration & Signal Decryption",
    subtitle: "Zero-trace financial, relay & satellite surveillance",
    description:
      "Backed by the Clocktower Oracle array, we intercept encrypted syndicate communications, trace shell-corporation laundering across Gotham Port, and neutralize hostile drone networks.",
    capabilities: [
      "Cryptographic Sequencer Override",
      "Dark-Fiber Relay Mapping",
      "Biometric Spoof Detection",
    ],
    clearance: "OMEGA-CLOCKTOWER",
    responseTime: "REAL-TIME UPLINK",
  },
  {
    id: "missing",
    protocolCode: "PRT-03 // SHADOW TRACK",
    title: "Missing Persons & Syndicate Extraction",
    subtitle: "Non-lethal high-risk recovery across all Gotham islands",
    description:
      "When GCPD jurisdiction stalls at the Narrows or Founders' Island, our field operatives track thermal signatures, harbour manifests, and underground transit tunnels to bring targets home safely.",
    capabilities: [
      "Thermal & Gait Biometrics",
      "Harbor & Sewer Grid Sweeps",
      "Zero-Lethal Extraction",
    ],
    clearance: "LEVEL 4 - FIELD OPS",
    responseTime: "12 MIN DEPLOYMENT",
  },
  {
    id: "profiling",
    protocolCode: "PRT-04 // ARKHAM PSYCHE",
    title: "Behavioral Profiling & Threat Neutralization",
    subtitle: "Predictive modeling for high-IQ & toxin-based adversaries",
    description:
      "Cross-referencing Arkham Asylum psychiatric archives with live city sensor telemetry to anticipate hostage patterns, cipher traps, and chemical dispersal vectors before detonation.",
    capabilities: [
      "Cipher & Pattern Deduction",
      "Toxin Dispersion Modeling",
      "Counter-Ambush Tactics",
    ],
    clearance: "RESTRICTED - DARK KNIGHT",
    responseTime: "CONTINUOUS WATCH",
  },
];

export const CASE_FILES: CaseFile[] = [
  {
    id: "case-409",
    code: "GTH-409-AK",
    title: "Ace Chemicals Aerosol Dispersion",
    district: "Panessa / Ace Chemicals Zone",
    status: "ACTIVE RECONSTRUCTION",
    threatLevel: "CRITICAL",
    artifact: "toxin_vial",
    artifactName: "Pressurized Scarecrow Toxin Canister",
    summary:
      "Unmarked pressurized canister recovered near Mixing Vat 04. Detective Vision spectroscopy reveals an aerosolized fear-compound stabilizer engineered to bypass standard GCPD respirators.",
    forensicFindings: [
      "Titanium-alloy valve machined at Founders' Island black-site.",
      "Trace halothane & synthetic adrenaline ester residue (94.2% purity).",
      "Micro-etched serial matches stolen Wayne Enterprises cryo-seal.",
    ],
    trajectoryVelocity: "42.8 m/s radial burst",
    chemicalSignature: "C17H21NO4-X [NEURO-FEAR]",
    timeline: [
      {
        progress: 0,
        timestamp: "02:14:08.12",
        label: "Canister Arming",
        detail: "Solenoid pin disengages; internal pressure spikes to 310 PSI.",
      },
      {
        progress: 35,
        timestamp: "02:14:09.40",
        label: "Thermal Rupture",
        detail: "Micro-fissures open along upper collar; mist plume initiates.",
      },
      {
        progress: 70,
        timestamp: "02:14:11.05",
        label: "Aerosol Expansion",
        detail: "Cloud radius reaches 14.5m; Batmobile scrubber engaged.",
      },
      {
        progress: 100,
        timestamp: "02:14:13.88",
        label: "Containment Lock",
        detail: "Neutralizing foam seal applied; sample archived to Batcave.",
      },
    ],
  },
  {
    id: "case-512",
    code: "GTH-512-BR",
    title: "Miagani Rooftop Ballistic Intercept",
    district: "Miagani Island — Grand Avenue",
    status: "CASE CLOSED",
    threatLevel: "CONTAINED",
    artifact: "batarang",
    artifactName: "Carbon-Composite Sonic Batarang",
    summary:
      "High-altitude sniper ambush thwarted mid-flight. Forensic rewind isolates the exact spin-stabilized arc used to sever the hostile rifle barrel from 68 meters in heavy crosswind.",
    forensicFindings: [
      "940 RPM gyroscopic spin compensated for 28 knot bay wind.",
      "High-frequency acoustic pulse disrupted militia comms for 1.8s.",
      "Zero collateral impact; striker recovered intact with tungsten edge wear.",
    ],
    trajectoryVelocity: "118.4 m/s curved arc",
    chemicalSignature: "Carbon-Kevlar / Tungsten Edge",
    timeline: [
      {
        progress: 0,
        timestamp: "23:41:02.04",
        label: "Rooftop Launch",
        detail: "Released from Wayne Plaza gargoyle perch at 19° bank angle.",
      },
      {
        progress: 35,
        timestamp: "23:41:02.38",
        label: "Crosswind Apex",
        detail: "Aerodynamic trim stabilizes trajectory across Grand Avenue.",
      },
      {
        progress: 70,
        timestamp: "23:41:02.67",
        label: "Optic Deflection",
        detail: "Strikes sniper scope housing, shearing thermal sight cleanly.",
      },
      {
        progress: 100,
        timestamp: "23:41:03.10",
        label: "Target Neutralized",
        detail: "Militia spotter disarmed and zip-tied for GCPD extraction.",
      },
    ],
  },
  {
    id: "case-618",
    code: "GTH-618-EN",
    title: "Clocktower Relay Cipher Intrusion",
    district: "Bleake Island — Chinatown",
    status: "ENCRYPTED SURVEILLANCE",
    threatLevel: "ELEVATED",
    artifact: "cipher_cube",
    artifactName: "Nygma Tri-Axis Cryptographic Relay",
    summary:
      "Self-modifying relay cube discovered spliced into GCPD fiber trunk. Emits rotating green optical pulses encoding hostage coordinates across abandoned subway junctions.",
    forensicFindings: [
      "Triple-helix FPGA core cycles AES-512 keys every 900 milliseconds.",
      "Copper shielding carries trace limestone dust from Old Gotham tunnels.",
      "Oracle brute-force array decoded 3 of 4 coordinate octets.",
    ],
    trajectoryVelocity: "900 ms key rotation",
    chemicalSignature: "Phosphor-Cu / Sub-tunnel Silt",
    timeline: [
      {
        progress: 0,
        timestamp: "00:52:19.00",
        label: "Fiber Tap Detected",
        detail: "Anomalous packet echo flagged on Bleake Substation 7.",
      },
      {
        progress: 35,
        timestamp: "00:52:24.50",
        label: "Frequency Sweep",
        detail: "Cryptographic Sequencer locks onto sub-carrier pulse.",
      },
      {
        progress: 70,
        timestamp: "00:52:31.12",
        label: "Matrix Alignment",
        detail: "Inner rings align to reveal Old Gotham Junction 14.",
      },
      {
        progress: 100,
        timestamp: "00:52:39.90",
        label: "Signal Spoofed",
        detail: "Hostile failsafe bypassed; hostage vault unlocked remotely.",
      },
    ],
  },
  {
    id: "case-704",
    code: "GTH-704-AK",
    title: "Founders' Island Militia Armor Breach",
    district: "Founders' Island — Ryker Heights",
    status: "ACTIVE RECONSTRUCTION",
    threatLevel: "CRITICAL",
    artifact: "arkham_helmet",
    artifactName: "Militia Commander Visor Fragment",
    summary:
      "Damaged ballistic visor recovered after rooftop confrontation. Internal HUD memory shards reveal coordinated drone patrol grids and WayneTech schematics leakage.",
    forensicFindings: [
      "Dual-spectrum retinal HUD mirrors early Batsuit v7.43 telemetry.",
      "Impact fracture indicates close-quarters gauntlet counter-strike.",
      "Encrypted burst log points to subterranean staging beneath Port Adams.",
    ],
    trajectoryVelocity: "3,400 N impact shear",
    chemicalSignature: "Ceramic-Ti / Carbon Lattice",
    timeline: [
      {
        progress: 0,
        timestamp: "01:18:44.00",
        label: "Visor Lock-On",
        detail: "Hostile HUD acquires rooftop thermal signature.",
      },
      {
        progress: 35,
        timestamp: "01:18:45.15",
        label: "Grapnel Intercept",
        detail: "Disruptor jams rifle; Batman closes 18m gap in 1.1 seconds.",
      },
      {
        progress: 70,
        timestamp: "01:18:46.02",
        label: "Gauntlet Fracture",
        detail: "Shear wave cracks visor optics along right orbital ridge.",
      },
      {
        progress: 100,
        timestamp: "01:18:48.55",
        label: "Memory Dump",
        detail: "Batcomputer extracts drone patrol frequencies before wipe.",
      },
    ],
  },
];

export const GOTHAM_DISTRICTS: GothamDistrict[] = [
  {
    id: "bleake",
    name: "Bleake Island",
    sector: "SECTOR 01 // GCPD & CLOCKTOWER",
    threatIndex: 62,
    status: "PATROL ACTIVE",
    incidents24h: 11,
    assetAssigned: "Oracle Relay + Batmobile Mk-VIII",
    eta: "01m 40s",
    coords: { x: 28, y: 48 },
    brief:
      "Chinatown relay towers secured; two militia watchtowers dismantled near Panessa Studios.",
  },
  {
    id: "miagani",
    name: "Miagani Island",
    sector: "SECTOR 02 // WAYNE TOWER CORE",
    threatIndex: 38,
    status: "CONTAINED",
    incidents24h: 4,
    assetAssigned: "Batwing Overwatch 01",
    eta: "00m 55s",
    coords: { x: 54, y: 34 },
    brief:
      "Financial district airspace clear. Wayne Tower perimeter sensors operating at 100%.",
  },
  {
    id: "founders",
    name: "Founders' Island",
    sector: "SECTOR 03 // PORT ADAMS & RYKER",
    threatIndex: 87,
    status: "ANOMALY DETECTED",
    incidents24h: 19,
    assetAssigned: "Batman — Direct Field Ops",
    eta: "ON SCENE",
    coords: { x: 74, y: 66 },
    brief:
      "Heavy drone radar jamming detected above Port Adams cargo cranes. Immediate stealth sweep underway.",
  },
  {
    id: "narrows",
    name: "Gotham Narrows",
    sector: "SECTOR 04 // RIVER CROSSING",
    threatIndex: 74,
    status: "LOCKDOWN",
    incidents24h: 14,
    assetAssigned: "Nightwing / Recon Drone",
    eta: "02m 15s",
    coords: { x: 42, y: 74 },
    brief:
      "Bridge checkpoints monitored for illicit chemical transit. Thermal corridor active.",
  },
  {
    id: "ace",
    name: "Ace Chemicals Perimeter",
    sector: "SECTOR 05 // INDUSTRIAL WEST",
    threatIndex: 91,
    status: "ANOMALY DETECTED",
    incidents24h: 9,
    assetAssigned: "Hazmat Scrubber Unit",
    eta: "01m 10s",
    coords: { x: 17, y: 26 },
    brief:
      "Elevated neuro-aerosol trace readings on western stacks. Autonomous scrubber drones deployed.",
  },
];

export const OPERATIVES: Operative[] = [
  {
    id: "batman",
    codename: "BATMAN // ASSET-01",
    role: "Lead Detective & Tactical Commander",
    clearance: "OMEGA-ZERO",
    specialty: "Deductive Forensics, Stealth Infiltration, Combat Strategy",
    status: "ON OVERWATCH",
    bio: "Founder of the Gotham covert investigative bureau. Combines master-level criminology, martial precision, and WayneTech orbital telemetry to solve cases beyond conventional law enforcement.",
    metrics: [
      { label: "CASES SOLVED", value: "2,418" },
      { label: "CLOSURE RATE", value: "99.4%" },
      { label: "LETHAL FORCE", value: "0.0%" },
    ],
  },
  {
    id: "oracle",
    codename: "ORACLE // CLOCKTOWER",
    role: "Chief Cyber Intelligence & Signals Director",
    clearance: "LEVEL 5 - NET",
    specialty: "Encrypted SIGINT, Satellite Sweeps, Real-Time Tactical Overwatch",
    status: "COMMS ONLINE",
    bio: "Operates Gotham's neural surveillance backbone from the Clocktower. Decrypts syndicate ledgers, hijacks hostile drone uplinks, and feeds live tactical overlays directly to the cowl HUD.",
    metrics: [
      { label: "NODES MONITORED", value: "48,920" },
      { label: "DECRYPT SPEED", value: "0.4s" },
      { label: "UPTIME", value: "99.99%" },
    ],
  },
  {
    id: "alfred",
    codename: "PENNY-ONE // BATCAVE",
    role: "Chief Logistics & Forensic Bio-Analyst",
    clearance: "LEVEL 5 - CORE",
    specialty: "Toxicology, Deep-Archive Cross-Referencing, Field Extraction Support",
    status: "COMMS ONLINE",
    bio: "Manages Batcave medical bays, chemical mass-spectrometry pipelines, and global intelligence dossiers with unwavering composure under siege conditions.",
    metrics: [
      { label: "TOXIN PROFILES", value: "1,180" },
      { label: "LAB PRECISION", value: "99.98%" },
      { label: "RESPONSE", value: "INSTANT" },
    ],
  },
  {
    id: "lucius",
    codename: "FOX // WAYNE R&D",
    role: "Director of Applied Sciences & Batsuit Systems",
    clearance: "LEVEL 5 - TECH",
    specialty: "Detective Vision Optics, Ballistic Composites, Batmobile Telemetry",
    status: "STANDBY",
    bio: "Architects next-generation Batsuit v8.03 tri-weave armor, holographic forensic scanners, and non-lethal EMP countermeasures deployed across Gotham.",
    metrics: [
      { label: "PROTOTYPES", value: "312" },
      { label: "OPTIC BANDS", value: "14-SPEC" },
      { label: "ARMOR RATING", value: "CLASS-IX" },
    ],
  },
];
