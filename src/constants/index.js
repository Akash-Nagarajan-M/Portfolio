import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  angular,
  nodejs,
  mongodb,
  git,
  python,
  cplus,
  java,
  sql,
  flutter,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  goveggies,
  voicebasedmail,
  photoeditor,
  ccpc,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  { id: "experience", title: "Experience" },
  { id: "credentials", title: "Credentials" },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];



const technologies = [
  {
    name: "c++",
    icon : cplus,
  },
  {
    name: "python",
    icon : python
  },
 
  {
    name: "Java",
    icon : java
  },
  {
    name: "Angular JS",
    icon: angular,
  },
  {
    name: "Sql",
    icon: sql,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name : "Flutter",
    icon : flutter,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  
 
 
];





const projects = [
  {
    name: "Veggies Seller",
    description:
      "A Web platform developed using the MEAN stack that enables users to buy fresh fruits and vegetables.",
    tags: [
      {
        name: "angular",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
      {
        name: "express",
        color:"red-text-gradient"
      }
    ],
    image: goveggies,
    source_code_link: "https://github.com/Akash-Nagarajan-M/Veggies-NM",
  },
  {
    name: "Voice based Mail",
    description:
    "A voice-based mail platform enabling hands-free email management through voice commands.",
    tags: [
      {
        name: "django",
        color: "blue-text-gradient",
      },
      {
        name: "smtp",
        color: "green-text-gradient",
      },
      {
        name: "gTTS",
        color: "pink-text-gradient",
      },
    ],
    image: voicebasedmail,
    source_code_link: "https://github.com/Akash-Nagarajan-M/Voice-Based-Mail",
  },
  {
    name: "Pixel Perfection",
    description:
      "Pixel Perfection is a Flask-based photo editor integrated with IBM Watson Assistant for intelligent image enhancement and editing.",
    tags: [
      {
        name: "flask",
        color: "blue-text-gradient",
      },
      {
        name: "html,css,js",
        color: "green-text-gradient",
      },
      {
        name: "watson assistant",
        color: "pink-text-gradient",
      },
    ],
    image: photoeditor,
    source_code_link: "https://github.com/Akash-Nagarajan-M/Pixel-Perfection",
  },
  {
    name: "Cloud Counselage App",
    description:
      "A flutter app created based on the works of cloud counselage company.Firebase is used for backend connectivity",
    tags: [
      {
        name: "flutter",
        color: "blue-text-gradient",
      },
      {
        name: "firebase",
        color: "green-text-gradient",
      },
    ],
    image: ccpc,
    source_code_link: "https://github.com/adithya-subramani/HACKATHON-2022-KAPA-ADITHYA-SUBRAMANI-R",
  }
];

export { technologies,projects };
