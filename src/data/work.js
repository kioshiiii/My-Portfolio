import floodwatchImage from "../assets/images/floodwatch.png";
import jarvisImage from "../assets/images/jarvis.jpg";
import macosPhotoboothImage from "../assets/images/macosphotobooth.jpg";
export const PROJECTS = [
  { title: "Floodwatch", description: "A web application for monitoring and predicting flood risks.", tags: ["React", "Arduino IDE", "MongoDB"], link: "https://floodwatch-sanroque.vercel.app", image: floodwatchImage, status: "live" },
  { title: "Jarvis", description: "A J.A.R.V.I.S.-inspired AI mobile assistant that helps manage daily tasks, reminders, and everyday activities with ease.", tags: ["ReactNative", "Expo", "Supabase"], link: "https://github.com/kioshiiii/jarvis-beta", image: jarvisImage, status: "archived" },
  { title: "MacOS-Photobooth", description: "macOS desktop recreation in React with a working Photo Booth camera, draggable and resizable windows, and a magnifying dock.", tags: ["React", "Tailwind CSS"], link: "https://github.com/kioshiiii/macos-photobooth-web", image: macosPhotoboothImage, status: "development" }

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
      { name: "ReactNative", icon: "reactnative" },      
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
      { name: "Supabase", icon: "supabase" },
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
