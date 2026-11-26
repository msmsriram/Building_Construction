export interface ExpertiseItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
  accent: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  category: 'management' | 'residential' | 'infrastructure';
  title: string;
  description: string;
  highlights: string[];
  image: string;
  modelType: 'tower' | 'rowhouse' | 'road' | 'waterproof' | 'interior' | 'farmhouse' | 'management' | 'budget';
}

export interface IndustrialItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
  modelMode: 'machine' | 'shed' | 'pipeline' | 'infra' | 'etp' | 'pile';
  accent: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  category: 'Residential & Villas' | 'Industrial & Steel' | 'Foundations & Piling' | 'Roads & Waterproofing';
  location: string;
  scope: string;
  image: string;
}

export const COMPANY = {
  name: 'Disha EnCon',
  tagline: 'ENGINEERING EXCELLENCE IN CONSTRUCTION & PROJECT MANAGEMENT',
  subTagline:
    'Delivering high-quality infrastructure, industrial, and building solutions with precision, safety, and reliability.',
  aboutLead:
    'Disha EnCon is a professionally driven civil engineering and project management company with extensive experience in delivering high-quality construction and infrastructure solutions.',
  aboutBody:
    'We specialize in industrial, residential, and commercial projects, offering end-to-end services from planning to execution. Our strength lies in combining technical expertise with practical execution to deliver projects that meet the highest standards of quality, safety, and efficiency. We are committed to building long-term relationships by consistently delivering reliable and cost-effective solutions. With a strong focus on innovation and performance, Disha EnCon ensures every project is executed with precision, professionalism, and attention to detail.',
  vision:
    'To become a trusted name in construction and project management by delivering reliable and high-quality engineering solutions.',
  mission:
    'To execute projects efficiently with a strong focus on quality, safety, and client satisfaction.',
  directorMessage:
    'At Disha EnCon, we are committed to delivering excellence in every project we undertake. With years of experience in construction and project management, our focus remains on quality, safety, and timely execution. We believe in building strong relationships with our clients through trust, transparency, and reliability. Our goal is to provide efficient and cost-effective solutions that meet the highest industry standards. Together, we aim to create sustainable and long-lasting infrastructure for the future.',
  phones: ['+91 9867026219', '+91 9890713650'],
  emails: ['info@dishaencon.com', 'dishaencon@gmail.com'],
  website: 'https://www.dishaencon.com',
  websiteDisplay: 'www.dishaencon.com',
  address: '2045 / 336 Sant Tukaram Nagar, Pimpri, Pune – 411018',
  coordinates: '18.6298° N, 73.8131° E',
  brochureUrl: '/brochure.pdf',
};

export const CORE_VALUES = [
  {
    id: 'quality',
    title: 'Quality Commitment',
    detail: 'Zero-compromise material testing, structural QA/QC, and precision tolerances at every stage.',
    metric: 'ISO-Grade QA',
  },
  {
    id: 'safety',
    title: 'Safety First Approach',
    detail: 'Strict PPE compliance, hazard audits, and engineered site safety protocols across active zones.',
    metric: 'Zero-Harm Focus',
  },
  {
    id: 'integrity',
    title: 'Integrity & Transparency',
    detail: 'Open-book BOQs, clear milestone reporting, and honest engineering counsel from day one.',
    metric: '100% Clear BOQ',
  },
  {
    id: 'timely',
    title: 'Timely Delivery',
    detail: 'Critical-path scheduling, proactive vendor coordination, and disciplined site execution.',
    metric: 'On-Schedule Track',
  },
  {
    id: 'satisfaction',
    title: 'Customer Satisfaction',
    detail: 'Long-term client partnerships built on responsiveness, durability, and post-handover trust.',
    metric: 'End-to-End Care',
  },
];

export const EXPERTISE_HEXAGONS: ExpertiseItem[] = [
  {
    id: 'planning',
    code: 'EXP-01',
    title: 'Project Planning & Execution',
    summary: 'Master scheduling, WBS breakdown, resource sequencing, and milestone tracking from blueprint to handover.',
    deliverables: ['Master Bar Charts & CPM', 'Site Mobilization Plans', 'Milestone Tracking'],
    accent: '#f59e0b',
  },
  {
    id: 'site-mgmt',
    code: 'EXP-02',
    title: 'Construction & Site Management',
    summary: 'Daily site supervision, workforce deployment, equipment scheduling, and uninterrupted civil workflow.',
    deliverables: ['Daily Progress Audits', 'Manpower & Machinery Ops', 'Drawing-to-Site Sync'],
    accent: '#fb923c',
  },
  {
    id: 'qa-qc',
    code: 'EXP-03',
    title: 'Quality Assurance & Control',
    summary: 'Rigorous concrete cube testing, steel verification, alignment checks, and stage-wise inspection checklists.',
    deliverables: ['Cube & Material Testing', 'Reinforcement Checks', 'Snag-Free Handover'],
    accent: '#fbbf24',
  },
  {
    id: 'budgeting',
    code: 'EXP-04',
    title: 'Budgeting & Cost Optimization',
    summary: 'Value engineering, accurate quantity take-offs, cash-flow forecasting, and waste minimization.',
    deliverables: ['BOQ & Rate Analysis', 'Value Engineering', 'Cost Variance Control'],
    accent: '#f97316',
  },
  {
    id: 'vendors',
    code: 'EXP-05',
    title: 'Contract & Vendor Coordination',
    summary: 'Transparent tendering, subcontractor alignment, billing verification, and seamless multi-trade integration.',
    deliverables: ['Tender Evaluation', 'Contractor Billing Audits', 'Multi-Trade Sync'],
    accent: '#eab308',
  },
  {
    id: 'materials',
    code: 'EXP-06',
    title: 'Material Planning & Management',
    summary: 'Just-in-time procurement, inventory tracking, vendor quality vetting, and zero-shortage site logistics.',
    deliverables: ['Procurement Schedules', 'Batch Quality Audits', 'Site Inventory Control'],
    accent: '#f59e0b',
  },
  {
    id: 'safety',
    code: 'EXP-07',
    title: 'Safety Compliance & Risk Management',
    summary: 'Proactive hazard mitigation, scaffolding & lifting checks, toolbox talks, and regulatory adherence.',
    deliverables: ['Method Statements', 'PPE & Rigging Audits', 'Risk Mitigation Matrix'],
    accent: '#10b981',
  },
];

export const CIVIL_SERVICES: ServiceItem[] = [
  {
    id: 'project-management',
    code: 'SRV-01',
    category: 'management',
    title: 'Project Management',
    description:
      'Complete project lifecycle management from planning, scheduling, execution, and monitoring to ensure timely and cost-effective delivery.',
    highlights: ['End-to-End PMC Governance', 'Critical Path Scheduling', 'Multi-Stakeholder Reporting'],
    image: '/media/service3.webp',
    modelType: 'management',
  },
  {
    id: 'construction-management',
    code: 'SRV-02',
    category: 'management',
    title: 'Construction Management',
    description:
      'Efficient handling of site operations, manpower, and materials to ensure smooth and uninterrupted construction processes.',
    highlights: ['On-Site Execution Control', 'Manpower & Fleet Allocation', 'Zero-Bottleneck Logistics'],
    image: '/media/service0.webp',
    modelType: 'tower',
  },
  {
    id: 'planning-budgeting',
    code: 'SRV-03',
    category: 'management',
    title: 'Construction Planning & Budgeting',
    description:
      'Developing a detailed financial plan that outlines all costs associated with a construction project, ensuring efficient resource allocation and timely completion while adhering to budget constraints.',
    highlights: ['Granular Cost Forecasting', 'Resource Optimization', 'Strict Budget Adherence'],
    image: '/media/service3.webp',
    modelType: 'budget',
  },
  {
    id: 'building-construction',
    code: 'SRV-04',
    category: 'residential',
    title: 'Building Construction',
    description:
      'Residential and commercial construction focused on structural design, material quality, and everyday functionality to create enduring living and working spaces.',
    highlights: ['RCC Framed Structures', 'Multi-Storey Residences', 'Commercial Complexes'],
    image: '/media/service1.webp',
    modelType: 'tower',
  },
  {
    id: 'row-house-bungalow',
    code: 'SRV-05',
    category: 'residential',
    title: 'Row House & Bungalow Construction',
    description:
      'Building series of attached homes and bespoke individual bungalows with private entrances, smart space utilization, and custom architectural finishes.',
    highlights: ['Bespoke Villa Architecture', 'Shared-Wall Row Schemes', 'Turnkey Civil + Finishing'],
    image: '/media/project12.webp',
    modelType: 'rowhouse',
  },
  {
    id: 'roads-infrastructure',
    code: 'SRV-06',
    category: 'infrastructure',
    title: 'Roads & Infrastructure Construction',
    description:
      'Development of durable transportation networks including internal and arterial roads, bridges, storm drainage, and utility corridors to improve connectivity.',
    highlights: ['Asphalt & Concrete Roads', 'Bridges & Culverts', 'Stormwater & Utility Ducts'],
    image: '/media/service2.webp',
    modelType: 'road',
  },
  {
    id: 'waterproofing',
    code: 'SRV-07',
    category: 'infrastructure',
    title: 'Waterproofing Solutions',
    description:
      'Engineered protection for terraces, basements, podiums, and wet zones by preventing water infiltration, preserving structural steel and concrete durability.',
    highlights: ['Elastomeric & Membrane Systems', 'Terrace & Basement Sealing', 'Zero-Leakage Testing'],
    image: '/media/project7.webp',
    modelType: 'waterproof',
  },
  {
    id: 'interior-fitout',
    code: 'SRV-08',
    category: 'residential',
    title: 'Interior Fitout',
    description:
      'Precision design and installation of flooring, acoustic partitions, walls, lighting, and custom joinery—transforming raw shells into refined functional spaces.',
    highlights: ['Flooring & False Ceilings', 'Lighting & MEP Coordination', 'Turnkey Commercial & Home Interiors'],
    image: '/media/project10.webp',
    modelType: 'interior',
  },
  {
    id: 'farmhouse-development',
    code: 'SRV-09',
    category: 'residential',
    title: 'Farmhouse Development',
    description:
      'Designing and constructing private retreat estates in scenic semi-rural landscapes with expansive living pavilions, pools, hardscaping, and nature integration.',
    highlights: ['Site Grading & Landscaping', 'Pool & Deck Civil Works', 'Luxury Estate Execution'],
    image: '/media/project21.webp',
    modelType: 'farmhouse',
  },
];

export const INDUSTRIAL_SERVICES: IndustrialItem[] = [
  {
    id: 'machine-foundation',
    code: 'IND-01',
    title: 'Heavy Building & Machine Foundation',
    subtitle: 'High-Load & Vibration-Damped Substructures',
    description:
      'Robust, precision-leveled reinforced concrete foundations engineered to support heavy presses, turbines, CNC bays, and dynamic industrial machinery under continuous vibration.',
    specs: [
      { label: 'Focus', value: 'Dynamic Load & Vibration Control' },
      { label: 'Precision', value: 'Anchor Bolt & Grout Alignment' },
      { label: 'Grade', value: 'Heavy Rebar & High-MPA Concrete' },
    ],
    modelMode: 'machine',
    accent: '#f59e0b',
  },
  {
    id: 'industrial-sheds',
    code: 'IND-02',
    title: 'Industrial Building & Sheds',
    subtitle: 'PEB Warehouses, Factories & Weather-Shielded Bays',
    description:
      'Functional large-span structures including manufacturing factories, logistics warehouses, and protective equipment sheds built for durability, crane loads, and harsh weather resistance.',
    specs: [
      { label: 'Structure', value: 'PEB & Structural Steel Trusses' },
      { label: 'Flooring', value: 'Heavy-Duty Industrial Trimix Slabs' },
      { label: 'Clear Span', value: 'Column-Free Logistics Bays' },
    ],
    modelMode: 'shed',
    accent: '#fb923c',
  },
  {
    id: 'pipeline-works',
    code: 'IND-03',
    title: 'Industrial Pipeline & Allied Works',
    subtitle: 'Process Piping, Fabrication & Pipe-Rack Civil',
    description:
      'Reliable pipeline installation, fabrication, pressure-tested routing, and civil pipe-rack supports ensuring safe material flow and long-life industrial utility performance.',
    specs: [
      { label: 'Scope', value: 'Fabrication, Erection & Alignment' },
      { label: 'Allied Civil', value: 'Thrust Blocks & Pipe Sleepers' },
      { label: 'Priority', value: 'Leak-Free Flow & Safety Testing' },
    ],
    modelMode: 'pipeline',
    accent: '#38bdf8',
  },
  {
    id: 'industrial-infra',
    code: 'IND-04',
    title: 'Industrial Infrastructure Development',
    subtitle: 'Complete Plant Estates, Utilities & Internal Roads',
    description:
      'Future-ready industrial ecosystems uniting plant buildings, tank farms, utility corridors, internal heavy-truck roads, and perimeter security with timely execution.',
    specs: [
      { label: 'Coverage', value: 'Turnkey Plant & Estate Utilities' },
      { label: 'Logistics', value: 'Heavy-Axle Internal Roads' },
      { label: 'Delivery', value: 'Single-Point PMC Accountability' },
    ],
    modelMode: 'infra',
    accent: '#fbbf24',
  },
  {
    id: 'etp-stp',
    code: 'IND-05',
    title: 'ETP & STP Plant',
    subtitle: 'Effluent & Sewage Treatment Civil & Process Structures',
    description:
      'Engineered Effluent Treatment Plants (ETP) and Sewage Treatment Plants (STP) with waterproofed aeration tanks, clarifiers, and filtration chambers to purify wastewater for safe discharge or reuse.',
    specs: [
      { label: 'Systems', value: 'Clarifiers, Aeration & Sump Tanks' },
      { label: 'Protection', value: 'Chemical-Resistant Waterproofing' },
      { label: 'Impact', value: 'Zero-Discharge & Water Reuse' },
    ],
    modelMode: 'etp',
    accent: '#22d3ee',
  },
  {
    id: 'pile-foundation',
    code: 'IND-06',
    title: 'Pile Foundation',
    subtitle: 'Deep Geotechnical Load-Transfer Engineering',
    description:
      'High-capacity bored cast-in-situ and driven pile foundations delivering rock-solid stability for heavy industrial plants and structures over challenging soil strata.',
    specs: [
      { label: 'Method', value: 'Rotary Rig & Deep Bore Piling' },
      { label: 'Testing', value: 'Pile Integrity & Load Verification' },
      { label: 'Strength', value: 'Strata-to-Bedrock Load Transfer' },
    ],
    modelMode: 'pile',
    accent: '#f97316',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Proven Expertise in Construction & Project Management',
    detail: 'End-to-end command across industrial plants, commercial builds, residential estates, and civil infrastructure.',
    color: '#ef4444',
  },
  {
    number: '02',
    title: 'Strong Technical & Engineering Knowledge',
    detail: 'Deep structural understanding from deep pile foundations and ETP/STP basins to PEB sheds and finishing.',
    color: '#f97316',
  },
  {
    number: '03',
    title: 'Commitment to Quality & Safety Standards',
    detail: 'Stringent QA/QC checks, material verification, and zero-compromise site safety protocols.',
    color: '#f59e0b',
  },
  {
    number: '04',
    title: 'Timely Project Completion',
    detail: 'Disciplined CPM scheduling, vendor coordination, and proactive site bottleneck resolution.',
    color: '#eab308',
  },
  {
    number: '05',
    title: 'Cost-Effective Solutions',
    detail: 'Value-engineered structural choices and tight budget control without sacrificing strength or finish.',
    color: '#10b981',
  },
  {
    number: '06',
    title: 'Reliable and Skilled Team',
    detail: 'Experienced civil engineers, site supervisors, and certified specialist crews dedicated to your milestone.',
    color: '#22c55e',
  },
];

export const PROJECTS: ProjectItem[] = [
  { id: 1, title: 'Multi-Storey Residential Apartment', category: 'Residential & Villas', location: 'Pune Region', scope: 'RCC Structure & Exterior Finishing', image: '/media/project1.webp' },
  { id: 2, title: 'Urban Apartment Complex', category: 'Residential & Villas', location: 'PCMC, Pune', scope: 'Complete Civil & Elevation Execution', image: '/media/project2.webp' },
  { id: 3, title: 'Boutique Residential Elevation', category: 'Residential & Villas', location: 'Pune', scope: 'Multi-Floor Building Construction', image: '/media/project3.webp' },
  { id: 4, title: 'Mid-Rise Commercial-Residential Block', category: 'Residential & Villas', location: 'Pune Metro', scope: 'Turnkey Structural Execution', image: '/media/project4.webp' },
  { id: 5, title: 'Courtyard Estate & Hospitality Wing', category: 'Residential & Villas', location: 'Outskirts, Pune', scope: 'Low-Rise Architecture & Paving', image: '/media/project5.webp' },
  { id: 6, title: 'Resort Pool Terrace & Deck', category: 'Residential & Villas', location: 'Lonavala Belt', scope: 'Waterproofed Pool Basin & Hardscape', image: '/media/project6.webp' },
  { id: 7, title: 'Terrace Chemical Waterproofing', category: 'Roads & Waterproofing', location: 'Pune Industrial & Resi', scope: 'Multi-Coat Membrane & Screed', image: '/media/project7.webp' },
  { id: 8, title: 'Deep Pile Foundation Drilling', category: 'Foundations & Piling', location: 'Industrial Site', scope: 'Rotary Rig Boring & Reinforcement', image: '/media/project8.webp' },
  { id: 9, title: 'High-Bay Industrial Steel Shed', category: 'Industrial & Steel', location: 'MIDC Zone', scope: 'PEB Steel Frame & Heavy Flooring', image: '/media/project9.webp' },
  { id: 10, title: 'Clubhouse Pool & Timber Pavilion', category: 'Residential & Villas', location: 'Pune Region', scope: 'Leisure Civil Works & Fitout', image: '/media/project10.webp' },
  { id: 11, title: 'Boom-Pump Concrete Slab Pour', category: 'Foundations & Piling', location: 'Commercial Site', scope: 'High-Volume RCC Podium Casting', image: '/media/project11.webp' },
  { id: 12, title: 'Contemporary Detached Bungalow', category: 'Residential & Villas', location: 'Pune', scope: 'Pitched Roof Villa & Civil Turnkey', image: '/media/project12.webp' },
  { id: 13, title: 'Hillside Garden Cottage', category: 'Residential & Villas', location: 'Sahyadri Foothills', scope: 'Farmhouse Construction & Grading', image: '/media/project13.webp' },
  { id: 14, title: 'Contoured Resort & Retaining Grounds', category: 'Residential & Villas', location: 'Mulshi / Lonavala', scope: 'Terraced Civil & Landscape Works', image: '/media/project14.webp' },
  { id: 15, title: 'Asphalt Road & Bridge Approach', category: 'Roads & Waterproofing', location: 'Infrastructure Corridor', scope: 'Bituminous Paving & Guardrail Civil', image: '/media/project15.webp' },
  { id: 16, title: 'Estate Internal Road Paving', category: 'Roads & Waterproofing', location: 'Pune District', scope: 'Paver-Laid Blacktop & Compaction', image: '/media/project16.webp' },
  { id: 17, title: 'Poolside Private Villa', category: 'Residential & Villas', location: 'Pune Outskirts', scope: 'Luxury Farmhouse & Pool Civil', image: '/media/project17.webp' },
  { id: 18, title: 'Gated Bungalow Compound', category: 'Residential & Villas', location: 'Pimpri-Chinchwad', scope: 'Residence & Boundary Engineering', image: '/media/project18.webp' },
  { id: 19, title: 'Stilt + 4 Residential Tower', category: 'Residential & Villas', location: 'Pune', scope: 'Turnkey Building Construction', image: '/media/project19.webp' },
  { id: 20, title: 'Farmhouse Lawn & Gazebo', category: 'Residential & Villas', location: 'Pune Countryside', scope: 'Outdoor Pavilion & Pool Construction', image: '/media/project20.webp' },
  { id: 21, title: 'Illuminated Luxury Farmhouse', category: 'Residential & Villas', location: 'Pune Region', scope: 'Full Civil, Elevation & Landscape', image: '/media/project21.webp' },
  { id: 22, title: 'Structural Steel Factory Bay', category: 'Industrial & Steel', location: 'Chakan / Pimpri Belt', scope: 'Industrial Shed & Cladding Frame', image: '/media/project22.webp' },
  { id: 23, title: 'Industrial Storage Tank Yard', category: 'Industrial & Steel', location: 'Process Plant', scope: 'Vessel Saddles, Stairs & Piping', image: '/media/project23.webp' },
  { id: 24, title: 'Bulk Process Vessels & Pipe Rack', category: 'Industrial & Steel', location: 'Industrial Facility', scope: 'Pipeline Works & Heavy Foundations', image: '/media/project24.webp' },
];
