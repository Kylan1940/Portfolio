import { useMemo, useState } from "react";
import type { Project, ProjectStatus } from "../lib/database.types";
import { useApi } from "../lib/useApi";
import { Reveal } from "./Reveal";
import { Showcase } from "./Showcase";
import { StateMessage } from "./SectionLabel";

const STATUS_ORDER: ProjectStatus[] = ["Live", "In Progress", "Planned", "Archived"];

const STATUS_CLASS: Record<ProjectStatus, string> = {
    Live: "is-live",
    "In Progress": "is-progress",
    Planned: "is-planned",
    Archived: "is-archived",
};

type StatusFilter = "All" | ProjectStatus;

const PAGE_SIZE = 6;

function parseProjects(json: unknown): Project[] {
    const projects = (json as { projects?: unknown } | null)?.projects;
    if (!Array.isArray(projects)) {
        throw new Error("Unexpected response from the projects API");
    }
    return projects as Project[];
}

function ProjectCard({ project, featured, delay }: { project: Project; featured: boolean; delay: number }) {
    return (
        <Reveal as="article" className={`project${featured ? " is-featured" : ""}`} delay={delay}>
            <div className="project-top">
                <span className={`status ${STATUS_CLASS[project.status]}`}>{project.status}</span>
                {featured && <span className="badge">Featured</span>}
            </div>
            <h3>{project.name}</h3>
            <p className="project-desc">{project.description}</p>
            <ul className="tags" aria-label={`${project.name} tech stack`}>
                {project.stack.map((tech) => (
                    <li key={tech} className="tag">{tech}</li>
                ))}
            </ul>
            {(project.github || project.demo) && (
                <div className="project-links">
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer noopener" aria-label={`${project.name} on GitHub (opens in a new tab)`}>
                            GitHub <span aria-hidden="true">↗</span>
                        </a>
                    )}
                    {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer noopener" aria-label={`${project.name} live demo (opens in a new tab)`}>
                            Demo <span aria-hidden="true">↗</span>
                        </a>
                    )}
                </div>
            )}
        </Reveal>
    );
}

export function Projects() {
    const { data, loading, error, reload } = useApi("/api/projects", parseProjects);
    const [status, setStatus] = useState<StatusFilter>("All");
    // How many cards are shown; it resets to PAGE_SIZE whenever the filter changes.
    const [expanded, setExpanded] = useState({ filter: "All" as StatusFilter, count: PAGE_SIZE });
    const limit = expanded.filter === status ? expanded.count : PAGE_SIZE;

    const projects = useMemo(() => data ?? [], [data]);

    // Statuses that actually exist in the data, in a sensible order, with counts.
    const filters = useMemo(() => {
        const counts = new Map<ProjectStatus, number>();
        for (const p of projects) counts.set(p.status, (counts.get(p.status) ?? 0) + 1);
        return STATUS_ORDER.filter((s) => counts.has(s)).map((s) => ({ status: s, count: counts.get(s) ?? 0 }));
    }, [projects]);

    // API order (sort_order, then newest) is preserved; the filter only narrows it.
    const visible = useMemo(() => (status === "All" ? projects : projects.filter((p) => p.status === status)), [projects, status]);

    const liveMeta = filters
        .filter((f) => f.status === "Live" || f.status === "In Progress")
        .map((f) => `${f.count} ${f.status}`)
        .join(" · ");

    return (
        <Showcase
            id="projects"
            title="Projects"
            count={loading || error ? null : projects.length}
            unit={projects.length === 1 ? "project" : "projects"}
            meta={liveMeta || undefined}
            tone="yellow"
        >

                {loading && (
                    <div className="project-grid" role="status" aria-label="Loading projects">
                        {[0, 1, 2].map((i) => (
                            <div key={i} className="project skeleton" aria-hidden="true" />
                        ))}
                    </div>
                )}

                {!loading && error && <StateMessage tone="error" title="Couldn't load projects." detail={error} onRetry={reload} />}

                {!loading && !error && projects.length === 0 && <StateMessage title="No projects found." detail="Check back soon — new work is on the way." />}

                {!loading && !error && projects.length > 0 && (
                    <>
                        {filters.length > 1 && (
                            <div className="chips project-filters" role="group" aria-label="Filter projects by status">
                                <button type="button" className={`chip${status === "All" ? " is-active" : ""}`} aria-pressed={status === "All"} onClick={() => setStatus("All")}>
                                    All <span className="chip-count">{projects.length}</span>
                                </button>
                                {filters.map((f) => (
                                    <button key={f.status} type="button" className={`chip${status === f.status ? " is-active" : ""}`} aria-pressed={status === f.status} onClick={() => setStatus(f.status)}>
                                        {f.status} <span className="chip-count">{f.count}</span>
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="project-grid">
                            {visible.slice(0, limit).map((project, i) => (
                                <ProjectCard key={project.id} project={project} featured={project.sort_order === 1} delay={Math.min(i % PAGE_SIZE, 4)} />
                            ))}
                        </div>

                        {visible.length > PAGE_SIZE && (
                            <div className="list-more">
                                <p aria-live="polite">
                                    Showing {Math.min(limit, visible.length)} of {visible.length}
                                </p>
                                {limit < visible.length && (
                                    <button type="button" className="btn btn-ghost" onClick={() => setExpanded({ filter: status, count: limit + PAGE_SIZE })}>
                                        Show more
                                    </button>
                                )}
                                {limit > PAGE_SIZE && (
                                    <button
                                        type="button"
                                        className="btn btn-text"
                                        onClick={() => {
                                            setExpanded({ filter: status, count: PAGE_SIZE });
                                            document.getElementById("projects-sheet")?.scrollTo({ top: 0 });
                                        }}
                                    >
                                        Show less
                                    </button>
                                )}
                            </div>
                        )}
                    </>
                )}
        </Showcase>
    );
}
