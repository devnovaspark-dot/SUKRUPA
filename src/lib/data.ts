export interface ProgramItem {
  slug: string;
  title: string;
  audience: "Students" | "Families" | "Adults" | "Community";
  audienceLabel: string;
  summary: string;
  body: string;
  image: string;
  highlights: string[];
  format: string;
  cadence: string;
}

export interface EventItem {
  slug: string;
  title: string;
  format: "Online" | "In person";
  dateDisplay: string;
  day: string;
  month: string;
  time: string;
  location: string;
  audience: string;
  summary: string;
  description: string;
  image: string;
  registrationOpen: boolean;
}

export interface PastEventItem {
  title: string;
  subtitle: string;
  date: string;
  image: string;
}

export interface StoryItem {
  slug: string;
  category: "Community story" | "Student project" | "Testimonial";
  title: string;
  subtitle: string;
  image: string;
  excerpt: string;
  quote?: {
    text: string;
    author: string;
    role: string;
  };
  featured?: boolean;
}

export interface ResourceItem {
  slug: string;
  category: "News" | "Article" | "Guide";
  title: string;
  date: string;
  author: string;
  readTime: string;
  excerpt: string;
  image: string;
  body: string[];
  relatedProgramSlug?: string;
  relatedProgramLabel?: string;
}

export interface LeaderItem {
  name: string;
  role: string;
  bio: string;
  image?: string;
  confirmed: boolean;
}

export interface VisitorJourney {
  id: string;
  label: string;
  headline: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
}

export const SITE_META = {
  name: "SUKRUPA USA",
  tagline: "Creating Opportunities",
  description:
    "SUKRUPA USA connects students, schools, and communities across borders so that children from every background can learn, lead, and rise.",
  bengaluru: {
    email: "sukrupa@gmail.com",
    phones: ["+91 98452 61892", "+91 98456 70626"],
    address:
      "#15, G.R. Layout, Cholanayakanahalli, R.T. Nagar Post, Bangalore 560 032, India",
  },
  usa: {
    note: "Official US email, phone, and mailing address to be confirmed prior to launch.",
  },
  socials: [
    { name: "Facebook", href: "https://www.facebook.com" },
    { name: "Instagram", href: "https://www.instagram.com" },
    { name: "LinkedIn", href: "https://www.linkedin.com" },
    { name: "YouTube", href: "https://www.youtube.com" },
  ],
};

export const VISITOR_JOURNEYS: VisitorJourney[] = [
  {
    id: "school",
    label: "School or partner",
    headline: "Bring a global program to your school",
    description:
      "See how Buddies Beyond Borders works, explore student age groups and the seven learning pillars, then send an inquiry to start a chapter.",
    primaryCta: { label: "Explore Buddies Beyond Borders", href: "/buddies-beyond-borders" },
    secondaryCta: { label: "Send an inquiry", href: "/buddies-beyond-borders#join" },
    image: "/images/us-class.jpg",
  },
  {
    id: "student",
    label: "Student or educator",
    headline: "Find something to learn, lead or teach",
    description:
      "Browse our seven programs, see what sessions are coming up, and discover practical ways to take part with peers across borders.",
    primaryCta: { label: "Browse programs", href: "/programs" },
    secondaryCta: { label: "See events", href: "/events" },
    image: "/images/students-group-activity.jpg",
  },
  {
    id: "event",
    label: "Event guest",
    headline: "Join an event, online or in person",
    description:
      "Pick an upcoming exchange, workshop, or festival celebration, review the joining details, and reserve your place in a minute.",
    primaryCta: { label: "See events", href: "/events" },
    secondaryCta: { label: "Contact the team", href: "/contact" },
    image: "/images/parichaya.jpg",
  },
  {
    id: "supporter",
    label: "Supporter",
    headline: "Help a child take the next step",
    description:
      "Read what your gift supports across education, life skills, and global exchanges, then give once or become a monthly supporter.",
    primaryCta: { label: "Donate", href: "/donate" },
    secondaryCta: { label: "Read stories", href: "/impact" },
    image: "/images/scholars-group.jpg",
  },
  {
    id: "volunteer",
    label: "Volunteer",
    headline: "Share your time and what you know",
    description:
      "Mentor students, teach a skill, support art and music, or help behind the scenes — in person or remotely from home.",
    primaryCta: { label: "Ways to help", href: "/community" },
    secondaryCta: { label: "Tell us your interests", href: "/community#inquiry" },
    image: "/images/theatre-workshop.jpg",
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    slug: "sukalp",
    title: "SuKalp Global Connect",
    audience: "Students",
    audienceLabel: "For students",
    summary:
      "Life skills and leadership for pre-teens and teenagers, working with peers in other countries.",
    body: "Students build self-awareness, confidence, communication, and critical thinking through structured workshops, then put those skills to use on collaborative projects with peers abroad.",
    image: "/images/students-group-activity.jpg",
    highlights: [
      "Confidence, communication, and emotional intelligence workshops",
      "Cross-border peer discussions and teamwork challenges",
      "Guided mentorship connecting school learning to real-world leadership",
    ],
    format: "To be confirmed by SUKRUPA USA (online & hybrid cohorts)",
    cadence: "Regular after-school & weekend sessions",
  },
  {
    slug: "culture",
    title: "Learning and culture",
    audience: "Families",
    audienceLabel: "For families",
    summary:
      "Festivals, art, music and language as a way to understand each other across communities.",
    body: "Communities share the celebrations, stories, visual arts, and music they grew up with, creating warm spaces where families and students learn someone else’s traditions firsthand.",
    image: "/images/pongal.jpg",
    highlights: [
      "Shared seasonal festivals and heritage celebrations",
      "Music, storytelling, and visual arts exchanges",
      "Family-friendly events welcoming diverse local neighborhoods",
    ],
    format: "In-person gatherings and virtual cultural showcases",
    cadence: "Seasonal & festival calendar",
  },
  {
    slug: "farming",
    title: "Natural farming",
    audience: "Community",
    audienceLabel: "For communities",
    summary:
      "Growing food in ways that care for the soil, biodiversity, and the people who eat it.",
    body: "Hands-on growing experiences for families, schools, and community groups — from preparing healthy soil and planting seedlings to harvest celebrations and honoring farmers.",
    image: "/images/seedlings.jpg",
    highlights: [
      "Practical workshops on soil care and chemical-free growing",
      "School garden kits and seed-to-harvest student lessons",
      "Community appreciation for farmers and sustainable food systems",
    ],
    format: "In-person outdoor workshops & school garden projects",
    cadence: "Planting & harvest seasons",
  },
  {
    slug: "enterprise",
    title: "Entrepreneurship",
    audience: "Adults",
    audienceLabel: "For adults",
    summary:
      "Helping people, especially women, turn practical skills into sustainable working businesses.",
    body: "Practical skills training, peer encouragement, and business guidance supporting individuals and women’s collectives as they launch, price, and grow small enterprises.",
    image: "/images/sewing-women.jpg",
    highlights: [
      "Hands-on vocational and craft-based livelihood training",
      "Foundational financial literacy and small-business planning",
      "Mentoring that builds long-term social and economic independence",
    ],
    format: "In-person skill workshops & remote mentoring",
    cadence: "Cohort-based training cycles",
  },
  {
    slug: "elders",
    title: "Elderly connect",
    audience: "Community",
    audienceLabel: "For communities",
    summary:
      "Regular conversation and shared activities between young people and community elders.",
    body: "Intergenerational sessions where young people and elders spend meaningful time together — swapping practical skills, cherished memories, stories, and genuine companionship.",
    image: "/images/hands-reach.jpg",
    highlights: [
      "Regular one-on-one and small-group conversation circles",
      "Oral history storytelling and shared creative activities",
      "Reducing isolation while nurturing empathy and respect",
    ],
    format: "In-person community visits & guided video calls",
    cadence: "Bi-weekly & monthly meetups",
  },
  {
    slug: "sustain",
    title: "Sustainability",
    audience: "Students",
    audienceLabel: "For students",
    summary:
      "Practical projects that help students care for their school, neighborhood, and environment.",
    body: "Students identify a local environmental need, plan a realistic and measurable response, and see it through alongside their school community and mentors.",
    image: "/images/plant.jpg",
    highlights: [
      "Hands-on waste reduction, planting, and conservation drives",
      "Student-led planning, budgeting, and outcome reflection",
      "Connecting daily habits to broader planetary stewardship",
    ],
    format: "School-based & community action projects",
    cadence: "Term-long project cycles",
  },
  {
    slug: "projects",
    title: "Student projects",
    audience: "Students",
    audienceLabel: "For students",
    summary:
      "Students choose a real problem, build a creative answer, and present it to an audience.",
    body: "From coding prototypes and design thinking to community service initiatives, students lead the work end to end with a supportive mentor right beside them.",
    image: "/images/trailhead.jpg",
    highlights: [
      "Inquiry-driven problem solving and prototype building",
      "Public speaking, demo days, and presentation coaching",
      "Mentorship from educators, technologists, and community leaders",
    ],
    format: "Project cohorts & showcase events",
    cadence: "Seasonal demo days",
  },
];

export const EVENTS: EventItem[] = [
  {
    slug: "sukalp-global-connect-session",
    title: "SuKalp Global Connect session",
    format: "Online",
    dateDisplay: "DD Month YYYY",
    day: "DD",
    month: "Month",
    time: "Start time & time zone to confirm",
    location: "Online — joining link sent by email",
    audience: "For students",
    summary:
      "Students from different countries meet online to talk, solve a challenge together, and plan a small project.",
    description:
      "An interactive live gathering where pre-teens and teenagers connect across time zones. Participants break into small facilitated teams to share perspectives, practice clear communication, and outline a small collaborative challenge. Full agenda and preparation notes will be confirmed prior to launch.",
    image: "/images/team.jpg",
    registrationOpen: true,
  },
  {
    slug: "buddies-beyond-borders-orientation",
    title: "Buddies Beyond Borders orientation",
    format: "Online",
    dateDisplay: "DD Month YYYY",
    day: "DD",
    month: "Month",
    time: "Start time & time zone to confirm",
    location: "Online — joining link sent by email",
    audience: "For schools and educators",
    summary:
      "An introduction to the seven learning pillars, student age groups, and how to launch a school chapter.",
    description:
      "Designed for teachers, school administrators, and parent leads interested in global learning. We walk through chapter matching, time-zone planning, safeguarding practices, and how to align Buddies Beyond Borders activities with classroom goals.",
    image: "/images/us-class.jpg",
    registrationOpen: true,
  },
  {
    slug: "community-festival-celebration",
    title: "Community festival celebration",
    format: "In person",
    dateDisplay: "DD Month YYYY",
    day: "DD",
    month: "Month",
    time: "Start time & time zone to confirm",
    location: "Venue to confirm",
    audience: "Open to all",
    summary:
      "Music, food, art, and stories shared warmly by families from many backgrounds.",
    description:
      "Bring your family and friends to celebrate heritage, creativity, and community connection. Expect cultural performances, interactive art tables for kids, and plenty of time to meet SUKRUPA USA volunteers and educators.",
    image: "/images/pongal.jpg",
    registrationOpen: true,
  },
  {
    slug: "natural-farming-workshop",
    title: "Natural farming workshop",
    format: "In person",
    dateDisplay: "DD Month YYYY",
    day: "DD",
    month: "Month",
    time: "Start time & time zone to confirm",
    location: "Venue to confirm",
    audience: "For families and community groups",
    summary:
      "A hands-on session on growing food in ways that nourish the soil and local communities.",
    description:
      "Learn practical, accessible techniques for composting, starting seedlings, and caring for kitchen or school gardens without harsh chemicals. Ideal for families, educators, and curious beginners.",
    image: "/images/seedlings.jpg",
    registrationOpen: true,
  },
];

export const PAST_EVENTS: PastEventItem[] = [
  {
    title: "Future Trailblazers at TrailheaDX India",
    subtitle: "Students presented prototypes and code",
    date: "December 2019",
    image: "/images/trailhead.jpg",
  },
  {
    title: "Parichaya open day",
    subtitle: "Three vibrant days of India’s festivals",
    date: "Community archive",
    image: "/images/parichaya.jpg",
  },
  {
    title: "Theatre workshop",
    subtitle: "Weekly acting and confidence sessions",
    date: "School archive",
    image: "/images/theatre-workshop.jpg",
  },
];

export const STORIES: StoryItem[] = [
  {
    slug: "from-first-grade-to-business-degree",
    category: "Testimonial",
    title: "From first grade to a business degree",
    subtitle: "Komathi’s journey through SUKRUPA",
    image: "/images/college.jpg",
    excerpt:
      "“I was part of many extracurricular activities that were interesting and fun, which helped me to grow creatively.”",
    quote: {
      text: "I was part of many extracurricular activities that were interesting and fun, which helped me to grow creatively.",
      author: "Komathi",
      role: "B.Com graduate",
    },
    featured: true,
  },
  {
    slug: "students-pitch-their-own-prototypes",
    category: "Student project",
    title: "Students pitch their own prototypes",
    subtitle: "Coding, presented to a professional audience",
    image: "/images/trailhead.jpg",
    excerpt:
      "Young builders worked with mentors to design, code, and confidently demo working prototypes on stage.",
  },
  {
    slug: "sewing-toward-independence",
    category: "Community story",
    title: "Sewing toward independence",
    subtitle: "Women turn a practical skill into an income",
    image: "/images/sewing-women.jpg",
    excerpt:
      "Through steady training and peer support, mothers and local women built confidence and household livelihoods.",
  },
  {
    slug: "wall-full-of-new-artists",
    category: "Student project",
    title: "A wall full of new artists",
    subtitle: "Pattern, color, and landscape in the classroom",
    image: "/images/students-artwork.jpg",
    excerpt:
      "Visual arts sessions give students room to experiment boldly, collaborate, and display their work with pride.",
  },
  {
    slug: "thanking-the-farmers",
    category: "Community story",
    title: "Thanking the farmers",
    subtitle: "The youngest students lead the harvest festival",
    image: "/images/pongal.jpg",
    excerpt:
      "Celebrating gratitude, tradition, and the hard work behind every meal with music, stories, and family.",
  },
  {
    slug: "finding-a-voice-on-stage",
    category: "Student project",
    title: "Finding a voice on stage",
    subtitle: "Weekly acting sessions for seventh and eighth grade",
    image: "/images/theatre-workshop.jpg",
    excerpt:
      "Theatre turns shy learners into expressive teammates ready to speak clearly in any room they enter.",
  },
];

export const IMPACT_STATS = [
  {
    value: "235",
    label: "pre-teens and teenagers in the SuKalp life skills program",
  },
  {
    value: "80",
    label: "students supported in the Turning Point Initiative",
  },
  {
    value: "5–9",
    label: "grades served by SuKalp after school",
  },
];

export const BBB_PILLARS = [
  { num: 1, title: "Learning Pillar 1", description: "Official pillar name and curriculum outcomes to be supplied by SUKRUPA USA." },
  { num: 2, title: "Learning Pillar 2", description: "Official pillar name and curriculum outcomes to be supplied by SUKRUPA USA." },
  { num: 3, title: "Learning Pillar 3", description: "Official pillar name and curriculum outcomes to be supplied by SUKRUPA USA." },
  { num: 4, title: "Learning Pillar 4", description: "Official pillar name and curriculum outcomes to be supplied by SUKRUPA USA." },
  { num: 5, title: "Learning Pillar 5", description: "Official pillar name and curriculum outcomes to be supplied by SUKRUPA USA." },
  { num: 6, title: "Learning Pillar 6", description: "Official pillar name and curriculum outcomes to be supplied by SUKRUPA USA." },
  { num: 7, title: "Learning Pillar 7", description: "Official pillar name and curriculum outcomes to be supplied by SUKRUPA USA." },
];

export const LEADERS: LeaderItem[] = [
  {
    name: "Krupalatha Martin Dass",
    role: "Founder and Executive Director",
    bio: "Visionary founder who built SUKRUPA in Bengaluru to give children from underserved communities a strong education, life skills, and dignity.",
    image: "/images/krupalatha.jpg",
    confirmed: true,
  },
  {
    name: "Sathiaseelan Martin Dass",
    role: "Director and Chief Mentor",
    bio: "Guides program strategy, youth mentoring, and institutional growth across classrooms and community initiatives.",
    image: "/images/sathiaseelan.jpg",
    confirmed: true,
  },
  {
    name: "Suguna Martin Dass",
    role: "Co-Founder, Advisory Board",
    bio: "Co-founder and trusted advisor championing holistic education, family engagement, and long-term community impact.",
    image: "/images/suguna.jpg",
    confirmed: true,
  },
];

export const RESOURCES: ResourceItem[] = [
  {
    slug: "buddies-beyond-borders-opens-to-new-schools",
    category: "News",
    title: "Buddies Beyond Borders opens to new schools",
    date: "DD Month YYYY",
    author: "SUKRUPA USA Team",
    readTime: "3 min read",
    excerpt:
      "We are welcoming schools, educators, and student chapters interested in meaningful cross-border classroom friendships.",
    image: "/images/us-class.jpg",
    body: [
      "Buddies Beyond Borders brings classrooms in the USA and India together through guided conversations, shared festivals, and collaborative student projects.",
      "Every chapter connects with our seven learning pillars, making it straightforward for educators to integrate global citizenship and empathy into the school year.",
      "Interested schools can reach out through our participation form to schedule an orientation call with the team.",
    ],
    relatedProgramSlug: "sukalp",
    relatedProgramLabel: "Explore SuKalp Global Connect",
  },
  {
    slug: "why-life-skills-belong-in-the-school-day",
    category: "Article",
    title: "Why life skills belong in the school day",
    date: "DD Month YYYY",
    author: "Author name to confirm",
    readTime: "4 min read",
    excerpt:
      "SuKalp helps pre-teens and teenagers build confidence, clear communication, and respect for others.",
    image: "/images/life-skills.jpg",
    body: [
      "Academic scores open important doors, yet lasting confidence grows when young people practice speaking up, listening deeply, and working through disagreement with care.",
      "In SuKalp sessions, students explore self-awareness, creative thinking, and leadership alongside peers — then carry those habits back into classrooms, families, and future college journeys.",
      "Each article in Sanity CMS can include headings, images, pull quotes, and direct links to related programs or upcoming events so readers always have a clear next step.",
    ],
    relatedProgramSlug: "sukalp",
    relatedProgramLabel: "See how SuKalp Global Connect works",
  },
  {
    slug: "planning-a-cultural-exchange-with-your-class",
    category: "Guide",
    title: "Planning a cultural exchange with your class",
    date: "DD Month YYYY",
    author: "Educator Guide",
    readTime: "5 min read",
    excerpt:
      "Simple steps for teachers hosting their first live session, festival showcase, or shared student project.",
    image: "/images/parichaya.jpg",
    body: [
      "Great cultural exchanges start small: one shared prompt, one story from home, and plenty of curiosity on both sides of the screen.",
      "Coordinate time zones early, prepare a few visual icebreakers, and invite students to co-design questions they genuinely want to ask their buddy class.",
      "Wrap up each exchange with a short reflection so students notice what surprised them and what they share in common.",
    ],
    relatedProgramSlug: "culture",
    relatedProgramLabel: "Explore Learning and culture",
  },
];

export const DOWNLOADS = [
  {
    title: "School chapter starter guide",
    audience: "For schools and educators",
    format: "PDF — to be supplied",
  },
  {
    title: "Volunteer handbook",
    audience: "For new volunteers",
    format: "PDF — to be supplied",
  },
  {
    title: "Program overview",
    audience: "For partners and families",
    format: "PDF — to be supplied",
  },
];

export const REPORTS = [
  { title: "Annual report, latest year", meta: "PDF — to be supplied" },
  { title: "Annual report, previous year", meta: "PDF — to be supplied" },
  { title: "Program outcomes summary", meta: "PDF — to be supplied" },
];
