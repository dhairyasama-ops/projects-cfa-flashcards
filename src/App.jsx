import { useState, useMemo, useCallback } from 'react';
import flashcardsRaw from './flashcards';

/* ─── Fisher-Yates shuffle ─────────────────────────── */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ─── Constants ────────────────────────────────────── */
const SUBJECTS = [
  'All Subjects',
  'Ethics',
  'Quantitative Methods',
  'Economics',
  'Financial Statement Analysis',
  'Corporate Issuers',
  'Equity Investments',
  'Fixed Income',
  'Derivatives',
  'Alternative Investments',
  'Portfolio Management',
];

const FORMULA_TABS = [
  { label: 'All',             subject: null                        },
  { label: 'Ethics',          subject: 'Ethics'                    },
  { label: 'Quant Methods',   subject: 'Quantitative Methods'      },
  { label: 'Economics',       subject: 'Economics'                 },
  { label: 'FSA',             subject: 'Financial Statement Analysis' },
  { label: 'Corporate',       subject: 'Corporate Issuers'         },
  { label: 'Equity',          subject: 'Equity Investments'        },
  { label: 'Fixed Income',    subject: 'Fixed Income'              },
  { label: 'Derivatives',     subject: 'Derivatives'               },
  { label: 'Alt Investments', subject: 'Alternative Investments'   },
  { label: 'Portfolio Mgmt',  subject: 'Portfolio Management'      },
];

/* ─── Icons ────────────────────────────────────────── */
function BookIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

/* ════════════════════════════════════════════════════
   FORMULA MODAL
════════════════════════════════════════════════════ */
function FormulaModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('All');

  /* Deduplicated formula cards */
  const allFormulas = useMemo(() => {
    const seen = new Set();
    return flashcardsRaw.filter((c) => {
      if (!c.formula) return false;
      const key = c.formula.trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, []);

  const totalCount = allFormulas.length;

  /* Active tab object */
  const activeTabObj = FORMULA_TABS.find((t) => t.label === activeTab);

  /* Filtered list */
  const filtered = useMemo(() => {
    if (!activeTabObj?.subject) return allFormulas;
    return allFormulas.filter((c) => c.subject === activeTabObj.subject);
  }, [allFormulas, activeTabObj]);

  /* Grouped by subject (used only in "All" view) */
  const grouped = useMemo(() => {
    if (activeTabObj?.subject) {
      return { [activeTabObj.subject]: filtered };
    }
    const map = {};
    filtered.forEach((c) => {
      if (!map[c.subject]) map[c.subject] = [];
      map[c.subject].push(c);
    });
    return map;
  }, [filtered, activeTabObj]);

  const showHeaders = !activeTabObj?.subject;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* ── Header ── */}
        <div className="modal-header">
          <div>
            <p className="modal-title">CFA Level 1 — Formula Reference</p>
            <p className="modal-subtitle">Organized by subject · {totalCount} formulas</p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>

        {/* ── Subject Tabs ── */}
        <div className="modal-tabs" role="tablist">
          {FORMULA_TABS.map((tab) => (
            <button
              key={tab.label}
              role="tab"
              aria-selected={activeTab === tab.label}
              className={`modal-tab${activeTab === tab.label ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.label)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Scrollable Formula List ── */}
        <div className="modal-content">
          {Object.entries(grouped).map(([subject, cards], groupIdx) => (
            <div key={subject}>
              {showHeaders && (
                <div
                  className="formula-group-header"
                  style={groupIdx === 0 ? { marginTop: 0 } : undefined}
                >
                  <span className="formula-group-title">{subject}</span>
                  <span className="formula-group-count">{cards.length}</span>
                  <span className="formula-group-line" aria-hidden="true" />
                </div>
              )}

              {cards.map((c) => (
                <div key={c.id} className="formula-card">
                  <div>
                    <p className="formula-card-name">{c.question}</p>
                    <p className="formula-card-topic">{c.topic}</p>
                  </div>
                  <div className="formula-notation">{c.formula}</div>
                  {c.answer && (
                    <div className="formula-description">
                      {c.answer.split('.')[0]}.
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   SIDEBAR
════════════════════════════════════════════════════ */
function Sidebar({ selectedSubject, onSubjectChange, onFormulaSheet }) {
  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <p className="sidebar-title">CFA L1 Edge</p>
        <p className="sidebar-tagline">Master every formula.</p>
      </div>

      <div className="sidebar-divider" aria-hidden="true" />

      {/* Formula Sheet — above subjects */}
      <div className="sidebar-formula-section">
        <p className="sidebar-formula-label">Formula Reference</p>
        <button className="formula-sheet-btn" onClick={onFormulaSheet}>
          <BookIcon />
          Open Formula Sheet
        </button>
      </div>

      <div className="sidebar-divider" aria-hidden="true" />

      {/* Subjects */}
      <p className="sidebar-section-label">Subjects</p>
      <nav className="sidebar-nav" aria-label="Subject filter">
        {SUBJECTS.map((subj) => (
          <button
            key={subj}
            className={`sidebar-btn${selectedSubject === subj ? ' active' : ''}`}
            onClick={() => onSubjectChange(subj)}
            aria-current={selectedSubject === subj ? 'page' : undefined}
          >
            {subj}
          </button>
        ))}
      </nav>
    </aside>
  );
}

/* ════════════════════════════════════════════════════
   STATS BAR
════════════════════════════════════════════════════ */
function StatsBar({ correct, incorrect, flagged, remaining }) {
  return (
    <div className="stats-bar" role="status" aria-live="polite">
      <div className="stat-item">
        <span className="stat-label">Correct</span>
        <span className="stat-value correct">{correct}</span>
      </div>
      <div className="stat-divider" aria-hidden="true" />
      <div className="stat-item">
        <span className="stat-label">Incorrect</span>
        <span className="stat-value wrong">{incorrect}</span>
      </div>
      <div className="stat-divider" aria-hidden="true" />
      <div className="stat-item">
        <span className="stat-label">Flagged</span>
        <span className="stat-value flag">{flagged}</span>
      </div>
      <div className="stat-divider" aria-hidden="true" />
      <div className="stat-item">
        <span className="stat-label">Remaining</span>
        <span className="stat-value gold">{remaining}</span>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   FLASHCARD (3-D Flip)
════════════════════════════════════════════════════ */
function Flashcard({ card, isFlipped, onFlip }) {
  return (
    <div
      className="card-wrapper"
      onClick={onFlip}
      role="button"
      tabIndex={0}
      aria-label={isFlipped ? 'Click to see question' : 'Click to reveal answer'}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onFlip();
        }
      }}
    >
      <div className={`card-inner${isFlipped ? ' flipped' : ''}`}>
        {/* ── Front ── */}
        <div className="card-face card-front">
          <div className="card-top-row">
            <span className="card-topic-label">{card.topic}</span>
            <span className="card-subject-pill">{card.subject}</span>
          </div>
          <div className="card-center">
            <p className="card-question">{card.question}</p>
          </div>
          <p className="card-hint">Click to reveal</p>
        </div>

        {/* ── Back ── */}
        <div className="card-face card-back">
          <p className="card-answer">{card.answer}</p>
          {card.formula && (
            <div className="card-formula-block">{card.formula}</div>
          )}
          {card.example && (
            <div className="card-example-block">
              <p className="card-example-label">Example</p>
              <p className="card-example-text">{card.example}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   ACTION BUTTONS
════════════════════════════════════════════════════ */
function ActionButtons({ onCorrect, onIncorrect, onFlag, onNext, isFlagged }) {
  return (
    <div className="action-row">
      <button className="action-btn btn-correct" onClick={onCorrect}>
        ✓ Correct
      </button>
      <button className="action-btn btn-wrong" onClick={onIncorrect}>
        ✗ Incorrect
      </button>
      <button
        className={`action-btn btn-flag${isFlagged ? ' is-flagged' : ''}`}
        onClick={onFlag}
      >
        🚩 {isFlagged ? 'Flagged' : 'Flag'}
      </button>
      <button className="action-btn btn-next" onClick={onNext}>
        → Next
      </button>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   PROGRESS BAR
════════════════════════════════════════════════════ */
function ProgressBar({ current, total }) {
  const pct = total === 0 ? 0 : Math.min((current / total) * 100, 100);
  return (
    <div className="progress-wrapper">
      <div className="progress-track">
        {/* CSS custom property drives width — the only dynamic value */}
        <div className="progress-fill" style={{ '--progress-width': `${pct}%` }} />
      </div>
      <p className="progress-label">
        Card {Math.min(current + 1, total)} of {total}
      </p>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   COMPLETION SCREEN
════════════════════════════════════════════════════ */
function CompletionScreen({ stats, onRestart }) {
  return (
    <div className="completion-wrap">
      <div className="completion-card">
        <div className="completion-check" aria-hidden="true">✓</div>
        <p className="completion-title">Session Complete</p>
        <p className="completion-accuracy">{stats.accuracy}%</p>
        <p className="completion-sub">accuracy</p>
        <div className="completion-pills">
          <span className="completion-pill correct">✓ Correct {stats.correct}</span>
          <span className="completion-pill wrong">✗ Incorrect {stats.incorrect}</span>
          <span className="completion-pill flag">🚩 Flagged {stats.flagged}</span>
        </div>
        <button className="completion-restart-btn" onClick={onRestart}>
          ↺ Restart This Subject
        </button>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   RIGHT PANEL
════════════════════════════════════════════════════ */
function RightPanel({ stats, flaggedCards, onFlaggedCardClick, onReset }) {
  const ROWS = [
    { label: 'Correct',   value: stats.correct,   cls: 'correct' },
    { label: 'Incorrect', value: stats.incorrect, cls: 'wrong'   },
    { label: 'Flagged',   value: stats.flagged,   cls: 'flag'    },
  ];

  return (
    <aside className="right-panel">
      <p className="panel-section-label">Session</p>

      {/* Accuracy */}
      <div className="panel-accuracy">
        <p className="panel-accuracy-number">{stats.accuracy}%</p>
        <p className="panel-accuracy-sub">accuracy</p>
      </div>

      <div className="panel-divider" aria-hidden="true" />

      {/* Stat rows */}
      {ROWS.map((row) => (
        <div key={row.label} className="panel-stat-row">
          <span className="panel-stat-label">{row.label}</span>
          <span className={`panel-stat-value ${row.cls}`}>{row.value}</span>
        </div>
      ))}

      {/* Flagged cards */}
      <div className="panel-flagged-section">
        <p className="panel-flagged-label">Flagged Cards</p>
        <div className="panel-flagged-list">
          {flaggedCards.length === 0 ? (
            <p className="panel-empty">None yet</p>
          ) : (
            flaggedCards.map((c) => (
              <button
                key={c.id}
                className="panel-flagged-item"
                onClick={() => onFlaggedCardClick(c.id)}
                title={c.question}
              >
                <span className="panel-flagged-dot" aria-hidden="true" />
                <span className="panel-flagged-text">{c.question}</span>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Reset */}
      <div className="panel-reset-section">
        <button className="panel-reset-btn" onClick={onReset}>
          ↺ Reset Session
        </button>
      </div>
    </aside>
  );
}

/* ════════════════════════════════════════════════════
   ROOT APP
════════════════════════════════════════════════════ */
export default function App() {
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');
  const [currentIndex,    setCurrentIndex]    = useState(0);
  const [isFlipped,       setIsFlipped]       = useState(false);
  const [sessionData,     setSessionData]     = useState({});
  const [showModal,       setShowModal]       = useState(false);
  const [shuffleKey,      setShuffleKey]      = useState(0);

  /* Filtered + shuffled deck */
  const filteredCards = useMemo(() => {
    const base =
      selectedSubject === 'All Subjects'
        ? flashcardsRaw
        : flashcardsRaw.filter((c) => c.subject === selectedSubject);
    return shuffle(base);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSubject, shuffleKey]);

  const totalCards  = filteredCards.length;
  const currentCard = filteredCards[currentIndex] ?? null;
  const isComplete  = currentIndex >= totalCards;

  /* Session stats */
  const stats = useMemo(() => {
    let correct = 0, incorrect = 0, flagged = 0;
    filteredCards.forEach((c) => {
      const d = sessionData[c.id];
      if (!d) return;
      if (d.status === 'correct')   correct++;
      if (d.status === 'incorrect') incorrect++;
      if (d.flagged) flagged++;
    });
    const seen      = correct + incorrect;
    const accuracy  = seen === 0 ? 0 : Math.round((correct / seen) * 100);
    const remaining = Math.max(totalCards - currentIndex, 0);
    return { correct, incorrect, flagged, accuracy, remaining };
  }, [sessionData, filteredCards, currentIndex, totalCards]);

  /* Flagged list */
  const flaggedCards = useMemo(
    () => filteredCards.filter((c) => sessionData[c.id]?.flagged),
    [filteredCards, sessionData],
  );

  /* ── Helpers ── */
  const advanceCard = useCallback(() => {
    setIsFlipped(false);
    setCurrentIndex((i) => Math.min(i + 1, totalCards));
  }, [totalCards]);

  const setCardData = useCallback((id, patch) => {
    setSessionData((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? { status: null, flagged: false }), ...patch },
    }));
  }, []);

  /* ── Handlers ── */
  const handleSubjectChange = useCallback((subj) => {
    setSelectedSubject(subj);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, []);

  const handleCorrect = useCallback(() => {
    if (!currentCard) return;
    setCardData(currentCard.id, { status: 'correct' });
    advanceCard();
  }, [currentCard, setCardData, advanceCard]);

  const handleIncorrect = useCallback(() => {
    if (!currentCard) return;
    setCardData(currentCard.id, { status: 'incorrect' });
    advanceCard();
  }, [currentCard, setCardData, advanceCard]);

  const handleFlag = useCallback(() => {
    if (!currentCard) return;
    const curr = sessionData[currentCard.id] ?? { status: null, flagged: false };
    setCardData(currentCard.id, { flagged: !curr.flagged });
  }, [currentCard, sessionData, setCardData]);

  const handleNext = useCallback(() => { advanceCard(); }, [advanceCard]);

  const handleFlaggedCardClick = useCallback((id) => {
    const idx = filteredCards.findIndex((c) => c.id === id);
    if (idx !== -1) { setCurrentIndex(idx); setIsFlipped(false); }
  }, [filteredCards]);

  const handleRestart = useCallback(() => {
    setSessionData((prev) => {
      const next = {};
      Object.entries(prev).forEach(([id, d]) => {
        next[id] = { status: null, flagged: d.flagged };
      });
      return next;
    });
    setCurrentIndex(0);
    setIsFlipped(false);
    setShuffleKey((k) => k + 1);
  }, []);

  const handleReset = useCallback(() => {
    setSessionData({});
    setCurrentIndex(0);
    setIsFlipped(false);
    setShuffleKey((k) => k + 1);
  }, []);

  const isFlagged = currentCard
    ? (sessionData[currentCard.id]?.flagged ?? false)
    : false;

  return (
    <div className="app-root">
      {/* Mobile Top Header */}
      <div className="mobile-header-container">
        <div className="mobile-subject-bar">
          <button className="mobile-formula-sheet-trigger" onClick={() => setShowModal(true)} aria-label="Open Formula Sheet">
            <BookIcon />
          </button>
          {SUBJECTS.map((subj) => (
            <button
              key={subj}
              className={`mobile-subject-btn${selectedSubject === subj ? ' active' : ''}`}
              onClick={() => handleSubjectChange(subj)}
            >
              {subj === 'All Subjects' ? 'All' : subj}
            </button>
          ))}
        </div>
        <div className="mobile-stats-bar" role="status" aria-live="polite">
          <div className="mobile-stat-item">
            <span className="mobile-stat-label">Correct</span>
            <span className="mobile-stat-value correct">{stats.correct}</span>
          </div>
          <div className="mobile-stat-item">
            <span className="mobile-stat-label">Incorrect</span>
            <span className="mobile-stat-value wrong">{stats.incorrect}</span>
          </div>
          <div className="mobile-stat-item">
            <span className="mobile-stat-label">Flagged</span>
            <span className="mobile-stat-value flag">{stats.flagged}</span>
          </div>
          <div className="mobile-stat-item">
            <span className="mobile-stat-label">Remaining</span>
            <span className="mobile-stat-value gold">{isComplete ? 0 : stats.remaining}</span>
          </div>
        </div>
      </div>

      {/* ── LEFT SIDEBAR ── */}
      <Sidebar
        selectedSubject={selectedSubject}
        onSubjectChange={handleSubjectChange}
        onFormulaSheet={() => setShowModal(true)}
      />

      {/* ── MAIN AREA ── */}
      <main className="main-area">
        <StatsBar
          correct={stats.correct}
          incorrect={stats.incorrect}
          flagged={stats.flagged}
          remaining={isComplete ? 0 : stats.remaining}
        />

        {isComplete ? (
          <CompletionScreen stats={stats} onRestart={handleRestart} />
        ) : (
          <>
            <div className="card-area">
              {currentCard && (
                <Flashcard
                  card={currentCard}
                  isFlipped={isFlipped}
                  onFlip={() => setIsFlipped((f) => !f)}
                />
              )}
            </div>
            <ActionButtons
              onCorrect={handleCorrect}
              onIncorrect={handleIncorrect}
              onFlag={handleFlag}
              onNext={handleNext}
              isFlagged={isFlagged}
            />
            <ProgressBar current={currentIndex} total={totalCards} />
          </>
        )}
      </main>

      {/* ── RIGHT PANEL ── */}
      <RightPanel
        stats={stats}
        flaggedCards={flaggedCards}
        onFlaggedCardClick={handleFlaggedCardClick}
        onReset={handleReset}
      />

      {/* ── FORMULA MODAL ── */}
      {showModal && <FormulaModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
