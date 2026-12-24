import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { coverPlacement, dragSteps, firstInTheMiddle, middleOf, softStop } from "../../utils/coverflow";
import ProjectCard from "../cards/ProjectCard";

const CARD_WIDTH = 320; // used until the real card can be measured
const SWIPE_END = 140; // ms without trackpad movement that ends a swipe

const KEYS = {
  ArrowLeft: (i) => i - 1,
  ArrowRight: (i) => i + 1,
  Home: () => 0,
  End: () => Infinity,
};

/**
 * The projects as one row of covers: the center one faces forward and the side ones turn toward it.
 * Move with a finger swipe, a cursor drag, a side swipe on a trackpad, the buttons, the arrow keys,
 * or a click on a side cover.
 * Give it a new `key` when the list changes, so it opens from the middle again.
 */
export default function ProjectCoverflow({ projects }) {
  const [covers] = useState(() => firstInTheMiddle(projects));
  const last = covers.length - 1;
  const [index, setIndex] = useState(() => middleOf(covers.length));
  const indexRef = useRef(index);
  const [shift, setShift] = useState(0); // how far the current swipe has moved, in covers
  const track = useRef(null);
  const drag = useRef(null);
  const justDragged = useRef(false); // a drag must not open the link under it
  const refocus = useRef(false);

  // Keyboard users keep their place: focus follows to the new project in front.
  useEffect(() => {
    indexRef.current = index;
    if (!refocus.current) return;
    refocus.current = false;
    track.current.children[index]?.querySelector("a")?.focus({ preventScroll: true });
  }, [index]);

  const go = useCallback(
    (move) => {
      if (track.current.contains(document.activeElement)) refocus.current = true;
      setIndex((current) => Math.max(0, Math.min(last, move(current))));
    },
    [last],
  );

  // A side swipe on a trackpad. React cannot stop the browser's "back" swipe, so this listens directly.
  useEffect(() => {
    const element = track.current;
    let swipe = null;
    let timer;
    const settle = () => {
      const { from, position } = swipe;
      swipe = null;
      setShift(0);
      const nearest = Math.round(position);
      const short = nearest === from && Math.abs(position - from) > 0.08;
      go(() => (short ? from + Math.sign(position - from) : nearest));
    };
    const onWheel = (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return; // normal page scrolling
      event.preventDefault();
      const width = element.firstElementChild.offsetWidth || CARD_WIDTH;
      swipe ??= { from: indexRef.current, position: indexRef.current };
      swipe.position = Math.max(-0.2, Math.min(last + 0.2, swipe.position + event.deltaX / width));
      const { position } = swipe;
      const nearest = Math.max(0, Math.min(last, Math.round(position)));
      go(() => nearest);
      setShift(nearest - position);
      clearTimeout(timer);
      timer = setTimeout(settle, SWIPE_END);
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      clearTimeout(timer);
      element.removeEventListener("wheel", onWheel);
    };
  }, [go, last]);

  const onKeyDown = (event) => {
    const move = KEYS[event.key];
    if (!move) return;
    event.preventDefault();
    go(move);
  };

  const onPointerDown = (event) => {
    justDragged.current = false;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const width = track.current.children[index].offsetWidth || CARD_WIDTH;
    drag.current = { x: event.clientX, spacing: width * 0.6, moved: false };
  };
  const onPointerMove = (event) => {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    if (!drag.current.moved && Math.abs(dx) > 6) {
      drag.current.moved = true;
      track.current.setPointerCapture?.(event.pointerId);
    }
    if (drag.current.moved) setShift(index - softStop(index - dx / drag.current.spacing, last));
  };
  const onPointerEnd = (event) => {
    if (!drag.current) return;
    const { x, spacing, moved } = drag.current;
    drag.current = null;
    setShift(0);
    justDragged.current = moved;
    const steps = event.type === "pointercancel" ? 0 : dragSteps(event.clientX - x, spacing);
    if (moved && steps) go((i) => i + steps);
  };
  const onClickCapture = (event) => {
    if (!justDragged.current) return;
    justDragged.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div className="coverflow reveal-item" style={{ "--reveal-index": 2 }} role="region" aria-roledescription="carousel" aria-label="Projects" onKeyDown={onKeyDown}>
      <div
        ref={track}
        className="coverflow-track"
        data-dragging={shift !== 0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
      >
        {covers.map((project, i) => {
          const active = i === index;
          const place = coverPlacement(i - index + shift);
          return (
            <div
              key={project.databaseId || project.id}
              className="coverflow-cover"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${covers.length}: ${project.title}`}
              aria-hidden={active ? undefined : true}
              onClick={active ? undefined : () => go(() => i)}
              style={{
                transform: `translate3d(${place.x}%, 0, ${place.z}px) rotateY(${place.angle}deg)`,
                zIndex: place.zIndex,
                "--shade": place.shade,
              }}
            >
              <div className="h-full" inert={active ? undefined : ""}>
                <ProjectCard project={project} />
              </div>
            </div>
          );
        })}
      </div>
      {last > 0 && (
        <div className="coverflow-controls">
          <button type="button" className="icon-button" aria-label="Previous project" aria-disabled={index === 0} onClick={() => go((i) => i - 1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <p aria-live="polite">
            <span className="sr-only">{covers[index].title}. </span>
            {`${index + 1} of ${covers.length}`}
          </p>
          <button type="button" className="icon-button" aria-label="Next project" aria-disabled={index === last} onClick={() => go((i) => i + 1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
