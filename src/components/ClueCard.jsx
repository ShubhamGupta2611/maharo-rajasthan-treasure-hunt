import {
  CornerOrnament,
  FestiveDivider,
  JharokhaCrest,
} from './RajasthaniChristmasMotifs.jsx';

export function ClueCard({ clueNumber, clueText }) {
  const formattedNumber = String(clueNumber).padStart(2, '0');

  return (
    <main className="page-shell">
      {/* Subtle festive background snowflakes & mandala aura */}
      <div className="backdrop-aura" aria-hidden="true" />

      <article className="clue-card" aria-labelledby="clue-heading">
        <CornerOrnament position="top-left" />
        <CornerOrnament position="top-right" />
        <CornerOrnament position="bottom-left" />
        <CornerOrnament position="bottom-right" />

        <header className="clue-card__header">
          <JharokhaCrest />
          <p className="club-eyebrow">Rajasthan Club • Maharo Rajasthan</p>
          <div className="clue-badge">
            <h1 id="clue-heading" className="clue-badge__title">
              CLUE {formattedNumber}
            </h1>
          </div>
        </header>

        <FestiveDivider />

        <section className="clue-body" aria-label={`Clue ${formattedNumber} text`}>
          <p className="clue-body__text">{clueText}</p>
        </section>

        <footer className="clue-card__footer">
          <span className="footer-brand">Rajasthan Club</span>
          <span className="footer-dot" aria-hidden="true">
            ✦
          </span>
          <span className="footer-campus">VIT Chennai</span>
        </footer>
      </article>
    </main>
  );
}

export function InvalidClueState() {
  return (
    <main className="page-shell">
      <div className="backdrop-aura" aria-hidden="true" />

      <article className="clue-card" aria-labelledby="invalid-heading">
        <CornerOrnament position="top-left" />
        <CornerOrnament position="top-right" />
        <CornerOrnament position="bottom-left" />
        <CornerOrnament position="bottom-right" />

        <header className="clue-card__header">
          <JharokhaCrest />
          <p className="club-eyebrow">Rajasthan Club • Maharo Rajasthan</p>
          <div className="clue-badge">
            <h1 id="invalid-heading" className="clue-badge__title">
              CLUE NOT FOUND
            </h1>
          </div>
        </header>

        <FestiveDivider />

        <section className="clue-body">
          <p className="clue-body__text">
            Please scan an official treasure hunt QR code to view your clue.
          </p>
        </section>

        <footer className="clue-card__footer">
          <span className="footer-brand">Rajasthan Club</span>
          <span className="footer-dot" aria-hidden="true">
            ✦
          </span>
          <span className="footer-campus">VIT Chennai</span>
        </footer>
      </article>
    </main>
  );
}
