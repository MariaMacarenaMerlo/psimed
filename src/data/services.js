import {
  Brain,
  HeartHandshake,
  BookOpenCheck,
  ClipboardCheck,
} from "@lucide/vue";

export const services = [
  {
    id: "psiquiatria",
    title: "Psiquiatría",
    description:
      "Evaluación, diagnóstico y seguimiento médico con una mirada integral y personalizada.",
    icon: Brain,
  },
  {
    id: "psicologia",
    title: "Psicología",
    description:
      "Un espacio de escucha y acompañamiento para atravesar procesos emocionales y vitales.",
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
