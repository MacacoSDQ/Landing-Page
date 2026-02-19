
import { PortfolioData } from './types';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Marco Pichardo",
  role: "Estudiante de Mecatrónica & Campeón de Robótica",
  location: "República Dominicana",
  email: "mapipe897@gmail.com",
  phone: "8492092820",
  profileImage: "/assets/profile_cat.png",
  bio: "Estudiante apasionado por la mecatrónica y los videojuegos. Con experiencia competitiva en robótica a nivel internacional, enfocado en el diseño mecánico de precisión y estrategias competitivas. Graduado de T-eco y siempre buscando innovar en el área de automatización.",
  skills: [
    { name: "Diseño Mecánico", level: 95, category: 'Design' },
    { name: "Programación Robótica", level: 40, category: 'Backend' },
    { name: "Sistemas de Control", level: 70, category: 'Backend' },
    { name: "LEGO Mindstorms/SPIKE", level: 95, category: 'Others' },
    { name: "Arduino / C++", level: 60, category: 'Backend' },
    { name: "Electrónica Básica", level: 55, category: 'Others' },
    { name: "Estrategia Competitiva", level: 92, category: 'Others' },
    { name: "Modelado 3D", level: 75, category: 'Design' }
  ],
  projects: [
    {
      id: 1,
      title: "AutoScan",
      description: "Sistema avanzado de digitalización automatizada diseñado para optimizar procesos de escaneo y gestión de datos.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
      tags: ["Automatización", "Mechatronics", "Digitalización"],
      link: "#"
    },
    {
      id: 2,
      title: "WRO Sumo Champion Bot",
      description: "Robot de combate autónomo ganador del 1er lugar. Destaca por su chasis de alta resistencia y algoritmos de búsqueda agresiva.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop",
      tags: ["Robótica", "WRO", "Competitivo"],
      link: "#"
    },
    {
      id: 3,
      title: "FLL Mission Solver",
      description: "Ingeniería aplicada para resolver misiones complejas en la First Lego League, utilizando accesorios modulares.",
      image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?q=80&w=800&auto=format&fit=crop",
      tags: ["LEGO", "Engineering", "FLL"],
      link: "#"
    },
    {
      id: 4,
      title: "Proyecto T-eco",
      description: "Desarrollo tecnológico con enfoque en sostenibilidad y ecología, aplicando principios de mecatrónica.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop",
      tags: ["Sustentabilidad", "T-eco", "Mecatrónica"],
      link: "#"
    }
  ]
};
