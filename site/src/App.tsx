import React, { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { ProgressProvider } from './components/ProgressContext';
import { CheatSheetsPage } from './pages/CheatSheetsPage';
import { HomePage } from './pages/HomePage';
import { ModulePage } from './pages/ModulePage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { RosettaPage } from './pages/RosettaPage';
import { TeacherPage } from './pages/TeacherPage';
import type { Route } from './types';

function parseHash(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash || hash === 'home') return { page: 'home' };
  if (hash.startsWith('module/')) return { page: 'module', moduleId: hash.slice('module/'.length) };
  if (hash.startsWith('playground')) {
    const tab = hash.split('/')[1] as 'sql' | 'react' | 'eventloop' | 'unions' | 'props' | undefined;
    return { page: 'playground', tab: tab ?? 'sql' };
  }
  if (hash === 'rosetta') return { page: 'rosetta' };
  if (hash === 'teacher') return { page: 'teacher' };
  if (hash === 'cheatsheets') return { page: 'cheatsheets' };
  return { page: 'home' };
}

function toHash(route: Route): string {
  switch (route.page) {
    case 'home':
      return '#/home';
    case 'module':
      return `#/module/${route.moduleId}`;
    case 'playground':
      return `#/playground/${route.tab ?? 'sql'}`;
    case 'rosetta':
      return '#/rosetta';
    case 'teacher':
      return '#/teacher';
    case 'cheatsheets':
      return '#/cheatsheets';
  }
}

const AppShell: React.FC = () => {
  const [route, setRoute] = useState<Route>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: Route) => {
    setRoute(next);
    window.location.hash = toHash(next);
  };

  return (
    <Layout route={route} onNavigate={navigate}>
      {route.page === 'home' && <HomePage onNavigate={navigate} />}
      {route.page === 'module' && <ModulePage moduleId={route.moduleId} onNavigate={navigate} />}
      {route.page === 'playground' && <PlaygroundPage initialTab={route.tab} />}
      {route.page === 'rosetta' && <RosettaPage />}
      {route.page === 'teacher' && <TeacherPage onNavigate={navigate} />}
      {route.page === 'cheatsheets' && <CheatSheetsPage />}
    </Layout>
  );
};

export default function App() {
  return (
    <ProgressProvider>
      <AppShell />
    </ProgressProvider>
  );
}
