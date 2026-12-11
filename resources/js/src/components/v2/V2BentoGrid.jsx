import { motion } from 'framer-motion';
import { workExperience } from '@/data/workExperience';
import { prefersReducedMotion } from '@/sections/landing/sectionVariants';

const card =
    'rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_8px_30px_rgba(59,130,246,0.06)] backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80 dark:shadow-none sm:p-5';

export default function V2BentoGrid({
    displayName,
    avatarUrl,
    tagline,
    tags,
    projects,
    skills,
    services,
    testimonials,
    about,
    onOpenProject,
    onContact,
}) {
    const reduce = prefersReducedMotion();
    const featuredProjects = (projects || []).slice(0, 4);
    const topSkills = (skills || []).slice(0, 8);
    const topServices = (services || []).slice(0, 5);
    const topTestimonials = (testimonials || []).slice(0, 2);
    const focusRole = workExperience[0]?.role || 'Full-Stack Developer';
    const focusLine = about?.mission || about?.tagline || 'API-first builds that ship and stay maintainable.';

    return (
        <div id="home" className="grid gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
            {/* Intro — tall left */}
            <motion.article
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className={`${card} relative overflow-hidden lg:col-span-4 lg:row-span-2`}
                id="about"
            >
                <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-sky-400/20 blur-2xl" />
                <div className="relative">
                    <div className="relative mx-auto w-fit">
                        {avatarUrl ? (
                            <img
                                src={avatarUrl}
                                alt={displayName}
                                className="h-44 w-44 rounded-2xl object-cover object-top ring-[3px] ring-sky-400 sm:h-52 sm:w-52"
                            />
                        ) : (
                            <div className="flex h-44 w-44 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-slate-100 font-display text-5xl font-bold text-sky-700 ring-[3px] ring-sky-400 sm:h-52 sm:w-52 dark:from-sky-900/40 dark:to-slate-800 dark:text-sky-300">
                                {(displayName || 'L').charAt(0)}
                            </div>
                        )}
                        <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-sky-500 text-white shadow-lg">
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                                <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </span>
                    </div>
                    <p className="mt-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                        Hi, I&apos;m
                    </p>
                    <h2 className="mt-1 text-center font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                        {displayName}
                    </h2>
                    {tags?.length ? (
                        <p className="mt-3 text-center text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                            {tags.join(' · ')}
                        </p>
                    ) : null}
                    <p className="mt-4 text-center font-display text-lg font-semibold text-slate-800 dark:text-slate-100">
                        {tagline}
                    </p>
                    <p className="mt-3 text-center text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {about?.description
                            ? String(about.description).slice(0, 160) + (about.description.length > 160 ? '…' : '')
                            : focusLine}
                    </p>
                    <button
                        type="button"
                        onClick={onContact}
                        className="mt-5 flex w-full min-h-[44px] items-center justify-center rounded-xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-400"
                    >
                        Get in touch
                    </button>
                </div>
            </motion.article>

            {/* Projects */}
            <motion.article
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className={`${card} lg:col-span-5`}
                id="projects"
            >
                <CardHeader icon={<FolderGlyph />} title="Projects" />
                <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
                    {featuredProjects.length ? (
                        featuredProjects.map((p) => (
                            <button
                                key={p.id || p.slug}
                                type="button"
                                onClick={() => onOpenProject?.(p)}
                                className="group overflow-hidden rounded-xl border border-slate-100 bg-slate-50 text-left transition hover:border-sky-300 dark:border-white/10 dark:bg-slate-800/60"
                            >
                                {p.thumbnail_url ? (
                                    <img
                                        src={p.thumbnail_url}
                                        alt=""
                                        className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex aspect-[4/3] items-end bg-gradient-to-br from-slate-800 to-sky-900 p-3">
                                        <span className="line-clamp-2 text-xs font-semibold text-white">{p.title}</span>
                                    </div>
                                )}
                                <p className="truncate px-2 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                                    {p.title}
                                </p>
                            </button>
                        ))
                    ) : (
                        <p className="col-span-2 text-sm text-slate-500">Projects will show here once published.</p>
                    )}
                </div>
            </motion.article>

            {/* Skills / builds */}
            <motion.article
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className={`${card} lg:col-span-3`}
                id="skills"
            >
                <CardHeader icon={<BotGlyph />} title="Stack" />
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    Tools and languages I ship with day to day.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                    {topSkills.map((s) => (
                        <span
                            key={s.id || s.name}
                            className="rounded-lg border border-sky-100 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-300"
                        >
                            {s.name}
                        </span>
                    ))}
                </div>
            </motion.article>

            {/* Focus */}
            <motion.article
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className={`${card} lg:col-span-4`}
                id="experience"
            >
                <CardHeader icon={<RocketGlyph />} title="Focus" />
                <p className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">{focusRole}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{focusLine}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                    {(workExperience[0]?.tech || []).slice(0, 5).map((t) => (
                        <span
                            key={t}
                            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-white/10 dark:text-slate-300"
                        >
                            {t}
                        </span>
                    ))}
                </div>
                <p className="mt-4 text-xs text-slate-500">
                    {workExperience.length} roles · {workExperience[0]?.period}
                </p>
            </motion.article>

            {/* Services */}
            <motion.article
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className={`${card} lg:col-span-4`}
                id="services"
            >
                <CardHeader icon={<LayersGlyph />} title="Services" />
                <ul className="mt-4 space-y-2.5">
                    {topServices.length ? (
                        topServices.map((s, i) => (
                            <li key={s.id || s.title} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-[11px] font-bold text-sky-700 dark:text-sky-300">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <span className="truncate font-medium">{s.title || s.name}</span>
                            </li>
                        ))
                    ) : (
                        <li className="text-sm text-slate-500">Services coming soon.</li>
                    )}
                </ul>
            </motion.article>

            {/* Testimonials */}
            <motion.article
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className={`${card} lg:col-span-4`}
                id="testimonials"
            >
                <CardHeader icon={<QuoteGlyph />} title="Testimonials" />
                <div className="mt-4 space-y-3">
                    {topTestimonials.length ? (
                        topTestimonials.map((t) => (
                            <blockquote
                                key={t.id}
                                className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 dark:border-white/10 dark:bg-slate-800/50"
                            >
                                <p className="line-clamp-3 text-sm text-slate-700 dark:text-slate-300">
                                    “{t.message || t.quote || t.content}”
                                </p>
                                <footer className="mt-2 text-xs font-semibold text-slate-900 dark:text-white">
                                    {t.client_name || t.name}
                                    {t.company || t.role ? (
                                        <span className="font-normal text-slate-500">
                                            {' '}
                                            · {t.company || t.role}
                                        </span>
                                    ) : null}
                                </footer>
                            </blockquote>
                        ))
                    ) : (
                        <p className="text-sm text-slate-500">Client feedback will appear here.</p>
                    )}
                </div>
            </motion.article>
        </div>
    );
}

function CardHeader({ icon, title }) {
    return (
        <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                {icon}
            </span>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{title}</h3>
        </div>
    );
}

function FolderGlyph() {
    return (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
        </svg>
    );
}
function BotGlyph() {
    return (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
    );
}
function RocketGlyph() {
    return (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
    );
}
function LayersGlyph() {
    return (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7l8-4 8 4-8 4-8-4zm0 6l8 4 8-4M4 13l8 4 8-4" />
        </svg>
    );
}
function QuoteGlyph() {
    return (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7.17 6A5.17 5.17 0 002 11.17V18h6.83v-6.83H5.66A3.66 3.66 0 019.32 7.5L7.17 6zm12 0A5.17 5.17 0 0014 11.17V18h6.83v-6.83h-3.17A3.66 3.66 0 0121.32 7.5L19.17 6z" />
        </svg>
    );
}
