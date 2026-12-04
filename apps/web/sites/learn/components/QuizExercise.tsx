"use client";

import { useState, useTransition, type ReactNode } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

type Question = {
  id: string;
  text: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
};

export function QuizExercise({
  title = "Quiz",
  questions = [
    {
      id: "q1",
      text: "What is the primary purpose of pandas in Python?",
      options: [
        { id: "o1", text: "Web Development" },
        { id: "o2", text: "Data Manipulation and Analysis" },
        { id: "o3", text: "Game Development" },
        { id: "o4", text: "Machine Learning Model Training" },
      ],
      correctOptionId: "o2",
    },
    {
      id: "q2",
      text: "Which of the following is immutable in Python?",
      options: [
        { id: "o1", text: "List" },
        { id: "o2", text: "Dictionary" },
        { id: "o3", text: "Set" },
        { id: "o4", text: "Tuple" },
      ],
      correctOptionId: "o4",
    },
  ],
  onSubmit,
}: {
  title?: string;
  questions?: Question[];
  onSubmit?: (selectedAnswerIds: string[]) => Promise<void>;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isPending, startTransition] = useTransition();

  const handleSelect = (questionId: string, optionId: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleSubmit = () => {
    let currentScore = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctOptionId) {
        currentScore++;
      }
    });
    setScore(currentScore);
    setIsSubmitted(true);

    if (onSubmit) {
      startTransition(async () => {
        await onSubmit(Object.values(answers));
      });
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setIsSubmitted(false);
    setScore(0);
  };

  return (
    <div className="bg-learn-panel border border-learn-border rounded-2xl p-8 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-learn-border">
        <div>
          <h2 className="text-2xl font-bold text-learn-text">{title}</h2>
          <p className="text-learn-muted mt-1">
            {questions.length} questions to test your knowledge.
          </p>
        </div>
        {isSubmitted && (
          <div
            className={`px-6 py-2 rounded-full font-bold text-lg ${
              score === questions.length
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                : score > 0
                  ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                  : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
            }`}
          >
            Score: {score} / {questions.length}
          </div>
        )}
      </div>

      {/* Questions */}
      <div className="space-y-10">
        {questions.map((q, idx) => (
          <div key={q.id}>
            <h3 className="text-lg font-semibold text-learn-text mb-4">
              <span className="text-learn-muted mr-2">{idx + 1}.</span> {q.text}
            </h3>

            <div className="space-y-3">
              {q.options.map((opt) => {
                const isSelected = answers[q.id] === opt.id;
                const isCorrect = opt.id === q.correctOptionId;

                // Determine styling based on state
                let cardClass =
                  "learn-action border-learn-border hover:border-learn-accent hover:bg-learn-hover cursor-pointer";
                let icon: ReactNode = null;

                if (isSelected) {
                  cardClass =
                    "learn-action border-learn-accent bg-learn-hover cursor-pointer";
                }

                if (isSubmitted) {
                  cardClass = "border-learn-border opacity-50 cursor-default"; // Default disabled

                  if (isSelected && !isCorrect) {
                    cardClass =
                      "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 cursor-default";
                    icon = <XCircle className="w-5 h-5 text-red-500" />;
                  } else if (isCorrect) {
                    cardClass =
                      "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 font-medium cursor-default ring-1 ring-emerald-500";
                    icon = (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    );
                  }
                }

                return (
                  <div
                    key={opt.id}
                    onClick={() => handleSelect(q.id, opt.id)}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 ${cardClass}`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          isSelected && !isSubmitted
                            ? "border-learn-accent"
                            : isSubmitted && isCorrect
                              ? "border-emerald-500"
                              : isSubmitted && isSelected && !isCorrect
                                ? "border-red-500"
                                : "border-learn-border"
                        }`}
                      >
                        {isSelected && !isSubmitted && (
                          <div className="w-2.5 h-2.5 rounded-full bg-learn-accent" />
                        )}
                        {isSubmitted && isCorrect && (
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                        )}
                        {isSubmitted && isSelected && !isCorrect && (
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                        )}
                      </div>
                      <span
                        className={`text-learn-text ${isSubmitted && (isCorrect || (isSelected && !isCorrect)) ? "font-medium" : ""}`}
                      >
                        {opt.text}
                      </span>
                    </div>
                    {icon}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="mt-10 pt-6 border-t border-learn-border flex justify-end">
        {!isSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={
              Object.keys(answers).length !== questions.length || isPending
            }
            className="learn-action learn-primary disabled:opacity-50 disabled:cursor-not-allowed font-medium px-8 py-3 rounded-full transition-colors shadow-md"
          >
            {isPending ? "Saving..." : "Submit Answers"}
          </button>
        ) : (
          <button
            onClick={handleRetry}
            className="learn-action bg-learn-raised hover:bg-learn-hover text-learn-text font-medium px-8 py-3 rounded-full transition-colors"
          >
            Retry Quiz
          </button>
        )}
      </div>
    </div>
  );
}
