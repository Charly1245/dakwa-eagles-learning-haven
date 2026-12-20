// ─────────────────────────────────────────────────────────────────────────────
// SCHOOL CONTENT
// Everything visitors read on the website is kept in this one file so it is easy
// to edit: school details, mission and programmes.
// ─────────────────────────────────────────────────────────────────────────────
import {
  Award,
  Baby,
  BookOpen,
  Compass,
  Eye,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Lightbulb,
  Medal,
  Palette,
  School,
  ShieldCheck,
  Shapes,
  Sparkles,
  Target,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

import { photos, type Photo } from "./images";

export const school = {
  name: "Diligence Eagles International Academy",
  shortName: "Diligence Eagles",
  location: "Dakwa, Abuja, Nigeria",
  motto: "Diligence is the mother of success and progress",
  phoneDisplay: "+234 703 897 8517",
  phoneHref: "tel:+2347038978517",
  whatsappUrl: "https://wa.me/2347038978517",
  email: "diligenceeagles01@gmail.com",
  /** The only address allowed to create the admin account; the database grants the role. */
  adminEmail: "chrisarikwu@gmail.com",
  addressLines: ["Behind Assemblies of God Church,", "Ali Ashana, Dakwa,", "Abuja, Nigeria"],
  // Text used to place the pin on the Google map.
  mapQuery: "Ali Ashana, Dakwa, Abuja, Nigeria",
  // Add the school's social media pages here; an icon appears in the footer for each one filled in.
  social: {
    facebook: "",
    instagram: "",
  },
  tagline:
    "World-class education in a nurturing environment where every child is empowered to achieve their highest potential.",
};

export const hero = {
  headline: "Raising Future Leaders Through Excellence, Character and Innovation",
  subheadline:
    "Diligence Eagles International Academy provides world-class education in a nurturing environment where every child is empowered to achieve their highest potential.",
  slides: [photos.primaryGroup, photos.secondaryStudents, photos.nurseryGroup] as Photo[],
};

export const about = {
  title: "About Diligence Eagles International Academy",
  intro:
    "Diligence Eagles International Academy is committed to providing quality education that nurtures academic excellence, leadership, creativity, character, and lifelong learning. We create an environment where children grow intellectually, socially, emotionally, and morally.",
  more: [
    "From a child's very first day in Creche to the final year of Senior Secondary, we walk closely with every family. Our classrooms are places of curiosity and care, where teachers know each child by name and by need.",
    "We believe diligence is a habit that can be taught. Through steady encouragement, clear expectations and joyful learning, our pupils discover that consistent effort opens every door.",
  ],
};

export const guidingStatements: { title: string; icon: LucideIcon; body: string }[] = [
  {
    title: "Our Mission",
    icon: Target,
    body: "To provide quality, well-rounded education that nurtures academic excellence, sound character, creativity and leadership in every child, within a safe and caring environment.",
  },
  {
    title: "Our Vision",
    icon: Eye,
    body: "To be a leading centre of learning that raises diligent, confident and morally upright leaders who make a positive difference in their world.",
  },
  {
    title: "Our Motto",
    icon: Sparkles,
    body: "“Diligence is the mother of success and progress.” It reminds every pupil, teacher and parent that steady, honest effort is the surest path to achievement.",
  },
];

export const coreValues: { name: string; description: string }[] = [
  { name: "Diligence", description: "We give our best effort, every day." },
  { name: "Excellence", description: "We aim high in learning and conduct." },
  { name: "Integrity", description: "We are honest in word and action." },
  { name: "Discipline", description: "We practise self-control and responsibility." },
  { name: "Respect", description: "We honour one another and our community." },
  { name: "Innovation", description: "We think creatively and embrace new ideas." },
];

export const whyChooseUs: { title: string; icon: LucideIcon; body: string }[] = [
  {
    title: "Qualified and Experienced Teachers",
    icon: GraduationCap,
    body: "Dedicated educators who know their subjects and care deeply about every child's progress.",
  },
  {
    title: "Modern Learning Environment",
    icon: School,
    body: "Bright, well-organised classrooms designed to keep young minds engaged and comfortable.",
  },
  {
    title: "Strong Academic Performance",
    icon: Award,
    body: "A rigorous curriculum and close monitoring help pupils build solid foundations and steady results.",
  },
  {
    title: "Character Development",
    icon: HeartHandshake,
    body: "Honesty, respect and responsibility are taught and modelled alongside every lesson.",
  },
  {
    title: "ICT-Driven Education",
    icon: Laptop,
    body: "Technology is woven into learning so pupils grow confident with the tools of tomorrow.",
  },
  {
    title: "Safe and Secure Campus",
    icon: ShieldCheck,
    body: "A supervised, caring setting where parents can be at peace and children can thrive.",
  },
  {
    title: "Extracurricular Activities",
    icon: Trophy,
    body: "Sports, excursions, clubs and creative activities that develop talents beyond the classroom.",
  },
  {
    title: "Leadership Development",
    icon: Compass,
    body: "Opportunities to lead, speak and serve, preparing pupils to take initiative with confidence.",
  },
];

export type Programme = {
  id: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  description: string;
  objectives: string[];
  image?: Photo;
};

export const programmes: Programme[] = [
  {
    id: "creche",
    name: "Creche",
    icon: Baby,
    summary: "A warm, safe first step into the world of learning.",
    description:
      "Our Creche offers loving, attentive care for our youngest children. In a calm and hygienic setting, little ones are comforted, stimulated and gently introduced to routine through play, songs and sensory activities.",
    objectives: [
      "Build trust and emotional security away from home",
      "Encourage early movement, speech and social interaction",
      "Stimulate curiosity through play, music and stories",
      "Establish gentle routines for feeding, rest and play",
    ],
  },
  {
    id: "nursery",
    name: "Nursery School",
    icon: Shapes,
    summary: "Joyful early years where foundations are laid through play.",
    description:
      "In Nursery, children learn by doing. Phonics, early numeracy, creative arts and guided play come together to build confidence, communication and a genuine love for school.",
    objectives: [
      "Develop early reading, writing and number skills",
      "Strengthen speaking, listening and vocabulary",
      "Grow fine motor skills through art and hands-on activities",
      "Learn to share, take turns and care for others",
    ],
    image: photos.nurseryGroup,
  },
  {
    id: "primary",
    name: "Primary School",
    icon: BookOpen,
    summary: "A broad, balanced education that builds strong thinkers.",
    description:
      "Our Primary School deepens literacy and numeracy while opening up the sciences, social studies, ICT and the creative arts. Pupils are taught to ask questions, work diligently and take pride in their progress.",
    objectives: [
      "Master core skills in English, Mathematics and Science",
      "Build independent study habits and critical thinking",
      "Use ICT confidently as a tool for learning",
      "Develop good character, discipline and teamwork",
    ],
    image: photos.primaryGroup,
  },
  {
    id: "junior-secondary",
    name: "Junior Secondary School",
    icon: Lightbulb,
    summary: "A confident transition into deeper, subject-based learning.",
    description:
      "Junior Secondary introduces students to a wider range of subjects taught by specialist teachers. We guide them through this important transition with structure, mentoring and high expectations.",
    objectives: [
      "Build a strong grounding across core and pre-vocational subjects",
      "Develop research, problem-solving and communication skills",
      "Discover individual strengths and interests",
      "Grow in responsibility, leadership and self-discipline",
    ],
    image: photos.secondaryStudents,
  },
  {
    id: "senior-secondary",
    name: "Senior Secondary School",
    icon: Medal,
    summary: "Focused preparation for higher education and life beyond school.",
    description:
      "In Senior Secondary, students pursue their chosen subject areas with depth and focus. Careful guidance, regular assessment and mentoring prepare them for final examinations, further study and purposeful adult life.",
    objectives: [
      "Achieve depth of understanding in chosen subject areas",
      "Prepare thoroughly for final school examinations",
      "Receive guidance on higher education and career paths",
      "Graduate as confident, principled young leaders",
    ],
  },
];

export const beyondClassroom: { title: string; icon: LucideIcon; body: string }[] = [
  { title: "Excursions", icon: Compass, body: "Learning comes alive on educational trips and outdoor adventures." },
  { title: "Sports & Play", icon: Trophy, body: "Active children are happy learners; movement is part of every week." },
  { title: "Creative Arts", icon: Palette, body: "Art, music and drama give every child a voice." },
  { title: "Clubs & Leadership", icon: Users, body: "Pupils practise teamwork, service and public speaking." },
];

// ── Admissions ───────────────────────────────────────────────────────────────
export const admissions = {
  headline: "Begin Your Child's Journey to Excellence Today",
  intro:
    "We welcome families who share our belief in diligence, character and excellence. Admission is open into Creche, Nursery, Primary, Junior Secondary and Senior Secondary.",
  process: [
    { title: "Make an Enquiry", body: "Call, send a WhatsApp message or complete the application form below." },
    { title: "Visit the School", body: "Come and see our classrooms, meet our teachers and ask your questions." },
    { title: "Submit Your Application", body: "Complete the application form and provide the required documents." },
    { title: "Assessment & Interaction", body: "Your child takes part in a friendly, age-appropriate assessment." },
    { title: "Offer & Enrolment", body: "Receive your offer, complete registration and join the Eagles family." },
  ],
  // Placeholder list: please confirm against the school's actual requirements.
  requirements: [
    "Completed application form",
    "Copy of the child's birth certificate",
    "Recent passport photographs of the child",
    "Most recent school report (for pupils transferring from another school)",
    "Immunisation record (Creche and Nursery)",
    "Parent or guardian contact details",
  ],
};

// Testimonials, news posts, upcoming events and gallery photos are added and removed
// in the website's Admin area (link at the bottom of every page).
export const newsCategories = ["Announcement", "Academic Achievement", "School Life"] as const;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/gallery", label: "Gallery" },
  { to: "/news", label: "News & Events" },
  { to: "/contact", label: "Contact" },
] as const;
