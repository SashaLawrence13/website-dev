import { FaHandshake, FaPhone, FaChartLine, FaPencilAlt, FaEye, FaFileAlt, FaComments, FaGraduationCap, FaRocket } from "react-icons/fa";

export const mcatSteps = [
  {
    title: "Sign Up",
    content: "Meet with one of our Senseis to discuss your unique needs and circumstances.",
    link: "/signup",
    icon: FaHandshake,
    color: "#2563eb" // primary blue
  },
  {
    title: "1:1 Strategy Call",
    content: "A Sensei will help you build a schedule suited to your specific needs.",
    resourceLink: "/resources/3-month-mcat-plan",
    resourceText: "See example schedule →",
    icon: FaPhone,
    color: "#2563eb" // primary blue
  },
  {
    title: "Follow-Up",
    content: "Update us on your progress and make adjustments if necessary.",
    icon: FaChartLine,
    color: "#2563eb" // primary blue
  },
  {
    title: "Exam Day",
    content: "Go kill the exam on test day!",
    icon: FaRocket,
    color: "#2563eb" // primary blue
  }
];

export const appSteps = [
  {
    title: "Sign Up",
    content: "You will be matched to a Sensei based on your unique needs and experiences.",
    link: "/signup",
    icon: FaHandshake,
    color: "#2563eb" // primary blue
  },
  {
    title: "1:1 Meeting",
    content: "Your respective Sensei will have a one-on-one call with you, discussing your school list, extracurriculars, and any drafts of your Personal Statement.",
    icon: FaPhone,
    color: "#2563eb" // primary blue
  },
  {
    title: "PS/Activities",
    content: "You will work closely with a Sensei on your Personal Statement and Activities List, making everything a cohesive story.",
    icon: FaPencilAlt,
    color: "#2563eb" // primary blue
  },
  {
    title: "Second Look",
    content: "Once your essays are finalized, another Sensei will look over them to ensure that they are ready to go.",
    icon: FaEye,
    color: "#2563eb" // primary blue
  },
  {
    title: "Secondaries",
    content: "Pre-write and complete secondaries as they are released.",
    icon: FaFileAlt,
    color: "#2563eb" // primary blue
  },
  {
    title: "Interviews",
    content: "Prepare for interviews with multiple Senseis.",
    icon: FaComments,
    color: "#2563eb" // primary blue
  },
  {
    title: "Acceptance",
    content: "Fulfill your dreams of getting into medical school!",
    icon: FaGraduationCap,
    color: "#2563eb" // primary blue
  }
];

// Bubbles are divs that act as disclosure buttons: give them keyboard access.
