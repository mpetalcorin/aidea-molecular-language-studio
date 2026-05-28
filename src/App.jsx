import React, { useMemo, useState } from "react";
import {
  Atom,
  Binary,
  Brain,
  Network,
  FlaskConical,
  Search,
  Sparkles,
  Dna,
  GitBranch,
  ShieldCheck,
  Wand2,
  Gauge,
  Layers3,
  ExternalLink,
  Moon,
  Sun,
  Workflow,
  Microscope,
  Target,
  Eye,
  Zap,
  Orbit,
  Beaker,
  Cpu,
  Route,
  Radar as RadarIcon,
  Download,
  FileText,
  Shuffle,
  ClipboardList,
  TableProperties,
  Lightbulb,
  Database,
  Rocket,
  Link2,
  Boxes,
  TestTube2,
  BookOpen,
  MousePointerClick,
  ArrowUpRight,
  Hexagon,
  Trophy,
  Sparkle,
  PlayCircle,
  BarChart3,
  FlaskRound,
  Crosshair,
  FileSearch,
  Gem,
  Presentation,
  CheckCircle2,
  RefreshCcw,
  TimerReset,
  ScanSearch,
  LineChart as LineChartIcon,
  ShieldAlert,
  Award,
  Bot,
  MessageSquareText,
  LayoutDashboard,
  ClipboardCheck,
  ChevronRight,
  RadioTower,
  PanelsTopLeft,
  Aperture,
  AlertTriangle,
  Biohazard,
  Pill,
  MicroscopeIcon,
  GaugeCircle,
  Fingerprint,
  GitCompare,
  WandSparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import "./index.css";

const codonLegend = [
  { codon: "CCC", role: "Aromatic carbon node", type: "Atom", weight: 0.92 },
  { codon: "CNN", role: "H-bond acceptor nitrogen", type: "Pharmacophore", weight: 0.84 },
  { codon: "COX", role: "Polar attachment vector", type: "Attachment", weight: 0.77 },
  { codon: "SSX", role: "Sulfur mobility handle", type: "Bond mobility", weight: 0.63 },
  { codon: "NOC", role: "Donor-acceptor motif", type: "Pharmacophore", weight: 0.88 },
  { codon: "XCN", role: "Branch token", type: "Branch", weight: 0.59 },
  { codon: "OOS", role: "Charged oxygen motif", type: "Charge", weight: 0.72 },
  { codon: "CSN", role: "Ring closure anchor", type: "Ring", weight: 0.81 },
];

const molecules = [
  {
    name: "Olaparib-like",
    smiles: "O=C1N(CC2CC2)c2ccc(cc2C1=O)C(=O)N",
    codons: ["CCC", "CSN", "NOC", "COX", "XCN", "CNN", "OOS", "CCC", "CSN"],
    tanimoto: 0.23,
    pharmacophore: 87.5,
    docking: -10.7,
    qsar: 0.91,
  },
  {
    name: "Oxatomide-like",
    smiles: "CCN1CCN(CC1)c2nc3ccccc3o2",
    codons: ["CCC", "CSN", "CNN", "XCN", "NOC", "CCC", "COX", "CSN", "SSX"],
    tanimoto: 0.23,
    pharmacophore: 82.1,
    docking: -9.4,
    qsar: 0.83,
  },
  {
    name: "LDHA inhibitor-like",
    smiles: "CC(C)c1ccc(O)c(C(=O)N)c1",
    codons: ["CCC", "COX", "NOC", "CCC", "CNN", "OOS", "XCN", "CSN"],
    tanimoto: 0.41,
    pharmacophore: 78.8,
    docking: -8.9,
    qsar: 0.86,
  },
  {
    name: "ATR inhibitor-like",
    smiles: "Nc1ncnc2[nH]ccc12",
    codons: ["CNN", "CCC", "CSN", "NOC", "CNN", "CCC", "COX"],
    tanimoto: 0.36,
    pharmacophore: 74.5,
    docking: -8.2,
    qsar: 0.79,
  },
];

const scaffoldData = [
  { feature: "Ring", query: 93, candidate: 76 },
  { feature: "Branch", query: 68, candidate: 71 },
  { feature: "Attachment", query: 81, candidate: 84 },
  { feature: "Pharmacophore", query: 88, candidate: 83 },
  { feature: "Mobility", query: 59, candidate: 66 },
  { feature: "Charge", query: 74, candidate: 70 },
];

const qsarData = [
  { endpoint: "PARP1", symbolic: 0.89, ecfp: 0.78, graph: 0.86 },
  { endpoint: "LDHA", symbolic: 0.84, ecfp: 0.81, graph: 0.87 },
  { endpoint: "ATR", symbolic: 0.79, ecfp: 0.76, graph: 0.82 },
  { endpoint: "ADMET", symbolic: 0.73, ecfp: 0.77, graph: 0.75 },
  { endpoint: "Solubility", symbolic: 0.81, ecfp: 0.74, graph: 0.79 },
];

const motifData = [
  { name: "Ring", value: 34, fill: "#22d3ee" },
  { name: "Attachment", value: 22, fill: "#a78bfa" },
  { name: "Pharmacophore", value: 31, fill: "#34d399" },
  { name: "Branch", value: 13, fill: "#f472b6" },
];

const timelineData = [
  { step: "Encode", score: 70 },
  { step: "Align", score: 84 },
  { step: "Explain", score: 91 },
  { step: "Triage", score: 88 },
  { step: "Generate", score: 79 },
];

const confidenceData = [
  { label: "0", value: 35 },
  { label: "1", value: 48 },
  { label: "2", value: 64 },
  { label: "3", value: 74 },
  { label: "4", value: 82 },
  { label: "5", value: 88 },
  { label: "6", value: 91 },
];

const candidateLibrary = [
  {
    rank: 1,
    name: "PARP-site scaffold hop A",
    symbolic: 92,
    pharmacophore: 88,
    docking: -10.7,
    admet: 74,
    decision: "Prioritise",
  },
  {
    rank: 2,
    name: "LDHA polar anchor analogue",
    symbolic: 86,
    pharmacophore: 82,
    docking: -8.9,
    admet: 81,
    decision: "Dock next",
  },
  {
    rank: 3,
    name: "ATR hinge-binding motif",
    symbolic: 79,
    pharmacophore: 75,
    docking: -8.2,
    admet: 69,
    decision: "Check SAR",
  },
  {
    rank: 4,
    name: "Solubility-optimised branch mutant",
    symbolic: 73,
    pharmacophore: 71,
    docking: -7.4,
    admet: 88,
    decision: "ADMET lead",
  },
];

const generatedCodonSets = [
  ["CCC", "CSN", "NOC", "XCN", "CNN", "COX", "OOS"],
  ["CCC", "NOC", "CSN", "SSX", "XCN", "CNN", "CCC"],
  ["CNN", "CCC", "COX", "NOC", "CSN", "OOS", "XCN"],
  ["NOC", "CCC", "CSN", "CNN", "XCN", "COX", "CCC"],
];

const intelligenceTargets = [
  {
    target: "PARP1",
    disease: "DNA repair-deficient tumours",
    rationale: "Prioritise scaffold hops that preserve pharmacophore geometry while escaping close fingerprint similarity.",
    evidence: 92,
    risk: "Medium",
    link: "https://www.ebi.ac.uk/chembl/target_report_card/CHEMBL3105/",
  },
  {
    target: "LDHA",
    disease: "Cancer metabolism",
    rationale: "Search for polar-anchor analogues that may disrupt lactate-linked metabolic adaptation.",
    evidence: 86,
    risk: "Low-medium",
    link: "https://www.ebi.ac.uk/chembl/g/#search_results/targets/query=LDHA",
  },
  {
    target: "ATR",
    disease: "Replication-stress tumours",
    rationale: "Inspect hinge-binding motifs while controlling novelty, branch mutation, and ADMET-like alerts.",
    evidence: 83,
    risk: "Medium",
    link: "https://www.ebi.ac.uk/chembl/g/#search_results/targets/query=ATR",
  },
];

const admetAlerts = [
  {
    label: "Charge overload",
    level: "Watch",
    description: "Too many charged symbolic motifs may suggest permeability or formulation risk.",
    icon: AlertTriangle,
  },
  {
    label: "Reactive motif",
    level: "Review",
    description: "Flag motifs that may require medicinal chemistry inspection before progression.",
    icon: Biohazard,
  },
  {
    label: "Solubility branch",
    level: "Positive",
    description: "Branch mutation may improve polarity and solubility-like behaviour.",
    icon: Pill,
  },
];

const nextCandidatePool = [
  {
    name: "Candidate X-101",
    target: "PARP1",
    codons: ["CCC", "CSN", "NOC", "COX", "XCN", "CNN"],
    prediction: "Strong scaffold-hop hypothesis",
    score: 93,
  },
  {
    name: "Candidate M-204",
    target: "LDHA",
    codons: ["NOC", "CCC", "COX", "OOS", "XCN", "CSN"],
    prediction: "Metabolic inhibitor-like symbolic profile",
    score: 87,
  },
  {
    name: "Candidate R-337",
    target: "ATR",
    codons: ["CNN", "CCC", "CSN", "NOC", "SSX", "COX"],
    prediction: "Replication-stress target triage candidate",
    score: 84,
  },
  {
    name: "Candidate A-419",
    target: "ADMET",
    codons: ["CCC", "NOC", "XCN", "OOS", "COX", "CSN"],
    prediction: "Solubility-optimised branch mutation",
    score: 81,
  },
];

const commandModes = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    title: "Symbolic discovery overview",
    description:
      "Summarise the whole molecular-language workflow, from SMILES-like input to codon encoding, alignment, scaffold-hop triage, and report generation.",
    status: "Ready",
  },
  {
    id: "alignment",
    label: "Alignment",
    icon: Workflow,
    title: "Alignment inspection mode",
    description:
      "Inspect exact, partial, and missing symbolic codon matches to understand why two molecules may share chemical meaning despite low fingerprint similarity.",
    status: "Active",
  },
  {
    id: "triage",
    label: "Triage",
    icon: Target,
    title: "Scaffold-hop triage mode",
    description:
      "Prioritise candidates by balancing pharmacophore retention, novelty, ADMET-like behaviour, docking readiness, and interpretability.",
    status: "Prioritising",
  },
  {
    id: "generation",
    label: "Generate",
    icon: Wand2,
    title: "Constrained generation mode",
    description:
      "Preserve selected motif codons, mutate branch vectors, retain ring anchors, and propose symbolic candidates for downstream RDKit and docking checks.",
    status: "Generating",
  },
];

const moleculeGallery = [
  {
    name: "PARP pharmacophore rescue",
    target: "PARP1-like",
    codons: ["CCC", "CSN", "NOC", "COX", "CNN"],
    score: 94,
    note: "Low Tanimoto but strong symbolic pharmacophore preservation.",
  },
  {
    name: "LDHA metabolic lead",
    target: "LDHA-like",
    codons: ["NOC", "CCC", "COX", "OOS", "XCN"],
    score: 88,
    note: "Balanced polar anchor and ADMET-like profile.",
  },
  {
    name: "ATR hinge motif",
    target: "ATR-like",
    codons: ["CNN", "CCC", "CSN", "NOC", "COX"],
    score: 82,
    note: "Useful hinge-binding symbolic motif with novelty risk.",
  },
  {
    name: "Solubility branch mutant",
    target: "ADMET-like",
    codons: ["CCC", "NOC", "OOS", "XCN", "CSN"],
    score: 79,
    note: "Prioritised for branch modification and solubility logic.",
  },
];

const workflowStatus = [
  { label: "Input parsed", progress: 100 },
  { label: "Codons generated", progress: 94 },
  { label: "Motifs aligned", progress: 88 },
  { label: "Candidates ranked", progress: 91 },
  { label: "Report ready", progress: 86 },
];

const simulationCandidates = [
  {
    id: "A1",
    name: "PARP symbolic hop A1",
    codons: ["CCC", "CSN", "NOC", "XCN", "CNN", "COX", "OOS", "CCC"],
    similarity: 91,
    pharmacophore: 88,
    novelty: 76,
    admet: 72,
    risk: "medium",
    result: "Strong pharmacophore preservation with altered branch topology.",
  },
  {
    id: "B4",
    name: "LDHA polar-anchor B4",
    codons: ["NOC", "CCC", "COX", "CSN", "CNN", "OOS", "XCN", "CCC"],
    similarity: 86,
    pharmacophore: 82,
    novelty: 69,
    admet: 84,
    risk: "low",
    result: "Good balance between motif retention and ADMET-like behaviour.",
  },
  {
    id: "C7",
    name: "ATR hinge-motif C7",
    codons: ["CNN", "CCC", "CSN", "NOC", "CNN", "COX", "SSX", "CCC"],
    similarity: 79,
    pharmacophore: 75,
    novelty: 81,
    admet: 68,
    risk: "medium",
    result: "Novel symbolic pattern, but requires stronger ADMET filtering.",
  },
  {
    id: "D9",
    name: "Solubility branch D9",
    codons: ["CCC", "NOC", "OOS", "XCN", "COX", "CSN", "CNN", "CCC"],
    similarity: 74,
    pharmacophore: 71,
    novelty: 88,
    admet: 91,
    risk: "low",
    result: "High novelty and ADMET-like score, suitable for exploratory triage.",
  },
];

const simulationTrajectory = [
  { step: "Raw input", value: 28 },
  { step: "Valid codons", value: 52 },
  { step: "Motif lock", value: 70 },
  { step: "Alignment", value: 82 },
  { step: "QSAR triage", value: 89 },
  { step: "Report", value: 94 },
];

const remarkableResults = [
  {
    metric: "87.5%",
    title: "Pharmacophore match",
    note: "High symbolic pharmacophore conservation despite low fingerprint similarity.",
    icon: Crosshair,
    gradient: "from-cyan-300 to-blue-500",
  },
  {
    metric: "0.23",
    title: "Low Tanimoto",
    note: "A classical fingerprint score that may wrongly deprioritise scaffold-hop candidates.",
    icon: BarChart3,
    gradient: "from-fuchsia-300 to-pink-500",
  },
  {
    metric: "-10.7",
    title: "Docking estimate",
    note: "Demonstration binding-score panel for prioritising candidates before deeper modelling.",
    icon: FlaskRound,
    gradient: "from-emerald-300 to-teal-500",
  },
  {
    metric: "91%",
    title: "QSAR confidence",
    note: "Toy confidence score combining symbolic motifs, alignment, and candidate triage signals.",
    icon: Brain,
    gradient: "from-amber-200 to-orange-500",
  },
];

const demonstrationCases = [
  {
    title: "Demo 1, hidden scaffold-hop rescue",
    subtitle: "When fingerprints say no, symbolic motifs say investigate",
    before: "Fingerprint similarity looks weak, so the candidate may be discarded early.",
    after: "Symbolic alignment reveals conserved pharmacophore and ring-attachment logic.",
    result: "Move to docking and medicinal chemistry review.",
    score: 92,
  },
  {
    title: "Demo 2, motif-preserving generation",
    subtitle: "Generate new molecules while protecting chemical meaning",
    before: "Unconstrained generators can produce attractive but chemically irrelevant strings.",
    after: "Codon constraints preserve donor-acceptor motifs, ring anchors, and attachment vectors.",
    result: "Rank generated analogues by QSAR, ADMET, docking, and interpretability.",
    score: 88,
  },
  {
    title: "Demo 3, explainable QSAR audit",
    subtitle: "Move from black-box prediction to chemical explanation",
    before: "A model predicts activity, but the reason is unclear.",
    after: "The app decomposes the prediction into ring, branch, charge, mobility, and pharmacophore features.",
    result: "Create a transparent report for chemists and project teams.",
    score: 91,
  },
];

const benchmarkShowcase = [
  { name: "ECFP", speed: 96, interpretability: 45, scaffoldHop: 51 },
  { name: "Graph model", speed: 72, interpretability: 58, scaffoldHop: 78 },
  { name: "Symbolic codons", speed: 81, interpretability: 94, scaffoldHop: 91 },
  { name: "Hybrid workflow", speed: 88, interpretability: 96, scaffoldHop: 95 },
];

const caseStudyFlow = [
  { stage: "Input", value: 35 },
  { stage: "Encode", value: 61 },
  { stage: "Align", value: 78 },
  { stage: "Explain", value: 87 },
  { stage: "Prioritise", value: 92 },
  { stage: "Report", value: 96 },
];

const roadmapModules = [
  {
    number: "01",
    title: "RDKit backend",
    subtitle: "Validated cheminformatics engine",
    description:
      "Convert SMILES into descriptors, Morgan fingerprints, MACCS keys, molecular images, scaffold classes, and similarity matrices.",
    href: "https://www.rdkit.org/",
    cta: "Open RDKit",
    icon: Database,
    gradient: "from-cyan-300 via-blue-400 to-indigo-500",
    signals: ["SMILES validation", "Morgan fingerprints", "Molecule images"],
  },
  {
    number: "02",
    title: "ChEMBL import",
    subtitle: "Bioactivity and assay intelligence",
    description:
      "Search targets, assays, IC50 values, Ki values, mechanism-of-action records, and curated medicinal chemistry evidence.",
    href: "https://www.ebi.ac.uk/chembl/",
    cta: "Open ChEMBL",
    icon: BookOpen,
    gradient: "from-fuchsia-300 via-pink-400 to-rose-500",
    signals: ["Targets", "Assays", "IC50 records"],
  },
  {
    number: "03",
    title: "Docking bridge",
    subtitle: "Structure-based triage route",
    description:
      "Export candidates into docking-ready workflows, prepare ligands, inspect poses, and connect symbolic motifs to binding-site hypotheses.",
    href: "https://vina.scripps.edu/",
    cta: "Open AutoDock Vina",
    icon: Boxes,
    gradient: "from-emerald-300 via-teal-400 to-cyan-500",
    signals: ["Ligand export", "Pose triage", "Pocket logic"],
  },
  {
    number: "04",
    title: "Generative AI",
    subtitle: "Constrained molecular design",
    description:
      "Constrain molecular generation using symbolic codon rules, motif preservation, scaffold mutation, and activity-guided optimisation.",
    href: "https://deepchem.io/",
    cta: "Open DeepChem",
    icon: Rocket,
    gradient: "from-amber-200 via-orange-400 to-red-500",
    signals: ["Motif locks", "Scaffold mutation", "AI generation"],
  },
];

const scientificCards = [
  {
    title: "Best first use",
    subtitle: "Explainable second-pass triage",
    text:
      "Use the studio after rapid fingerprint, descriptor, or graph-model screening to explain why chemically distant molecules may still preserve useful pharmacophore logic.",
    href: "https://www.rdkit.org/docs/GettingStartedInPython.html",
    cta: "Fingerprint workflow",
    icon: TestTube2,
    gradient: "from-cyan-300 to-blue-500",
  },
  {
    title: "Main advantage",
    subtitle: "Symbolic chemical explanation",
    text:
      "Break similarity into interpretable ring, branch, attachment, charge, mobility, and pharmacophore components instead of relying only on a single Tanimoto score.",
    href: "https://www.ebi.ac.uk/chembl/",
    cta: "Bioactivity context",
    icon: Hexagon,
    gradient: "from-fuchsia-300 to-pink-500",
  },
  {
    title: "Next step",
    subtitle: "Connect to real data and models",
    text:
      "Link the interface to RDKit, ChEMBL, BindingDB, docking, ADMET models, and explainable QSAR workflows for a stronger translational drug-discovery system.",
    href: "https://www.bindingdb.org/rwd/bind/index.jsp",
    cta: "Open BindingDB",
    icon: Link2,
    gradient: "from-emerald-300 to-teal-500",
  },
];

const links = [
  { name: "aAidea", href: "https://a-aidea.com" },
  { name: "Tumour Systems Kill Switch", href: "https://aidea-tumour-systems-kill-switch-st.vercel.app" },
  { name: "GenAI Document Intelligence", href: "https://aidea-genai-document-intelligence-s.vercel.app" },
  { name: "Agentic Planning Studio", href: "https://aidea-agentic-planning-studio.vercel.app" },
  { name: "ALT Vulnerability Map", href: "https://alt-vulnmap.vercel.app" },
  { name: "MitoGatekeeper Systems Studio", href: "https://mitogatekeeper-systems-studio.vercel.app" },
];

function encodeToyMol(text) {
  const clean = text.toUpperCase().replace(/[^A-Z0-9=#()[\]@+\-]/g, "");
  const map = {
    C: "CCC",
    N: "CNN",
    O: "NOC",
    S: "SSX",
    P: "OOS",
    F: "COX",
    L: "XCN",
    R: "CSN",
    "=": "COX",
    "#": "SSX",
    "(": "XCN",
    ")": "XCN",
    "[": "NOC",
    "]": "NOC",
    "+": "OOS",
    "-": "OOS",
    "@": "CSN",
  };

  const generated = clean.split("").map((ch, idx) => {
    if (map[ch]) return map[ch];
    return codonLegend[idx % codonLegend.length].codon;
  });

  return generated.slice(0, 28);
}

function similarity(a, b) {
  if (!a.length || !b.length) return 0;
  const setA = new Set(a);
  const setB = new Set(b);
  const inter = [...setA].filter((x) => setB.has(x)).length;
  const union = new Set([...setA, ...setB]).size;
  return Math.round((inter / union) * 100);
}

function Card({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={`glass rounded-[2rem] p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Badge({ children }) {
  return (
    <span className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-100 shadow-lg shadow-cyan-500/10">
      {children}
    </span>
  );
}

function Metric({ icon: Icon, label, value, sub }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/10 p-5 shadow-2xl"
    >
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan-400/20 blur-2xl glow-pulse" />
      <div className="relative flex items-center gap-4">
        <div className="rounded-2xl bg-white/15 p-3 text-cyan-200 shadow-xl">
          <Icon size={23} />
        </div>
        <div>
          <p className="text-sm text-slate-300">{label}</p>
          <p className="text-3xl font-black text-white">{value}</p>
          <p className="text-xs text-slate-400">{sub}</p>
        </div>
      </div>
    </motion.div>
  );
}

function CodonPill({ codon, index, active }) {
  const colors = [
    "from-cyan-300 via-sky-400 to-blue-600",
    "from-fuchsia-300 via-pink-400 to-rose-600",
    "from-emerald-300 via-teal-400 to-cyan-600",
    "from-amber-200 via-orange-400 to-red-500",
    "from-violet-300 via-indigo-400 to-blue-600",
  ];

  return (
    <motion.div
      layout
      whileHover={{ scale: 1.12, y: -5, rotate: 1.5 }}
      className={`codon rounded-2xl border px-4 py-2 text-center font-mono text-sm font-black tracking-widest text-white bg-gradient-to-br ${colors[index % colors.length]} ${
        active ? "border-white ring-4 ring-white/25" : "border-white/20"
      }`}
    >
      {codon}
    </motion.div>
  );
}

function AnimatedMolecule() {
  const atoms = [
    { x: "20%", y: "30%", label: "C", color: "bg-cyan-300" },
    { x: "42%", y: "18%", label: "N", color: "bg-fuchsia-300" },
    { x: "66%", y: "32%", label: "O", color: "bg-emerald-300" },
    { x: "34%", y: "58%", label: "S", color: "bg-amber-300" },
    { x: "62%", y: "66%", label: "X", color: "bg-violet-300" },
  ];

  const lines = [
    ["20%", "30%", "42%", "18%"],
    ["42%", "18%", "66%", "32%"],
    ["20%", "30%", "34%", "58%"],
    ["34%", "58%", "62%", "66%"],
    ["62%", "66%", "66%", "32%"],
    ["34%", "58%", "42%", "18%"],
  ];

  return (
    <div className="relative h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80">
      <div className="absolute inset-0 bg-grid opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.30),transparent_25%),radial-gradient(circle_at_75%_60%,rgba(217,70,239,0.24),transparent_25%),radial-gradient(circle_at_40%_85%,rgba(52,211,153,0.18),transparent_30%)]" />
      <svg className="absolute inset-0 h-full w-full">
        {lines.map((l, i) => (
          <motion.line
            key={i}
            x1={l[0]}
            y1={l[1]}
            x2={l[2]}
            y2={l[3]}
            stroke="rgba(125, 211, 252, 0.72)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="10 12"
            animate={{ strokeDashoffset: [0, -44] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </svg>

      {atoms.map((atom, i) => (
        <motion.div
          key={atom.label}
          className={`absolute flex h-24 w-24 items-center justify-center rounded-full ${atom.color} text-3xl font-black text-slate-950 shadow-2xl`}
          style={{ left: atom.x, top: atom.y }}
          animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 3 + i * 0.4, repeat: Infinity }}
        >
          {atom.label}
        </motion.div>
      ))}

      <motion.div
        className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl"
        animate={{ opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-200">symbolic molecular field</p>
        <p className="mt-1 text-lg font-black text-white">Codons become interpretable chemical motifs.</p>
      </motion.div>
    </div>
  );
}

function AlignmentViewer({ query, candidate }) {
  const max = Math.max(query.length, candidate.length);
  const rows = Array.from({ length: max }, (_, i) => ({
    i,
    q: query[i] || "---",
    c: candidate[i] || "---",
    match: query[i] && candidate[i] && query[i] === candidate[i],
    partial:
      query[i] &&
      candidate[i] &&
      query[i] !== candidate[i] &&
      query[i].split("").some((ch) => candidate[i].includes(ch)),
  }));

  return (
    <div className="space-y-2">
      {rows.slice(0, 13).map((row) => (
        <motion.div
          key={row.i}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: row.i * 0.025 }}
          className={`grid grid-cols-[42px_1fr_1fr_80px] items-center gap-2 rounded-2xl border p-2 text-sm ${
            row.match
              ? "border-emerald-300/40 bg-emerald-300/10"
              : row.partial
              ? "border-amber-300/40 bg-amber-300/10"
              : "border-white/10 bg-white/5"
          }`}
        >
          <span className="text-xs text-slate-400">#{row.i + 1}</span>
          <span className="font-mono font-bold text-cyan-100">{row.q}</span>
          <span className="font-mono font-bold text-fuchsia-100">{row.c}</span>
          <span className="text-xs font-semibold text-slate-300">
            {row.match ? "match" : row.partial ? "partial" : "gap"}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [querySmiles, setQuerySmiles] = useState("O=C1N(CC2CC2)c2ccc(cc2C1=O)C(=O)N");
  const [candidateSmiles, setCandidateSmiles] = useState("CCN1CCN(CC1)c2nc3ccccc3o2");
  const [selected, setSelected] = useState("Olaparib-like");
  const [simulationIndex, setSimulationIndex] = useState(0);
  const [simulationRuns, setSimulationRuns] = useState(1);
  const [activeMode, setActiveMode] = useState("overview");
  const [candidateIndex, setCandidateIndex] = useState(0);

  const queryCodons = useMemo(() => encodeToyMol(querySmiles), [querySmiles]);
  const candidateCodons = useMemo(() => encodeToyMol(candidateSmiles), [candidateSmiles]);
  const score = similarity(queryCodons, candidateCodons);

  const activeMol = molecules.find((m) => m.name === selected) || molecules[0];
  const activeSimulation = simulationCandidates[simulationIndex % simulationCandidates.length];
  const currentMode = commandModes.find((mode) => mode.id === activeMode) || commandModes[0];
  const labCandidate = nextCandidatePool[candidateIndex % nextCandidatePool.length];

  function generateNextCandidate() {
    setCandidateIndex((v) => (v + 1) % nextCandidatePool.length);
  }

  function runSimulation() {
    setSimulationIndex((v) => (v + 1) % simulationCandidates.length);
    setSimulationRuns((v) => v + 1);
  }

  function downloadReport() {
    const report = [
      "aAidea Molecular Language Studio Report",
      "======================================",
      "",
      `Query molecule: ${querySmiles}`,
      `Candidate molecule: ${candidateSmiles}`,
      `Symbolic similarity: ${score}%`,
      `Selected example: ${activeMol.name}`,
      `QSAR score: ${activeMol.qsar}`,
      `Docking estimate: ${activeMol.docking}`,
      `Tanimoto baseline: ${activeMol.tanimoto}`,
      `Pharmacophore symbolic match: ${activeMol.pharmacophore}%`,
      "",
      "Active symbolic simulation:",
      `Candidate: ${activeSimulation.name}`,
      `Similarity: ${activeSimulation.similarity}%`,
      `Pharmacophore: ${activeSimulation.pharmacophore}%`,
      `Novelty: ${activeSimulation.novelty}%`,
      `ADMET-like score: ${activeSimulation.admet}%`,
      `Risk: ${activeSimulation.risk}`,
      `Result: ${activeSimulation.result}`,
      "",
      "Interpretation:",
      "This prototype shows how a symbolic molecular language can support interpretable scaffold-hop triage, alignment-aware QSAR, motif preservation, and constrained candidate generation.",
      "",
      "Caution:",
      "Scores shown here are demonstration values. Experimental validation, RDKit-based chemistry checks, docking, ADMET modelling, and medicinal chemistry review are required before real-world decisions."
    ].join("\n");

    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aidea_molecular_language_report.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className={dark ? "dark" : ""}>
      <div className="min-h-screen overflow-hidden bg-slate-950 text-white">
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_28%),radial-gradient(circle_at_top_right,rgba(217,70,239,0.18),transparent_26%),radial-gradient(circle_at_bottom,rgba(16,185,129,0.16),transparent_32%)]" />
        <div className="fixed inset-0 -z-10 bg-grid opacity-60" />

        <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="rounded-2xl bg-gradient-to-br from-cyan-300 via-fuchsia-300 to-emerald-300 p-3 text-slate-950 shadow-xl shadow-cyan-500/20"
              >
                <Dna size={28} />
              </motion.div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-200">aAidea</p>
                <h1 className="text-xl font-black">Molecular Language Studio</h1>
              </div>
            </div>

            <nav className="hidden items-center gap-2 md:flex">
              {["Encode", "Align", "Triage", "QSAR", "Generate"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="rounded-full px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  {item}
                </a>
              ))}
            </nav>

            <button
              onClick={() => setDark((v) => !v)}
              className="rounded-full border border-white/10 bg-white/10 p-3 text-white hover:bg-white/20"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center">
            <div className="mb-5 flex flex-wrap gap-2">
              <Badge>symbolic chemistry</Badge>
              <Badge>alignment-aware QSAR</Badge>
              <Badge>scaffold-hop triage</Badge>
              <Badge>constrained generation</Badge>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="neon-text max-w-4xl text-5xl font-black leading-tight md:text-7xl"
            >
              Turn molecules into an interpretable chemical language.
            </motion.h2>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              A prototype aAidea platform for transforming molecular strings into compact symbolic codons,
              aligning molecules like biological sequences, explaining scaffold hops, and prioritising
              drug-like candidates before expensive modelling or synthesis.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#encode"
                className="rounded-full bg-cyan-300 px-6 py-3 font-black text-slate-950 shadow-xl shadow-cyan-500/30 hover:bg-cyan-200"
              >
                Launch demo workflow
              </a>
              <a
                href="https://a-aidea.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 font-bold text-white hover:bg-white/20"
              >
                Visit aAidea <ExternalLink size={16} />
              </a>
              <button
                onClick={downloadReport}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-6 py-3 font-bold text-emerald-100 hover:bg-emerald-300/20"
              >
                Export report <Download size={16} />
              </button>
            </div>
          </div>

          <AnimatedMolecule />
        </section>

        <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-8 md:grid-cols-4">
          <Metric icon={Binary} label="Alphabet" value="C N O S X" sub="compact symbolic chemistry" />
          <Metric icon={Layers3} label="Codon width" value="3 chars" sub="fixed chemical token" />
          <Metric icon={Network} label="Modules" value="10+" sub="interactive analysis panels" />
          <Metric icon={ShieldCheck} label="Use case" value="Triage" sub="not synthesis validation" />
        </section>

        <section className="mx-auto max-w-7xl px-5 py-6">
          <Card>
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">
                  live codon stream
                </p>
                <h3 className="text-2xl font-black">Molecule-to-symbol encoder</h3>
              </div>
              <Orbit className="text-cyan-200" />
            </div>

            <div className="stream flex flex-wrap gap-3">
              {activeMol.codons.concat(activeMol.codons).map((codon, i) => (
                <CodonPill key={`${codon}-${i}`} codon={codon} index={i} active={i < 4} />
              ))}
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-4">
              <Metric icon={Gauge} label="QSAR score" value={activeMol.qsar} sub="toy model confidence" />
              <Metric icon={Target} label="Docking" value={activeMol.docking} sub="estimated kcal/mol" />
              <Metric icon={Search} label="Tanimoto" value={activeMol.tanimoto} sub="fingerprint baseline" />
              <Metric icon={Sparkles} label="Pharmacophore" value={`${activeMol.pharmacophore}%`} sub="symbolic match" />
            </div>
          </Card>
        </section>

        <section id="encode" className="mx-auto max-w-7xl px-5 py-8">
          <div className="mb-5 flex items-center gap-3">
            <FlaskConical className="text-cyan-300" />
            <h2 className="text-3xl font-black">1. Chemical codon encoder</h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <Card>
              <label className="text-sm font-bold text-slate-300">Query molecule, SMILES-like input</label>
              <textarea
                value={querySmiles}
                onChange={(e) => setQuerySmiles(e.target.value)}
                className="mt-2 h-28 w-full rounded-2xl border border-white/10 bg-slate-950/80 p-4 font-mono text-sm text-white outline-none ring-cyan-300/40 focus:ring-4"
              />

              <label className="mt-4 block text-sm font-bold text-slate-300">Candidate molecule</label>
              <textarea
                value={candidateSmiles}
                onChange={(e) => setCandidateSmiles(e.target.value)}
                className="mt-2 h-28 w-full rounded-2xl border border-white/10 bg-slate-950/80 p-4 font-mono text-sm text-white outline-none ring-fuchsia-300/40 focus:ring-4"
              />

              <label className="mt-4 block text-sm font-bold text-slate-300">Example molecule</label>
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 p-3 text-white"
              >
                {molecules.map((m) => (
                  <option key={m.name}>{m.name}</option>
                ))}
              </select>
            </Card>

            <Card>
              <h3 className="mb-4 text-xl font-black">Encoded symbolic stream</h3>
              <p className="mb-3 text-sm text-slate-300">Query codons</p>
              <div className="mb-6 flex flex-wrap gap-2">
                {queryCodons.map((codon, i) => (
                  <CodonPill key={`q-${i}`} codon={codon} index={i} />
                ))}
              </div>
              <p className="mb-3 text-sm text-slate-300">Candidate codons</p>
              <div className="flex flex-wrap gap-2">
                {candidateCodons.map((codon, i) => (
                  <CodonPill key={`c-${i}`} codon={codon} index={i + 2} />
                ))}
              </div>
              <div className="mt-6 rounded-3xl border border-emerald-300/20 bg-emerald-300/10 p-5">
                <p className="text-sm text-emerald-100">Symbolic set similarity</p>
                <p className="text-6xl font-black">{score}%</p>
              </div>
            </Card>
          </div>
        </section>

        <section id="align" className="mx-auto grid max-w-7xl gap-5 px-5 py-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <div className="mb-4 flex items-center gap-3">
              <Workflow className="text-fuchsia-300" />
              <h2 className="text-3xl font-black">2. BLAST-style symbolic alignment</h2>
            </div>
            <p className="mb-5 leading-7 text-slate-300">
              The app aligns interpretable chemical tokens and highlights exact, partial,
              and missing motif relationships.
            </p>
            <AlignmentViewer query={queryCodons} candidate={candidateCodons} />
          </Card>

          <Card>
            <h3 className="mb-4 flex items-center gap-3 text-xl font-black">
              <RadarIcon className="text-cyan-300" /> Alignment decomposition
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={scaffoldData}>
                  <PolarGrid stroke="rgba(255,255,255,0.18)" />
                  <PolarAngleAxis dataKey="feature" />
                  <PolarRadiusAxis />
                  <Radar name="Query" dataKey="query" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.26} />
                  <Radar name="Candidate" dataKey="candidate" stroke="#f472b6" fill="#f472b6" fillOpacity={0.18} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </section>

        <section id="triage" className="mx-auto grid max-w-7xl gap-5 px-5 py-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <GitBranch className="text-emerald-300" />
              <h2 className="text-3xl font-black">3. Scaffold-hop triage engine</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Low Tanimoto", "0.23", "Do not discard"],
                ["High pharmacophore", "87.5%", "Prioritise docking"],
                ["Shared ring logic", "76%", "Check pocket geometry"],
              ].map(([a, b, c], i) => (
                <motion.div
                  key={a}
                  whileHover={{ scale: 1.04, y: -5 }}
                  className="rounded-3xl border border-white/10 bg-white/10 p-5"
                >
                  <p className="text-sm text-slate-300">{a}</p>
                  <p className="mt-2 text-4xl font-black text-cyan-200">{b}</p>
                  <p className="mt-2 text-sm text-slate-400">{c}</p>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="mb-4 text-xl font-black">Motif contribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={motifData} dataKey="value" nameKey="name" outerRadius={95} label>
                    {motifData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </section>

        <section id="qsar" className="mx-auto grid max-w-7xl gap-5 px-5 py-8 lg:grid-cols-[1fr_0.8fr]">
          <Card>
            <div className="mb-4 flex items-center gap-3">
              <Brain className="text-cyan-300" />
              <h2 className="text-3xl font-black">4. Interpretable QSAR comparison</h2>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={qsarData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
                  <XAxis dataKey="endpoint" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="symbolic" fill="#22d3ee" radius={[12, 12, 0, 0]} />
                  <Bar dataKey="ecfp" fill="#a78bfa" radius={[12, 12, 0, 0]} />
                  <Bar dataKey="graph" fill="#34d399" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center gap-3">
              <Eye className="text-fuchsia-300" />
              <h3 className="text-2xl font-black">Confidence growth</h3>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={confidenceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="value" stroke="#f472b6" fill="#f472b6" fillOpacity={0.25} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </section>

        <section id="generate" className="mx-auto grid max-w-7xl gap-5 px-5 py-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Card>
            <div className="mb-4 flex items-center gap-3">
              <Wand2 className="text-amber-300" />
              <h2 className="text-3xl font-black">5. Constrained molecular generation</h2>
            </div>
            <p className="leading-7 text-slate-300">
              Retain pharmacophore codons, mutate branch codons, preserve ring anchors,
              reject implausible symbolic strings, and rank candidates by QSAR, docking,
              ADMET, and interpretability.
            </p>

            <div className="mt-6 space-y-3">
              {[
                "Keep NOC donor-acceptor motif",
                "Preserve CSN ring closure anchor",
                "Mutate XCN branch token",
                "Avoid OOS charge overload",
                "Score generated candidates by QSAR plus interpretability",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <Zap className="text-amber-300" size={18} />
                  <span className="text-sm font-semibold text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="mb-4 text-xl font-black">Workflow performance</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
                  <XAxis dataKey="step" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#22d3ee" strokeWidth={5} dot={{ r: 6, fill: "#22d3ee" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-8">
          <div className="mb-5 flex items-center gap-3">
            <TableProperties className="text-cyan-300" />
            <h2 className="text-3xl font-black">6. Candidate prioritisation table</h2>
          </div>

          <Card>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-separate border-spacing-y-3">
                <thead>
                  <tr className="text-left text-sm uppercase tracking-[0.18em] text-slate-400">
                    <th className="px-4 py-2">Rank</th>
                    <th className="px-4 py-2">Candidate</th>
                    <th className="px-4 py-2">Symbolic</th>
                    <th className="px-4 py-2">Pharmacophore</th>
                    <th className="px-4 py-2">Docking</th>
                    <th className="px-4 py-2">ADMET</th>
                    <th className="px-4 py-2">Decision</th>
                  </tr>
                </thead>
                <tbody>
                  {candidateLibrary.map((row) => (
                    <motion.tr
                      key={row.rank}
                      whileHover={{ scale: 1.01 }}
                      className="rounded-3xl bg-white/5 text-sm"
                    >
                      <td className="rounded-l-2xl px-4 py-4 font-black text-cyan-200">#{row.rank}</td>
                      <td className="px-4 py-4 font-bold text-white">{row.name}</td>
                      <td className="px-4 py-4">{row.symbolic}%</td>
                      <td className="px-4 py-4">{row.pharmacophore}%</td>
                      <td className="px-4 py-4">{row.docking}</td>
                      <td className="px-4 py-4">{row.admet}%</td>
                      <td className="rounded-r-2xl px-4 py-4">
                        <span className="rounded-full bg-cyan-300/10 px-3 py-1 font-bold text-cyan-100">
                          {row.decision}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        <section className="mx-auto grid max-w-7xl gap-5 px-5 py-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <div className="mb-4 flex items-center gap-3">
              <Shuffle className="text-fuchsia-300" />
              <h2 className="text-3xl font-black">7. Codon mutation generator</h2>
            </div>
            <p className="mb-5 leading-7 text-slate-300">
              This module shows candidate symbolic strings produced by preserving the pharmacophore core while mutating branches, ring anchors, and attachment vectors.
            </p>

            <div className="space-y-4">
              {generatedCodonSets.map((set, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 6 }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-black text-white">Generated candidate {idx + 1}</span>
                    <span className="rounded-full bg-emerald-300/10 px-3 py-1 text-xs font-bold text-emerald-100">
                      valid symbolic route
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {set.map((codon, i) => (
                      <CodonPill key={`${idx}-${codon}-${i}`} codon={codon} index={i + idx} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center gap-3">
              <ClipboardList className="text-emerald-300" />
              <h2 className="text-3xl font-black">8. Decision report</h2>
            </div>

            <div className="space-y-4">
              {[
                ["Primary signal", "High pharmacophore continuity despite low fingerprint similarity."],
                ["Best use case", "Use as an explainable second-pass triage layer after broad screening."],
                ["Medicinal chemistry value", "Highlights which motif classes are preserved or mutated."],
                ["Next validation", "Connect to RDKit validity checks, docking, ADMET models, and assay data."],
              ].map(([title, body]) => (
                <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="font-black text-cyan-100">{title}</p>
                  <p className="mt-1 leading-7 text-slate-300">{body}</p>
                </div>
              ))}
            </div>

            <button
              onClick={downloadReport}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-slate-950 shadow-xl shadow-cyan-500/20 hover:bg-cyan-200"
            >
              <FileText size={18} />
              Download interpretation report
            </button>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-10">
          <Card className="relative overflow-hidden">
            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl glow-pulse" />
            <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl glow-pulse" />

            <div className="relative mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <MicroscopeIcon className="text-cyan-300" />
                  <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">
                    molecule intelligence lab
                  </p>
                </div>
                <h2 className="neon-text text-4xl font-black md:text-6xl">
                  10. Target-aware molecular intelligence lab
                </h2>
                <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-300">
                  Explore target-focused symbolic triage, ADMET-style alerts, scaffold-hop interpretation,
                  and one-click candidate generation for drug-discovery storytelling.
                </p>
              </div>

              <button
                onClick={generateNextCandidate}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 font-black text-slate-950 shadow-xl shadow-cyan-500/20 hover:bg-cyan-200"
              >
                Generate next candidate <WandSparkles size={18} />
              </button>
            </div>

            <div className="relative grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/55 p-6">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-200">
                      current generated hit
                    </p>
                    <h3 className="mt-2 text-3xl font-black text-white">{labCandidate.name}</h3>
                    <p className="mt-1 text-slate-300">{labCandidate.prediction}</p>
                  </div>
                  <div className="rounded-3xl border border-emerald-300/20 bg-emerald-300/10 p-4 text-center">
                    <p className="text-xs text-emerald-100">Score</p>
                    <p className="text-4xl font-black text-white">{labCandidate.score}</p>
                  </div>
                </div>

                <div className="mb-6 flex flex-wrap gap-2">
                  {labCandidate.codons.map((codon, i) => (
                    <CodonPill key={`${labCandidate.name}-${codon}-${i}`} codon={codon} index={i + candidateIndex} active={i < 3} />
                  ))}
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  {[
                    ["Target", labCandidate.target, Crosshair],
                    ["Fingerprint", "Low-sim rescue", Fingerprint],
                    ["Comparison", "Symbolic match", GitCompare],
                  ].map(([label, value, Icon]) => (
                    <motion.div
                      key={label}
                      whileHover={{ y: -5, scale: 1.03 }}
                      className="rounded-3xl border border-white/10 bg-white/5 p-4"
                    >
                      <Icon className="mb-3 text-cyan-300" size={22} />
                      <p className="text-sm text-slate-400">{label}</p>
                      <p className="mt-1 font-black text-white">{value}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="grid gap-5">
                <div className="rounded-[2rem] border border-white/10 bg-slate-950/55 p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <GaugeCircle className="text-fuchsia-300" />
                    <h3 className="text-2xl font-black">Target evidence panels</h3>
                  </div>

                  <div className="grid gap-3 md:grid-cols-3">
                    {intelligenceTargets.map((item) => (
                      <motion.a
                        key={item.target}
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ y: -6, scale: 1.025 }}
                        className="group rounded-3xl border border-white/10 bg-white/5 p-4 hover:border-cyan-300/40 hover:bg-cyan-300/10"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <h4 className="text-xl font-black text-white">{item.target}</h4>
                          <ArrowUpRight className="text-cyan-300 transition group-hover:translate-x-1 group-hover:-translate-y-1" size={17} />
                        </div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-200">{item.disease}</p>
                        <p className="mt-3 min-h-[96px] text-sm leading-6 text-slate-300">{item.rationale}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="rounded-full bg-emerald-300/10 px-3 py-1 text-xs font-bold text-emerald-100">
                            Evidence {item.evidence}
                          </span>
                          <span className="text-xs text-slate-400">{item.risk}</span>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>

                <div className="rounded-[2rem] border border-white/10 bg-slate-950/55 p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <ShieldAlert className="text-amber-300" />
                    <h3 className="text-2xl font-black">ADMET and safety alerts</h3>
                  </div>

                  <div className="grid gap-3 md:grid-cols-3">
                    {admetAlerts.map((item) => (
                      <motion.div
                        key={item.label}
                        whileHover={{ y: -5 }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-4"
                      >
                        <item.icon className="mb-3 text-amber-300" size={22} />
                        <div className="mb-2 flex items-center justify-between">
                          <p className="font-black text-white">{item.label}</p>
                          <span className="rounded-full bg-amber-300/10 px-2 py-1 text-xs font-bold text-amber-100">
                            {item.level}
                          </span>
                        </div>
                        <p className="text-sm leading-6 text-slate-300">{item.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-10">
          <Card className="relative overflow-hidden">
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl glow-pulse" />
            <div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-violet-300/20 blur-3xl glow-pulse" />

            <div className="relative mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <PanelsTopLeft className="text-cyan-300" />
                  <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-200">
                    command centre
                  </p>
                </div>
                <h2 className="neon-text text-4xl font-black md:text-6xl">
                  11. Interactive molecular command centre
                </h2>
                <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-300">
                  Switch between discovery modes, inspect ranked molecule cards, monitor workflow status,
                  and let the simulated aAidea co-pilot explain why the current result matters.
                </p>
              </div>

              <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-5 py-3 font-black text-emerald-100">
                <RadioTower className="mr-2 inline" size={18} />
                Live prototype
              </div>
            </div>

            <div className="relative grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
              <div className="space-y-3">
                {commandModes.map((mode) => (
                  <motion.button
                    key={mode.id}
                    onClick={() => setActiveMode(mode.id)}
                    whileHover={{ x: 7, scale: 1.01 }}
                    className={`w-full rounded-3xl border p-4 text-left transition ${
                      activeMode === mode.id
                        ? "border-cyan-300/40 bg-cyan-300/15 shadow-xl shadow-cyan-500/10"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                        <mode.icon size={22} />
                      </div>
                      <div className="flex-1">
                        <p className="font-black text-white">{mode.label}</p>
                        <p className="text-xs text-slate-400">{mode.status}</p>
                      </div>
                      <ChevronRight className="text-slate-400" size={18} />
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="grid gap-5 xl:grid-cols-[1fr_0.85fr]">
                <motion.div
                  key={currentMode.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-[2rem] border border-white/10 bg-slate-950/50 p-6"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-fuchsia-400 text-slate-950">
                      <currentMode.icon size={26} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-200">
                        {currentMode.status}
                      </p>
                      <h3 className="text-3xl font-black text-white">{currentMode.title}</h3>
                    </div>
                  </div>

                  <p className="mb-6 text-lg leading-8 text-slate-300">{currentMode.description}</p>

                  <div className="grid gap-3 md:grid-cols-2">
                    {moleculeGallery.map((mol, i) => (
                      <motion.div
                        key={mol.name}
                        whileHover={{ y: -6, scale: 1.02 }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="mb-3 flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-200">
                              {mol.target}
                            </p>
                            <h4 className="mt-1 font-black text-white">{mol.name}</h4>
                          </div>
                          <span className="rounded-full bg-emerald-300/10 px-3 py-1 text-sm font-black text-emerald-100">
                            {mol.score}
                          </span>
                        </div>
                        <div className="mb-3 flex flex-wrap gap-1.5">
                          {mol.codons.map((codon, idx) => (
                            <span
                              key={`${mol.name}-${codon}-${idx}`}
                              className="rounded-xl bg-cyan-300/10 px-2 py-1 font-mono text-xs font-black text-cyan-100"
                            >
                              {codon}
                            </span>
                          ))}
                        </div>
                        <p className="text-sm leading-6 text-slate-300">{mol.note}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <div className="space-y-5">
                  <div className="rounded-[2rem] border border-white/10 bg-slate-950/50 p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <Bot className="text-emerald-300" />
                      <h3 className="text-2xl font-black">aAidea co-pilot</h3>
                    </div>
                    <div className="rounded-3xl border border-emerald-300/20 bg-emerald-300/10 p-5">
                      <MessageSquareText className="mb-3 text-emerald-200" />
                      <p className="leading-7 text-slate-200">
                        The strongest current interpretation is that the candidate should not be judged only by
                        fingerprint similarity. The symbolic stream suggests conserved pharmacophore logic,
                        meaningful ring or attachment continuity, and enough novelty to justify second-pass docking.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[2rem] border border-white/10 bg-slate-950/50 p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <ClipboardCheck className="text-cyan-300" />
                      <h3 className="text-2xl font-black">Workflow status</h3>
                    </div>

                    <div className="space-y-4">
                      {workflowStatus.map((item, i) => (
                        <div key={item.label}>
                          <div className="mb-1 flex justify-between text-sm">
                            <span className="font-bold text-slate-200">{item.label}</span>
                            <span className="text-cyan-200">{item.progress}%</span>
                          </div>
                          <div className="h-3 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${item.progress}%` }}
                              transition={{ delay: i * 0.08, duration: 0.9 }}
                              className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-emerald-300"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href="https://a-aidea.com"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5 font-black text-cyan-100 hover:bg-cyan-300/20"
                  >
                    Open aAidea ecosystem
                    <ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-10">
          <Card className="relative overflow-hidden">
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl glow-pulse" />
            <div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl glow-pulse" />

            <div className="relative mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <ScanSearch className="text-emerald-300" />
                  <p className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-200">
                    interactive symbolic simulation
                  </p>
                </div>
                <h2 className="neon-text text-4xl font-black md:text-6xl">
                  12. Live scaffold-hop simulator
                </h2>
                <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-300">
                  Click the simulation button to cycle through symbolic candidate molecules, update codon streams,
                  compare novelty, pharmacophore retention, ADMET-like behaviour, and generate a stronger triage story.
                </p>
              </div>

              <button
                onClick={runSimulation}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-6 py-3 font-black text-slate-950 shadow-xl shadow-emerald-500/20 hover:bg-emerald-200"
              >
                Run symbolic simulation <RefreshCcw size={18} />
              </button>
            </div>

            <div className="relative grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/50 p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-200">
                      active candidate
                    </p>
                    <h3 className="mt-2 text-3xl font-black text-white">{activeSimulation.name}</h3>
                  </div>
                  <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-center">
                    <p className="text-xs text-cyan-100">Run</p>
                    <p className="text-2xl font-black text-white">#{simulationRuns}</p>
                  </div>
                </div>

                <div className="mb-6 flex flex-wrap gap-2">
                  {activeSimulation.codons.map((codon, i) => (
                    <CodonPill key={`${activeSimulation.id}-${codon}-${i}`} codon={codon} index={i + simulationRuns} active={i < 3} />
                  ))}
                </div>

                <p className="rounded-3xl border border-emerald-300/20 bg-emerald-300/10 p-5 text-lg leading-8 text-slate-200">
                  {activeSimulation.result}
                </p>

                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {[
                    ["Similarity", `${activeSimulation.similarity}%`, Target],
                    ["Pharmacophore", `${activeSimulation.pharmacophore}%`, Crosshair],
                    ["Novelty", `${activeSimulation.novelty}%`, Sparkles],
                    ["ADMET-like", `${activeSimulation.admet}%`, ShieldCheck],
                  ].map(([label, value, Icon]) => (
                    <motion.div
                      key={label}
                      whileHover={{ scale: 1.03, y: -4 }}
                      className="rounded-3xl border border-white/10 bg-white/5 p-4"
                    >
                      <Icon className="mb-3 text-cyan-300" size={22} />
                      <p className="text-sm text-slate-400">{label}</p>
                      <p className="text-3xl font-black text-white">{value}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-slate-950/50 p-6">
                <div className="mb-5 flex items-center gap-3">
                  <LineChartIcon className="text-fuchsia-300" />
                  <h3 className="text-3xl font-black">Simulation trajectory</h3>
                </div>

                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={simulationTrajectory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
                      <XAxis dataKey="step" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="value" stroke="#f472b6" strokeWidth={5} dot={{ r: 6, fill: "#f472b6" }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  <div className="rounded-3xl border border-emerald-300/20 bg-emerald-300/10 p-4">
                    <Award className="mb-2 text-emerald-200" />
                    <p className="font-black text-white">Best action</p>
                    <p className="mt-1 text-sm text-slate-300">Dock and compare pose logic.</p>
                  </div>
                  <div className="rounded-3xl border border-amber-300/20 bg-amber-300/10 p-4">
                    <ShieldAlert className="mb-2 text-amber-200" />
                    <p className="font-black text-white">Risk check</p>
                    <p className="mt-1 text-sm text-slate-300">Review ADMET and alerts.</p>
                  </div>
                  <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-4">
                    <TimerReset className="mb-2 text-cyan-200" />
                    <p className="font-black text-white">Next cycle</p>
                    <p className="mt-1 text-sm text-slate-300">Mutate branches only.</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-10">
          <Card className="relative overflow-hidden">
            <div className="absolute -left-28 -top-28 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl glow-pulse" />
            <div className="absolute -right-28 -bottom-28 h-80 w-80 rounded-full bg-fuchsia-300/20 blur-3xl glow-pulse" />

            <div className="relative mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <Trophy className="text-amber-300" />
                  <p className="text-sm font-bold uppercase tracking-[0.28em] text-amber-200">
                    live demonstrations
                  </p>
                </div>
                <h2 className="neon-text text-4xl font-black md:text-6xl">
                  10. Demonstration and results
                </h2>
                <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-300">
                  A presentation-ready showcase of how symbolic molecular language can rescue hidden scaffold hops,
                  explain QSAR predictions, guide motif-preserving generation, and create clearer reports for
                  medicinal chemistry decisions.
                </p>
              </div>

              <a
                href="#generate"
                className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-3 font-black text-slate-950 shadow-xl shadow-amber-500/20 hover:bg-amber-200"
              >
                Run demo logic <PlayCircle size={18} />
              </a>
            </div>

            <div className="relative grid gap-4 md:grid-cols-4">
              {remarkableResults.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8, scale: 1.03 }}
                  transition={{ delay: i * 0.06 }}
                  className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-5"
                >
                  <div className={`absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${item.gradient} opacity-25 blur-3xl`} />
                  <div className="relative">
                    <div className={`mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} p-3 text-slate-950 shadow-xl`}>
                      <item.icon size={24} />
                    </div>
                    <p className="text-5xl font-black text-white">{item.metric}</p>
                    <h3 className="mt-3 text-lg font-black text-cyan-100">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{item.note}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </section>

        <section className="mx-auto grid max-w-7xl gap-5 px-5 py-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="relative overflow-hidden">
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-300/20 blur-3xl" />
            <div className="relative mb-6 flex items-center gap-3">
              <Presentation className="text-cyan-300" />
              <h2 className="text-3xl font-black">14. Demonstration case studies</h2>
            </div>

            <div className="space-y-4">
              {demonstrationCases.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 8 }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-[2rem] border border-white/10 bg-slate-950/50 p-5"
                >
                  <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-fuchsia-200">
                        {item.subtitle}
                      </p>
                      <h3 className="mt-2 text-2xl font-black text-white">{item.title}</h3>
                    </div>
                    <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 font-black text-emerald-100">
                      {item.score}% decision clarity
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 md:grid-cols-3">
                    <div className="rounded-2xl border border-rose-300/20 bg-rose-300/10 p-4">
                      <p className="mb-2 text-sm font-black text-rose-100">Before</p>
                      <p className="text-sm leading-6 text-slate-300">{item.before}</p>
                    </div>
                    <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4">
                      <p className="mb-2 text-sm font-black text-cyan-100">Symbolic discovery</p>
                      <p className="text-sm leading-6 text-slate-300">{item.after}</p>
                    </div>
                    <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-4">
                      <p className="mb-2 text-sm font-black text-emerald-100">Result</p>
                      <p className="text-sm leading-6 text-slate-300">{item.result}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-5 flex items-center gap-3">
              <Gem className="text-fuchsia-300" />
              <h2 className="text-3xl font-black">Result trajectory</h2>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={caseStudyFlow}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
                  <XAxis dataKey="stage" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="value" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.25} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-5 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-5">
              <div className="mb-3 flex items-center gap-2">
                <CheckCircle2 className="text-cyan-200" />
                <p className="font-black text-cyan-100">Demo conclusion</p>
              </div>
              <p className="leading-7 text-slate-300">
                The most powerful result is not simply a higher score. It is a clearer explanation:
                which chemical motifs are preserved, which parts changed, and why a candidate deserves
                follow-up despite looking distant by classical fingerprints.
              </p>
            </div>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-8">
          <Card>
            <div className="mb-6 flex items-center gap-3">
              <FileSearch className="text-emerald-300" />
              <h2 className="text-3xl font-black">15. Benchmark-style comparison</h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={benchmarkShowcase}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="speed" fill="#22d3ee" radius={[12, 12, 0, 0]} />
                    <Bar dataKey="interpretability" fill="#f472b6" radius={[12, 12, 0, 0]} />
                    <Bar dataKey="scaffoldHop" fill="#34d399" radius={[12, 12, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-4">
                {[
                  ["Fast first screen", "Use ECFP or graph models to search millions of molecules quickly."],
                  ["Symbolic second pass", "Use codon-style alignment to rescue hidden scaffold-hop candidates."],
                  ["Explainable report", "Show conserved motifs, altered branches, pharmacophore logic, and decision rationale."],
                  ["Hybrid advantage", "Combine speed, chemical validity, interpretability, and generative constraints."],
                ].map(([title, body], i) => (
                  <motion.div
                    key={title}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="rounded-3xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <Sparkle className="text-amber-300" size={18} />
                      <p className="font-black text-white">{title}</p>
                    </div>
                    <p className="text-sm leading-6 text-slate-300">{body}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-10">
          <Card className="relative overflow-hidden">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl glow-pulse" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl glow-pulse" />

            <div className="relative mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <Lightbulb className="text-amber-300" />
                  <p className="text-sm font-bold uppercase tracking-[0.28em] text-amber-200">
                    activated roadmap
                  </p>
                </div>
                <h2 className="text-4xl font-black md:text-5xl">9. Future build roadmap</h2>
                <p className="mt-3 max-w-3xl leading-7 text-slate-300">
                  Click each module to open the real ecosystem resource behind the next version of the studio.
                </p>
              </div>

              <a
                href="https://a-aidea.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 font-black text-cyan-100 hover:bg-cyan-300/20"
              >
                View aAidea ecosystem <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="relative grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {roadmapModules.map((item, i) => (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 28, rotateX: 10 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  whileHover={{ y: -10, scale: 1.025 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="group relative min-h-[360px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.gradient}`} />
                  <div className={`absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${item.gradient} opacity-25 blur-3xl transition group-hover:opacity-45`} />

                  <div className="relative flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} text-slate-950 shadow-xl`}>
                          <item.icon size={26} />
                        </div>
                        <span className="font-mono text-4xl font-black text-white/20">{item.number}</span>
                      </div>

                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-100">
                        {item.subtitle}
                      </p>
                      <h3 className="mt-2 text-2xl font-black text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.signals.map((signal) => (
                          <span
                            key={signal}
                            className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-bold text-slate-200"
                          >
                            {signal}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 inline-flex items-center gap-2 font-black text-cyan-100">
                      <MousePointerClick size={17} />
                      {item.cta}
                      <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-10">
          <Card className="relative overflow-hidden">
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-3xl glow-pulse" />

            <div className="relative mb-8 flex items-center gap-3">
              <Microscope className="text-emerald-300" />
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-200">
                  clickable scientific logic
                </p>
                <h2 className="text-4xl font-black md:text-5xl">Scientific positioning</h2>
              </div>
            </div>

            <div className="relative grid gap-5 md:grid-cols-3">
              {scientificCards.map((item, i) => (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8, scale: 1.025 }}
                  transition={{ delay: i * 0.08 }}
                  className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/50 p-6"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.gradient}`} />
                  <div className={`absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-br ${item.gradient} opacity-20 blur-3xl transition group-hover:opacity-40`} />

                  <div className="relative">
                    <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} text-slate-950 shadow-xl`}>
                      <item.icon size={25} />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-100">
                      {item.subtitle}
                    </p>
                    <h3 className="mt-2 text-2xl font-black text-white">{item.title}</h3>
                    <p className="mt-4 min-h-[140px] leading-7 text-slate-300">{item.text}</p>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-black text-white transition group-hover:border-cyan-300/40 group-hover:bg-cyan-300/10">
                      {item.cta}
                      <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </Card>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-8">
          <Card>
            <h2 className="mb-5 text-3xl font-black">aAidea app ecosystem</h2>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 font-bold text-white transition hover:border-cyan-300/50 hover:bg-cyan-300/10"
                >
                  {link.name}
                  <ExternalLink size={16} className="text-cyan-300 transition group-hover:translate-x-1" />
                </a>
              ))}
            </div>
          </Card>
        </section>

        <footer className="mx-auto max-w-7xl px-5 py-10 text-center text-sm text-slate-400">
          <p>
            aAidea Molecular Language Studio, prototype for symbolic molecular representation,
            explainable scaffold hopping, and AI-guided chemical reasoning.
          </p>
        </footer>
      </div>
    </main>
  );
}
