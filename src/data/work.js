import floodwatchImage from "../assets/images/floodwatch.png";


export const PROJECTS = [
  { title: "Floodwatch", description: "A web application for monitoring and predicting flood risks.", tags: ["React", "Arduino IDE", "MongoDB"], link: "https://floodwatch-sanroque.vercel.app", image: floodwatchImage }
];

export const CERTIFICATES = [
  // { title: "Certificate One", description: "Issued by Organisation, 2025.", tags: ["Frontend"], link: "#", image: "/certificates/one.png" }
];

export const ACHIEVEMENTS = [
  // { title: "Award or Recognition", description: "What it was for and where you received it.", tags: ["2025"], link: "#", image: "/achievements/one.png" },
];

export const TECH_STACK = [
  { group: "Frontend", items: ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS"] },
  { group: "Backend", items: ["Node.js", "PHP", "MongoDB", "C++"] },
  { group: "Tools & Platforms", items: ["Git", "VS Code", "Figma", "XAMPP", "Arduino IDE"] },
];

export const TABS = [
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "achievements", label: "Achievements" },
  { id: "stack", label: "Tech Stack" },
];
