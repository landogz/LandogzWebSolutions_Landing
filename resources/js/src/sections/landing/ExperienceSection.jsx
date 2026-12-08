import { motion } from 'framer-motion';
import SectionTitle from '@/components/landing/SectionTitle';
import { workExperience } from '@/data/workExperience';
import { sectionVariants, staggerContainer, staggerItem } from '@/sections/landing/sectionVariants';

export default function ExperienceSection({ sectionViewport }) {
    return (
        <motion.section
            id="experience"
            variants={sectionVariants}
            initial="hidden"
            whileInView="show"
            viewport={sectionViewport}
            className="scroll-landing-header border-y border-slate-200/80 bg-slate-50/90 px-4 py-16 dark:border-white/5 dark:bg-black/20 sm:py-20"
        >
            <div className="mx-auto max-w-6xl">
                <SectionTitle
                    eyebrow="Career"
                    title="Work Experience"
                    subtitle="Roles and employers — product case studies stay in Projects."
                />
                <motion.ol
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={sectionViewport}
                    className="relative mt-12 space-y-0 border-l border-sky-500/30 pl-6 dark:border-sky-400/25 sm:pl-8"
                >
                    {workExperience.map((job) => (
                        <motion.li key={job.id} variants={staggerItem} className="relative pb-10 last:pb-0">
                            <span
                                className="absolute -left-[1.65rem] top-1.5 h-3 w-3 rounded-full border-2 border-sky-500 bg-white dark:-left-[2.05rem] dark:border-sky-400 dark:bg-slate-950 sm:-left-[2.05rem]"
                                aria-hidden
                            />
                            <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4">
                                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{job.role}</h3>
                                <p className="shrink-0 text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">
                                    {job.period}
                                </p>
                            </div>
                            <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                                {job.company}
                                {job.location ? <span className="font-normal text-slate-500 dark:text-slate-400"> · {job.location}</span> : null}
                            </p>
                            {job.highlights?.length ? (
                                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                    {job.highlights.map((line) => (
                                        <li key={line} className="flex gap-2">
                                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-500/70" aria-hidden />
                                            <span>{line}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                        </motion.li>
                    ))}
                </motion.ol>
            </div>
        </motion.section>
    );
}
