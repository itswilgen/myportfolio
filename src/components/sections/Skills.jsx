import { STACK_ROWS } from "../../data/skills";
import PageWrapper from "../../layouts/PageWrapper";

// Each row holds identical copies and moves by exactly one copy, so the loop has no seam.
const COPIES = [0, 1, 2];

function TickerRow({ items, direction }) {
  return (
    <div className="ticker-row" data-direction={direction}>
      {COPIES.map((copy) => (
        <ul className="ticker-group" key={copy} aria-hidden={copy > 0 || undefined}>
          {items.map((item) => (
            <li className="ticker-item" key={item.id}>
              <svg aria-hidden="true" focusable="false">
                <use href={`/stack-logos.svg#${item.id}`} />
              </svg>
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <PageWrapper id="skills" className="section-block">
      <div className="section-container">
        <div className="section-heading-row reveal-item" style={{ "--reveal-index": 0 }}>
          <div>
            <span className="section-kicker">Capabilities & Stack</span>
            <h2 className="section-heading">Engineered with precision.</h2>
          </div>
          <p className="section-intro">
            A comprehensive, battle-tested full-stack toolkit spanning interface
            architecture, responsive design, backend microservices, and reliable
            cloud deployments.
          </p>
        </div>
        <div className="ticker reveal-item" style={{ "--reveal-index": 1 }}>
          <TickerRow items={STACK_ROWS[0]} direction="left" />
          <TickerRow items={STACK_ROWS[1]} direction="right" />
        </div>
      </div>
    </PageWrapper>
  );
}
