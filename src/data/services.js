import {
  Brain,
  HeartHandshake,
  BookOpenCheck,
  ClipboardCheck,
} from "@lucide/vue";

export const services = [
  {
    id: "psiquiatria",
    title: "Psiquiatría en Mar del Plata",
    description:
      "Evaluación, diagnóstico y seguimiento médico presencial con una mirada integral y personalizada.",
    icon: Brain,
  },
  {
    id: "psicologia",
    title: "Psicología en Mar del Plata",
    description:
      "Un espacio de escucha y acompañamiento para niños, adolescentes y adultos.",
    icon: HeartHandshake,
  },
  {
    id: "psicopedagogia",
    title: "Psicopedagogía",
    description:
      "Abordajes para acompañar los procesos de aprendizaje en cada etapa del desarrollo.",
    icon: BookOpenCheck,
  },
  {
    id: "evaluaciones",
    title: "Evaluaciones neurocognitivas",
    description:
      "Procesos de evaluación profesional orientados al diagnóstico del deterioro cognitivo.",
    icon: ClipboardCheck,
  },
];
