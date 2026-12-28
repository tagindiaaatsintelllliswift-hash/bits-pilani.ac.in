export const newsCampuses = [
  { value: '', label: 'Campus' },
  { value: 'All Campuses', label: 'All BITS Campuses' },
  { value: 'Hyderabad', label: 'Hyderabad' },
  { value: 'Pilani', label: 'Pilani' },
  { value: 'K K Birla Goa', label: 'K K Birla Goa' },
  { value: 'Dubai', label: 'Dubai' }
];

export const newsDepartments = [
  { value: '', label: 'All Departments' },
  { value: 'All BITS Programmes & Campuses', label: 'All BITS Programmes & Campuses' },
  { value: 'All 1st, 3rd & Completed Semesters', label: 'All 1st, 3rd & Completed Semesters' },
  { value: 'M.Tech Civil, Mechanical, CS & AI/ML', label: 'M.Tech (Civil, Mechanical, CS & AI/ML)' },
  { value: 'Artificial Intelligence & Machine Learning', label: 'Artificial Intelligence & Machine Learning' },
  { value: 'Computer Science', label: 'Computer Science & Information Systems' },
  { value: 'Mechanical Engineering', label: 'Mechanical Engineering' },
  { value: 'Civil Engineering', label: 'Civil Engineering' },
  { value: 'Chemistry', label: 'Chemistry' },
  { value: 'Electrical & Electronics', label: 'Electrical & Electronics' }
];

export const newsCategories = [
  { value: '', label: 'Category' },
  { value: 'Examinations', label: 'Examinations' },
  { value: 'Admissions', label: 'Admissions' },
  { value: 'Students', label: 'Students' },
  { value: 'Research', label: 'Research' },
  { value: 'Campus', label: 'Campus' },
  { value: 'Faculty', label: 'Faculty' }
];

export const bitsNewsItems = [
  {
    id: 'next-sem-fee-submission-last-date-jan1-2027',
    date: 'December 28, 2026',
    pinned: true,
    campus: 'All Campuses',
    department: 'All BITS Programmes & Campuses',
    category: 'Students',
    image: '/news/bits-banner-main.png',
    title:
      'Pinned Fee Circular: Last Date for Next Semester Registration & Fee Submission is 01 January 2027 (Classes Start 02 Jan 2027)',
    excerpt:
      'With the First Semester 2026–27 examinations concluded, the next semester commences across all BITS Pilani campuses and WILP programmes from 02 January 2027. All students must complete their Semester Fee Submission strictly on or before 01 January 2027.',
    circularNo: 'BITS/FIN/REG/2026-27/312',
    fullBody: [
      'The Office of Academic Registration & Student Accounts, Birla Institute of Technology & Science (BITS), Pilani has issued an urgent institute-wide notification applicable across Pilani, K K Birla Goa, Hyderabad, Dubai, and Work Integrated Learning Programmes (WILP) cohorts.',
      'Following the successful conclusion of First Semester 2026–27 academic activities and end-semester assessments, the Next Semester will commence strictly from Saturday, 02 January 2027 across all undergraduate, postgraduate, and WILP degree programmes (including B.E./B.Tech, M.E./M.Tech Civil, Mechanical, Computer Science, AI & Machine Learning, M.Sc., B.Pharm/M.Pharm, and MBA).',
      'The LAST DATE for Next Semester Registration & Fee Submission is Friday, 01 January 2027 (11:59 PM IST). All continuing students are required to complete their tuition and semester fee payment on or before 01 January 2027 to ensure uninterrupted course registration, ERP portal access, and live class attendance starting 02 January 2027.',
      'Students are advised to download and preserve their digitally stamped Fee Challan / Official Receipt immediately after payment confirmation via the Student Portal.'
    ]
  },
  {
    id: 'sem-1-3-final-results-dec30-2026',
    date: 'December 28, 2026',
    pinned: false,
    campus: 'All Campuses',
    department: 'All 1st, 3rd & Completed Semesters',
    category: 'Examinations',
    image: '/news/hyd-campus-news.png',
    title:
      'Result Declaration Notice: 1st & 3rd Semester (and All Completed Examinations) Results to be Declared on 30 December 2026 at 11:00 AM IST',
    excerpt:
      'Results for First Semester, Third Semester, and all other students whose examinations were conducted will be officially declared on 30 December 2026 at 11:00 AM IST. Candidates may check their scorecards and grades via the Student Login section.',
    circularNo: 'BITS/COE/RESULTS/2026-27/311',
    fullBody: [
      'The Office of the Controller of Examinations, Birla Institute of Technology & Science (BITS), Pilani notifies all students that evaluation and grade moderation for the concluded December 2026 Comprehensive and Practical Examinations are in their final stage of compilation.',
      'Official results for First Semester (1st Sem), Third Semester (3rd Sem), and all other cohorts/programmes whose examinations were held (across B.E./B.Tech, M.E./M.Tech Civil, Mechanical, Computer Science, AI & Machine Learning, M.Sc., B.Pharm/M.Pharm, MBA, and WILP) will be declared on Wednesday, 30 December 2026 at 11:00 AM IST.',
      'Once published at 11:00 AM IST on 30 December 2026, all students may log in directly to the Student Login section (/studentlogin) on the portal using their institutional credentials to view their subject-wise marks, letter grades, SGPA/CGPA, cohort rank, and downloadable Official Grade Cards.',
      'With First Semester 2026–27 now concluded, students are also reminded that the Next Semester begins on 02 January 2027, and semester fee submission closes on 01 January 2027.'
    ]
  },
  {
    id: 'hyd-smart-automation-workshop',
    date: 'December 8, 2026',
    campus: 'Hyderabad',
    department: 'Mechanical Engineering',
    category: 'Research',
    image: '/news/hyd-engineering-labs.svg',
    title: 'Smart Automation (3 Day Hands-on Workshop)',
    excerpt:
      'Department of Mechanical Engineering at BITS Pilani, Hyderabad Campus conducted a 3-day hands-on workshop on industrial automation, robotics integration, and cyber-physical manufacturing.',
    circularNo: 'BITS/HYD/MECH/2026-08',
    fullBody: [
      'The Department of Mechanical Engineering, BITS Pilani Hyderabad Campus hosted an intensive 3-day hands-on workshop on Smart Automation bringing together faculty researchers, industry practitioners, and postgraduate scholars.',
      'Participants worked with PLC control loops, sensor telemetry pipelines, and digital twin modeling across modern laboratory testbeds.'
    ]
  },
  {
    id: 'pilani-phd-civil-2027',
    date: 'November 25, 2026',
    campus: 'Pilani',
    department: 'Civil Engineering',
    category: 'Admissions',
    image: '/news/civil-blueprint.jpg',
    title: 'Exciting Fully Funded Ph.D. Opportunity & Call for Papers (GSIA 2027)',
    excerpt:
      'Department of Civil Engineering invites doctoral fellowship applications and research papers focusing on sustainable civil infrastructure and structural resilience.',
    circularNo: 'BITS/PIL/CIVIL/2026-02',
    fullBody: [
      'The Department of Civil Engineering at BITS Pilani invites motivated M.E./M.Tech Civil candidates for fully funded Ph.D. fellowships in structural health monitoring, sustainable concrete materials, and smart water resource engineering.'
    ]
  },
  {
    id: 'pilani-chem-silicon-anodes',
    date: 'November 22, 2026',
    campus: 'Pilani',
    department: 'Chemistry',
    category: 'Research',
    image: '/news/research-chem.svg',
    title:
      'Department of Chemistry Faculty Member – Prof. Pritam Kumar Jana Undertakes Research on Lithium-Ion Intercalation in Silicon-Based Anodes for Enhanced Energy Storage',
    excerpt:
      'Molecular simulation study investigates capacity retention and mechanical stability in high-density nanostructured silicon battery anodes.',
    fullBody: [
      'Prof. Pritam Kumar Jana from the Department of Chemistry published new computational modeling findings explaining stress dissipation during lithium-ion intercalation in nanostructured silicon anodes for next-generation batteries.'
    ]
  },
  {
    id: 'pilani-chem-nanolaminate-coatings',
    date: 'November 22, 2026',
    campus: 'Pilani',
    department: 'Chemistry',
    category: 'Research',
    image: '/news/research-chem.svg',
    title:
      'Department of Chemistry Faculty Member – Prof. Pritam Kumar Jana Undertakes Research on ALD/PVD Nanolaminate Thin Films for Atomic Oxygen-Resistant, Low-Drag Coatings',
    excerpt:
      'Collaborative surface-engineering project demonstrates ultra-durable protective nanolaminate films for orbital aerospace platforms.',
    fullBody: [
      'Researchers demonstrated hybrid Atomic Layer Deposition (ALD) and Physical Vapor Deposition (PVD) nanolaminate films providing enhanced resilience against atomic oxygen erosion at low-Earth orbit altitudes.'
    ]
  },
  {
    id: 'pilani-chem-anticancer-bile-acids',
    date: 'November 22, 2026',
    campus: 'Pilani',
    department: 'Chemistry',
    category: 'Faculty',
    image: '/news/research-chem.svg',
    title:
      'Department of Chemistry Faculty Member – Prof. Rajeev Sakhuja Undertakes Research on Novel Anticancer Agents Based on Modified Bile Acids',
    excerpt:
      'Targeted triazole-linked bile acid derivatives exhibit selective biological activity in screened cell-line studies.',
    fullBody: [
      'Prof. Rajeev Sakhuja and collaborators synthesized functionalized bile-acid glycoconjugates demonstrating promising selectivity profiles across therapeutic assay screens.'
    ]
  },
  {
    id: 'pilani-chem-amino-acids-2026',
    date: 'November 22, 2026',
    campus: 'Pilani',
    department: 'Chemistry',
    category: 'Faculty',
    image: '/news/research-chem.svg',
    title:
      'Department of Chemistry Faculty Member – Prof. Rajeev Sakhuja Undertakes Research on Transition Metal-Catalyzed Synthesis of Unnatural Amino Acids',
    excerpt:
      'New catalytic C-H activation pathway enables stereoselective synthesis of peptide-building blocks under mild reaction conditions.',
    fullBody: [
      'The research team reported a palladium-catalyzed regioselective functionalization protocol for preparing non-natural amino acid scaffolds relevant to medicinal chemistry.'
    ]
  },
  {
    id: 'goa-cs-distributed-ai-2026',
    date: 'November 18, 2026',
    campus: 'K K Birla Goa',
    department: 'Computer Science',
    category: 'Research',
    image: '/news/cs-ai-cluster.svg',
    title: 'K K Birla Goa Campus Launches Distributed Edge-AI & Cloud Systems Research Cluster',
    excerpt:
      'New high-performance compute testbed strengthens postgraduate and doctoral research across Computer Science and AI systems.',
    fullBody: [
      'The Department of Computer Science & Information Systems at K K Birla Goa Campus commissioned an upgraded GPU compute cluster supporting cross-campus academic research across Goa, Pilani, and Hyderabad.'
    ]
  },
  {
    id: 'hyd-civil-mech-lab-audit-2026',
    date: 'November 12, 2026',
    campus: 'Hyderabad',
    department: 'Civil Engineering',
    category: 'Campus',
    image: '/news/hyd-engineering-labs.svg',
    title: 'Hyderabad Campus Computational Mechanics & Structural Engineering Labs Modernized',
    excerpt:
      'Upgraded finite-element simulation suites and digital structural testing rigs deployed for M.Tech Civil and Mechanical researchers.',
    fullBody: [
      'The Departments of Civil Engineering and Mechanical Engineering at BITS Pilani, Hyderabad Campus inaugurated modernized CAD, CFD, and finite-element laboratories supporting postgraduate coursework and dissertation research.'
    ]
  },
  {
    id: 'dubai-sustainable-robotics-2026',
    date: 'November 4, 2026',
    campus: 'Dubai',
    department: 'Electrical & Electronics',
    category: 'Campus',
    image: '/news/bits-banner-main.png',
    title: 'BITS Pilani Dubai Campus Concludes International Symposium on Autonomous Microgrids & Smart Sensing',
    excerpt:
      'Industry engineers and academic delegates presented 42 peer-reviewed technical papers across energy systems and intelligent control.',
    fullBody: [
      'BITS Pilani Dubai Campus hosted international researchers and utility specialists for technical keynotes and panel sessions on autonomous microgrids and embedded sensing.'
    ]
  },
  {
    id: 'hyd-aiml-colloquium-2026',
    date: 'October 28, 2026',
    campus: 'Hyderabad',
    department: 'Artificial Intelligence & Machine Learning',
    category: 'Students',
    image: '/news/cs-ai-cluster.svg',
    title: 'Hyderabad Campus Hosts Autumn Colloquium on Applied AI, Optimization & Industrial Reliability',
    excerpt:
      'Postgraduate M.Tech and Ph.D. scholars exchanged research methods in physics-informed models, statistical reliability, and scalable ML.',
    fullBody: [
      'Faculty and postgraduate scholars at BITS Pilani, Hyderabad Campus participated in the annual technical colloquium featuring research talks across statistical learning, optimization, and engineering AI.'
    ]
  },
  {
    id: 'pilani-convocation-alumni-2026',
    date: 'October 15, 2026',
    campus: 'Pilani',
    department: 'Computer Science',
    category: 'Alumni',
    image: '/news/convocation-banner.png',
    title: 'BITS Pilani Ranked #1 in Key Academic Surveys Across Engineering Disciplines',
    excerpt:
      'Institute recognized nationwide for academic innovation, research output, and alumni leadership across technology and core engineering sectors.',
    fullBody: [
      'BITS Pilani maintained top national rankings across engineering disciplines, strengthening collaborations across Civil, Mechanical, Computer Science, and AI & Machine Learning.'
    ]
  }
];
