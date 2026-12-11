import { motion } from 'framer-motion';
import { workExperience } from '@/data/workExperience';
import V2PageShell from '@/components/v2/V2PageShell';
import { v2CardClass, v2Item, v2Stagger } from '@/components/v2/v2Motion';

export default function ExperiencePage() {
    return (
        <V2PageShell
            eyebrow="Experience"
            title="Roles that shaped how I ship."
            subtitle="Career timeline — product work lives under Projects."
        >
            <motion.ol variants={v2Stagger()} initial="hidden" animate="show" className="space-y-4">
                {workExperience.map((job) => (
                    <motion.li key={job.id} variants={v2Item()} className={v2CardClass}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                {job.role}
                            </h2>
                            <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">{job.period}</span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                            {job.company}
                            {job.location ? <span className="text-slate-500"> · {job.location}</span> : null}
                        </p>
                        {job.summary ? (
                            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                {job.summary}
                            </p>
                        ) : null}
                        {(job.tech || []).length ? (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                                {job.tech.map((t) => (
                                    <span
                                        key={t}
                                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        ) : null}
                        {(job.highlights || []).length ? (
                            <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-white/10">
                                {job.highlights.slice(0, 4).map((h) => (
                                    <li key={h} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" aria-hidden />
                                        <span>{h}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : null}
                    </motion.li>
                ))}
            </motion.ol>
        </V2PageShell>
    );
}
