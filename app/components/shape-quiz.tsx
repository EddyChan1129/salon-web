"use client";

import { useLanguage } from "./language";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { shapes } from "../salon";
import { FaceDrawing } from "./editorial";

const questions = [
  {
    title: "How long does your face look compared to its width?",
    answers: [
      ["About as long as it is wide", ["round", "square"]],
      ["A little longer than it is wide", ["oval", "heart", "diamond"]],
      ["Noticeably longer than it is wide", ["long"]],
    ],
  },
  {
    title: "Which part of your face looks widest?",
    answers: [
      ["Forehead", ["heart"]],
      ["Cheekbones", ["oval", "round", "diamond"]],
      ["The sides look similar in width", ["square", "long"]],
    ],
  },
  {
    title: "How would you describe your jawline?",
    answers: [
      ["Softly rounded", ["oval", "round", "long"]],
      ["Defined or angular", ["square"]],
      ["Tapered towards the chin", ["heart", "diamond"]],
    ],
  },
] satisfies { title: string; answers: [string, string[]][] }[];

export function ShapeQuiz() {
  const { t } = useLanguage();
  const [answers, setAnswers] = useState<number[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const prompt = useRef<HTMLLegendElement>(null);
  const result = useRef<HTMLParagraphElement>(null);
  const previousStep = useRef(0);
  const question = questions[answers.length];
  const outcome = shapes.map((shape) => ({
    ...shape,
    score: answers.filter((answer, index) => questions[index].answers[answer][1].includes(shape.id)).length,
  })).sort((a, b) => b.score - a.score);
  const matches = outcome.filter((shape) => shape.score === outcome[0].score);

  useEffect(() => {
    if (previousStep.current === answers.length) return;
    previousStep.current = answers.length;
    (prompt.current ?? result.current)?.focus();
  }, [answers.length]);

  return (
    <section className="quiz-section" id="quiz" aria-labelledby="quiz-title">
      <div className="quiz-layout">
        <div className="section-heading">
          <h2 id="quiz-title">{t("Find your face shape")}</h2>
          <p className="quiz-note">{t("Three questions · No photo needed")}</p>
          <p>{t("Pull your hair back and look in a mirror. Choose the closest answer for each feature.")}</p>
        </div>
        <div className="quiz-panel">
          {question ? (
            <form onSubmit={(event) => {
              event.preventDefault();
              if (choice === null) return;
              setAnswers([...answers, choice]);
              setChoice(null);
            }}>
              <p id="quiz-progress" className="fine-print">{t("Question {step} of {total}", { step: answers.length + 1, total: questions.length })}</p>
              <fieldset>
                <legend tabIndex={-1} ref={prompt} aria-describedby="quiz-progress">{t(question.title)}</legend>
                {question.answers.map(([label], index) => (
                  <label className="choice" key={label}>
                    <input name="shape-answer" type="radio" checked={choice === index} onChange={() => setChoice(index)} />
                    <span>{t(label)}</span>
                  </label>
                ))}
              </fieldset>
              <div className="form-actions">
                {answers.length > 0 && <button type="button" className="text-link" onClick={() => {
                  setChoice(answers[answers.length - 1]);
                  setAnswers(answers.slice(0, -1));
                }}>{t("Back")}</button>}
                <button type="submit" className="button button-dark" disabled={choice === null}>{t(answers.length === questions.length - 1 ? "See my result" : "Continue")}</button>
              </div>
            </form>
          ) : (
            <div>
              <p className="fine-print" tabIndex={-1} ref={result}>{t(matches.length === 1 ? "Your closest match" : "Your closest matches")}</p>
              <div className="quiz-matches">
                {matches.map((shape) => <Link href={`/discover/${shape.id}`} key={shape.id}><FaceDrawing shape={shape.id} /><span>{t("{shape} guide", { shape: t(shape.name) })}</span></Link>)}
              </div>
              <p>{t("Face shapes often overlap. Use these guides to explore the features you’d like to highlight.")}</p>
              <button type="button" className="text-link" onClick={() => setAnswers([])}>{t("Start again")}</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
