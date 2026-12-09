import { useQuery } from "@tanstack/react-query";

import { type LearnCard, lessonService } from "@/services/lesson-service";

/** Quita la negrita de Markdown: el texto con fórmulas no la dibuja. */
function plain(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "$1");
}

/**
 * Si el temario aún no tiene tarjetas para la lección, cada párrafo de la teoría se vuelve una
 * tarjeta con el título de la lección.
 */
export function theoryCards(title: string, theory: string): LearnCard[] {
  return theory
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => plain(paragraph.trim()))
    .filter((paragraph) => paragraph.length > 0)
    .map((text) => ({
      title,
      text,
      formula: null,
      diagram: null,
      example: null,
    }));
}

/** La pantalla "Aprende" de una lección: lectura del temario, se guarda mientras dure la lección. */
export function useLessonLearn(lessonSlug: string, enabled = true) {
  const query = useQuery({
    queryKey: ["lesson-learn", lessonSlug],
    queryFn: () => lessonService.learn(lessonSlug),
    staleTime: Infinity,
    enabled,
  });
  const data = query.data;
  const cards = data ? (data.cards.length > 0 ? data.cards : theoryCards(data.title, data.theory)) : [];
  return { ...query, cards };
}
