import { useEffect } from 'react';
import { CLUES } from './data/clues.js';
import { ClueCard, InvalidClueState } from './components/ClueCard.jsx';

function parseClueNumber(pathname) {
  const match = pathname.match(/^\/clue\/(10|[1-9])\/?$/);
  if (!match) {
    return null;
  }
  const clueNumber = Number.parseInt(match[1], 10);
  return Object.hasOwn(CLUES, clueNumber) ? clueNumber : null;
}

export default function App() {
  const clueNumber = parseClueNumber(window.location.pathname);

  useEffect(() => {
    if (clueNumber !== null) {
      const padded = String(clueNumber).padStart(2, '0');
      document.title = `Clue ${padded} — Maharo Rajasthan | VIT Chennai`;
    } else {
      document.title = 'Clue Not Found — Rajasthan Club | VIT Chennai';
    }
  }, [clueNumber]);

  if (clueNumber === null) {
    return <InvalidClueState />;
  }

  return <ClueCard clueNumber={clueNumber} clueText={CLUES[clueNumber]} />;
}
