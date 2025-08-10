import type { StaticImageData } from "next/image";





export const HERO_CONTENT: string = `I'm a front-end developer focused on building responsive and functional user interfaces. I primarily work in the React ecosystem, using Next.js to create efficient and scalable applications. My toolkit includes TypeScript for writing clean, predictable code and Tailwind CSS for a utility-first styling approach that helps me build interfaces quickly. I'm also familiar with UI/UX principles and often work with Figma to understand and implement design specifications. For managing my projects, I use Git and GitHub for version control and collaboration.`;

// Interfaces for type safety
export interface Experience {
  year: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
}

export interface Project {
  title: string;
  image: string | StaticImageData;
  description: string;
  technologies: string[];
}

export interface ContactInfo {
  address: string;
  phoneNo: string;
  email: string;
}

export const EXPERIENCES: Experience[] = [
  {
    year: "2023 - Present",
    role: "Senior Full Stack Developer",
    company: "Google Inc.",
    description: `Led a team in developing and maintaining web applications using JavaScript, React.js, and Node.js. Implemented RESTful APIs and integrated with MongoDB databases. Collaborated with stakeholders to define project requirements and timelines.`,
    technologies: ["Javascript", "React.js", "Next.js", "mongoDB"],
  },
  {
    year: "2022 - 2023",
    role: "Frontend Developer",
    company: "Adobe",
    description: `Designed and developed user interfaces for web applications using Next.js and React. Worked closely with backend developers to integrate frontend components with Node.js APIs. Implemented responsive designs and optimized frontend performance.`,
    technologies: ["HTML", "CSS", "Vue.js", "mySQL"],
  },
  {
    year: "2021 - 2022",
    role: "Full Stack Developer",
    company: "Facebook",
    description: `Developed and maintained web applications using JavaScript, React.js, and Node.js. Designed and implemented RESTful APIs for data communication. Collaborated with cross-functional teams to deliver high-quality software products on schedule.`,
    technologies: ["Python", "Svelte", "Three.js", "Postgres"],
  },
  {
    year: "2020 - 2021",
    role: "Software Engineer",
    company: "Paypal",
    description: `Contributed to the development of web applications using JavaScript, React.js, and Node.js. Managed databases and implemented data storage solutions using MongoDB. Worked closely with product managers to prioritize features and enhancements.`,
    technologies: ["Ruby", "Rails", "PHP", "Sqlite"],
  },
];



export const CONTACT: ContactInfo = {
  address: " Joypurhat,Rajshahi Division,BANGLADESH",
  phoneNo: " ",
  email: "mohaimin.durjoy@gmail.com",
};
