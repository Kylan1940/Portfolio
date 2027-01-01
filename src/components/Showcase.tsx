import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal, flushSync } from "react-dom";
import { withViewTransition } from "../lib/viewTransition";

type ShowcaseProps = {
    id: string;
    title: string;
    /** Number shown on the launcher card; null while it is still loading or failed. */
    count: number | null;
    unit: string;
    meta?: string;
    /** Short preview chips on the card (decorative; the full list is in the sheet). */
    preview?: string[];
    previewMore?: number;
    tone: "green" | "yellow";
    /** Full content, shown in the full-screen view once the card is opened. */
    children: ReactNode;
};

/**
 * A compact "launcher" card on the page that expands into a full-screen view.
 * The card and the full-screen sheet share a `view-transition-name`, so the
 * browser morphs one into the other (shared element transition).
 */
export function Showcase({ id, title, count, unit, meta, preview = [], previewMore = 0, tone, children }: ShowcaseProps) {
    const [open, setOpen] = useState(false);
    // The launcher only carries a transition name while this card is animating, so the other
    // card never gets its own transition group (which would be painted on top of the sheet).
    const [named, setNamed] = useState(false);
    const openRef = useRef(false);
    const launcherRef = useRef<HTMLButtonElement | null>(null);
    const closeRef = useRef<HTMLButtonElement | null>(null);
    const wasOpen = useRef(false);

    useEffect(() => {
        openRef.current = open;
    }, [open]);

    const animate = useCallback((update: () => void) => {
        flushSync(() => setNamed(true));
        withViewTransition(update, () => setNamed(false));
    }, []);

    const openSheet = useCallback(() => {
        // One history entry per open sheet, so the phone's Back button closes it instead of leaving the site.
        history.pushState({ overlay: id }, "");
        animate(() => setOpen(true));
    }, [id, animate]);

    const closeSheet = useCallback(() => {
        if (history.state?.overlay === id) history.back();
        else animate(() => setOpen(false));
    }, [id, animate]);

    useEffect(() => {
        const onPopState = () => {
            if (openRef.current && history.state?.overlay !== id) {
                animate(() => setOpen(false));
            }
        };
        window.addEventListener("popstate", onPopState);
        return () => window.removeEventListener("popstate", onPopState);
    }, [id, animate]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeSheet();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, closeSheet]);

    // While open: lock page scroll and make the page behind the sheet unreachable.
    useEffect(() => {
        if (!open) return;
        const root = document.getElementById("root");
        const previousOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";
        if (root) root.inert = true;
        return () => {
            document.documentElement.style.overflow = previousOverflow;
            if (root) root.inert = false;
        };
    }, [open]);

    // Move focus into the sheet on open, and back to the card on close.
    useEffect(() => {
        if (open) closeRef.current?.focus();
        else if (wasOpen.current) launcherRef.current?.focus({ preventScroll: true });
        wasOpen.current = open;
    }, [open]);

    // Only one element may carry a given transition name at a time.
    const cardStyle = open || !named ? undefined : ({ viewTransitionName: `${id}-card` } as CSSProperties);
    const sheetStyle = { viewTransitionName: `${id}-card` } as CSSProperties;

    return (
        <>
        <button
            ref={launcherRef}
            id={id}
            type="button"
            className={`launcher tone-${tone}`}
            style={cardStyle}
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={openSheet}
        >
            <span className="launcher-top">
                <span className="launcher-eyebrow">{title}</span>
                <span className="launcher-open">
                    Open
                    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
            </span>
            <span className="launcher-main">
                <span className="launcher-count" aria-hidden={count === null}>
                    {count ?? "–"}
                </span>
                <span className="launcher-text">
                    <span className="launcher-unit">{unit}</span>
                    {meta && <span className="launcher-meta">{meta}</span>}
                </span>
            </span>
            {preview.length > 0 && (
                <span className="launcher-preview" aria-hidden="true">
                    {preview.map((item) => (
                        <span key={item} className="launcher-chip">
                            {item}
                        </span>
                    ))}
                    {previewMore > 0 && <span className="launcher-chip is-more">+{previewMore} more</span>}
                </span>
            )}
        </button>

            {open &&
                createPortal(
                    <div id={`${id}-sheet`} className={`sheet tone-${tone}`} style={sheetStyle} role="dialog" aria-modal="true" aria-labelledby={`${id}-sheet-title`}>
                        <div className="sheet-bar">
                            <div className="sheet-heading">
                                <h2 id={`${id}-sheet-title`}>{title}</h2>
                                {count !== null && <span className="sheet-count">{count}</span>}
                            </div>
                            <button ref={closeRef} type="button" className="sheet-close" onClick={closeSheet}>
                                <span>Close</span>
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                                </svg>
                            </button>
                        </div>
                        <div className="container sheet-body">{children}</div>
                    </div>,
                    document.body
                )}
        </>
    );
}
