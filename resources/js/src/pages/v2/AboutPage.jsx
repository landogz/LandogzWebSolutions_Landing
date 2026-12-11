import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { useV2Data } from '@/components/v2/V2DataContext';
import V2PageShell from '@/components/v2/V2PageShell';
import { v2CardClass, v2Item, v2Stagger } from '@/components/v2/v2Motion';

export default function AboutPage() {
    const { displayName, portraitUrl, about, aboutPack, tagline, tags } = useV2Data();
    const { openContact } = useOutletContext() || {};
    const stats = aboutPack?.stats || [];
    const values = aboutPack?.values || [];

    return (
        <V2PageShell
            eyebrow="About"
            title={`Hi, I'm ${displayName.split(' ')[0]}.`}
            subtitle={about?.mission || 'I build the systems that keep products shipping when nobody is watching the backlog.'}
        >
            <motion.div variants={v2Stagger()} initial="hidden" animate="show" className="grid gap-6 lg:grid-cols-12">
                <motion.div variants={v2Item()} className="lg:col-span-5">
                    <div className={`${v2CardClass} overflow-hidden p-0`}>
                        <img
                            src={portraitUrl}
                            alt={displayName}
                            className="aspect-[4/5] w-full object-cover object-top"
                        />
                    </div>
                    {tags?.length ? (
                        <p className="mt-4 text-center text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                            {tags.join(' · ')}
                        </p>
                    ) : null}
                </motion.div>

                <motion.div variants={v2Item()} className="lg:col-span-7">
                    <div className={v2CardClass}>
                        <p className="font-display text-2xl font-bold leading-snug text-slate-900 dark:text-white sm:text-3xl">
                            {tagline}
                        </p>
                        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                            {about?.description}
                        </p>
                        {about?.vision ? (
                            <p className="mt-4 text-base leading-relaxed text-slate-500 dark:text-slate-500">
                                {about.vision}
                            </p>
                        ) : null}
                        <button
                            type="button"
                            onClick={openContact}
                            className="mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white dark:bg-sky-500"
                        >
                            Get in touch
                        </button>
                    </div>

                    {stats.length ? (
                        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {stats.map((s) => (
                                <div key={s.id || s.label} className={`${v2CardClass} text-center`}>
                                    <p className="font-display text-2xl font-black text-sky-600 dark:text-sky-400">
                                        {s.value}
                                    </p>
                                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                                        {s.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : null}
                </motion.div>
            </motion.div>

            {values.length ? (
                <motion.div
                    variants={v2Stagger()}
                    initial="hidden"
                    animate="show"
                    className="mt-6 grid gap-4 md:grid-cols-3"
                >
                    {values.map((v) => (
                        <motion.article key={v.id || v.label} variants={v2Item()} className={v2CardClass}>
                            <div className="text-2xl" aria-hidden>
                                {v.icon}
                            </div>
                            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                                {v.label}
                            </h2>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{v.description}</p>
                        </motion.article>
                    ))}
                </motion.div>
            ) : null}
        </V2PageShell>
    );
}
