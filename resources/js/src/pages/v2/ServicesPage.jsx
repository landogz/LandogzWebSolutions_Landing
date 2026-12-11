import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { useV2Data } from '@/components/v2/V2DataContext';
import V2PageShell from '@/components/v2/V2PageShell';
import { v2CardClass, v2Item, v2Stagger } from '@/components/v2/v2Motion';

export default function ServicesPage() {
    const { services } = useV2Data();
    const { openContact } = useOutletContext() || {};
    const list = services || [];

    return (
        <V2PageShell
            eyebrow="Services"
            title="Catch. Build. Ship."
            subtitle="API-first backends, polished frontends, and commerce builds that stay maintainable."
        >
            <motion.div
                variants={v2Stagger()}
                initial="hidden"
                animate="show"
                className="grid gap-4 sm:grid-cols-2"
            >
                {list.length ? (
                    list.map((s, i) => (
                        <motion.article key={s.id || s.title} variants={v2Item()} className={v2CardClass}>
                            <span className="text-xs font-bold tracking-widest text-sky-600 dark:text-sky-400">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                                {s.title || s.name}
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                {s.description || s.short_description}
                            </p>
                        </motion.article>
                    ))
                ) : (
                    <p className="text-sm text-slate-500">Services coming soon.</p>
                )}
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className={`${v2CardClass} mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between`}
            >
                <p className="text-sm text-slate-600 dark:text-slate-400">
                    Have a build in mind? Tell me the stack, timeline, and outcome you need.
                </p>
                <button
                    type="button"
                    onClick={openContact}
                    className="inline-flex min-h-[44px] shrink-0 items-center rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white dark:bg-sky-500"
                >
                    Get in touch
                </button>
            </motion.div>
        </V2PageShell>
    );
}
