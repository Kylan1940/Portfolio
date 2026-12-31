import { experience, organizations, technicalExperience, type RoleItem } from "../lib/data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionLabel";

/** Compact tiles shown under the main timeline, so they read as secondary to the full entries above. */
function RoleList({ title, items, tone }: { title: string; items: RoleItem[]; tone: "green" | "yellow" }) {
    if (items.length === 0) return null;
    return (
        <div className="orgs">
            <Reveal as="h3" className="orgs-title">
                {title}
            </Reveal>
            <ul className={`orgs-list is-compact tone-${tone}`}>
                {items.map((item) => (
                    <Reveal as="li" key={`${item.role}-${item.period}`} className="org">
                        <p className="org-period">{item.period}</p>
                        <div>
                            <p className="org-role">{item.role}</p>
                            {item.detail && <p className="org-name">{item.detail}</p>}
                        </div>
                    </Reveal>
                ))}
            </ul>
        </div>
    );
}

export function Experience() {
    return (
        <section id="experience" className="section" aria-labelledby="experience-title">
            <div className="container">
                <SectionHeading id="experience" index="02" title="Experience" lead="Where I've built, fixed and led." />

                <div className="orgs is-first">
                    <Reveal as="h3" className="orgs-title">
                        Founder Experience
                    </Reveal>
                    <ol className="timeline">
                        {experience.map((item) => (
                            <Reveal as="li" key={`${item.company}-${item.period}`} className="job">
                                <div className="job-when">
                                    <p className="job-period">{item.period}</p>
                                    <p className="job-duration">{item.duration}</p>
                                </div>
                                <div className="job-body">
                                    <h3>{item.role}</h3>
                                    <p className="job-company">{item.company}</p>
                                    <div className="job-summary">
                                        {item.summary.map((p, i) => (
                                            <p key={i}>{p}</p>
                                        ))}
                                    </div>
                                    <ul className="job-highlights">
                                        {item.highlights.map((h) => (
                                            <li key={h}>{h}</li>
                                        ))}
                                    </ul>
                                    <ul className="tags" aria-label="Technologies and skills">
                                        {item.tags.map((tag) => (
                                            <li key={tag} className="tag">{tag}</li>
                                        ))}
                                    </ul>
                                </div>
                            </Reveal>
                        ))}
                    </ol>
                </div>

                <RoleList title="Technical Experience" items={technicalExperience} tone="green" />
                <RoleList title="Organizational & Volunteer Experience" items={organizations} tone="yellow" />
            </div>
        </section>
    );
}