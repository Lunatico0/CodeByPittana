// La descripción de cada certificado vive en messages/{es,en}.json (certificates.items.<id>.description).
// El título es fijo si es el nombre del curso en inglés o una sigla; si falta, se lee de messages (certificates.items.<id>.title).
export interface CertificateData {
  id: string;
  title?: string;
  date: string;
  image: string;
  link: string;
  skills?: string[];
}

export const certificateData: CertificateData[] = [
  {
    id: "desarrollo-web",
    date: '10/2023 - 01/2024',
    image: '/images/certificates/Web-Developer.png',
    skills: ["HTML5", "CSS3", "Bootstrap"],
    link: "https://pub.coderhouse.com/legacy-certificates/65d5b965172c3de22655615f?lang=en",
  },
  {
    id: "javascript",
    title: "JavaScript",
    date: '02/2024 - 04/2024',
    image: '/images/certificates/javaScript.png',
    skills: ["JavaScript", "Firebase", "Tailwind", "SASS"],
    link: "https://pub.coderhouse.com/legacy-certificates/6639eb60331fcf752d412315?lang=es",
  },
  {
    id: "react",
    title: "React.js",
    date: '04/2024 - 06/2024',
    image: '/images/certificates/React-top10ingles.png',
    skills: ["React", "JSX", "Tailwind", "Firebase"],
    link: "https://pub.coderhouse.com/legacy-certificates/66963457b3de310f43b2541a?lang=es",
  },
  {
    id: "frontend",
    title: "Frontend (React)",
    date: '06/2024',
    image: '/images/certificates/FrontEnd-React.png',
    skills: ["React", "TailwindCSS", "Firebase", "Git", "Vite"],
    link: "https://pub.coderhouse.com/legacy-certificates/66963457b3de310f43b2541a?lang=es",
  },
  {
    id: "backend1",
    title: "Backend I",
    date: '06/2024 - 08/2024',
    image: '/images/certificates/Backend-1.png',
    skills: ["Node.js", "Express", "Socket.io"],
    link: "https://pub.coderhouse.com/legacy-certificates/66ccfbc4bf0d4b76e623231d?lang=es",
  },
  {
    id: "backend2",
    title: "Backend II",
    date: '08/2024 - 10/2024',
    image: '/images/certificates/Backend-2top.png',
    skills: ["JWT", "MongoDB", "Handlebars"],
    link: "https://pub.coderhouse.com/legacy-certificates/673179de9853557fa51a4f2a?lang=es",
  },
  {
    id: "backend3",
    title: "Backend III",
    date: '10/2024 - 01/2025',
    image: '/images/certificates/Backend-3.png',
    skills: ["Docker", "Nest.js", "MongoDB"],
    link: "https://pub.coderhouse.com/legacy-certificates/67834aa43a9c47bbd7ed6e25?lang=es",
  },
  {
    id: "fullstack",
    title: "FullStack (frontend + backend)",
    date: '01/2025',
    image: '/images/certificates/Titulo-Carrera-FullStack.png',
    skills: ["React", "Node.js", "Docker", "Nest.js", "MongoDB"],
    link: "https://pub.coderhouse.com/legacy-certificates/6785891c10ebc8636ba2449f?lang=es",
  },
];
