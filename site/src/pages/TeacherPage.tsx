import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Coffee, GraduationCap, MessageSquare } from 'lucide-react';
import { TRACK_META } from '../data/modules';
import { INTERVIEW_QAS, SESSION_PLANS } from '../data/teacherGuide';
import { RichText } from '../components/RichText';
import type { Route } from '../types';

export const TeacherPage: React.FC<{ onNavigate: (route: Route) => void }> = ({ onNavigate }) => {
  const [tab, setTab] = useState<'sessions' | 'interviews'>('sessions');
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [openQa, setOpenQa] = useState<Record<string, boolean>>({ qa1: true, qa6: true, qa11: true });

  const filteredQas = INTERVIEW_QAS.filter((q) => topicFilter === 'All' || q.topic === topicFilter);

  return (
    <div className="content-container" style={{ maxWidth: 1080 }}>
      <span className="badge badge-fullstack" style={{ marginBottom: '0.45rem' }}>
        <GraduationCap size={12} /> Award-Winning Instructor Toolkit
      </span>
      <h1 style={{ margin: '0 0 0.4rem', fontSize: '2.1rem', letterSpacing: '-0.03em' }}>
        Workshop Plan &amp; Interview Prep
      </h1>
      <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)' }}>
        Ready-to-deliver 6-week (12-session) teaching scripts complete with minute-by-minute pacing, hook analogies, common student questions, and 16 high-signal interview answers.
      </p>

      <div className="tab-bar">
        <button type="button" className={`tab-btn ${tab === 'sessions' ? 'active' : ''}`} onClick={() => setTab('sessions')}>
          <GraduationCap size={15} /> 12-Session Workshop Plan (6 Weeks)
        </button>
        <button type="button" className={`tab-btn ${tab === 'interviews' ? 'active' : ''}`} onClick={() => setTab('interviews')}>
          <MessageSquare size={15} /> Interview Prep Q&amp;A ({INTERVIEW_QAS.length})
        </button>
      </div>

      {tab === 'sessions' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {SESSION_PLANS.map((sp) => {
            const meta = TRACK_META[sp.track];
            return (
              <div key={sp.session} className="card">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.65rem' }}>
                  <div>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                      <span className={`badge ${meta.badgeClass}`}>Week {sp.week} · Session {sp.session}</span>
                      <span className="badge badge-neutral">{sp.duration}</span>
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{sp.title}</h3>
                  </div>
                  {sp.moduleId && (
                    <button type="button" className="btn btn-sm" onClick={() => onNavigate({ page: 'module', moduleId: sp.moduleId! })}>
                      Open Lesson <ArrowRight size={13} />
                    </button>
                  )}
                </div>

                <div style={{ padding: '0.6rem 0.85rem', borderRadius: '9px', background: 'var(--accent-react-soft)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                  <strong>Opening Hook Analogy:</strong> {sp.hookAnalogy}
                </div>

                <div className="table-wrap" style={{ margin: '0.5rem 0 0.75rem' }}>
                  <table>
                    <thead>
                      <tr>
                        <th style={{ width: 110 }}>Block</th>
                        <th style={{ width: 220 }}>Activity</th>
                        <th>Instructor Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sp.timeline.map((t, i) => (
                        <tr key={i}>
                          <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700 }}>{t.time}</td>
                          <td style={{ fontWeight: 600 }}>{t.activity}</td>
                          <td style={{ color: 'var(--text-secondary)', fontSize: '0.83rem' }}>{t.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.83rem' }}>
                  <div style={{ flex: '1 1 280px', padding: '0.6rem 0.8rem', borderRadius: 8, background: 'var(--bg-subtle)' }}>
                    <strong>Likely Student Q:</strong> “{sp.commonQuestions[0].q}”<br />
                    <span style={{ color: 'var(--text-secondary)' }}>{sp.commonQuestions[0].a}</span>
                  </div>
                  <div style={{ flex: '1 1 240px', padding: '0.6rem 0.8rem', borderRadius: 8, background: 'var(--accent-success-soft)' }}>
                    <strong>Homework:</strong> {sp.homework}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {['All', 'TypeScript', 'React', 'PostgreSQL', 'Full-Stack'].map((t) => (
              <button key={t} type="button" className={`btn btn-sm ${topicFilter === t ? 'btn-primary' : ''}`} onClick={() => setTopicFilter(t)}>
                {t}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {filteredQas.map((qa) => {
              const isOpen = !!openQa[qa.id];
              return (
                <div key={qa.id} className="card" style={{ padding: '1rem 1.2rem' }}>
                  <button
                    type="button"
                    onClick={() => setOpenQa((prev) => ({ ...prev, [qa.id]: !prev[qa.id] }))}
                    style={{
                      width: '100%',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      textAlign: 'left',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '0.3rem' }}>
                        <span className="badge badge-ts">{qa.topic}</span>
                        <span className={`badge ${qa.level === 'Beginner' ? 'badge-success' : qa.level === 'Intermediate' ? 'badge-warning' : 'badge-pg'}`}>{qa.level}</span>
                      </div>
                      <strong style={{ fontSize: '0.97rem' }}><RichText text={qa.question} /></strong>
                    </div>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && (
                    <div style={{ marginTop: '0.8rem', paddingTop: '0.8rem', borderTop: '1px solid var(--border-subtle)' }}>
                      <p style={{ margin: '0 0 0.55rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}><RichText text={qa.answer} /></p>
                      <div style={{ fontSize: '0.81rem', color: 'var(--accent-java)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 5 }}>
                        <Coffee size={13} /> Java Bridge: <RichText text={qa.javaBridge} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
