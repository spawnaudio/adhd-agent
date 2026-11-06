import { useEffect, useRef, useState } from 'react';
import { ArrowCounterClockwise, ArrowLeft, ArrowUpRight, Check, Leaf, Pause, Play, Tray, X } from '@phosphor-icons/react';
import '@fontsource/libre-baskerville/400.css';
import '@fontsource/libre-baskerville/700.css';

const initialTasks = [
  { id: 'mix', title: 'Send the first mix to Alex', action: 'Open the session and listen to the last chorus.' },
  { id: 'handover', title: 'Tidy the project handover', action: 'Write the names of the three files to include.' },
  { id: 'haircut', title: 'Book a haircut', action: 'Find the salon’s booking page.' },
];

function clock(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function Modal({ title, children, onDismiss }) {
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    ref.current.showModal();
    return () => { if (previous instanceof HTMLElement) previous.focus(); };
  }, []);
  return <dialog ref={ref} className="modal" aria-labelledby="modal-title" onCancel={onDismiss} onClick={(event) => { if (event.target === event.currentTarget) onDismiss(); }}>
    <div className="modal-top"><h2 id="modal-title">{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onDismiss}><X size={20} /></button></div>
    {children}
  </dialog>;
}

export function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [taskId, setTaskId] = useState('mix');
  const [seconds, setSeconds] = useState(12 * 60 + 42);
  const [duration, setDuration] = useState(15 * 60);
  const [running, setRunning] = useState(true);
  const [hasStarted, setHasStarted] = useState(true);
  const deadline = useRef(Date.now() + (12 * 60 + 42) * 1000);
  const [stepDone, setStepDone] = useState(false);
  const [finished, setFinished] = useState(false);
  const [nextStep, setNextStep] = useState('');
  const [thought, setThought] = useState('');
  const [saved, setSaved] = useState([]);
  const [notice, setNotice] = useState('');
  const [modal, setModal] = useState(null);
  const [planTab, setPlanTab] = useState('plan');
  const [resetStep, setResetStep] = useState('');
  const [smaller, setSmaller] = useState(false);
  const wasRunning = useRef(false);
  const captureRef = useRef(null);
  const task = tasks.find((item) => item.id === taskId);

  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setSeconds(left);
      if (left === 0) setRunning(false);
    };
    tick();
    const interval = setInterval(tick, 250);
    return () => clearInterval(interval);
  }, [running]);

  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(''), 4500);
    return () => clearTimeout(timeout);
  }, [notice]);

  function start(length = seconds) {
    deadline.current = Date.now() + length * 1000;
    setSeconds(length);
    setRunning(true);
    setHasStarted(true);
  }

  function updateAction(action) {
    setTasks((items) => items.map((item) => item.id === taskId ? { ...item, action } : item));
  }

  function chooseTask(item) {
    setTaskId(item.id);
    setStepDone(false);
    setFinished(false);
    setDuration(15 * 60);
    setSeconds(15 * 60);
    setRunning(false);
    setHasStarted(false);
    setModal(null);
    setNotice('Your next step is ready.');
  }

  function saveThought(event) {
    event.preventDefault();
    const text = thought.trim();
    if (!text) return;
    setSaved((items) => [...items, { id: crypto.randomUUID(), text }]);
    setThought('');
    setNotice('Saved for later. Your step is still here.');
    captureRef.current.focus();
  }

  function openReset() {
    wasRunning.current = running;
    setRunning(false);
    setResetStep(task.action);
    setSmaller(false);
    setModal('reset');
  }

  function returnToStep() {
    if (smaller && resetStep.trim()) updateAction(resetStep.trim());
    setModal(null);
    if (wasRunning.current && seconds > 0) start();
    setNotice(smaller ? 'A smaller step is ready.' : 'Welcome back. Just this step.');
  }

  const timeFinished = seconds === 0 && !stepDone && !finished;

  return <main className="companion">
    <header className="topbar">
      <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setModal(null); }} aria-label="Focus and Flow home"><Leaf size={27} weight="fill" /><span>focus &amp; flow</span></a>
      <button className="text-button open-plan" onClick={() => { setPlanTab('plan'); setModal('plan'); }}>Open plan <ArrowUpRight size={22} /></button>
    </header>

    <section className="focus-content" aria-labelledby="task-title">
      <p className="eyebrow">{finished ? 'A PLACE TO STOP' : 'RIGHT NOW'}</p>
      <h1 id="task-title">{finished ? 'That’s one thing done.' : task.title}</h1>

      <section className={`step-surface${stepDone || finished || timeFinished ? ' alternate-state' : ''}`} aria-label="Current focus step">
        <p className="eyebrow">{finished ? 'A LITTLE ROOM TO BREATHE' : stepDone ? 'THAT STEP IS DONE' : timeFinished ? 'YOUR TIME IS UP' : 'YOUR NEXT STEP'}</p>
        {finished ? <>
          <p className="step-text">Take a moment. You can choose another task when you’re ready.</p>
          <button className="primary" onClick={() => { setPlanTab('plan'); setModal('plan'); }}>Choose another task <ArrowUpRight size={20} /></button>
        </> : stepDone ? <>
          <p className="step-text">What’s one small step next?</p>
          <form className="next-step-form" onSubmit={(event) => { event.preventDefault(); if (!nextStep.trim()) return; updateAction(nextStep.trim()); setStepDone(false); setNextStep(''); if (seconds > 0) start(); }}>
            <input autoFocus aria-label="Next small step" placeholder="e.g. Write down one change to make" value={nextStep} onChange={(event) => setNextStep(event.target.value)} />
            <div className="actions"><button className="primary" disabled={!nextStep.trim()}>Start next step <Play size={18} /></button><button type="button" className="text-button" onClick={() => { setFinished(true); setStepDone(false); setTasks((items) => items.filter((item) => item.id !== taskId)); }}>Finish task</button></div>
          </form>
        </> : <>
          <p className="step-text">{task.action}</p>
          <div className="timer" role="timer" aria-label={`${clock(seconds)} ${running ? 'left in focus session' : 'remaining, paused'}`}>
            <span>{clock(seconds)} {running || timeFinished ? 'left' : 'paused'}</span>
            <progress aria-label="Focus time remaining" value={seconds} max={duration} />
          </div>
          <div className="actions">
            <button className="primary" onClick={() => { setRunning(false); setStepDone(true); }}><Check size={23} weight="regular" /> I did this step</button>
            {timeFinished ? <button className="secondary" onClick={() => { setDuration(5 * 60); start(5 * 60); }}><Play size={20} /> 5 more min</button> : <button className="secondary" onClick={() => { if (running) setRunning(false); else start(); }}>{running ? <Pause size={22} /> : <Play size={22} />}{running ? 'Pause' : hasStarted ? 'Resume' : 'Start focus'}</button>}
          </div>
        </>}
      </section>

      {!finished && !stepDone && <button className="text-button reset-button" onClick={openReset}><ArrowCounterClockwise size={22} /> <span>Help me reset</span></button>}
      {(finished || stepDone) && <p className="quiet-line">One small step is enough.</p>}
    </section>

    <section className="capture" aria-labelledby="capture-label">
      <div className="capture-heading"><h2 id="capture-label" className="eyebrow">A THOUGHT FOR LATER</h2>{saved.length > 0 && <button className="saved-link" onClick={() => { setPlanTab('saved'); setModal('plan'); }}>{saved.length} saved</button>}</div>
      <form className="capture-form" onSubmit={saveThought}><input ref={captureRef} aria-label="A thought for later" value={thought} onChange={(event) => setThought(event.target.value)} placeholder="Jot it down..." /><button className="secondary save" disabled={!thought.trim()}><Tray size={24} /> Save</button></form>
      <p className="notice" role="status">{notice || '\u00a0'}</p>
    </section>

    {modal === 'plan' && <Modal title="A little room for today." onDismiss={() => setModal(null)}>
      <p className="modal-subtitle">Choose one thing. The rest can wait.</p>
      <div className="tabs" role="tablist" aria-label="Your plan and saved thoughts" onKeyDown={(event) => { if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return; event.preventDefault(); const next = event.key === 'Home' ? 'plan' : event.key === 'End' ? 'saved' : planTab === 'plan' ? 'saved' : 'plan'; setPlanTab(next); event.currentTarget.querySelector(`[data-tab="${next}"]`).focus(); }}><button id="plan-tab" data-tab="plan" role="tab" aria-controls="plan-panel" tabIndex={planTab === 'plan' ? 0 : -1} aria-selected={planTab === 'plan'} onClick={() => setPlanTab('plan')}>My plan</button><button id="saved-tab" data-tab="saved" role="tab" aria-controls="saved-panel" tabIndex={planTab === 'saved' ? 0 : -1} aria-selected={planTab === 'saved'} onClick={() => setPlanTab('saved')}>Saved thoughts{saved.length > 0 ? ` (${saved.length})` : ''}</button></div>
      {planTab === 'plan' ? <div id="plan-panel" role="tabpanel" aria-labelledby="plan-tab" className="task-list">{tasks.length ? tasks.map((item) => <button className={`task-row${item.id === taskId && !finished ? ' current' : ''}`} key={item.id} onClick={() => chooseTask(item)}><div><span className="task-label">{item.title}</span><span className="task-action">{item.action}</span></div><ArrowUpRight size={21} /></button>) : <p className="empty-state">There’s room for something new. Capture a thought when you’re ready.</p>}</div> : <div id="saved-panel" role="tabpanel" aria-labelledby="saved-tab" className="thought-list">{saved.length ? saved.map((item) => <div className="thought-row" key={item.id}><p>{item.text}</p><div className="thought-actions">{!finished && <button className="text-button" onClick={() => { updateAction(item.text); setStepDone(false); setRunning(false); setModal(null); setNotice('Ready when you are.'); }}>Use as my next step <ArrowUpRight size={16} /></button>}<button className="icon-button" aria-label={`Remove saved thought: ${item.text}`} onClick={() => setSaved((items) => items.filter((thought) => thought.id !== item.id))}><X size={18} /></button></div></div>) : <p className="empty-state">Nothing to sort out yet. Thoughts you save will be here.</p>}</div>}
      <button className="text-button modal-back" onClick={() => setModal(null)}><ArrowLeft size={17} /> Back to my step</button>
    </Modal>}

    {modal === 'reset' && <Modal title={smaller ? 'Make a little room.' : 'You’re here now.'} onDismiss={() => setModal(null)}>
      <p className="modal-subtitle">{smaller ? 'What would feel easier to start?' : 'Your step is still here. Take a breath, then begin again when you’re ready.'}</p>
      {smaller ? <label className="step-editor">A smaller next step<textarea value={resetStep} onChange={(event) => setResetStep(event.target.value)} autoFocus rows={3} /></label> : <div className="reset-step"><p className="eyebrow">JUST THIS STEP</p><p>{task.action}</p></div>}
      <div className="modal-actions"><button className="primary" disabled={smaller && !resetStep.trim()} onClick={returnToStep}>{smaller ? 'Use this step' : 'Back to my step'}</button>{!smaller && <button className="text-button" onClick={() => setSmaller(true)}>Make it smaller</button>}</div>
    </Modal>}
  </main>;
}
