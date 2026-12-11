import { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { api, unwrap } from '@/services/api';
import { useTheme } from '@/hooks/useTheme';
import { prefersReducedMotion } from '@/sections/landing/sectionVariants';
import ProjectCaseStudyModal from '@/components/landing/ProjectCaseStudyModal';
import V2Sidebar from '@/components/v2/V2Sidebar';
import V2BentoGrid from '@/components/v2/V2BentoGrid';
import V2ContactPanel from '@/components/v2/V2ContactPanel';

export default function PortfolioV2Page() {
    const { dark, toggle } = useTheme();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState({});
    const [activeId, setActiveId] = useState('home');
    const [mobileOpen, setMobileOpen] = useState(false);
    const [contactOpen, setContactOpen] = useState(false);
    const [projectModal, setProjectModal] = useState(null);
    const reduce = prefersReducedMotion();

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const [hero, aboutPack, services, projects, skills, team, testimonials, site] = await Promise.all([
                    api.get('/public/hero').then((r) => unwrap(r)),
                    api.get('/public/about').then((r) => unwrap(r)),
                    api.get('/public/services').then((r) => unwrap(r)),
                    api.get('/public/projects').then((r) => unwrap(r)),
                    api.get('/public/skills').then((r) => unwrap(r)),
                    api.get('/public/team').then((r) => unwrap(r)),
                    api.get('/public/testimonials').then((r) => unwrap(r)),
                    api.get('/public/site-settings').then((r) => unwrap(r)),
                ]);
                if (!cancelled) {
                    setData({ hero, aboutPack, services, projects, skills, team, testimonials, site });
                }
            } catch (e) {
                console.error(e);
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        if (!mobileOpen) return undefined;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prev;
        };
    }, [mobileOpen]);

    const site = data.site;
    const about = data.aboutPack?.about;
    const lead = (data.team || [])[0];
    const displayName = lead?.name || about?.company_name || site?.company_name || 'Landogz';
    const handle = '@landogz';
    const avatarUrl = lead?.photo_url || site?.logo_url || '';
    const tagline = data.hero?.company_tagline || about?.tagline || 'Build. Ship. Scale.';
    const headline = data.hero?.headline || 'Build it once. Ship it forever.';
    const subheading =
        data.hero?.subheading ||
        about?.description ||
        'Full-stack web development — Laravel APIs, React frontends, WordPress & Shopify builds.';

    const tags = useMemo(() => {
        const fromAbout = String(about?.tagline || '')
            .split(/[·•|,]/)
            .map((t) => t.trim())
            .filter(Boolean);
        if (fromAbout.length) return fromAbout.slice(0, 4).map((t) => t.toUpperCase());
        return (data.skills || []).slice(0, 4).map((s) => String(s.name).toUpperCase());
    }, [about?.tagline, data.skills]);

    const dailyDrivers = useMemo(() => {
        const list = data.skills || [];
        return list.length ? list.slice(0, 10) : [];
    }, [data.skills]);

    function navigateTo(id) {
        setActiveId(id);
        setMobileOpen(false);
        if (id === 'home') {
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
            return;
        }
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }

    const title = `${displayName} · Portfolio v2`;
    const desc = subheading;

    if (loading) {
        return (
            <div className="flex min-h-[100dvh] items-center justify-center bg-[#F7F5F0] dark:bg-slate-950">
                <div className="h-10 w-10 animate-pulse rounded-2xl bg-sky-400/40" aria-hidden />
                <span className="sr-only">Loading portfolio</span>
            </div>
        );
    }

    return (
        <div className="min-h-[100dvh] bg-[#F7F5F0] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={String(desc).slice(0, 160)} />
                {site?.favicon_url ? <link rel="icon" href={site.favicon_url} sizes="any" /> : null}
            </Helmet>

            <div
                className="pointer-events-none fixed inset-0 opacity-70 dark:opacity-40"
                aria-hidden
                style={{
                    backgroundImage:
                        'radial-gradient(ellipse 90% 60% at 80% -10%, rgba(91,141,239,0.18), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 90%, rgba(148,163,184,0.12), transparent 50%)',
                }}
            />

            <V2Sidebar
                site={site}
                displayName={displayName}
                handle={handle}
                avatarUrl={avatarUrl}
                activeId={activeId}
                onNavigate={navigateTo}
                dark={dark}
                onToggleTheme={toggle}
                visitLabel={null}
                mobileOpen={mobileOpen}
                onCloseMobile={() => setMobileOpen(false)}
            />

            <div className="relative lg:pl-[17.5rem]">
                {/* Mobile top bar */}
                <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200/70 bg-[#F7F5F0]/90 px-4 py-3 pt-[calc(0.75rem+env(safe-area-inset-top))] backdrop-blur-md lg:hidden dark:border-white/10 dark:bg-slate-950/90">
                    <button
                        type="button"
                        onClick={() => setMobileOpen(true)}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white dark:border-white/15 dark:bg-slate-900"
                        aria-label="Open menu"
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <p className="truncate font-display text-sm font-bold">{displayName}</p>
                    <button
                        type="button"
                        onClick={() => setContactOpen(true)}
                        className="rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold text-white dark:bg-sky-500"
                    >
                        Contact
                    </button>
                </header>

                <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:py-10">
                    <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-start sm:justify-between">
                        <motion.div
                            initial={reduce ? false : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-2xl"
                        >
                            <h1 className="font-display text-[clamp(1.75rem,4vw+0.5rem,3rem)] font-black leading-[1.1] tracking-tight text-slate-900 dark:text-white">
                                {headline}
                            </h1>
                            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                                {subheading}
                            </p>
                        </motion.div>
                        <button
                            type="button"
                            onClick={() => setContactOpen(true)}
                            className="hidden min-h-[44px] shrink-0 items-center justify-center rounded-full bg-slate-900 px-5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800 lg:inline-flex dark:bg-sky-500 dark:hover:bg-sky-400"
                        >
                            FAQs / Contact
                        </button>
                    </div>

                    {/* Daily drivers marquee */}
                    {dailyDrivers.length > 0 ? (
                        <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-slate-900/60 sm:mb-8">
                            <div className="mb-2 flex items-baseline gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                                    Daily drivers
                                </span>
                                <span className="text-xs text-slate-400">Tools I work with</span>
                            </div>
                            <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                {dailyDrivers.map((s) => (
                                    <span
                                        key={s.id || s.name}
                                        className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
                                    >
                                        {s.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    <V2BentoGrid
                        displayName={displayName}
                        avatarUrl={avatarUrl}
                        tagline={tagline}
                        tags={tags}
                        projects={data.projects}
                        skills={data.skills}
                        services={data.services}
                        testimonials={data.testimonials}
                        about={about}
                        onOpenProject={setProjectModal}
                        onContact={() => setContactOpen(true)}
                    />
                </main>
            </div>

            {/* Floating chat affordance */}
            <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-sky-500 shadow-xl shadow-sky-500/30 transition hover:scale-105 dark:border-slate-800"
                aria-label="Open contact"
            >
                {avatarUrl ? (
                    <img src={avatarUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                    <span className="font-display text-lg font-bold text-white">{displayName.charAt(0)}</span>
                )}
            </button>

            <V2ContactPanel open={contactOpen} onClose={() => setContactOpen(false)} site={site} />
            {projectModal ? <ProjectCaseStudyModal project={projectModal} onClose={() => setProjectModal(null)} /> : null}
        </div>
    );
}
