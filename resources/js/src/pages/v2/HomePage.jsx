import { Link, useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useV2Data } from '@/components/v2/V2DataContext';
import V2PageShell from '@/components/v2/V2PageShell';
import V2BentoGrid from '@/components/v2/V2BentoGrid';
import { v2Item, v2Stagger } from '@/components/v2/v2Motion';

export default function HomePage() {
    const ctx = useV2Data();
    const { openContact, openProject } = useOutletContext() || {};
    const drivers = (ctx.skills || []).slice(0, 10);

    return (
        <V2PageShell wide>
            <motion.div variants={v2Stagger()} initial="hidden" animate="show">
                <motion.div variants={v2Item()} className="mb-6 max-w-2xl sm:mb-8">
                    <h1 className="font-display text-[clamp(1.75rem,4vw+0.5rem,3rem)] font-black leading-[1.1] tracking-tight text-slate-900 dark:text-white">
                        {ctx.headline}
                    </h1>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                        {ctx.subheading}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={openContact}
                            className="inline-flex min-h-[44px] items-center rounded-xl bg-sky-500 px-5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
                        >
                            Get in touch
                        </button>
                        <Link
                            to="/v2/projects"
                            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:border-sky-300 dark:border-white/15 dark:bg-slate-900 dark:text-white"
                        >
                            View projects
                        </Link>
                    </div>
                </motion.div>

                {drivers.length > 0 ? (
                    <motion.div
                        variants={v2Item()}
                        className="mb-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-slate-900/60 sm:mb-8"
                    >
                        <div className="mb-2 flex items-baseline gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                                Daily drivers
                            </span>
                            <span className="text-xs text-slate-400">Tools I work with</span>
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {drivers.map((s) => (
                                <span
                                    key={s.id || s.name}
                                    className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
                                >
                                    {s.name}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ) : null}

                <motion.div variants={v2Item()}>
                    <V2BentoGrid
                        displayName={ctx.displayName}
                        avatarUrl={ctx.portraitUrl}
                        tagline={ctx.tagline}
                        tags={ctx.tags}
                        projects={ctx.projects}
                        skills={ctx.skills}
                        services={ctx.services}
                        testimonials={ctx.testimonials}
                        about={ctx.about}
                        onOpenProject={openProject}
                        onContact={openContact}
                    />
                </motion.div>
            </motion.div>
        </V2PageShell>
    );
}
