// One place for every outside link the site depends on.
// When the new student intake form exists (built by apps-script/Code.gs in the
// medsensei repo), replace the first two entries with it and keep the Sensei one:
//   { key: "cycle",  label: "Applying this cycle", url: INTAKE_URL + "?entry.XXXX=This+cycle" }
//   { key: "next",   label: "Applying next cycle", url: INTAKE_URL + "?entry.XXXX=Next+cycle" }
export const SIGNUP_OPTIONS = [
  {
    key: "application",
    label: "Application help",
    title: "Application Guidance",
    tagline: "Personalized support through every step of the application cycle.",
    points: [
      "Matched with a dedicated Sensei",
      "Ongoing 1:1 mentorship",
      "Build a strategic, mission-fit school list",
      "Personal statement brainstorming and revision",
      "Activities section strategy and editing",
      "Secondary application guidance",
      "Interview preparation and mock interviews",
    ],
    url: "https://docs.google.com/forms/d/e/1FAIpQLScNUFkLCLf3qyKzyeccBwb7srqyUyYIgrqO3umUDcu_jSi3pQ/viewform",
    button: "Sign up as an applicant",
  },
  {
    key: "mcat",
    label: "MCAT planning",
    title: "MCAT Support",
    tagline: "Strategy-first MCAT prep built around you.",
    points: [
      "1:1 MCAT strategy consultation",
      "Fully customized study schedule",
      "Guidance on what resources to use, and when",
      "Plans adapted to your timeline and budget",
    ],
    url: "https://docs.google.com/forms/d/e/1FAIpQLSeXYFgDDoXOh5P9q5snDIumD9I7GXoxcCocCBgqKGPqi_Q5nw/viewform",
    button: "Get MCAT help",
  },
  {
    key: "sensei",
    label: "Become a Sensei",
    title: "Apply to Be a Sensei",
    tagline: "Mentor future physicians. Make a real impact.",
    points: [
      "Give back to pre-medical students",
      "Develop high-impact mentoring skills",
      "Build real advising and leadership experience",
      "Celebrate your students' success",
    ],
    url: "https://docs.google.com/forms/d/e/1FAIpQLSfwLtIsCP7uKu3I6iQ4txuhGjweMk2PMPa580BPtHdeK2BuJw/viewform",
    button: "Apply to be a Sensei",
  },
];

export const ORG = {
  name: "MedSensei",
  legal: "MEDSENSEI NONPROFIT INC.",
  ein: "39-3476365",
  email: "medsensei6@gmail.com",
};

// Files in /public, served under the Vite base ("/" on medsensei.co,
// "/website-dev/" on a GitHub Pages preview of the repo).
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, "");
