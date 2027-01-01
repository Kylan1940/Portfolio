import { flushSync } from "react-dom";

type ViewTransitionLike = { finished: Promise<unknown> };

type DocumentWithTransitions = Document & {
    startViewTransition?: (update: () => void) => ViewTransitionLike;
};

/**
 * Runs a state update inside a View Transition so elements sharing a
 * `view-transition-name` morph into each other (shared element transition).
 * Falls back to a plain update when the browser has no support or the visitor
 * prefers reduced motion. `onDone` runs once the transition has finished (or
 * straight away in the fallback case).
 */
export function withViewTransition(update: () => void, onDone?: () => void) {
    const doc = document as DocumentWithTransitions;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || reduceMotion) {
        update();
        onDone?.();
        return;
    }
    const transition = doc.startViewTransition(() => {
        flushSync(update);
    });
    if (onDone) transition.finished.then(onDone, onDone);
}
