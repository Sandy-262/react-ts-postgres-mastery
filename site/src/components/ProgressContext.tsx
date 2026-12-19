import React, { createContext, useContext, useEffect, useState } from 'react';

interface ProgressState {
  completedModules: string[];
  quizScores: Record<string, { score: number; total: number }>;
  solvedSql: string[];
  theme: 'light' | 'dark';
}

interface ProgressContextValue extends ProgressState {
  xp: number;
  toggleModuleComplete: (moduleId: string, moduleXp?: number) => void;
  recordQuizScore: (moduleId: string, score: number, total: number) => void;
  markSqlSolved: (challengeId: string) => void;
  toggleTheme: () => void;
  resetProgress: () => void;
}

const STORAGE_KEY = 'stackbridge_progress_v1';

const defaultState: ProgressState = {
  completedModules: [],
  quizScores: {},
  solvedSql: [],
  theme: 'light',
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProgressState>;
        return {
          completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
          quizScores: parsed.quizScores ?? {},
          solvedSql: Array.isArray(parsed.solvedSql) ? parsed.solvedSql : [],
          theme: parsed.theme === 'dark' ? 'dark' : 'light',
        };
      }
    } catch {
      // ignore corrupted storage
    }
    return defaultState;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const xp =
    state.completedModules.length * 100 +
    Object.values(state.quizScores).reduce((sum, q) => sum + q.score * 25, 0) +
    state.solvedSql.length * 40;

  const toggleModuleComplete = (moduleId: string) => {
    setState((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      return {
        ...prev,
        completedModules: exists
          ? prev.completedModules.filter((id) => id !== moduleId)
          : [...prev.completedModules, moduleId],
      };
    });
  };

  const recordQuizScore = (moduleId: string, score: number, total: number) => {
    setState((prev) => {
      const prevBest = prev.quizScores[moduleId]?.score ?? -1;
      const nextScore = score >= prevBest ? { score, total } : prev.quizScores[moduleId];
      const shouldComplete = score / Math.max(total, 1) >= 0.6 && !prev.completedModules.includes(moduleId);
      return {
        ...prev,
        quizScores: { ...prev.quizScores, [moduleId]: nextScore },
        completedModules: shouldComplete ? [...prev.completedModules, moduleId] : prev.completedModules,
      };
    });
  };

  const markSqlSolved = (challengeId: string) => {
    setState((prev) =>
      prev.solvedSql.includes(challengeId)
        ? prev
        : { ...prev, solvedSql: [...prev.solvedSql, challengeId] },
    );
  };

  const toggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const resetProgress = () => {
    setState((prev) => ({ ...defaultState, theme: prev.theme }));
  };

  return (
    <ProgressContext.Provider
      value={{
        ...state,
        xp,
        toggleModuleComplete,
        recordQuizScore,
        markSqlSolved,
        toggleTheme,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
