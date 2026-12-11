import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { useV2Data } from '@/components/v2/V2DataContext';
import V2PageShell from '@/components/v2/V2PageShell';
import ProjectCardPreview from '@/components/landing/ProjectCardPreview';
import { v2CardClass, v2Item, v2Stagger } from '@/components/v2/v2Motion';

export default function ProjectsPage() {
    const { projects, categories } = useV2Data();
    const { openProject } = useOutletContext() || {};
    const [filter, setFilter] = useState('all');

    const cats = categories || [];
    const list = useMemo(() => {
        const all = projects || [];
        if (filter === 'all') return all;
        return all.filter(
            (p) =>
                String(p.project_category_id) === String(filter) ||
                p.category?.slug === filter ||
                p.category?.id === filter,
        );
    }, [projects, filter]);

    return (
        <V2PageShell
            eyebrow="Projects"
            title="Real apps and sites you can open."
            subtitle="Everything here shipped. Open a card to walk through the work."
        >
            {cats.length > 0 ? (
                <div className="mb-6 flex flex-wrap gap-2">
                    <FilterChip active={filter === 'all'} onClick={() => setFilter('all')}>
                        All
                    </FilterChip>
                    {cats.map((c) => (
                        <FilterChip
                            key={c.id}
                            active={filter === String(c.id) || filter === c.slug}
                            onClick={() => setFilter(String(c.id))}
                        >
                            {c.name}
                        </FilterChip>
                    ))}
                </div>
            ) : null}

            <motion.div
                variants={v2Stagger()}
                initial="hidden"
                animate="show"
                className="grid gap-4 sm:grid-cols-2"
            >
                {list.length ? (
                    list.map((p) => (
                        <motion.button
                            key={p.id || p.slug}
                            type="button"
                            variants={v2Item()}
                            onClick={() => openProject?.(p)}
                            className={`${v2CardClass} group text-left transition hover:-translate-y-0.5 hover:border-sky-300/80`}
                        >
                            <div className="overflow-hidden rounded-xl">
                                {p.thumbnail_url ? (
                                    <img
                                        src={p.thumbnail_url}
                                        alt=""
                                        className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                                    />
                                ) : (
                                    <div className="aspect-[16/10]">
                                        <ProjectCardPreview title={p.title} />
                                    </div>
                                )}
                            </div>
                            <h2 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                                {p.title}
                            </h2>
                            <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                                {p.short_description}
                            </p>
                            {(p.tech_stack || []).length ? (
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                    {(p.tech_stack || []).slice(0, 4).map((t) => (
                                        <span
                                            key={t}
                                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            ) : null}
                        </motion.button>
                    ))
                ) : (
                    <p className="text-sm text-slate-500">No projects in this filter yet.</p>
                )}
            </motion.div>
        </V2PageShell>
    );
}

function FilterChip({ active, onClick, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={`min-h-[40px] rounded-full px-4 text-sm font-semibold transition ${
                active
                    ? 'bg-slate-900 text-white dark:bg-sky-500'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-300 dark:border-white/15 dark:bg-slate-900 dark:text-slate-300'
            }`}
        >
            {children}
        </button>
    );
}
