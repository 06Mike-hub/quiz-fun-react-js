import questionBank from "./data/questions.json";

export const QUIZ_LENGTH = 5;
export const questions = questionBank;

// Tire `count` questions au hasard (mélange de Fisher-Yates sur une copie).
export function drawQuestions(source = questions, count = QUIZ_LENGTH, random = Math.random) {
  const shuffled = [...source];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const current = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = current;
  }

  return shuffled.slice(0, Math.min(count, source.length));
}

// answers[i] = indice de la réponse choisie à la question i (ou null).
export function calculateScore(answers, qs = questions) {
  return answers.reduce(
    (score, selected, index) =>
      selected === qs[index].correctIndex ? score + 1 : score,
    0,
  );
}
