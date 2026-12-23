import React from 'react';
import './AppsList.css';
import AdBanner from './AdBanner';
import {
  ExternalLink,
  ClipboardList,
  Code,
  KeyRound,
  Newspaper,
  Users,
  Type,
  Image as ImageIcon,
  Briefcase,
  Wallet,
  Building2,
} from 'lucide-react';
import { getAllApps } from '../mint-ui/all-apps';

const ICONS = {
    code: <Code size={22} className="text-purple-400" />,
    password: <KeyRound size={22} className="text-emerald-400" />,
    tasks: <ClipboardList size={22} className="text-indigo-400" />,
    text: <Type size={22} className="text-violet-400" />,
    instagram: <Users size={22} className="text-pink-400" />,
    news: <Newspaper size={22} className="text-amber-400" />,
    image: <ImageIcon size={22} className="text-cyan-400" />,
    portfolio: <Briefcase size={22} className="text-blue-400" />,
    chintamani: <Users size={22} className="text-teal-400" />,
    salary: <Wallet size={22} className="text-sky-400" />,
    shree: <Building2 size={22} className="text-yellow-500" />,
};

const APPS = getAllApps().map((app) => ({
    ...app,
    icon: ICONS[app.iconKey] || <ExternalLink size={22} className="text-blue-400" />,
}));

export default function AppsList({ mode = 'light', adClient = '', adSlot = '', onPrivacyPolicyClick = () => { } }) {
    const isDark = mode === 'dark';
    return (
        <div className={`apps-page ${isDark ? 'dark' : 'light'}`}>
            <div className="apps-container container page-container" style={{ minHeight: 'auto' }}>
                <div className="row gx-4">
                    <main className="col-12 col-lg-8 col-xxl-9">
                        <h1 className="apps-heading">All Projects</h1>
                        <p className="lead" style={{ color: isDark ? '#cbd5e1' : '#374151' }}>Every active project in the workspace. Local links open the running dev servers; deployed links open the live sites.</p>

                        <div className="apps-grid">
                            {APPS.map((app, idx) => (
                                <a key={idx} className={`app-card theme-${app.theme}`} href={app.url} target="_blank" rel="noopener noreferrer">
                                    <div className="app-card-header">
                                        <div className="app-card-header-left">
                                            <div className={`app-card-icon-wrapper theme-${app.theme}`}>
                                                {app.icon}
                                            </div>
                                            <div className="app-card-title-group">
                                                <span className="app-card-tag">{app.tag}</span>
                                                <h3 className="app-card-title">{app.title}</h3>
                                            </div>
                                        </div>
                                        <ExternalLink size={16} className="app-card-icon-external" />
                                    </div>
                                    <p className="app-card-description">{app.description}</p>
                                </a>
                            ))}
                        </div>

                        {/* Inline Ad for mobile/tablet screens — temporarily disabled
                        <div className="d-block d-lg-none mt-4">
                            <AdBanner client={adClient} slot={adSlot} mode={mode} minHeight="250px" ariaLabel="Mobile apps page ad" />
                        </div>
                        */}
                    </main>

                    {/* Ad rail — temporarily disabled
                    <aside className="col-12 col-lg-4 col-xxl-3 d-none d-lg-block">
                        <div className="home-ad-rail">
                            <AdBanner client={adClient} slot={adSlot} mode={mode} className="mb-3" minHeight="250px" ariaLabel="Apps page ad" />
                            <AdBanner client={adClient} slot={adSlot} mode={mode} className="mt-3" minHeight="250px" ariaLabel="Secondary ad" />
                        </div>
                    </aside>
                    */}
                </div>

                <footer
                    className="custom-app-footer mt-5 pt-4 pb-2 d-flex flex-wrap justify-content-between align-items-center gap-3"
                    style={{
                        borderTop: `1px solid ${isDark ? '#2d3748' : '#e5e7eb'}`,
                        color: isDark ? '#8b949e' : '#6b7280',
                        fontSize: '0.9rem'
                    }}
                >
                    <button
                        type="button"
                        className="btn btn-link p-0 footer-item-left"
                        onClick={onPrivacyPolicyClick}
                        style={{ color: '#6366f1', textDecoration: 'none', fontWeight: '600', fontSize: '0.9rem' }}
                    >
                        Privacy Policy
                    </button>
                    <span className="footer-item-center" style={{ fontWeight: '500' }}>Made with ❤️ in India</span>
                    <span className="footer-item-right">© {new Date().getFullYear()} TextMint. All rights reserved.</span>
                </footer>
            </div>
        </div>
    );
}
