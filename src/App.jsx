import { useEffect } from 'react';
import { CLUES, CLUE_TOKENS } from './data/clues.js';
import { ClueCard, InvalidClueState } from './components/ClueCard.jsx';

const TOKEN_TO_CLUE = Object.fromEntries(
  Object.entries(CLUE_TOKENS).map(([clueNumber, token]) => [token, Number(clueNumber)])
);

function parseClueFromPath(pathname) {
  const match = pathname.match(/^\/clue\/([a-z0-9]+)\/?$/);
  if (!match) {
    return null;
  }
  const token = match[1];
  if (!Object.hasOwn(TOKEN_TO_CLUE, token)) {
    return null;
  }
  const clueNumber = TOKEN_TO_CLUE[token];
  return Object.hasOwn(CLUES, clueNumber) ? clueNumber : null;
}

export default function App() {
  const clueNumber = parseClueFromPath(window.location.pathname);

  useEffect(() => {
    if (clueNumber !== null) {
      const padded = String(clueNumber).padStart(2, '0');
      document.title = `Clue ${padded} — Maharo Rajasthan | VIT Chennai`;
    } else {
      document.title = '404 — Clue Not Found | Rajasthan Club • VIT Chennai';
    }
  }, [clueNumber]);

  if (clueNumber === null) {
    return <InvalidClueState />;
  }

  return <ClueCard clueNumber={clueNumber} clueText={CLUES[clueNumber]} />;
}
