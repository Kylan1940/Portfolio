import { Certificates } from "./Certificates";
import { Projects } from "./Projects";

/** Entry point to the two big lists: two cards side by side, each opens a full-screen view. */
export function Work() {
    return (
        <section id="work" className="section section-tint work" aria-labelledby="work-title">
            <h2 id="work-title" className="sr-only">
                Projects and certificates
            </h2>
            <div className="container work-grid">
                <Projects />
                <Certificates />
            </div>
        </section>
    );
}
