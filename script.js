/* ==============================================
   UCAS Repository Explorer — Application Logic
   ============================================== */

(function () {
  'use strict';

  // ─── Repository Data ───────────────────────────

  const LAYERS = [
    { id: 'foundation',     num: 1,  name: 'Foundation',     classification: 'Core',    path: 'foundation/',     desc: 'Project identity, axioms, principles, ontology, and the immutable core of UCAS. This is the most stable layer — changes are rare and deliberate.' },
    { id: 'governance',     num: 2,  name: 'Governance',     classification: 'Core',    path: 'governance/',     desc: 'Charter, policies, roles, decision processes, and the rules that guide UCAS development and community interaction.' },
    { id: 'specification',  num: 3,  name: 'Specification',  classification: 'Planned', path: 'specification/',  desc: 'Normative specification documents — CORE, MODEL, SEMANTICS, SYNTAX, INTERFACES, PROTOCOLS, CONFORMANCE. Awaiting Foundation maturity.' },
    { id: 'architecture',   num: 4,  name: 'Architecture',   classification: 'Core',    path: 'architecture/',   desc: 'Structural and behavioural design — layers, modules, components, interfaces, data flow, control flow, security, resilience, and deployment.' },
    { id: 'research',       num: 5,  name: 'Research',       classification: 'Core',    path: 'research/',       desc: 'Literature, papers, experiments, comparisons, benchmarks, hypotheses, and future research directions that inform UCAS.' },
    { id: 'knowledge',      num: 6,  name: 'Knowledge',      classification: 'Planned', path: 'knowledge/',      desc: 'Curated knowledge — patterns, anti-patterns, best practices, methodologies, heuristics, metrics, and domain references.' },
    { id: 'ai',             num: 7,  name: 'AI Interface',   classification: 'Planned', path: 'ai/',             desc: 'AI-optimised interfaces — machine-readable ontologies, taxonomies, graphs, search indexes, and validation schemas for any AI system.' },
    { id: 'references',     num: 8,  name: 'References',     classification: 'Core',    path: 'references/',     desc: 'External standards and reference materials organised by standards body — ISO, IEEE, IETF, W3C, POSIX, Unicode, and more.' },
    { id: 'adr',            num: 9,  name: 'ADR',            classification: 'Core',    path: 'adr/',            desc: 'Architecture Decision Records — capturing every significant decision with context, consequences, and alternatives considered.' },
    { id: 'profiles',       num: 10, name: 'Profiles',       classification: 'Planned', path: 'profiles/',       desc: 'Implementation profiles for web, embedded, mobile, desktop, cloud, offline, edge, AI, and research environments.' },
    { id: 'certification',  num: 11, name: 'Certification',  classification: 'Future',  path: 'certification/',  desc: 'Certification framework — levels, criteria, checklists, reports, and badges for conformance assessment.' },
    { id: 'tooling',        num: 12, name: 'Tooling',        classification: 'Planned', path: 'tooling/',        desc: 'Validator, linter, formatter, generator, converter, analyzer, and inspector tools for UCAS.' },
    { id: 'examples',       num: 13, name: 'Examples',       classification: 'Planned', path: 'examples/',       desc: 'Usage examples from minimal to enterprise scale illustrating UCAS in practice.' },
    { id: 'templates',      num: 14, name: 'Templates',      classification: 'Core',    path: 'templates/',      desc: 'Reusable document templates for specification, proposal, research, ADR, review, checklist, governance, and profile documents.' },
    { id: 'tests',          num: 15, name: 'Tests',          classification: 'Planned', path: 'tests/',          desc: 'Conformance, validation, compatibility, regression, and interoperability test suites for UCAS implementations.' },
    { id: 'assets',         num: 16, name: 'Assets',         classification: 'Core',    path: 'assets/',         desc: 'Visual assets — diagrams, images, and media used across UCAS documentation.' },
    { id: 'quality',        num: 17, name: 'Quality',        classification: 'Planned', path: 'quality/',        desc: 'Quality Management System aligned to ISO 9001 — quality policy, manual, document control, audit, CAPA, continual improvement.' },
    { id: 'documentation',  num: 18, name: 'Documentation',  classification: 'Planned', path: 'documentation/',  desc: 'Documentation management aligned to ISO/IEC 26514 — planning, design, review, production, maintenance, style guide, and quality checklist.' },
    { id: 'lifecycle',      num: 19, name: 'Lifecycle',      classification: 'Planned', path: 'lifecycle/',      desc: 'Lifecycle process framework aligned to ISO/IEC 12207 — agreement, organisational, and technical processes from stakeholder requirements through disposal.' },
    { id: 'risk',           num: 20, name: 'Risk',           classification: 'Planned', path: 'risk/',           desc: 'Risk management framework aligned to ISO 31000 — policy, framework, assessment, identification, analysis, evaluation, treatment, monitoring, and communication.' }
  ];

  const FILES = [
    { n: 'README.md', s: 6536,  p: 'README.md', d: '' },
    { n: 'CHANGELOG.md', s: 1334, p: 'CHANGELOG.md', d: '' },
    { n: 'LICENSE', s: 11357, p: 'LICENSE', d: '' },
    { n: '.gitignore', s: 201, p: '.gitignore', d: '' },
    { n: 'README.md', s: 483, p: 'foundation/README.md', d: 'foundation' },
    { n: 'STATUS.md', s: 1230, p: 'foundation/STATUS.md', d: 'foundation' },
    { n: '00_INDEX.md', s: 2189, p: 'foundation/00_INDEX.md', d: 'foundation' },
    { n: '01_MANIFESTO.md', s: 543, p: 'foundation/01_MANIFESTO.md', d: 'foundation' },
    { n: '02_VISION.md', s: 442, p: 'foundation/02_VISION.md', d: 'foundation' },
    { n: '03_MISSION.md', s: 487, p: 'foundation/03_MISSION.md', d: 'foundation' },
    { n: '04_SCOPE.md', s: 380, p: 'foundation/04_SCOPE.md', d: 'foundation' },
    { n: '05_NON_GOALS.md', s: 347, p: 'foundation/05_NON_GOALS.md', d: 'foundation' },
    { n: '06_VALUES.md', s: 326, p: 'foundation/06_VALUES.md', d: 'foundation' },
    { n: '07_LONGEVITY.md', s: 393, p: 'foundation/07_LONGEVITY.md', d: 'foundation' },
    { n: '08_TERMINOLOGY.md', s: 460, p: 'foundation/08_TERMINOLOGY.md', d: 'foundation' },
    { n: '09_FAQ.md', s: 252, p: 'foundation/09_FAQ.md', d: 'foundation' },
    { n: '10_AXIOMS.md', s: 443, p: 'foundation/10_AXIOMS.md', d: 'foundation' },
    { n: '11_DERIVATION.md', s: 441, p: 'foundation/11_DERIVATION.md', d: 'foundation' },
    { n: '12_META_CONSTRAINTS.md', s: 367, p: 'foundation/12_META_CONSTRAINTS.md', d: 'foundation' },
    { n: '13_PRINCIPLES.md', s: 407, p: 'foundation/13_PRINCIPLES.md', d: 'foundation' },
    { n: '14_DECISION_LOGIC.md', s: 382, p: 'foundation/14_DECISION_LOGIC.md', d: 'foundation' },
    { n: '15_CONSTITUTION.md', s: 471, p: 'foundation/15_CONSTITUTION.md', d: 'foundation' },
    { n: '16_GLOSSARY.md', s: 433, p: 'foundation/16_GLOSSARY.md', d: 'foundation' },
    { n: '17_ONTOLOGY.md', s: 463, p: 'foundation/17_ONTOLOGY.md', d: 'foundation' },
    { n: '18_TAXONOMY.md', s: 316, p: 'foundation/18_TAXONOMY.md', d: 'foundation' },
    { n: '19_DEPENDENCY_MODEL.md', s: 431, p: 'foundation/19_DEPENDENCY_MODEL.md', d: 'foundation' },
    { n: '20_READING_ORDER.md', s: 1030, p: 'foundation/20_READING_ORDER.md', d: 'foundation' },
    { n: 'README.md', s: 342, p: 'governance/README.md', d: 'governance' },
    { n: 'STATUS.md', s: 691, p: 'governance/STATUS.md', d: 'governance' },
    { n: 'INDEX.md', s: 1846, p: 'governance/INDEX.md', d: 'governance' },
    { n: 'CHARTER.md', s: 348, p: 'governance/CHARTER.md', d: 'governance' },
    { n: 'ROLES.md', s: 270, p: 'governance/ROLES.md', d: 'governance' },
    { n: 'MEMBERSHIP.md', s: 239, p: 'governance/MEMBERSHIP.md', d: 'governance' },
    { n: 'MATURITY_MODEL.md', s: 301, p: 'governance/MATURITY_MODEL.md', d: 'governance' },
    { n: 'DECISION_PROCESS.md', s: 381, p: 'governance/DECISION_PROCESS.md', d: 'governance' },
    { n: 'REVIEW_PROCESS.md', s: 296, p: 'governance/REVIEW_PROCESS.md', d: 'governance' },
    { n: 'CHANGE_POLICY.md', s: 305, p: 'governance/CHANGE_POLICY.md', d: 'governance' },
    { n: 'VERSION_POLICY.md', s: 348, p: 'governance/VERSION_POLICY.md', d: 'governance' },
    { n: 'RFC_PROCESS.md', s: 339, p: 'governance/RFC_PROCESS.md', d: 'governance' },
    { n: 'RELEASE_POLICY.md', s: 286, p: 'governance/RELEASE_POLICY.md', d: 'governance' },
    { n: 'DEPRECATION_POLICY.md', s: 299, p: 'governance/DEPRECATION_POLICY.md', d: 'governance' },
    { n: 'COMPATIBILITY_POLICY.md', s: 310, p: 'governance/COMPATIBILITY_POLICY.md', d: 'governance' },
    { n: 'SECURITY_POLICY.md', s: 294, p: 'governance/SECURITY_POLICY.md', d: 'governance' },
    { n: 'ETHICS_POLICY.md', s: 353, p: 'governance/ETHICS_POLICY.md', d: 'governance' },
    { n: 'LICENSE_POLICY.md', s: 290, p: 'governance/LICENSE_POLICY.md', d: 'governance' },
    { n: 'CODE_OF_CONDUCT.md', s: 284, p: 'governance/CODE_OF_CONDUCT.md', d: 'governance' },
    { n: 'CONTRIBUTING_GUIDE.md', s: 412, p: 'governance/CONTRIBUTING_GUIDE.md', d: 'governance' },
    { n: 'README.md', s: 403, p: 'architecture/README.md', d: 'architecture' },
    { n: 'STATUS.md', s: 545, p: 'architecture/STATUS.md', d: 'architecture' },
    { n: 'INDEX.md', s: 1187, p: 'architecture/INDEX.md', d: 'architecture' },
    { n: 'OVERVIEW.md', s: 284, p: 'architecture/OVERVIEW.md', d: 'architecture' },
    { n: 'LAYERS.md', s: 95, p: 'architecture/LAYERS.md', d: 'architecture' },
    { n: 'MODULES.md', s: 82, p: 'architecture/MODULES.md', d: 'architecture' },
    { n: 'COMPONENTS.md', s: 85, p: 'architecture/COMPONENTS.md', d: 'architecture' },
    { n: 'DEPENDENCIES.md', s: 87, p: 'architecture/DEPENDENCIES.md', d: 'architecture' },
    { n: 'INTERFACES.md', s: 85, p: 'architecture/INTERFACES.md', d: 'architecture' },
    { n: 'DATA_FLOW.md', s: 84, p: 'architecture/DATA_FLOW.md', d: 'architecture' },
    { n: 'CONTROL_FLOW.md', s: 87, p: 'architecture/CONTROL_FLOW.md', d: 'architecture' },
    { n: 'SECURITY.md', s: 93, p: 'architecture/SECURITY.md', d: 'architecture' },
    { n: 'OBSERVABILITY.md', s: 85, p: 'architecture/OBSERVABILITY.md', d: 'architecture' },
    { n: 'RESILIENCE.md', s: 82, p: 'architecture/RESILIENCE.md', d: 'architecture' },
    { n: 'SCALABILITY.md', s: 83, p: 'architecture/SCALABILITY.md', d: 'architecture' },
    { n: 'DEPLOYMENT.md', s: 82, p: 'architecture/DEPLOYMENT.md', d: 'architecture' },
    { n: 'DIAGRAMS.md', s: 126, p: 'architecture/DIAGRAMS.md', d: 'architecture' },
    { n: 'README.md', s: 404, p: 'research/README.md', d: 'research' },
    { n: 'STATUS.md', s: 423, p: 'research/STATUS.md', d: 'research' },
    { n: 'INDEX.md', s: 876, p: 'research/INDEX.md', d: 'research' },
    { n: 'literature/INDEX.md', s: 104, p: 'research/literature/INDEX.md', d: 'research/literature' },
    { n: 'papers/INDEX.md', s: 91, p: 'research/papers/INDEX.md', d: 'research/papers' },
    { n: 'experiments/INDEX.md', s: 102, p: 'research/experiments/INDEX.md', d: 'research/experiments' },
    { n: 'comparisons/INDEX.md', s: 98, p: 'research/comparisons/INDEX.md', d: 'research/comparisons' },
    { n: 'benchmarks/INDEX.md', s: 96, p: 'research/benchmarks/INDEX.md', d: 'research/benchmarks' },
    { n: 'notes/INDEX.md', s: 81, p: 'research/notes/INDEX.md', d: 'research/notes' },
    { n: 'hypothesis/INDEX.md', s: 89, p: 'research/hypothesis/INDEX.md', d: 'research/hypothesis' },
    { n: 'rejected/INDEX.md', s: 105, p: 'research/rejected/INDEX.md', d: 'research/rejected' },
    { n: 'accepted/INDEX.md', s: 96, p: 'research/accepted/INDEX.md', d: 'research/accepted' },
    { n: 'references/INDEX.md', s: 106, p: 'research/references/INDEX.md', d: 'research/references' },
    { n: 'future/INDEX.md', s: 94, p: 'research/future/INDEX.md', d: 'research/future' },
    { n: 'INDEX.md', s: 803, p: 'adr/INDEX.md', d: 'adr' },
    { n: 'TEMPLATE.md', s: 528, p: 'adr/TEMPLATE.md', d: 'adr' },
    { n: 'README.md', s: 707, p: 'templates/README.md', d: 'templates' },
    { n: 'specification/TEMPLATE.md', s: 599, p: 'templates/specification/TEMPLATE.md', d: 'templates/specification' },
    { n: 'proposal/TEMPLATE.md', s: 522, p: 'templates/proposal/TEMPLATE.md', d: 'templates/proposal' },
    { n: 'research/TEMPLATE.md', s: 349, p: 'templates/research/TEMPLATE.md', d: 'templates/research' },
    { n: 'adr/TEMPLATE.md', s: 338, p: 'templates/adr/TEMPLATE.md', d: 'templates/adr' },
    { n: 'review/TEMPLATE.md', s: 295, p: 'templates/review/TEMPLATE.md', d: 'templates/review' },
    { n: 'checklist/TEMPLATE.md', s: 180, p: 'templates/checklist/TEMPLATE.md', d: 'templates/checklist' },
    { n: 'governance/TEMPLATE.md', s: 236, p: 'templates/governance/TEMPLATE.md', d: 'templates/governance' },
    { n: 'profile/TEMPLATE.md', s: 327, p: 'templates/profile/TEMPLATE.md', d: 'templates/profile' },
    { n: 'README.md', s: 1085, p: 'references/README.md', d: 'references' },
    { n: 'standards/INDEX.md', s: 35, p: 'references/standards/INDEX.md', d: 'references/standards' },
    { n: 'iso/INDEX.md', s: 39, p: 'references/iso/INDEX.md', d: 'references/iso' },
    { n: 'ieee/INDEX.md', s: 40, p: 'references/ieee/INDEX.md', d: 'references/ieee' },
    { n: 'ietf/INDEX.md', s: 40, p: 'references/ietf/INDEX.md', d: 'references/ietf' },
    { n: 'w3c/INDEX.md', s: 39, p: 'references/w3c/INDEX.md', d: 'references/w3c' },
    { n: 'posix/INDEX.md', s: 41, p: 'references/posix/INDEX.md', d: 'references/posix' },
    { n: 'unicode/INDEX.md', s: 42, p: 'references/unicode/INDEX.md', d: 'references/unicode' },
    { n: 'git/INDEX.md', s: 40, p: 'references/git/INDEX.md', d: 'references/git' },
    { n: 'llvm/INDEX.md', s: 41, p: 'references/llvm/INDEX.md', d: 'references/llvm' },
    { n: 'linux/INDEX.md', s: 42, p: 'references/linux/INDEX.md', d: 'references/linux' },
    { n: 'others/INDEX.md', s: 42, p: 'references/others/INDEX.md', d: 'references/others' },
    { n: 'INDEX.md', s: 445, p: 'specification/INDEX.md', d: 'specification' },
    { n: 'INDEX.md', s: 1041, p: 'knowledge/INDEX.md', d: 'knowledge' },
    { n: 'INDEX.md', s: 929, p: 'ai/INDEX.md', d: 'ai' },
    { n: 'INDEX.md', s: 730, p: 'profiles/INDEX.md', d: 'profiles' },
    { n: 'INDEX.md', s: 594, p: 'certification/INDEX.md', d: 'certification' },
    { n: 'INDEX.md', s: 654, p: 'tooling/INDEX.md', d: 'tooling' },
    { n: 'INDEX.md', s: 542, p: 'examples/INDEX.md', d: 'examples' },
    { n: 'INDEX.md', s: 642, p: 'tests/INDEX.md', d: 'tests' },
    { n: 'INDEX.md', s: 328, p: 'assets/INDEX.md', d: 'assets' },
    { n: 'diagrams/.gitkeep', s: 0, p: 'assets/diagrams/.gitkeep', d: 'assets/diagrams' },
    { n: 'images/.gitkeep', s: 0, p: 'assets/images/.gitkeep', d: 'assets/images' },
    // quality (ISO 9001)
    { n: 'README.md', s: 800, p: 'quality/README.md', d: 'quality' },
    { n: 'STATUS.md', s: 500, p: 'quality/STATUS.md', d: 'quality' },
    { n: 'QUALITY_POLICY.md', s: 300, p: 'quality/QUALITY_POLICY.md', d: 'quality' },
    { n: 'QUALITY_MANUAL.md', s: 350, p: 'quality/QUALITY_MANUAL.md', d: 'quality' },
    { n: 'DOCUMENT_CONTROL.md', s: 350, p: 'quality/DOCUMENT_CONTROL.md', d: 'quality' },
    { n: 'INTERNAL_AUDIT.md', s: 300, p: 'quality/INTERNAL_AUDIT.md', d: 'quality' },
    { n: 'MANAGEMENT_REVIEW.md', s: 350, p: 'quality/MANAGEMENT_REVIEW.md', d: 'quality' },
    { n: 'CAPA_PROCEDURE.md', s: 350, p: 'quality/CAPA_PROCEDURE.md', d: 'quality' },
    { n: 'NON_CONFORMANCE.md', s: 300, p: 'quality/NON_CONFORMANCE.md', d: 'quality' },
    { n: 'CONTINUAL_IMPROVEMENT.md', s: 300, p: 'quality/CONTINUAL_IMPROVEMENT.md', d: 'quality' },
    { n: 'QUALITY_OBJECTIVES.md', s: 300, p: 'quality/QUALITY_OBJECTIVES.md', d: 'quality' },
    // documentation (ISO/IEC 26514)
    { n: 'README.md', s: 700, p: 'documentation/README.md', d: 'documentation' },
    { n: 'STATUS.md', s: 400, p: 'documentation/STATUS.md', d: 'documentation' },
    { n: 'DOCUMENTATION_POLICY.md', s: 300, p: 'documentation/DOCUMENTATION_POLICY.md', d: 'documentation' },
    { n: 'DOCUMENTATION_PLAN.md', s: 350, p: 'documentation/DOCUMENTATION_PLAN.md', d: 'documentation' },
    { n: 'DOCUMENTATION_DESIGN.md', s: 350, p: 'documentation/DOCUMENTATION_DESIGN.md', d: 'documentation' },
    { n: 'DOCUMENTATION_REVIEW.md', s: 350, p: 'documentation/DOCUMENTATION_REVIEW.md', d: 'documentation' },
    { n: 'DOCUMENTATION_PRODUCTION.md', s: 350, p: 'documentation/DOCUMENTATION_PRODUCTION.md', d: 'documentation' },
    { n: 'DOCUMENTATION_MAINTENANCE.md', s: 350, p: 'documentation/DOCUMENTATION_MAINTENANCE.md', d: 'documentation' },
    { n: 'DOCUMENTATION_STYLE_GUIDE.md', s: 400, p: 'documentation/DOCUMENTATION_STYLE_GUIDE.md', d: 'documentation' },
    { n: 'DOCUMENTATION_CHECKLIST.md', s: 300, p: 'documentation/DOCUMENTATION_CHECKLIST.md', d: 'documentation' },
    // lifecycle (ISO/IEC 12207)
    { n: 'README.md', s: 900, p: 'lifecycle/README.md', d: 'lifecycle' },
    { n: 'STATUS.md', s: 500, p: 'lifecycle/STATUS.md', d: 'lifecycle' },
    { n: 'LIFECYCLE_MODEL.md', s: 350, p: 'lifecycle/LIFECYCLE_MODEL.md', d: 'lifecycle' },
    { n: 'AGREEMENT_PROCESSES.md', s: 350, p: 'lifecycle/AGREEMENT_PROCESSES.md', d: 'lifecycle' },
    { n: 'ORGANIZATIONAL_ENABLING.md', s: 400, p: 'lifecycle/ORGANIZATIONAL_ENABLING.md', d: 'lifecycle' },
    { n: 'TECHNICAL_PROCESSES.md', s: 450, p: 'lifecycle/TECHNICAL_PROCESSES.md', d: 'lifecycle' },
    { n: 'STAKEHOLDER_REQUIREMENTS.md', s: 300, p: 'lifecycle/STAKEHOLDER_REQUIREMENTS.md', d: 'lifecycle' },
    { n: 'ARCHITECTURAL_DESIGN.md', s: 300, p: 'lifecycle/ARCHITECTURAL_DESIGN.md', d: 'lifecycle' },
    { n: 'IMPLEMENTATION_PROCESS.md', s: 300, p: 'lifecycle/IMPLEMENTATION_PROCESS.md', d: 'lifecycle' },
    { n: 'INTEGRATION_PROCESS.md', s: 300, p: 'lifecycle/INTEGRATION_PROCESS.md', d: 'lifecycle' },
    { n: 'VERIFICATION_PROCESS.md', s: 300, p: 'lifecycle/VERIFICATION_PROCESS.md', d: 'lifecycle' },
    { n: 'VALIDATION_PROCESS.md', s: 300, p: 'lifecycle/VALIDATION_PROCESS.md', d: 'lifecycle' },
    { n: 'OPERATION_PROCESS.md', s: 300, p: 'lifecycle/OPERATION_PROCESS.md', d: 'lifecycle' },
    { n: 'MAINTENANCE_PROCESS.md', s: 350, p: 'lifecycle/MAINTENANCE_PROCESS.md', d: 'lifecycle' },
    { n: 'DISPOSAL_PROCESS.md', s: 300, p: 'lifecycle/DISPOSAL_PROCESS.md', d: 'lifecycle' },
    // risk (ISO 31000)
    { n: 'README.md', s: 800, p: 'risk/README.md', d: 'risk' },
    { n: 'STATUS.md', s: 450, p: 'risk/STATUS.md', d: 'risk' },
    { n: 'RISK_POLICY.md', s: 300, p: 'risk/RISK_POLICY.md', d: 'risk' },
    { n: 'RISK_FRAMEWORK.md', s: 350, p: 'risk/RISK_FRAMEWORK.md', d: 'risk' },
    { n: 'RISK_ASSESSMENT.md', s: 350, p: 'risk/RISK_ASSESSMENT.md', d: 'risk' },
    { n: 'RISK_IDENTIFICATION.md', s: 350, p: 'risk/RISK_IDENTIFICATION.md', d: 'risk' },
    { n: 'RISK_ANALYSIS.md', s: 300, p: 'risk/RISK_ANALYSIS.md', d: 'risk' },
    { n: 'RISK_EVALUATION.md', s: 300, p: 'risk/RISK_EVALUATION.md', d: 'risk' },
    { n: 'RISK_TREATMENT.md', s: 350, p: 'risk/RISK_TREATMENT.md', d: 'risk' },
    { n: 'RISK_MONITORING.md', s: 350, p: 'risk/RISK_MONITORING.md', d: 'risk' },
    { n: 'RISK_COMMUNICATION.md', s: 350, p: 'risk/RISK_COMMUNICATION.md', d: 'risk' },
    { n: 'RISK_REGISTER_TEMPLATE.md', s: 600, p: 'risk/RISK_REGISTER_TEMPLATE.md', d: 'risk' }
  ];

  // ─── State ──────────────────────────────────────

  const state = {
    filter: 'all',
    query: '',
    view: 'layers',
    expandedDirs: new Set(['foundation', 'governance', 'architecture']),
    animCounters: false
  };

  // ─── Helpers ────────────────────────────────────

  const $ = (s, p) => (p || document).querySelector(s);
  const $$ = (s, p) => [...(p || document).querySelectorAll(s)];

  function fmtSize(b) {
    if (b === 0) return '0 B';
    const k = 1024, u = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(b) / Math.log(k));
    return +(b / Math.pow(k, i)).toFixed(1) + ' ' + u[i];
  }

  function esc(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  // ─── Layer Stats ────────────────────────────────

  function layerStats(id) {
    const ff = FILES.filter(f => f.d === id || f.d.startsWith(id + '/'));
    const sub = new Set();
    ff.forEach(f => {
      const p = f.d.split('/');
      if (p.length > 1) for (let i = 1; i < p.length; i++) sub.add(p.slice(0, i + 1).join('/'));
    });
    return { files: ff.length, dirs: sub.size, size: ff.reduce((a, f) => a + f.s, 0) };
  }

  function layerFileTree(id) {
    const pre = id + '/';
    const t = { dirs: {}, files: [] };
    FILES.filter(f => f.d === id || f.d.startsWith(pre)).forEach(f => {
      if (f.d === id) { t.files.push(f); return; }
      const rel = f.d.substring(pre.length), parts = rel.split('/');
      let cur = t.dirs;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!cur[parts[i]]) cur[parts[i]] = { dirs: {}, files: [] };
        cur = cur[parts[i]].dirs;
      }
      const leaf = parts[parts.length - 1];
      if (!cur[leaf]) cur[leaf] = { dirs: {}, files: [] };
      cur[leaf].files.push(f);
    });
    return t;
  }

  function countChildren(d) {
    let c = d.files.length;
    Object.keys(d.dirs).forEach(k => { c += countChildren(d.dirs[k]); });
    return c;
  }

  function layerMatchQuery(layer, q) {
    if (!q) return true;
    const lq = q.toLowerCase();
    if (layer.name.toLowerCase().includes(lq) || layer.desc.toLowerCase().includes(lq)) return true;
    return FILES.some(f => (f.d === layer.id || f.d.startsWith(layer.id + '/')) && f.n.toLowerCase().includes(lq));
  }

  // ─── Animated Counters ──────────────────────────

  function animateCounter(el, target, duration) {
    if (!el || el.dataset.animating) return;
    const current = parseInt(el.textContent) || 0;
    if (current === target) return;
    el.dataset.animating = '1';
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(current + (target - current) * ease);
      if (p < 1) requestAnimationFrame(tick);
      else { el.textContent = target; delete el.dataset.animating; }
    }
    requestAnimationFrame(tick);
  }

  // ─── Render: Layer Cards ────────────────────────

  function renderLayerGrid() {
    const grid = $('#layerGrid');
    const q = state.query.toLowerCase().trim();
    let html = '';
    LAYERS.forEach(l => {
      if (state.filter !== 'all' && l.classification !== state.filter) return;
      if (q && !layerMatchQuery(l, q)) return;
      const s = layerStats(l.id);
      html += `
        <div class="layer-card ${l.classification}" data-layer="${l.id}">
          <div class="layer-card-header">
            <span class="layer-num">Layer ${String(l.num).padStart(2, '0')}</span>
            <span class="layer-class ${l.classification}">${l.classification}</span>
          </div>
          <h3>${esc(l.name)}</h3>
          <div class="layer-path">${l.path}</div>
          <div class="layer-desc">${l.desc}</div>
          <div class="layer-footer">
            <span class="layer-footer-item"><strong>${s.files}</strong> files</span>
            <span class="layer-footer-item"><strong>${s.dirs}</strong> dirs</span>
            <span class="layer-footer-item"><strong>${fmtSize(s.size)}</strong></span>
          </div>
        </div>
      `;
    });
    if (!html) html = `<div class="no-results"><h3>No matching layers</h3><p>Try a different filter or search term.</p></div>`;
    grid.innerHTML = html;
    $$('.layer-card', grid).forEach(el => {
      el.addEventListener('click', () => focusLayer(el.dataset.layer));
    });
  }

  // ─── Render: Sidebar Tree ───────────────────────

  function renderTree() {
    const container = $('#treeContainer');
    const q = state.query.toLowerCase().trim();
    let html = '';

    LAYERS.forEach(l => {
      if (state.filter !== 'all' && l.classification !== state.filter) return;
      if (q && !layerMatchQuery(l, q)) return;
      const s = layerStats(l.id);
      const exp = state.expandedDirs.has(l.id);
      const td = layerFileTree(l.id);
      html += buildTreeBranch(l.id, l.id, l.name, l.classification, 0, exp, s.files, td, q, true);
    });

    if (!html) html = `<div class="no-results" style="padding:30px 10px;text-align:center;"><p style="color:var(--text-tertiary)">No results.</p></div>`;
    container.innerHTML = html;
    $$('.tree-row', container).forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const p = el.dataset.path, t = el.dataset.type;
        if (t === 'dir') toggleDir(p);
        else if (t === 'file') openDetail(p);
      });
    });
    // Animate child heights
    $$('.tree-children', container).forEach(el => {
      if (!el.classList.contains('closed')) {
        const h = el.scrollHeight;
        el.style.maxHeight = h + 'px';
      }
    });
  }

  function buildTreeBranch(base, nid, name, cls, depth, expanded, childCount, tree, query, showBadge) {
    const hasCh = tree && (Object.keys(tree.dirs).length > 0 || tree.files.length > 0);
    const hl = query && name.toLowerCase().includes(query);
    let h = `<div class="tree-node depth-${depth}" data-node="${nid}">`;
    h += `<div class="tree-row ${hl ? 'highlight' : ''}" data-path="${base}" data-type="dir">`;
    h += `<span class="tree-expand ${expanded ? 'expanded' : ''}" style="visibility:${hasCh ? 'visible' : 'hidden'}">▶</span>`;
    h += `<span class="tree-icon dir">${hasCh ? '📁' : '📄'}</span>`;
    h += `<span class="tree-name">${esc(name)}</span><span class="tree-meta">`;
    if (showBadge) h += `<span class="tree-badge ${cls}">${cls}</span>`;
    if (hasCh) h += `<span class="tree-count-badge">${childCount}</span>`;
    h += `</span></div>`;
    if (hasCh && expanded) {
      const maxH = estimateTreeHeight(tree);
      h += `<div class="tree-children" style="max-height:${maxH}px;opacity:1;">`;
      Object.keys(tree.dirs).sort().forEach(k => {
        const sd = tree.dirs[k], sid = nid + '/' + k;
        const se = state.expandedDirs.has(sid);
        h += buildTreeBranch(sid, sid, k, cls, depth + 1, se, countChildren(sd), sd, query, false);
      });
      tree.files.sort((a, b) => a.n.localeCompare(b.n)).forEach(f => {
        const fhl = query && f.n.toLowerCase().includes(query);
        h += `<div class="tree-node depth-${depth + 1}"><div class="tree-row ${fhl ? 'highlight' : ''}" data-path="${f.p}" data-type="file">`;
        h += `<span class="tree-expand" style="visibility:hidden"></span>`;
        h += `<span class="tree-icon file-md">📝</span>`;
        h += `<span class="tree-name">${esc(f.n)}</span>`;
        h += `<span class="tree-meta"><span class="tree-size">${fmtSize(f.s)}</span></span></div></div>`;
      });
      h += `</div>`;
    } else if (hasCh && !expanded) {
      h += `<div class="tree-children closed"></div>`;
    }
    h += `</div>`;
    return h;
  }

  function estimateTreeHeight(t) {
    let c = t.files.length * 24;
    Object.keys(t.dirs).forEach(k => { c += 24 + (state.expandedDirs.has(t.dirs[k] ? k : '') ? estimateTreeHeight(t.dirs[k]) : 0); });
    return Math.min(c, 3000);
  }

  function toggleDir(path) {
    if (state.expandedDirs.has(path)) state.expandedDirs.delete(path);
    else state.expandedDirs.add(path);
    renderTree(); updateSidebarStats();
  }

  function focusLayer(id) {
    state.expandedDirs.clear();
    state.expandedDirs.add(id);
    state.filter = 'all';
    updateFilterChips();
    renderTree(); renderLayerGrid(); updateSidebarStats(); updateHeroStats(); updateClassificationBar();
    const el = $(`[data-layer="${id}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (window.innerWidth <= 900) $('#sidebar').classList.remove('open');
  }

  // ─── Full Tree View ─────────────────────────────

  function renderFullTree() {
    const container = $('#fullTreeView');
    let html = '';
    LAYERS.forEach(l => {
      if (state.filter !== 'all' && l.classification !== state.filter) return;
      const s = layerStats(l.id);
      html += buildTreeBranch(l.id, l.id, l.name, l.classification, 0, true, s.files, layerFileTree(l.id), '', true);
    });
    container.innerHTML = html;
    $$('.tree-row', container).forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const p = el.dataset.path, t = el.dataset.type;
        if (t === 'dir') toggleDirFull(p);
        else if (t === 'file') openDetail(p);
      });
    });
  }

  function toggleDirFull(path) {
    if (state.expandedDirs.has(path)) state.expandedDirs.delete(path);
    else state.expandedDirs.add(path);
    renderFullTree();
  }

  // ─── Detail Panel ───────────────────────────────

  function openDetail(filePath) {
    const panel = $('#detailPanel');
    panel.classList.remove('hidden');
    $('#detailPath').textContent = filePath;
    $('#detailContent').innerHTML = '<code class="loading-spinner"><span class="spinner"></span> Loading file content...</code>';

    const file = FILES.find(f => f.p === filePath);
    if (file) {
      let m = `<span class="detail-meta-item"><strong>Size:</strong> ${fmtSize(file.s)}</span>`;
      const ext = filePath.split('.').pop();
      m += `<span class="detail-meta-item"><strong>Type:</strong> ${ext.toUpperCase()}</span>`;
      const layer = LAYERS.find(l => filePath.startsWith(l.path) || l.path === filePath.split('/')[0] + '/');
      if (layer) m += `<span class="detail-meta-item"><strong>Layer:</strong> ${layer.name}</span>`;
      $('#detailMeta').innerHTML = m;
    }

    fetch(filePath)
      .then(r => { if (!r.ok) throw Error('Not found'); return r.text(); })
      .then(t => { $('#detailContent').innerHTML = '<code>' + esc(t) + '</code>'; })
      .catch(() => { $('#detailContent').innerHTML = '<code style="color:var(--accent-red)">⚠ File not available for preview. Open directly in the repository.</code>'; });
  }

  // ─── Stats ──────────────────────────────────────

  function updateSidebarStats() {
    $('#statDirs').textContent = 103;
    $('#statFiles').textContent = FILES.length;
    $('#statLayers').textContent = LAYERS.length;
  }

  function updateHeroStats() {
    const total = FILES.reduce((a, f) => a + f.s, 0);
    const core = LAYERS.filter(l => l.classification === 'Core').length;
    $('#heroTotalFiles').textContent = FILES.length;
    $('#heroTotalDirs').textContent = 103;
    $('#heroTotalSize').textContent = fmtSize(total);
    $('#heroCoreLayers').textContent = core;
    // Animate counters
    animateCounter($('#heroTotalFiles'), FILES.length, 800);
    animateCounter($('#heroTotalDirs'), 103, 800);
    animateCounter($('#heroCoreLayers'), core, 800);
  }

  function updateClassificationBar() {
    const core = LAYERS.filter(l => l.classification === 'Core').length;
    const planned = LAYERS.filter(l => l.classification === 'Planned').length;
    const future = LAYERS.filter(l => l.classification === 'Future').length;
    const total = core + planned + future;
    const pCore = (core / total) * 100;
    const pPlanned = (planned / total) * 100;
    const pFuture = (future / total) * 100;
    $('#barCore').style.width = pCore + '%';
    $('#barPlanned').style.width = pPlanned + '%';
    $('#barFuture').style.width = pFuture + '%';
    $('#coreCount').textContent = core;
    $('#plannedCount').textContent = planned;
    $('#futureCount').textContent = future;
  }

  function renderStatsTable() {
    const tbody = $('#statsBody');
    let html = '';
    LAYERS.forEach(l => {
      const s = layerStats(l.id);
      html += `<tr><td>${l.name}</td><td class="td-class ${l.classification}">${l.classification}</td><td class="td-mono">${s.files}</td><td class="td-mono">${s.dirs}</td><td class="td-mono">${fmtSize(s.size)}</td></tr>`;
    });
    tbody.innerHTML = html;
  }

  function renderDonut() {
    const canvas = $('#donutCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const size = 200;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);

    const cx = size / 2, cy = size / 2, r = 78, w = 28;
    const core = LAYERS.filter(l => l.classification === 'Core').length;
    const planned = LAYERS.filter(l => l.classification === 'Planned').length;
    const future = LAYERS.filter(l => l.classification === 'Future').length;
    const total = core + planned + future;
    $('#donutTotal').textContent = total;

    const segments = [
      { v: core, color: '#5b8def', label: 'Core' },
      { v: planned, color: '#fbbf24', label: 'Planned' },
      { v: future, color: '#a78bfa', label: 'Future' }
    ];

    let startAngle = -Math.PI / 2;
    segments.forEach(seg => {
      if (seg.v === 0) return;
      const sweep = (seg.v / total) * 2 * Math.PI;
      ctx.beginPath();
      ctx.arc(cx, cy, r, startAngle, startAngle + sweep);
      ctx.arc(cx, cy, r - w, startAngle + sweep, startAngle, true);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();
      startAngle += sweep;
    });

    // Center dot
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, 2 * Math.PI);
    ctx.fillStyle = 'var(--bg-card)';
    ctx.fill();
    ctx.strokeStyle = 'var(--border)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // ─── Hero Canvas Animation ──────────────────────

  function initHeroCanvas() {
    const canvas = $('#heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, t = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
    }

    function draw() {
      t += 0.004;
      ctx.clearRect(0, 0, w, h);

      // Orbiting particle ring
      const cx = w / 2, cy = h / 2;
      for (let i = 0; i < 6; i++) {
        const angle = t + (i / 6) * 2 * Math.PI;
        const dist = 50 + Math.sin(t * 0.5 + i) * 10;
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist;
        const size = 2 + Math.sin(t * 2 + i) * 1;
        const alpha = 0.15 + Math.sin(t + i) * 0.1;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, 2 * Math.PI);
        ctx.fillStyle = `rgba(77, 217, 246, ${alpha})`;
        ctx.fill();
      }

      // Outer glow ring
      const grd = ctx.createRadialGradient(cx, cy, 10, cx, cy, 90);
      grd.addColorStop(0, 'rgba(91, 141, 239, 0.04)');
      grd.addColorStop(0.5, 'rgba(77, 217, 246, 0.02)');
      grd.addColorStop(1, 'rgba(10, 11, 14, 0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);

      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    draw();
  }

  // ─── View Switching ─────────────────────────────

  function switchView(view) {
    state.view = view;
    $$('.view-tab').forEach(t => t.classList.toggle('active', t.dataset.view === view));
    $$('.view-content').forEach(c => c.classList.toggle('active', c.id === 'view-' + view));
    if (view === 'tree') renderFullTree();
    if (view === 'stats') { renderStatsTable(); renderDonut(); }
  }

  // ─── Filter ─────────────────────────────────────

  function updateFilterChips() {
    $$('.chip').forEach(c => c.classList.toggle('active', c.dataset.filter === state.filter));
  }

  // ─── Keyboard ───────────────────────────────────

  function initKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        e.preventDefault();
        $('#searchInput').focus();
      }
      if (e.key === 'Escape') {
        $('#detailPanel').classList.add('hidden');
      }
    });
  }

  // ─── Footer Clock ───────────────────────────────

  function updateClock() {
    const now = new Date();
    $('#footerTime').textContent = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
  }

  // ─── Init ───────────────────────────────────────

  function init() {
    renderLayerGrid();
    renderTree();
    updateSidebarStats();
    updateHeroStats();
    updateClassificationBar();
    updateFilterChips();
    initHeroCanvas();
    initKeyboard();
    updateClock();
    setInterval(updateClock, 1000);

    // Search
    let searchTimer;
    $('#searchInput').addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = $('#searchInput').value;
        const info = $('#searchInfo');
        if (state.query.trim()) {
          info.classList.remove('hidden');
          const count = countSearchResults(state.query);
          $('#searchCount').textContent = count;
        } else {
          info.classList.add('hidden');
        }
        renderTree();
        renderLayerGrid();
      }, 150);
    });

    $('#clearSearch').addEventListener('click', () => {
      $('#searchInput').value = '';
      state.query = '';
      $('#searchInfo').classList.add('hidden');
      renderTree();
      renderLayerGrid();
      $('#searchInput').focus();
    });

    // Filter chips
    $$('.chip').forEach(c => {
      c.addEventListener('click', () => {
        state.filter = c.dataset.filter;
        updateFilterChips();
        renderTree();
        renderLayerGrid();
        if (state.view === 'tree') renderFullTree();
      });
    });

    // View tabs
    $$('.view-tab').forEach(t => {
      t.addEventListener('click', () => switchView(t.dataset.view));
    });

    // Sidebar toggle
    $('#toggleSidebar').addEventListener('click', () => {
      $('#sidebar').classList.toggle('collapsed');
    });

    $('#menuBtn').addEventListener('click', () => {
      $('#sidebar').classList.toggle('open');
    });

    // Detail panel close
    $$('.detail-close, .detail-backdrop').forEach(el => {
      el.addEventListener('click', () => $('#detailPanel').classList.add('hidden'));
    });

    // Close sidebar on outside click (mobile)
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        const side = $('#sidebar');
        if (side.classList.contains('open') && !side.contains(e.target) && !$('#menuBtn').contains(e.target)) {
          side.classList.remove('open');
        }
      }
    });

    if (window.innerWidth <= 900) $('#sidebar').classList.remove('collapsed');

    console.log(`UCAS Explorer initialized — ${FILES.length} files, ${LAYERS.length} layers`);
  }

  function countSearchResults(q) {
    const lq = q.toLowerCase();
    let c = 0;
    LAYERS.forEach(l => {
      if (layerMatchQuery(l, lq)) c++;
    });
    FILES.forEach(f => {
      if (f.n.toLowerCase().includes(lq)) c++;
    });
    return c;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
