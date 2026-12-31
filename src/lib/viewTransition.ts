import { flushSync } from "react-dom";

type DocumentWithTransitions = Document & {
    startViewTransition?: (update: () => void) => unknown;
};

/**
 * Runs a state update inside a View Transition so elements sharing a
 * `view-transition-name` morph into each other (shared element transition).
 * Falls back to a plain update when the browser has no support or the visitor
 * prefers reduced motion.
 */
export function withViewTransition(update: () => void) {
    const doc = document as DocumentWithTransitions;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || reduceMotion) {
        update();
        return;
    }
    doc.startViewTransition(() => {
        flushSync(update);
    });
}
