import { Link } from 'react-router-dom';

const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'projects', label: 'Projects', icon: FolderIcon },
    { id: 'skills', label: 'Skills', icon: ToolsIcon },
    { id: 'testimonials', label: 'Testimonials', icon: QuoteIcon },
    { id: 'services', label: 'Services', icon: LayersIcon },
    { id: 'about', label: 'About', icon: UserIcon },
    { id: 'experience', label: 'Experience', icon: BriefcaseIcon },
];

export default function V2Sidebar({
    site,
    displayName,
    handle,
    avatarUrl,
    activeId,
    onNavigate,
    dark,
    onToggleTheme,
    visitLabel,
    mobileOpen,
    onCloseMobile,
}) {
    const social = site?.social_links || {};
    const year = new Date().getFullYear();

    const body = (
        <>
            <div className="flex items-start gap-3">
                <div className="relative shrink-0">
                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt=""
                            className="h-14 w-14 rounded-2xl object-cover ring-2 ring-sky-400/80"
                        />
                    ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 font-display text-lg font-bold text-sky-700 ring-2 ring-sky-400/80 dark:text-sky-300">
                            {(displayName || 'L').charAt(0)}
                        </div>
                    )}
                    <span
                        className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-sky-500 text-white shadow"
                        aria-hidden
                    >
                        <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                            <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </span>
                </div>
                <div className="min-w-0 pt-0.5">
                    <p className="truncate font-display text-base font-bold text-slate-900 dark:text-white">
                        {displayName}
                    </p>
                    <p className="truncate text-sm text-sky-600 dark:text-sky-400">{handle}</p>
                    {visitLabel ? (
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{visitLabel}</p>
                    ) : null}
                </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
                <SocialBtn href={social.facebook} label="Facebook">
                    <FacebookIcon />
                </SocialBtn>
                <SocialBtn href={social.linkedin} label="LinkedIn">
                    <LinkedInIcon />
                </SocialBtn>
                <SocialBtn href={social.github} label="GitHub">
                    <GitHubIcon />
                </SocialBtn>
                <SocialBtn href={social.twitter || social.x} label="X">
                    <XIcon />
                </SocialBtn>
                <button
                    type="button"
                    onClick={onToggleTheme}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-600 shadow-sm transition hover:border-sky-300 hover:text-sky-600 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300"
                    aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                    {dark ? (
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                            />
                        </svg>
                    ) : (
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                            />
                        </svg>
                    )}
                </button>
            </div>

            <nav className="mt-6 flex flex-1 flex-col gap-1" aria-label="Portfolio sections">
                {navItems.map(({ id, label, icon: Icon }) => {
                    const active = activeId === id;
                    return (
                        <button
                            key={id}
                            type="button"
                            onClick={() => onNavigate(id)}
                            className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-left text-sm font-medium transition ${
                                active
                                    ? 'bg-slate-200/80 text-slate-900 dark:bg-white/10 dark:text-white'
                                    : 'text-slate-600 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:bg-white/5'
                            }`}
                        >
                            <Icon className="h-4 w-4 shrink-0 opacity-80" />
                            {label}
                        </button>
                    );
                })}
            </nav>

            <div className="mt-auto border-t border-slate-200/80 pt-4 dark:border-white/10">
                <Link
                    to="/"
                    className="mb-3 block text-xs font-medium text-sky-600 hover:underline dark:text-sky-400"
                >
                    ← Classic portfolio (v1)
                </Link>
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-500">
                    © {year} {site?.company_name || displayName}. All rights reserved.
                </p>
            </div>
        </>
    );

    return (
        <>
            {/* Desktop sidebar */}
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-[17.5rem] flex-col border-r border-slate-200/70 bg-[#F7F5F0]/95 p-5 pt-[calc(1.25rem+env(safe-area-inset-top))] backdrop-blur-md lg:flex dark:border-white/10 dark:bg-slate-950/95">
                {body}
            </aside>

            {/* Mobile drawer */}
            {mobileOpen ? (
                <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
                    <button
                        type="button"
                        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
                        aria-label="Close menu"
                        onClick={onCloseMobile}
                    />
                    <aside className="absolute inset-y-0 left-0 flex w-[min(100%,18rem)] flex-col border-r border-slate-200/70 bg-[#F7F5F0] p-5 pt-[calc(1.25rem+env(safe-area-inset-top))] shadow-xl dark:border-white/10 dark:bg-slate-950">
                        <div className="mb-3 flex justify-end">
                            <button
                                type="button"
                                onClick={onCloseMobile}
                                className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 dark:text-slate-300"
                                aria-label="Close menu"
                            >
                                <span className="text-2xl leading-none">×</span>
                            </button>
                        </div>
                        {body}
                    </aside>
                </div>
            ) : null}
        </>
    );
}

function SocialBtn({ href, label, children }) {
    if (!href) return null;
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-600 shadow-sm transition hover:border-sky-300 hover:text-sky-600 dark:border-white/10 dark:bg-slate-800 dark:text-slate-300"
        >
            {children}
        </a>
    );
}

function HomeIcon({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4h4v4a1 1 0 001 1h3a1 1 0 001-1V10" />
        </svg>
    );
}
function FolderIcon({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
        </svg>
    );
}
function ToolsIcon({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    );
}
function QuoteIcon({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
    );
}
function LayersIcon({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l9 4.5-9 4.5L3 6.5 12 2zm0 9l9 4.5-9 4.5-9-4.5L12 11z" />
        </svg>
    );
}
function UserIcon({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
    );
}
function BriefcaseIcon({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    );
}
function FacebookIcon() {
    return (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.4V9.85c0-2.37 1.4-3.68 3.56-3.68 1.03 0 2.11.18 2.11.18v2.32h-1.19c-1.17 0-1.54.73-1.54 1.48v1.78h2.62l-.42 2.9h-2.2V22c4.78-.75 8.44-4.91 8.44-9.93z" />
        </svg>
    );
}
function LinkedInIcon() {
    return (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
        </svg>
    );
}
function GitHubIcon() {
    return (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path
                fillRule="evenodd"
                d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0112 6.84c.85.004 1.71.12 2.51.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .26.18.59.69.48A10.01 10.01 0 0022 12.26C22 6.58 17.52 2 12 2z"
                clipRule="evenodd"
            />
        </svg>
    );
}
function XIcon() {
    return (
        <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M18.9 2H22l-6.78 7.75L23.1 22h-6.3l-4.93-6.45L6.2 22H3.1l7.25-8.29L.9 2h6.45l4.45 5.9L18.9 2zm-1.1 18h1.72L6.3 3.9H4.45L17.8 20z" />
        </svg>
    );
}
