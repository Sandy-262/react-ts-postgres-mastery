import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion } from '../types';
import { CodeBlock } from './CodeBlock';
import { useProgress } from './ProgressContext';
import { RichText } from './RichText';

interface QuizBlockProps {
  moduleId: string;
  questions: QuizQuestion[];
}

export const QuizBlock: React.FC<QuizBlockProps> = ({ moduleId, questions }) => {
  const { recordQuizScore, quizScores } = useProgress();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [moduleId]);

  if (!questions.length) return null;

  const score = questions.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0,
  );
  const allAnswered = questions.every((q) => answers[q.id] !== undefined);
  const best = quizScores[moduleId];

  const handleSubmit = () => {
    setSubmitted(true);
    recordQuizScore(moduleId, score, questions.length);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section className="quiz-card" id="checkpoint-quiz">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1.1rem' }}>
        <div>
          <span className="badge badge-success" style={{ marginBottom: '0.35rem' }}>
            <Award size={13} /> Mastery Checkpoint
          </span>
          <h3 style={{ margin: 0, fontSize: '1.22rem' }}>Test Your Understanding</h3>
        </div>
        {best && (
          <span className="badge badge-neutral">
            Best score: {best.score}/{best.total}
          </span>
        )}
      </div>

      {questions.map((q, idx) => {
        const picked = answers[q.id];
        return (
          <div
            key={q.id}
            style={{
              paddingTop: idx > 0 ? '1.15rem' : 0,
              marginTop: idx > 0 ? '1.15rem' : 0,
              borderTop: idx > 0 ? '1px solid var(--border-subtle)' : 'none',
            }}
          >
            <p style={{ fontWeight: 700, margin: '0 0 0.65rem', fontSize: '0.96rem' }}>
              {idx + 1}. <RichText text={q.question} />
            </p>
            {q.code && <CodeBlock code={q.code.snippet} lang={q.code.lang} />}
            <div style={{ marginTop: '0.6rem' }}>
              {q.options.map((opt, optIdx) => {
                const isSelected = picked === optIdx;
                const isCorrect = optIdx === q.correctIndex;
                let cls = 'quiz-option';
                if (submitted) {
                  if (isCorrect) cls += ' correct';
                  else if (isSelected) cls += ' wrong';
                } else if (isSelected) {
                  cls += ' selected';
                }
                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={submitted}
                    className={cls}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                  >
                    <span className="quiz-letter">{String.fromCharCode(65 + optIdx)}</span>
                    <span style={{ flex: 1 }}>{opt}</span>
                    {submitted && isCorrect && <CheckCircle2 size={18} style={{ color: 'var(--accent-success)' }} />}
                    {submitted && isSelected && !isCorrect && <XCircle size={18} style={{ color: 'var(--accent-danger)' }} />}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <div
                style={{
                  marginTop: '0.55rem',
                  padding: '0.7rem 0.9rem',
                  borderRadius: '10px',
                  fontSize: '0.86rem',
                  background: picked === q.correctIndex ? 'var(--accent-success-soft)' : 'var(--accent-warning-soft)',
                }}
              >
                <strong>{picked === q.correctIndex ? 'Spot on! ' : 'Not quite — '}</strong>
                <RichText text={q.explanation} />
              </div>
            )}
          </div>
        );
      })}

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginTop: '1.35rem' }}>
        {!submitted ? (
          <button type="button" className="btn btn-primary" disabled={!allAnswered} onClick={handleSubmit}>
            Check Answers ({Object.keys(answers).length}/{questions.length})
          </button>
        ) : (
          <>
            <span className={`badge ${score / questions.length >= 0.6 ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: '0.88rem', padding: '0.45rem 0.9rem' }}>
              Score: {score}/{questions.length} ({Math.round((score / questions.length) * 100)}%) — +{score * 25} XP
            </span>
            <button type="button" className="btn btn-sm" onClick={handleReset}>
              <RotateCcw size={14} /> Retake Quiz
            </button>
          </>
        )}
      </div>
    </section>
  );
};
