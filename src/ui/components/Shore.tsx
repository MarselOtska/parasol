import './shore.css';

/**
 * The waterline where sea meets sand. Sits on the top (or bottom) edge of a
 * sand section: the sand shape plus a drifting foam line.
 */
export function Shore({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`shore${flip ? ' shore--flip' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path
          className="shore__sand"
          d="M0 74C120 56 210 92 340 84C470 76 520 38 660 44C800 50 860 92 1010 90C1160 88 1240 50 1340 52C1390 53 1420 60 1440 64V120H0Z"
        />
        <path
          className="shore__foam"
          d="M0 74C120 56 210 92 340 84C470 76 520 38 660 44C800 50 860 92 1010 90C1160 88 1240 50 1340 52C1390 53 1420 60 1440 64"
        />
        <path
          className="shore__foam shore__foam--far"
          d="M0 60C140 44 230 78 350 70C480 62 540 26 670 32C810 38 880 80 1020 76C1170 72 1250 38 1350 40C1400 41 1425 47 1440 50"
        />
      </svg>
    </div>
  );
}
