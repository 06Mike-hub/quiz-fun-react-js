import { useState } from "react";
import { calculateScore, drawQuestions } from "./quizLogic";

const LETTERS = ["A", "B", "C", "D"];

export default function App() {
  // Les 5 questions sont tirées une seule fois au lancement.
  const [quizQuestions] = useState(() => drawQuestions());
  const [current, setCurrent] = useState(0);
  // answers[i] : indice de la réponse choisie à la question i, ou null.
  const [answers, setAnswers] = useState(() => quizQuestions.map(() => null));
  const [done, setDone] = useState(false);

  const q = quizQuestions[current];
  const selected = answers[current];
  const isLast = current === quizQuestions.length - 1;
  const hasAnswer = selected !== null;
  const score = calculateScore(answers, quizQuestions);

  const select = (optionIndex) => {
    // Nouveau tableau : on ne modifie jamais directement le state.
    setAnswers((allAnswers) =>
      allAnswers.map((answer, index) => (index === current ? optionIndex : answer)),
    );
  };

  const restart = () => {
    setAnswers(quizQuestions.map(() => null));
    setCurrent(0);
    setDone(false);
  };

  return (
    <main className="min-h-screen bg-[var(--quiz-bg)] px-4 py-16 text-[var(--quiz-fg)]">
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--quiz-accent)]">
          Mini-projet · Quiz fun
        </p>

        {!done ? (
          <section className="mt-6">
            <div className="flex items-center justify-between gap-4 font-mono text-sm text-[var(--quiz-muted)]">
              <span className="shrink-0">
                Question {current + 1} / {quizQuestions.length}
              </span>
              <div className="flex gap-1.5">
                {quizQuestions.map((question, index) => (
                  <span
                    key={question.id}
                    className={`h-1.5 w-6 rounded-full sm:w-8 ${
                      index <= current ? "bg-[var(--quiz-accent)]" : "bg-white/15"
                    }`}
                  />
                ))}
              </div>
            </div>

            <h1 className="mt-6 text-3xl leading-tight font-semibold md:text-4xl">
              {q.question}
            </h1>

            <p className="mt-5 text-sm text-[var(--quiz-accent)]">
              Une seule bonne réponse
            </p>

            <div className="mt-6 grid gap-3">
              {q.options.map((option, index) => {
                const isSelected = selected === index;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => select(index)}
                    aria-pressed={isSelected}
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border px-5 py-4 text-left transition ${
                      isSelected
                        ? "border-[var(--quiz-accent)] bg-[oklch(0.82_0.17_190/0.15)]"
                        : "border-white/10 bg-white/5 hover:border-white/30"
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-md font-mono text-sm ${
                        isSelected
                          ? "bg-[var(--quiz-accent)] text-[var(--quiz-bg)]"
                          : "bg-white/10"
                      }`}
                    >
                      {LETTERS[index]}
                    </span>
                    <span className="min-w-0 font-mono">{option}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-10 flex justify-between gap-4">
              <button
                type="button"
                onClick={() => setCurrent((value) => value - 1)}
                disabled={current === 0}
                className="cursor-pointer rounded-lg border border-white/20 px-5 py-2.5 disabled:cursor-not-allowed disabled:opacity-30"
              >
                Précédent
              </button>

              {!isLast ? (
                <button
                  type="button"
                  onClick={() => setCurrent((value) => value + 1)}
                  disabled={!hasAnswer}
                  className="cursor-pointer rounded-lg bg-[var(--quiz-accent)] px-5 py-2.5 font-medium text-[var(--quiz-bg)] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Suivant
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setDone(true)}
                  disabled={!hasAnswer}
                  className="cursor-pointer rounded-lg bg-[var(--quiz-finish)] px-5 py-2.5 font-medium text-[var(--quiz-bg)] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Terminer le quiz
                </button>
              )}
            </div>
          </section>
        ) : (
          <section className="mt-10 text-center">
            <h1 className="text-3xl font-semibold">Quiz terminé !</h1>
            <p className="mt-8 font-mono text-7xl text-[var(--quiz-accent)]">
              {score}
              <span className="text-white/40"> / {quizQuestions.length}</span>
            </p>
            <p className="mt-4 text-[var(--quiz-muted)]">
              Vous avez obtenu {score} sur {quizQuestions.length} bonnes réponses.
            </p>
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={restart}
                className="cursor-pointer rounded-lg bg-[var(--quiz-accent)] px-6 py-3 font-medium text-[var(--quiz-bg)]"
              >
                Recommencer
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
