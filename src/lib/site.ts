// All fixed website text lives here. Change the domain once you buy it.
export const SITE = {
  name: "International Institute for Academic Research and Exchange",
  short: "IIARE",
  domain: "iiare.org",
  url: process.env.SITE_URL || "https://iiare.org",
  tagline: "Connecting researchers, scholars and institutions across borders.",
  description:
    "IIARE is an international academic platform connecting researchers, students, scholars, lecturers, professors and institutions in the Social Sciences and Humanities.",
  emails: {
    info: "info@iiare.org",
    membership: "membership@iiare.org",
    volunteer: "volunteer@iiare.org",
    events: "events@iiare.org",
  },
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/membership", label: "Membership" },
  { href: "/volunteer", label: "Volunteer With Us" },
  { href: "/webinars", label: "Webinars" },
  { href: "/conferences", label: "Conferences" },
  { href: "/research", label: "Research & Publications" },
  { href: "/directory", label: "Researcher Directory" },
  { href: "/committee", label: "Academic Committee" },
  { href: "/collaborations", label: "Collaborations" },
  { href: "/contact", label: "Contact Us" },
];

export const ABOUT = {
  intro: [
    "The International Institute for Academic Research and Exchange (IIARE) is an international academic platform that brings together researchers, students, scholars, lecturers, professors and academic institutions from different countries.",
    "Working across the Social Sciences and Humanities, IIARE creates opportunities for scholarly dialogue, collaborative research, knowledge exchange and professional growth through webinars, conferences, publications and an open network of researchers.",
  ],
  mission:
    "To build an inclusive international academic community that advances quality research, encourages scholarly exchange and supports the growth of researchers and institutions in the Social Sciences and Humanities.",
  vision:
    "To become a leading global platform for academic research and exchange, where knowledge crosses borders and scholars from every region contribute to a better understanding of society.",
  objectives: [
    "Connect researchers, students and academics from different countries through an international network.",
    "Organise free international webinars with distinguished professors, researchers and scholars.",
    "Hold international conferences in collaboration with universities and academic institutions.",
    "Promote interdisciplinary research in the Social Sciences and Humanities.",
    "Publish and share research reports, conference proceedings and academic resources.",
    "Support early-career researchers and students through mentorship, volunteering and capacity building.",
    "Build partnerships with universities, research centres and academic organisations worldwide.",
  ],
  values: [
    { title: "Academic Integrity", text: "Honesty, rigour and ethical conduct in all research and scholarly activity." },
    { title: "Inclusivity", text: "Open to scholars of every country, background and career stage." },
    { title: "Collaboration", text: "Knowledge grows when researchers and institutions work together." },
    { title: "Excellence", text: "High standards in our events, publications and academic programmes." },
    { title: "Knowledge Sharing", text: "Free and open access to learning wherever possible." },
    { title: "Respect for Diversity", text: "Valuing different cultures, traditions and intellectual perspectives." },
  ],
};

export const FOUNDER = {
  name: "Muhammad Ahsan Zulfiqar",
  role: "Founder – International Institute for Academic Research and Exchange (IIARE)",
  bio: [
    "Muhammad Ahsan Zulfiqar is a final-year undergraduate researcher in Islamic Studies at Sheikh Zayed Islamic Centre, University of the Punjab, Lahore, Pakistan, where he also serves as Students Affairs Coordinator.",
    "His academic interests include Qur'anic Studies, Islamic Intellectual Heritage, Seerah Studies, Islamic Ethics, and contemporary issues at the intersection of Islam and technology. He has actively participated in international academic activities and, Alhamdulillah, has presented research papers at more than 30 international conferences in different countries. His academic contributions have also been recognised through a Best Presenter Award and a Best Paper Award at international academic conferences. Furthermore, his research articles have been published in HEC-recognised academic journals.",
    "Driven by a passion for academic research, scholarly collaboration, and international knowledge exchange, he founded the International Institute for Academic Research and Exchange (IIARE) with the vision of establishing a platform that connects researchers, students, scholars, and academicians from diverse academic backgrounds and countries.",
    "Through IIARE, he aims to promote research and scholarly engagement in Social Sciences, Humanities, and Islamic Studies; encourage international academic collaboration; provide opportunities for emerging researchers; and facilitate the exchange of knowledge through conferences, webinars, research initiatives, and academic networking.",
    "His vision is to develop IIARE into an inclusive and internationally connected academic platform that encourages intellectual growth, meaningful research, and constructive contributions to society.",
  ],
  highlights: [
    { value: "30+", label: "International conferences presented at" },
    { value: "2", label: "Awards: Best Presenter & Best Paper" },
    { value: "HEC", label: "Recognised journal publications" },
  ],
  interests: ["Qur'anic Studies", "Islamic Intellectual Heritage", "Seerah Studies", "Islamic Ethics", "Islam & Technology"],
  message: [
    "I believe that knowledge grows when it is shared, research advances when scholars collaborate, and academic development becomes more meaningful when opportunities are accessible to everyone.",
    "The idea behind establishing IIARE is to create an international platform where students, emerging researchers, experienced scholars, and academicians can connect, exchange ideas, share their research, and work together across academic and geographical boundaries.",
    "Our aim is not simply to organise academic events, but to build a sustainable research community that encourages academic excellence, intellectual cooperation, and the responsible advancement of knowledge.",
    "I invite researchers, scholars, academicians, students, and institutions from around the world to become part of this journey and contribute to building a collaborative academic future.",
  ],
};

export const RESEARCH_AREAS = [
  "Islamic Studies",
  "Education",
  "Economics",
  "International Relations",
  "Psychology",
  "Social Sciences",
  "Technology and Society",
  "Interdisciplinary Research",
];

export const MEMBER_CATEGORIES = [
  { id: "student", title: "Student Member", text: "Undergraduate, master's and doctoral students in the Social Sciences and Humanities." },
  { id: "research", title: "Research Member", text: "Independent researchers, research associates and early-career scholars." },
  { id: "academic", title: "Academic Member", text: "Lecturers, assistant/associate professors and professors at academic institutions." },
  { id: "international", title: "International Academic Member", text: "Senior scholars and academics who contribute to IIARE's international programmes." },
] as const;

export const VOLUNTEER_TEAMS = [
  { id: "events", title: "Events and Webinar Management", text: "Plan, host and run webinars and conferences." },
  { id: "media", title: "Media and Communications", text: "Social media, announcements, writing and outreach content." },
  { id: "research", title: "Research and Academic Support", text: "Support research projects, reviews and academic programmes." },
  { id: "membership", title: "Membership and Community Management", text: "Welcome members and grow our community." },
  { id: "design", title: "Graphic Design and Creative Support", text: "Posters, banners, certificates and visual identity." },
  { id: "tech", title: "Website and Technical Support", text: "Website updates, online tools and technical help for events." },
  { id: "outreach", title: "International Outreach and Collaboration", text: "Connect with universities and institutions worldwide." },
] as const;

export const memberCategory = (id: string) => MEMBER_CATEGORIES.find((c) => c.id === id)?.title ?? id;
export const volunteerTeam = (id: string) => VOLUNTEER_TEAMS.find((t) => t.id === id)?.title ?? id;

export const MEMBER_STATUSES = ["pending", "approved", "rejected"] as const;
export const VOLUNTEER_STATUSES = ["pending", "selected", "waitlisted", "rejected", "inactive"] as const;
