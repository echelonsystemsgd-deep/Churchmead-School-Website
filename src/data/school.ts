export const SCHOOL_INFO = {
  name: "Churchmead Church of England School",
  shortName: "Churchmead School",
  ethos: "Life in all its fullness",
  scripture: "John 10:10",
  motto: "Believe to Achieve",
  values: [
    {
      name: "Courage",
      accent: "crimson" as const,
      summary:
        "Trying demanding work, speaking up for others, and stepping into new challenges with steady confidence.",
    },
    {
      name: "Compassion",
      accent: "emerald" as const,
      summary:
        "Looking out for every student and family in Datchet and beyond with practical kindness and mutual respect.",
    },
    {
      name: "Commitment",
      accent: "gold" as const,
      summary:
        "Turning up on time, wearing the uniform with pride, and seeing every term and qualification through.",
    },
  ],
  address: {
    line1: "Priory Way",
    town: "Datchet",
    county: "Berkshire",
    postcode: "SL3 9JQ",
    full: "Priory Way, Datchet, Berkshire, SL3 9JQ",
  },
  phoneDisplay: "01753 211330",
  phoneHref: "tel:01753211330",
  email: "office@churchmead.org",
  emailHref: "mailto:office@churchmead.org",
  admissionsEmail: "admissions@churchmead.org",
  admissionsEmailHref: "mailto:admissions@churchmead.org",
  portals: {
    arbor: "https://churchmead.uk.arbor.sc/",
    office365:
      "https://login.microsoftonline.com/?whr=churchmead.org&sso_reload=true/",
    rbwmAdmissions:
      "https://www.rbwm.gov.uk/home/schools-and-education/school-admissions",
    sloughAdmissions: "https://www.slough.gov.uk/school-admissions",
  },
  admissionsFacts: {
    year7Places: 120,
    closingDate: "31 October",
    localAuthorities: "Royal Borough of Windsor and Maidenhead (RBWM) and Slough Borough Council",
    includesSixthForm: true,
  },
} as const;

export interface StaffMember {
  name: string;
  role: string;
  department: string;
  email?: string;
  note?: string;
}

export const KEY_STAFF: StaffMember[] = [
  {
    name: "Mr C Tomes",
    role: "Headteacher & Deputy Designated Safeguarding Officer",
    department: "Senior Leadership",
    email: "office@churchmead.org",
  },
  {
    name: "N Reidy",
    role: "Deputy Headteacher",
    department: "Senior Leadership",
    email: "office@churchmead.org",
  },
  {
    name: "R Jenkins",
    role: "Assistant Headteacher & Designated Safeguarding Lead (DSL)",
    department: "Safeguarding & Pastoral",
    email: "office@churchmead.org",
  },
  {
    name: "Mrs D Cranmer",
    role: "Chair of the Governing Body",
    department: "Governance",
    note: "Please address postal correspondence via the school office.",
  },
  {
    name: "Miss A Loach",
    role: "Special Educational Needs Coordinator (SENDCo)",
    department: "SEND & Inclusion",
    email: "office@churchmead.org",
  },
  {
    name: "Mrs D Clarke",
    role: "School Receptionist",
    department: "Main Office",
    email: "office@churchmead.org",
  },
  {
    name: "Heidi David",
    role: "School Business Manager",
    department: "Facilities & Finance",
    email: "office@churchmead.org",
  },
];

export const SAFEGUARDING_TEAM = [
  {
    name: "R Jenkins",
    role: "Assistant Headteacher & Designated Safeguarding Lead (DSL)",
    email: "office@churchmead.org",
  },
  {
    name: "Mr C Tomes",
    role: "Headteacher & Deputy Designated Safeguarding Officer",
    email: "office@churchmead.org",
  },
  {
    name: "Mrs Rita Matharoo",
    role: "Deputy Designated Safeguarding Officer",
    email: "office@churchmead.org",
  },
  {
    name: "Miss Annabelle Gates",
    role: "Deputy Designated Safeguarding Officer",
    email: "office@churchmead.org",
  },
  {
    name: "Mrs Laura Swain",
    role: "Deputy Designated Safeguarding Officer",
    email: "office@churchmead.org",
  },
];

export const CRISIS_HELPLINES = [
  {
    name: "Emergency Services",
    number: "999",
    href: "tel:999",
    detail: "Immediate danger to a child or young person.",
  },
  {
    name: "Childline",
    number: "0800 1111",
    href: "tel:08001111",
    detail: "Free, confidential support for children and young people, 24 hours.",
  },
  {
    name: "CAMHS Rapid Response",
    number: "0300 365 1234",
    href: "tel:03003651234",
    detail: "Urgent mental health concerns, Monday to Friday, 8:00am to 8:00pm.",
  },
  {
    name: "CAMHS Out of Hours Crisis Team",
    number: "0300 365 9999",
    href: "tel:03003659999",
    detail: "Outside 9:00am to 5:00pm, Monday to Friday.",
  },
  {
    name: "Samaritans",
    number: "116 123",
    href: "tel:116123",
    detail: "Free 24-hour listening support.",
  },
  {
    name: "YoungMinds Parent Helpline",
    number: "0808 802 5544",
    href: "tel:08088025544",
    detail: "Advice for parents worried about a young person's wellbeing.",
  },
];

export const SCHOOL_DAY_TIMINGS = [
  { slot: "Arrival on site", time: "8:20am", detail: "Students should arrive by 8:20am ready for registration." },
  { slot: "Tutor Time & Registration", time: "8:30am", detail: "Official start of the school day." },
  { slot: "Period 1", time: "8:50am", detail: "First morning lesson." },
  { slot: "Period 2", time: "9:50am", detail: "Second morning lesson." },
  { slot: "Morning Break", time: "10:50am", detail: "20-minute break." },
  { slot: "Period 3", time: "11:10am", detail: "Mid-morning lesson." },
  { slot: "Period 4", time: "12:10pm", detail: "Pre-lunch lesson." },
  { slot: "Lunch", time: "1:10pm", detail: "45-minute lunch period in the dining room and grounds." },
  { slot: "Afternoon Registration", time: "1:55pm", detail: "Taken at the start of Period 5." },
  { slot: "Period 5", time: "2:00pm", detail: "Final lesson of the day." },
  { slot: "End of School Day", time: "3:00pm", detail: "Enrichment clubs and interventions begin at 3:00pm. 32.5 hours per week." },
];

export interface TermBlock {
  term: string;
  starts: string;
  ends: string;
  holiday: string;
  notes?: string;
}

export const TERM_DATES_2026_27: TermBlock[] = [
  {
    term: "Term 1",
    starts: "Wednesday 2 September 2026 (Year 7 & Year 12) · Thursday 3 September 2026 (Whole school)",
    ends: "Friday 23 October 2026",
    holiday: "Monday 26 October to Friday 30 October 2026",
    notes: "Staff Development Day: Tuesday 1 September 2026",
  },
  {
    term: "Term 2",
    starts: "Monday 2 November 2026",
    ends: "Friday 18 December 2026 (early finish 12:15pm)",
    holiday: "Monday 21 December 2026 to Friday 1 January 2027",
    notes: "Staff Development Day: Friday 27 November 2026",
  },
  {
    term: "Term 3",
    starts: "Monday 4 January 2027",
    ends: "Friday 12 February 2027",
    holiday: "Monday 15 February to Friday 19 February 2027",
  },
  {
    term: "Term 4",
    starts: "Monday 22 February 2027",
    ends: "Thursday 25 March 2027",
    holiday: "Friday 26 March to Friday 9 April 2027 (Good Friday 26 March, Easter Monday 29 March)",
  },
  {
    term: "Term 5",
    starts: "Monday 12 April 2027",
    ends: "Friday 28 May 2027",
    holiday: "Monday 31 May to Friday 4 June 2027",
    notes: "Bank Holiday: Monday 3 May 2027",
  },
  {
    term: "Term 6",
    starts: "Monday 7 June 2027",
    ends: "Friday 16 July 2027",
    holiday: "Summer Holiday begins Monday 19 July 2027",
  },
];

export type EventCategory = "Term Dates" | "Trips" | "Parents" | "Exams";

export interface SchoolEvent {
  id: string;
  title: string;
  dateLabel: string;
  startDate: string; // YYYYMMDD
  endDate: string; // YYYYMMDD
  category: EventCategory;
  location: string;
  summary: string;
}

export const SCHOOL_EVENTS_2027: SchoolEvent[] = [
  {
    id: "term-3-start",
    title: "Start of Term 3",
    dateLabel: "Mon 4 Jan 2027",
    startDate: "20270104",
    endDate: "20270105",
    category: "Term Dates",
    location: "Churchmead School, Priory Way, Datchet",
    summary: "All year groups return to school at 8:20am for 8:30am registration.",
  },
  {
    id: "y9-art-trip",
    title: "Year 9 Art Trip: Farnham Sculpture Park & Kew Gardens",
    dateLabel: "Tue 19 Jan 2027",
    startDate: "20270119",
    endDate: "20270120",
    category: "Trips",
    location: "Farnham Sculpture Park & Kew Gardens",
    summary: "Enrichment visit for Year 9 Art and Photography students.",
  },
  {
    id: "alevel-parliament-trip",
    title: "A-Level Houses of Parliament Trip",
    dateLabel: "Wed 20 Jan 2027",
    startDate: "20270120",
    endDate: "20270121",
    category: "Trips",
    location: "Palace of Westminster, London",
    summary: "Sixth Form educational visit to Parliament.",
  },
  {
    id: "y10-progress-evening",
    title: "Year 10 Student Progress Meeting",
    dateLabel: "Thu 21 Jan 2027",
    startDate: "20270121",
    endDate: "20270122",
    category: "Parents",
    location: "Churchmead School (book via Arbor)",
    summary: "Parents and carers meet subject teachers. Book appointments via Arbor Parent Portal or App.",
  },
  {
    id: "send-coffee-morning",
    title: "SEND Coffee Morning",
    dateLabel: "Fri 22 Jan 2027",
    startDate: "20270122",
    endDate: "20270123",
    category: "Parents",
    location: "Churchmead School",
    summary: "Informal morning for parents and carers with our SENDCo, Miss A Loach.",
  },
  {
    id: "y10-bett-show",
    title: "Year 10 Business Studies Trip: BETT Show",
    dateLabel: "Fri 22 Jan 2027",
    startDate: "20270122",
    endDate: "20270123",
    category: "Trips",
    location: "ExCeL London",
    summary: "Year 10 Business Studies students visit the BETT education technology exhibition.",
  },
  {
    id: "y11-revision-fair",
    title: "Year 11 Revision Fair",
    dateLabel: "Tue 26 Jan 2027",
    startDate: "20270126",
    endDate: "20270127",
    category: "Exams",
    location: "Churchmead School Main Hall",
    summary: "Practical revision planning and subject support ahead of February PPEs.",
  },
  {
    id: "careers-fair-2027",
    title: "Churchmead Careers Fair",
    dateLabel: "Wed 27 Jan 2027",
    startDate: "20270127",
    endDate: "20270128",
    category: "Parents",
    location: "Churchmead School",
    summary: "Employers, universities, and apprenticeship providers meet students across year groups.",
  },
  {
    id: "y11-y13-ppes",
    title: "Year 11 & Year 13 Pre-Public Examinations (PPEs)",
    dateLabel: "Mon 8 Feb to Fri 12 Feb 2027",
    startDate: "20270208",
    endDate: "20270213",
    category: "Exams",
    location: "Churchmead School Exam Halls",
    summary: "Formal mock examinations for GCSE and Sixth Form students.",
  },
  {
    id: "term-3-end",
    title: "End of Term 3",
    dateLabel: "Fri 12 Feb 2027",
    startDate: "20270212",
    endDate: "20270213",
    category: "Term Dates",
    location: "Churchmead School",
    summary: "February half-term runs from Monday 15 February to Friday 19 February 2027.",
  },
  {
    id: "y8-progress-evening",
    title: "Year 8 Student Progress Evening",
    dateLabel: "Thu 25 Feb 2027",
    startDate: "20270225",
    endDate: "20270226",
    category: "Parents",
    location: "Churchmead School (book via Arbor)",
    summary: "Annual Year 8 parents' evening. Book consultations on the Arbor app.",
  },
  {
    id: "y12-progress-evening",
    title: "Year 12 Student Progress Evening",
    dateLabel: "Thu 29 Apr 2027",
    startDate: "20270429",
    endDate: "20270430",
    category: "Parents",
    location: "Churchmead School (book via Arbor)",
    summary: "Sixth Form Year 12 subject consultations with parents and carers.",
  },
  {
    id: "y7-progress-evening",
    title: "Year 7 Student Progress Evening",
    dateLabel: "Thu 10 Jun 2027",
    startDate: "20270610",
    endDate: "20270611",
    category: "Parents",
    location: "Churchmead School (book via Arbor)",
    summary: "Annual Year 7 progress evening. Book appointments via Arbor.",
  },
];

export interface NewsArticle {
  id: string;
  slug: string;
  date: string;
  isoDate: string;
  category: "School Notice" | "Community" | "Families";
  title: string;
  summary: string;
  body: string[];
  image: string;
  imageAlt: string;
  href: string;
}

export const LATEST_NEWS: NewsArticle[] = [
  {
    id: "end-of-term-dec-2026",
    slug: "end-of-term-arrangements-december-2026",
    date: "18 December 2026",
    isoDate: "2026-12-18",
    category: "School Notice",
    title: "End of Term Arrangements and Return to School",
    summary:
      "Term 2 concluded with an early 12:15pm finish. All year groups return for Term 3 on Monday 4 January 2027 at 8:20am.",
    body: [
      "Term 2 finished early at 12:15pm on Friday 18 December 2026. Dedicated school buses serving Iver, Langley, Colnbrook, and Wraysbury Village (Number 14 Coppermill Road route) operated early collections at 12:15pm.",
      "Where public services on the Main Wraysbury (Number 10) and Slough (Number 5) routes were unable to collect early, families were invited to contact the school office so our school minibus could assist with getting students safely to their usual stops.",
      "All year groups return to school for Term 3 on Monday 4 January 2027. Students should arrive on site by 8:20am ready for 8:30am Tutor Time and Registration in full school uniform.",
    ],
    image: "/images/news-end-of-term.jpg",
    imageAlt: "Notice graphic for Churchmead School end of term arrangements",
    href: "/news/end-of-term-arrangements-december-2026",
  },
  {
    id: "christmas-jumper-daisys-dream",
    slug: "christmas-jumper-day-for-daisys-dream",
    date: "18 December 2026",
    isoDate: "2026-12-18",
    category: "Community",
    title: "Christmas Jumper Day in Support of Daisy's Dream",
    summary:
      "Students and staff came together across the school to raise funds for Daisy's Dream, supporting local bereaved children and families.",
    body: [
      "Thank you to every student, parent, carer, and member of staff who took part in our December Christmas Jumper Day and Eco Club and EBE Baking Club lunchtime bake sales.",
      "Donations raised through Arbor Pay and school collections went toward Daisy's Dream and Save the Children, reflecting our daily school value of Compassion in practical support for local families across Berkshire.",
      "Alongside our charity fundraising, students and families also gathered at St Mary's Church in Datchet for our annual Christmas services.",
    ],
    image: "/images/news-daisys-dream.jpg",
    imageAlt: "Daisy's Dream charity poster for Churchmead Christmas Jumper Day",
    href: "/news/christmas-jumper-day-for-daisys-dream",
  },
  {
    id: "free-christmas-clubs",
    slug: "free-holiday-clubs-targeted-free-school-meals",
    date: "18 December 2026",
    isoDate: "2026-12-18",
    category: "Families",
    title: "Free Holiday Clubs for Families Receiving Targeted Free School Meals",
    summary:
      "Details of local holiday activities and food provision available to eligible families over the winter break.",
    body: [
      "Families whose children receive targeted Free School Meals can access funded Holiday Activities and Food (HAF) clubs across Berkshire during school holidays.",
      "Sessions provide supervised sports, creative workshops, and a nutritious meal at no cost to eligible households.",
      "If you would like confidential advice on Free School Meals eligibility or local family support, please contact our school office on 01753 211330 or email office@churchmead.org.",
    ],
    image: "/images/news-christmas-clubs.jpg",
    imageAlt: "Information banner for free holiday clubs for eligible families",
    href: "/news/free-holiday-clubs-targeted-free-school-meals",
  },
];

export interface SubjectItem {
  id: string;
  name: string;
  faculty: "Core" | "Humanities & Languages" | "Creative & Technical" | "Social & Applied";
  stages: ("KS3" | "GCSE" | "Sixth Form")[];
  summary: string;
  ks3Detail: string;
  gcseDetail: string;
  sixthFormDetail?: string;
}

export const CURRICULUM_SUBJECTS: SubjectItem[] = [
  {
    id: "english",
    name: "English",
    faculty: "Core",
    stages: ["KS3", "GCSE", "Sixth Form"],
    summary: "Reading, analytical writing, and spoken fluency from Year 7 through to A-Level English Literature.",
    ks3Detail: "Broad study of novels, Shakespeare, poetry, and structured non-fiction writing across Years 7 to 9.",
    gcseDetail: "Core GCSE English Language and GCSE English Literature studied by all Key Stage 4 students.",
    sixthFormDetail: "A-Level English Literature (entry guidance: minimum Grade 6 in GCSE English).",
  },
  {
    id: "mathematics",
    name: "Mathematics",
    faculty: "Core",
    stages: ["KS3", "GCSE", "Sixth Form"],
    summary: "Sequenced fluency in number, algebra, geometry, and statistics taught in our dedicated Mathematics and Business Centre.",
    ks3Detail: "Mastery-led curriculum revisiting core concepts each term with regular retrieval checks.",
    gcseDetail: "Core GCSE Mathematics (Foundation and Higher tiers) with structured exam hall practice.",
    sixthFormDetail: "Post-16 Mathematics pathways available as part of the Sixth Form curriculum.",
  },
  {
    id: "sciences",
    name: "Sciences (Biology, Chemistry & Physics)",
    faculty: "Core",
    stages: ["KS3", "GCSE", "Sixth Form"],
    summary: "Practical scientific enquiry delivered across five dedicated science laboratories.",
    ks3Detail: "Hands-on laboratory foundations across biology, chemistry, and physics.",
    gcseDetail: "Core and Additional Science studied by every student at Key Stage 4.",
    sixthFormDetail: "Separate A-Level courses in Biology, Chemistry, and Physics.",
  },
  {
    id: "religious-education",
    name: "Religious Education",
    faculty: "Core",
    stages: ["KS3", "GCSE"],
    summary: "Rooted in our Church of England ethos while exploring world faiths, ethics, and philosophical debate.",
    ks3Detail: "Study of Christian beliefs, major world religions, and ethical questions in modern Britain.",
    gcseDetail: "Core GCSE Religious Studies studied by all students at Key Stage 4.",
  },
  {
    id: "art-photography",
    name: "Art & Photography",
    faculty: "Creative & Technical",
    stages: ["KS3", "GCSE", "Sixth Form"],
    summary: "Fine art studios and a dedicated Photography Studio with Green Screen and Apple Mac suites.",
    ks3Detail: "Drawing, painting, sculpture, and contextual artist studies in bright specialist art rooms.",
    gcseDetail: "Guided choices in GCSE Art and GCSE Photography, supported by gallery trips.",
    sixthFormDetail: "A-Level Art and Design with dedicated studio workspace.",
  },
  {
    id: "business-studies",
    name: "Business Studies",
    faculty: "Social & Applied",
    stages: ["GCSE", "Sixth Form"],
    summary: "Enterprise, finance, marketing, and real-world industry links including trips such as the BETT Show.",
    ks3Detail: "Introduced through cross-curricular enterprise projects and Year 9 options guidance.",
    gcseDetail: "Guided choice GCSE Business Studies covering operations, finance, and marketing.",
    sixthFormDetail: "Sixth Form business and applied enterprise pathways.",
  },
  {
    id: "computer-science",
    name: "Computer Science & ICT",
    faculty: "Creative & Technical",
    stages: ["KS3", "GCSE"],
    summary: "Algorithms, programming, and digital literacy taught across four maintained computer centres.",
    ks3Detail: "Computational thinking, Python foundations, and online safety embedded across Years 7 to 9.",
    gcseDetail: "Guided choice pathways in Computer Science and ICT.",
  },
  {
    id: "design-technology",
    name: "Design Technology (Engineering & Food)",
    faculty: "Creative & Technical",
    stages: ["KS3", "GCSE", "Sixth Form"],
    summary: "Specialist workshops for resistant materials, engineering, textiles, and food nutrition.",
    ks3Detail: "Practical workshop rotations covering product design, textiles, and food preparation.",
    gcseDetail: "Guided choices in D&T Engineering and D&T Food & Nutrition.",
    sixthFormDetail: "BTEC Level 3 Engineering and BTEC Level 3 Food and Nutrition.",
  },
  {
    id: "drama",
    name: "Drama",
    faculty: "Creative & Technical",
    stages: ["KS3", "GCSE", "Sixth Form"],
    summary: "Devised performance, stagecraft, and whole-school productions in our specialist Performing Arts area.",
    ks3Detail: "Ensemble performance, script work, and confidence building in Years 7 to 9.",
    gcseDetail: "Guided choice GCSE Drama combining practical performance and written evaluation.",
    sixthFormDetail: "A-Level Drama and Theatre.",
  },
  {
    id: "film-studies",
    name: "Film Studies & Media",
    faculty: "Creative & Technical",
    stages: ["GCSE", "Sixth Form"],
    summary: "Cinematography, editing, and media analysis using multi-screen rooms and Apple Mac suites.",
    ks3Detail: "Introduced through visual storytelling and media literacy units.",
    gcseDetail: "Guided choice Media and Film Studies.",
    sixthFormDetail: "Post-16 Film and Media production opportunities.",
  },
  {
    id: "geography",
    name: "Geography",
    faculty: "Humanities & Languages",
    stages: ["KS3", "GCSE", "Sixth Form"],
    summary: "Physical landscapes, urban change, climate systems, and local Berkshire fieldwork.",
    ks3Detail: "Core geographical skills, rivers, coasts, development, and global ecosystems.",
    gcseDetail: "Guided choice GCSE Geography with residential and local fieldwork.",
    sixthFormDetail: "A-Level Geography.",
  },
  {
    id: "history",
    name: "History",
    faculty: "Humanities & Languages",
    stages: ["KS3", "GCSE", "Sixth Form"],
    summary: "Source analysis, British and world history, and visits including the Houses of Parliament.",
    ks3Detail: "Chronological study from medieval Britain to the twentieth century.",
    gcseDetail: "Guided choice GCSE History focused on critical evidence evaluation.",
    sixthFormDetail: "A-Level History.",
  },
  {
    id: "mfl",
    name: "Modern Foreign Languages (French & Spanish)",
    faculty: "Humanities & Languages",
    stages: ["KS3", "GCSE"],
    summary: "Practical spoken and written fluency in French and Spanish.",
    ks3Detail: "Structured vocabulary, grammar, and conversational confidence from Year 7.",
    gcseDetail: "Guided choices in GCSE French and GCSE Spanish.",
  },
  {
    id: "music",
    name: "Music",
    faculty: "Creative & Technical",
    stages: ["KS3", "GCSE"],
    summary: "Composition, ensemble playing, and performance in our specialist Music and Performing Arts space.",
    ks3Detail: "Instrumental skills, music theory, and ensemble collaboration.",
    gcseDetail: "Performance, composition, and appraising musical styles.",
  },
  {
    id: "pe",
    name: "Physical Education",
    faculty: "Core",
    stages: ["KS3", "GCSE"],
    summary: "Core sport for all year groups plus GCSE PE across our Sports Hall, pitches, and Fitness Centre.",
    ks3Detail: "Seasonal team and individual sports building fitness and teamwork.",
    gcseDetail: "Core PE for all students plus optional GCSE Physical Education.",
  },
  {
    id: "social-sciences",
    name: "Psychology, Sociology & Health and Social Care",
    faculty: "Social & Applied",
    stages: ["Sixth Form"],
    summary: "Popular Sixth Form pathways preparing students for university, nursing, education, and public service.",
    ks3Detail: "Foundations explored through Personal Development and PSHE.",
    gcseDetail: "Health and Social Care pathways introduced in Key Stage 4.",
    sixthFormDetail: "A-Level Psychology, A-Level Sociology, and BTEC Level 3 Health and Social Care.",
  },
];

export interface FacilitySpace {
  id: string;
  name: string;
  capacity: string;
  guideHourlyRate: number;
  availability: string;
  features: string[];
  description: string;
}

export const FACILITY_SPACES: FacilitySpace[] = [
  {
    id: "sports-hall",
    name: "Main Sports Hall",
    capacity: "Up to 80 participants",
    guideHourlyRate: 48,
    availability: "Weekdays 5:30pm to 9:30pm · Saturdays 9:00am to 5:00pm",
    features: ["Badminton & basketball markings", "Indoor cricket nets", "Changing facilities", "On-site parking"],
    description: "Full-size indoor sports hall suitable for local clubs, five-a-side football, badminton, and netball.",
  },
  {
    id: "sports-pitches",
    name: "Outdoor Sports Pitches",
    capacity: "Full 11-a-side & training grids",
    guideHourlyRate: 40,
    availability: "Weekdays 5:30pm to 8:30pm (seasonal) · Saturdays 9:00am to 4:00pm",
    features: ["Grass football & rugby pitches", "Seasonal athletics track", "Easy Datchet access"],
    description: "Well-maintained outdoor pitches available for youth leagues, community clubs, and weekend fixtures.",
  },
  {
    id: "main-hall",
    name: "Refurbished Assembly & Main Hall",
    capacity: "Up to 260 seated",
    guideHourlyRate: 55,
    availability: "Evenings & Saturdays by arrangement",
    features: ["State-of-the-art media & AV", "Stage lighting", "Adjacent dining room access"],
    description: "Refurbished main hall equipped for community meetings, concerts, drama groups, and parish gatherings.",
  },
  {
    id: "classrooms",
    name: "Specialist Classrooms & ICT Suites",
    capacity: "Up to 30 seated per room",
    guideHourlyRate: 24,
    availability: "Weekdays 5:30pm to 9:00pm · Saturdays 9:00am to 4:00pm",
    features: ["Interactive whiteboards", "WiFi access", "Dedicated Mathematics & Humanities rooms"],
    description: "Clean, well-lit rooms for evening adult learning, tutoring groups, language schools, and workshops.",
  },
];

export interface PolicyDoc {
  id: string;
  title: string;
  category: "Safeguarding" | "Admissions & Attendance" | "Curriculum & SEND" | "Governance & Finance";
  fileSize: string;
  updated: string;
  summary: string;
  statutory: boolean;
}

export const SCHOOL_POLICIES: PolicyDoc[] = [
  {
    id: "child-protection-safeguarding",
    title: "Child Protection and Safeguarding Policy (2026-2027)",
    category: "Safeguarding",
    fileSize: "693 KB PDF",
    updated: "2026-2027",
    summary: "How Churchmead protects students, responds to concerns, and works with RBWM and Slough agencies.",
    statutory: true,
  },
  {
    id: "kcsie",
    title: "Keeping Children Safe in Education (DfE Guidance)",
    category: "Safeguarding",
    fileSize: "1.67 MB PDF",
    updated: "Current DfE edition",
    summary: "Statutory Department for Education safeguarding guidance followed by all staff and governors.",
    statutory: true,
  },
  {
    id: "safeguarding-flowchart",
    title: "Safeguarding Concern Flowchart",
    category: "Safeguarding",
    fileSize: "349 KB PDF",
    updated: "2026-2027",
    summary: "Step-by-step escalation route for staff, visitors, parents, and students raising a concern.",
    statutory: true,
  },
  {
    id: "admissions-2026-27",
    title: "Admissions Policy 2026-2027",
    category: "Admissions & Attendance",
    fileSize: "348 KB PDF",
    updated: "2026-2027",
    summary: "Oversubscription criteria, 120 Year 7 places, RBWM/Slough application process, and appeals.",
    statutory: true,
  },
  {
    id: "admissions-2027-28",
    title: "Admissions Policy 2027-2028",
    category: "Admissions & Attendance",
    fileSize: "348 KB PDF",
    updated: "2027-2028",
    summary: "Determined admission arrangements for September 2027 entry.",
    statutory: true,
  },
  {
    id: "attendance-policy",
    title: "Attendance Policy",
    category: "Admissions & Attendance",
    fileSize: "377 KB PDF",
    updated: "Current",
    summary: "Morning absence reporting procedures, punctuality expectations, and leave of absence guidance.",
    statutory: true,
  },
  {
    id: "behaviour-relationships",
    title: "Behaviour and Relationships Policy",
    category: "Safeguarding",
    fileSize: "1.15 MB PDF",
    updated: "Current",
    summary: "Expectations for conduct, praise, restorative support, and anti-bullying procedures.",
    statutory: true,
  },
  {
    id: "send-information-report",
    title: "SEND Information Report",
    category: "Curriculum & SEND",
    fileSize: "259 KB PDF",
    updated: "Current",
    summary: "Targeted support including Lexia reading, ELSA, speech and language, and SENDCo contact (Miss A Loach).",
    statutory: true,
  },
  {
    id: "accessibility-plan",
    title: "Accessibility Policy and Plan",
    category: "Curriculum & SEND",
    fileSize: "318 KB PDF",
    updated: "Current",
    summary: "Physical, curriculum, and digital accessibility commitments under the Equality Act and PSBAR 2018.",
    statutory: true,
  },
  {
    id: "rse-pshe-policy",
    title: "Relationships, Sex Education (RSE), Health and PSHE Policy",
    category: "Curriculum & SEND",
    fileSize: "272 KB PDF",
    updated: "Current",
    summary: "Age-appropriate personal development curriculum and parental consultation guidance.",
    statutory: true,
  },
  {
    id: "collective-worship",
    title: "Collective Worship Policy",
    category: "Curriculum & SEND",
    fileSize: "390 KB PDF",
    updated: "Current",
    summary: "Daily Christian worship reflecting our Church of England foundation and inclusive community.",
    statutory: false,
  },
  {
    id: "complaints-procedure",
    title: "Complaints Procedure",
    category: "Governance & Finance",
    fileSize: "264 KB PDF",
    updated: "Current",
    summary: "Stages for resolving concerns informally and formally with senior leaders and governors.",
    statutory: true,
  },
  {
    id: "charging-remissions",
    title: "Charging and Remissions Policy",
    category: "Governance & Finance",
    fileSize: "233 KB PDF",
    updated: "Current",
    summary: "Transparent rules for school trips, music tuition, and financial support for families.",
    statutory: true,
  },
  {
    id: "gdpr-policy",
    title: "GDPR and Data Protection Policy",
    category: "Governance & Finance",
    fileSize: "552 KB PDF",
    updated: "Current",
    summary: "How Churchmead stores, secures, and processes student and parent data.",
    statutory: true,
  },
  {
    id: "equalities-policy",
    title: "Equalities Policy & Equal Opportunities Report",
    category: "Governance & Finance",
    fileSize: "324 KB PDF",
    updated: "Current",
    summary: "Public sector equality duty objectives and annual review.",
    statutory: true,
  },
  {
    id: "lettings-policy",
    title: "Lettings and Facility Hire Policy",
    category: "Governance & Finance",
    fileSize: "349 KB PDF",
    updated: "Current",
    summary: "Terms, insurance requirements, and community hiring rules for school facilities.",
    statutory: false,
  },
  {
    id: "first-aid-medicines",
    title: "First Aid & Administration of Medicines Policy",
    category: "Safeguarding",
    fileSize: "317 KB PDF",
    updated: "Current",
    summary: "Medical care plans, emergency procedures, and storing prescribed medication safely.",
    statutory: true,
  },
  {
    id: "home-school-agreement",
    title: "Home-School Agreement",
    category: "Admissions & Attendance",
    fileSize: "120 KB PDF",
    updated: "Current",
    summary: "Shared commitments between Churchmead School, parents and carers, and students.",
    statutory: false,
  },
];

export const UNIFORM_SUMMARY = {
  suppliers: [
    "Goyals School Wear (Maidenhead)",
    "Aqua Uniforms (Langley)",
    "Churchmead School Office (school tie and free pre-loved uniform)",
  ],
  coreItems: [
    "Navy blazer with Churchmead logo",
    "White shirt and Churchmead tie (purchased from school office)",
    "Grey school trousers or grey simple-pleat school skirt",
    "Plain black low-heeled school shoes (no trainers or boots)",
    "Optional navy V-neck jumper with Churchmead logo for colder days",
    "Plain black or navy outdoor coat with no logos",
  ],
  peItems: [
    "Navy unisex sports polo with white stripe",
    "Navy unisex rugby-style shirt and navy shorts or skort",
    "Plain navy football socks, trainers, football boots, shin pads, and gum shield",
  ],
  preLovedNote:
    "A wide range of clean second-hand uniform is available free of charge from the school office. Donations of outgrown uniform are always welcome.",
};

export interface SearchIndexItem {
  id: string;
  title: string;
  category:
    | "Quick Action"
    | "Term Dates"
    | "Policies"
    | "Curriculum"
    | "Safeguarding"
    | "Admissions"
    | "Uniform"
    | "Key Staff"
    | "Facilities";
  description: string;
  href: string;
  keywords: string[];
}

export const GLOBAL_SEARCH_INDEX: SearchIndexItem[] = [
  {
    id: "act-absence",
    title: "Report a Morning Absence",
    category: "Quick Action",
    description: "Submit a 4-field absence report or call 01753 211330 directly.",
    href: "/parents/report-absence",
    keywords: ["absent", "ill", "sick", "attendance", "morning", "off school"],
  },
  {
    id: "act-tour",
    title: "Book a School Tour or Open Evening",
    category: "Admissions",
    description: "Choose Year 7 or Sixth Form, pick a slot, and download your calendar invite.",
    href: "/admissions#book-tour",
    keywords: ["visit", "open day", "open evening", "year 7", "sixth form", "tour"],
  },
  {
    id: "act-arbor",
    title: "Arbor Parent & Student Portal",
    category: "Quick Action",
    description: "Check timetables, attendance, messages, and book Parents' Evening slots.",
    href: SCHOOL_INFO.portals.arbor,
    keywords: ["arbor", "portal", "login", "app", "parents evening", "lunch"],
  },
  {
    id: "act-school-day",
    title: "Times of the School Day (8:30am to 3:00pm)",
    category: "Term Dates",
    description: "Students arrive at 8:20am, registration 8:30am, finish 3:00pm (32.5 hours/week).",
    href: "/term-dates#school-day",
    keywords: ["bell", "hours", "start", "finish", "lunch", "timetable"],
  },
  {
    id: "act-uniform",
    title: "School Uniform, PE Kit & Free Pre-Loved Uniform",
    category: "Uniform",
    description: "Navy blazer, grey trousers or skirt, Goyals Maidenhead, Aqua Uniforms Langley, free pre-loved stock.",
    href: "/admissions#uniform",
    keywords: ["blazer", "tie", "shoes", "pe kit", "goyals", "aqua", "second hand", "pre-loved"],
  },
  {
    id: "act-safeguarding",
    title: "Safeguarding · R Jenkins (Assistant Headteacher & DSL)",
    category: "Safeguarding",
    description: "Report a concern to R Jenkins (Assistant Headteacher & DSL), call 01753 211330, or email office@churchmead.org.",
    href: "/safeguarding",
    keywords: ["dsl", "jenkins", "bullying", "welfare", "childline", "safety", "concern"],
  },
  {
    id: "act-facilities",
    title: "Community Facility Hire & Guide Rates",
    category: "Facilities",
    description: "Hire the Sports Hall, Outdoor Pitches, Main Hall, or classrooms via Heidi David.",
    href: "/facilities-hire",
    keywords: ["lettings", "hire", "sports hall", "pitch", "hall", "rent", "heidi david"],
  },
  {
    id: "act-contact",
    title: "Contact Churchmead School (01753 211330)",
    category: "Quick Action",
    description: "Priory Way, Datchet, Berkshire, SL3 9JQ · office@churchmead.org",
    href: "/contact",
    keywords: ["phone", "telephone", "email", "address", "postcode", "map", "reception"],
  },
  {
    id: "act-transport",
    title: "School Buses & Transport Links (Datchet, Slough, Wraysbury, Iver)",
    category: "Quick Action",
    description: "Iver, Langley, Colnbrook, Wraysbury No. 10 & No. 14, Slough No. 5 buses, and Datchet station.",
    href: "/parents#transport",
    keywords: ["bus", "transport", "train", "datchet", "slough", "wraysbury", "iver", "langley", "colnbrook"],
  },
  {
    id: "act-canteen-fsm",
    title: "Canteen Menu, Arbor Pay & Free School Meals",
    category: "Quick Action",
    description: "Dining room meal arrangements, Arbor Pay top-ups, and Free School Meals eligibility.",
    href: "/parents#canteen",
    keywords: ["canteen", "lunch", "food", "menu", "free school meals", "fsm", "arbor pay"],
  },
  {
    id: "act-newsletters",
    title: "School Newsletters, Letters Home & PTA",
    category: "Quick Action",
    description: "Termly newsletters, medical and immunisation guidance, feeder schools, and Churchmead PTA.",
    href: "/parents#newsletters",
    keywords: ["newsletter", "letters", "pta", "easyfundraising", "medical", "immunisation", "feeder"],
  },
  {
    id: "act-online-safety",
    title: "Online Safety (E-Safety) & Student Wellbeing",
    category: "Safeguarding",
    description: "CEOP Education, Thinkuknow, Internet Matters, Childnet, Breck Foundation, and exam support.",
    href: "/safeguarding#online-safety",
    keywords: ["e-safety", "online safety", "ceop", "thinkuknow", "internet", "wellbeing", "exam support"],
  },
  {
    id: "act-statutory-ofsted",
    title: "Ofsted, SIAMS, Pupil Premium & Financial Information",
    category: "Policies",
    description: "Statutory inspection reports, Pupil Premium strategy, DfE financial benchmarking, and Governing Body.",
    href: "/policies#statutory-compliance",
    keywords: ["ofsted", "siams", "pupil premium", "finance", "governors", "governing body", "benchmarking"],
  },
  {
    id: "act-careers",
    title: "Careers Programme (Baker Clause), Extra-Curricular & Remote Learning",
    category: "Curriculum",
    description: "Careers Fair, Provider Access guidance, after-school clubs, SMSC, and working at home resources.",
    href: "/curriculum#enrichment",
    keywords: ["careers", "baker clause", "clubs", "extra curricular", "smsc", "remote", "homework"],
  },
  {
    id: "act-vacancies",
    title: "Job Vacancies & Governor Recruitment",
    category: "Key Staff",
    description: "Teaching, support staff, and governing body opportunities at Churchmead School.",
    href: "/contact#vacancies",
    keywords: ["jobs", "vacancies", "careers", "recruitment", "governor vacancies", "work with us"],
  },
  ...SCHOOL_EVENTS_2027.map((ev) => ({
    id: `ev-${ev.id}`,
    title: `${ev.title} (${ev.dateLabel})`,
    category: "Term Dates" as const,
    description: ev.summary,
    href: "/term-dates",
    keywords: [ev.category.toLowerCase(), ev.dateLabel.toLowerCase(), "calendar", "term"],
  })),
  ...SCHOOL_POLICIES.map((p) => ({
    id: `pol-${p.id}`,
    title: p.title,
    category: "Policies" as const,
    description: p.summary,
    href: "/policies",
    keywords: [p.category.toLowerCase(), "policy", "pdf", "ofsted", "statutory"],
  })),
  ...CURRICULUM_SUBJECTS.map((s) => ({
    id: `sub-${s.id}`,
    title: s.name,
    category: "Curriculum" as const,
    description: s.summary,
    href: "/curriculum",
    keywords: [s.faculty.toLowerCase(), ...s.stages.map((st) => st.toLowerCase()), "subject", "gcse", "a-level"],
  })),
  ...KEY_STAFF.map((st) => ({
    id: `staff-${st.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
    title: `${st.name} (${st.role})`,
    category: "Key Staff" as const,
    description: `${st.department}${st.email ? ` · ${st.email}` : ""}`,
    href: "/contact#key-staff",
    keywords: ["staff", "teacher", st.role.toLowerCase(), st.department.toLowerCase()],
  })),
];

export const TRANSPORT_ROUTES = [
  {
    route: "Iver, Langley & Colnbrook School Buses",
    detail: "Dedicated morning and afternoon bus services serving families across Iver, Langley, and Colnbrook.",
  },
  {
    route: "Wraysbury Village (Number 14 · Coppermill Road)",
    detail: "Direct local route serving Wraysbury Village and Coppermill Road.",
  },
  {
    route: "Main Wraysbury (Number 10) & Slough (Number 5)",
    detail: "Regular public bus services connecting Main Wraysbury and central Slough with Datchet.",
  },
  {
    route: "Datchet Railway Station",
    detail: "South Western Railway line (Windsor & Eton Riverside to London Waterloo) within walking distance of Priory Way.",
  },
];

export const RECENT_NEWSLETTERS = [
  { issue: "December 2026 Newsletter", note: "End of Term 2 edition (7.55 MB PDF)" },
  { issue: "October 2026 Newsletter", note: "End of Term 1 edition (6.61 MB PDF)" },
  { issue: "July 2026 Newsletter", note: "Summer term roundup (15.24 MB PDF)" },
  { issue: "May 2026 Newsletter", note: "Term 5 update (9.05 MB PDF)" },
];

export const ONLINE_SAFETY_RESOURCES = [
  {
    name: "CEOP Education (Thinkuknow)",
    href: "https://www.ceopeducation.co.uk/",
    summary: "National Crime Agency online safety advice and reporting for parents and young people.",
  },
  {
    name: "Internet Matters",
    href: "https://www.internetmatters.org/",
    summary: "Step-by-step parental control guides for phones, consoles, and social apps.",
  },
  {
    name: "Childnet",
    href: "https://www.childnet.com/",
    summary: "Practical conversation starters and family agreements for safe internet use.",
  },
  {
    name: "Breck Foundation",
    href: "https://www.breckfoundation.org/",
    summary: "Online grooming awareness and safer gaming guidance for students and families.",
  },
];

export const STATUTORY_COMPLIANCE_ITEMS = [
  {
    id: "ofsted",
    label: "Ofsted Inspection",
    title: "Ofsted School Inspection Report",
    detail:
      "Official Ofsted inspection reports and Parent View link. [Editable: connect latest published Ofsted report URL without altering wording.]",
    actionLabel: "Visit Ofsted Reports Portal",
    href: "https://reports.ofsted.gov.uk/",
    external: true,
  },
  {
    id: "siams",
    label: "Church School Inspection",
    title: "SIAMS Inspection Report",
    detail:
      "Statutory Inspection of Anglican and Methodist Schools (SIAMS) evaluating our Church of England vision and Christian distinctiveness. [Editable: link latest SIAMS PDF.]",
    actionLabel: "Request SIAMS Copy",
    href: "mailto:office@churchmead.org?subject=SIAMS%20Inspection%20Report%20Request",
    external: false,
  },
  {
    id: "pupil-premium",
    label: "DfE Statutory Funding",
    title: "Pupil Premium Strategy Statement",
    detail:
      "Annual review of how Pupil Premium funding narrows attainment gaps and funds targeted academic, pastoral, and enrichment support. [Editable: attach current 2026/27 strategy PDF.]",
    actionLabel: "Request Strategy Statement",
    href: "mailto:office@churchmead.org?subject=Pupil%20Premium%20Strategy%20Request",
    external: false,
  },
  {
    id: "financial-info",
    label: "Financial Transparency",
    title: "Financial Information & DfE Benchmarking",
    detail:
      "Schools Financial Benchmarking Service comparison and statutory disclosure of any employees with gross annual salary over £100,000. [Editable: link school URN benchmarking page.]",
    actionLabel: "DfE Financial Benchmarking",
    href: "https://financial-benchmarking-and-insights-tool.education.gov.uk/",
    external: true,
  },
  {
    id: "governance",
    label: "Governing Body",
    title: "Governing Body & Governor Vacancies",
    detail:
      "Chaired by Mrs D Cranmer. Details of governor attendance, register of business interests, and current parent or community governor vacancies.",
    actionLabel: "Enquire About Governance",
    href: "/contact",
    external: false,
  },
  {
    id: "sdp",
    label: "School Improvement",
    title: "School Development Plan & Priorities",
    detail:
      "Key academic, pastoral, and community priorities for the 2026/2027 academic year. [Editable: link current priorities summary.]",
    actionLabel: "Request Summary",
    href: "mailto:office@churchmead.org?subject=School%20Development%20Plan%20Request",
    external: false,
  },
];

export const CURRICULUM_ENRICHMENT = [
  {
    title: "Careers Programme & Baker Clause",
    summary:
      "Structured careers education from Year 7 to Year 13 including our annual Careers Fair, National Apprenticeships Week, and Provider Access for colleges and apprenticeship providers.",
  },
  {
    title: "SMSC & Religious Life",
    summary:
      "Spiritual, Moral, Social, and Cultural development rooted in our Church of England ethos, annual services at St Mary's Church in Datchet, and inclusive respect for all faiths.",
  },
  {
    title: "Extra-Curricular Activities",
    summary:
      "After-school sports, Eco Club, EBE Baking Club, school drama productions, music ensembles, and subject revision sessions starting at 3:00pm.",
  },
  {
    title: "Remote Education & Working at Home",
    summary:
      "Continuous access to lesson resources, homework, and independent study materials via Office 365 SSO and Microsoft Teams.",
  },
];

