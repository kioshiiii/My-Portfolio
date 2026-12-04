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
  {
    group: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "JavaScript", icon: "js" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css3" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "PHP", icon: "php" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "C++", icon: "c++" },
    ],
  },
  {
    group: "Tools & Platforms",
    items: [
      { name: "Git", icon: "git" },
      { name: "VS Code", icon: "vscode" },
      { name: "Figma", icon: "figma" },
      { name: "XAMPP", fallbackIcon: "server" },
      { name: "Arduino IDE", fallbackIcon: "cpu" },
    ],
  },
];

export const TABS = [
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "achievements", label: "Achievements" },
  { id: "stack", label: "Tech Stack" },
];
