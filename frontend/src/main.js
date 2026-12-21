// Self-hosted display font (latin subset only, bundled by Vite)
import '@fontsource/dela-gothic-one/latin-400.css';
import './style.css'
import { icon, hydrateIcons } from './icons.js';
import {
    contactEmail, heroAboutText, heroStats, funFacts, experienceData,
    skillsData, educationData, projectsData
} from './data.js';

// ── Helpers ──────────────────────────────────────────────

const renderPoints = (points, className) =>
    `<ul class="${className}">${points.map(p => `<li>${p}</li>`).join('')}</ul>`;

const badgeList = (items, className) =>
    items.map(s => `<span class="${className}">${s}</span>`).join('');

// Wires up an expand/collapse toggle. The body animates via the
// `grid-template-rows: 0fr → 1fr` trick in CSS, driven by `.open` on `item`.
const makeCollapsible = (item, trigger, { labelOpen, labelClosed } = {}) => {
    const label = trigger.querySelector('.toggle-label');
    const sync = (open) => {
        trigger.setAttribute('aria-expanded', String(open));
        if (label) label.textContent = open ? labelOpen : labelClosed;
    };
    trigger.addEventListener('click', (e) => {
        // Links inside a clickable header keep working
        if (e.target.closest('a')) return;
        sync(item.classList.toggle('open'));
    });
    trigger.addEventListener('keydown', (e) => {
        if (trigger.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            trigger.click();
        }
    });
    sync(item.classList.contains('open'));
};

// ── Bio ──────────────────────────────────────────────────

document.getElementById('hero-about').innerHTML = heroAboutText.trim();

document.getElementById('hero-stats').innerHTML = heroStats.map(s =>
    `<div class="stat-chip"><strong>${s.strong}</strong><span>${s.text}</span></div>`
).join('');

document.getElementById('fun-section-container').innerHTML = `
    <div class="fun-head">
        <h3>${funFacts.title}</h3>
        <p class="fun-intro">${funFacts.intro}</p>
    </div>
    <div class="fun-grid">
        ${funFacts.items.map(item => `
            <div class="fun-item">
                <span class="fun-emoji" aria-hidden="true">${item.emoji}</span>
                <span>${item.label}</span>
            </div>`).join('')}
    </div>
`;

// ── Experience (timeline, all collapsed by default) ─────

const renderHighlights = (exp) => {
    if (!exp.highlights) return exp.description ? `<p>${exp.description}</p>` : '';
    return exp.highlights.map(h => `
        <div class="exp-highlight">
            ${h.heading ? `<div class="exp-highlight-heading">${h.heading}</div>` : ''}
            ${renderPoints(h.points, 'exp-points')}
        </div>
    `).join('');
};

const experienceContainer = document.getElementById('experience-container');
experienceData.forEach((exp) => {
    // Either an icon name from icons.js (`logoIcon`) or an image (`logoPath`)
    let logoHTML = '';
    if (exp.logoIcon) {
        logoHTML = `<span class="experience-logo">${icon(exp.logoIcon)}</span>`;
    } else if (exp.logoPath) {
        logoHTML = `<img src="${exp.logoPath}" alt="${exp.company} logo" class="experience-logo">`;
    }

    const topics = (exp.highlights || []).map(h => h.heading).filter(Boolean);

    const item = document.createElement('article');
    item.className = 'experience-item reveal';
    item.innerHTML = `
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="experience-header" tabindex="0" role="button">
            <div class="exp-left">
                ${logoHTML}
                <div class="exp-title-group">
                    <h3 class="exp-title">${exp.title}</h3>
                    <span class="exp-company">${exp.company}</span>
                </div>
            </div>
            <div class="exp-right">
                <span class="exp-date">${exp.date}</span>
                <span class="toggle-pill">
                    <span class="toggle-label"></span>
                    ${icon('chevron-down', 'toggle-chevron')}
                </span>
            </div>
        </div>
        ${exp.summary ? `<p class="exp-summary">${exp.summary}</p>` : ''}
        ${topics.length ? `<div class="exp-topics">${badgeList(topics, 'exp-topic')}</div>` : ''}
        <div class="collapsible">
            <div class="collapsible-inner">
                <div class="exp-body">
                    <div class="exp-main">${renderHighlights(exp)}</div>
                    ${exp.skills?.length ? `
                    <aside class="exp-aside">
                        <div class="mini-label">Tech</div>
                        <div class="exp-skills">${badgeList(exp.skills, 'exp-skill-badge')}</div>
                    </aside>` : ''}
                </div>
            </div>
        </div>
    `;
    makeCollapsible(item, item.querySelector('.experience-header'),
        { labelOpen: 'Less', labelClosed: 'Details' });
    experienceContainer.appendChild(item);
});

// ── Projects (single column, expandable) ────────────────

const projectsList = document.getElementById('projects-list');
projectsData.forEach(proj => {
    const linkBtn = (href, iconHTML, label) => href
        ? `<a href="${href}" target="_blank" rel="noopener" class="project-link">${iconHTML}<span>${label}</span></a>`
        : '';
    const links = [
        linkBtn(proj.pdfLink, icon('file-lines'), 'Paper'),
        linkBtn(proj.hfLink, '<span aria-hidden="true">🤗</span>', 'Hugging Face'),
        linkBtn(proj.link, icon('github'), 'Code'),
    ].join('');

    const initials = proj.title.split(' ').slice(0, 2).map(w => w[0] || '').join('').toUpperCase();
    const fitClass = proj.screenshotFit === 'contain' ? ' class="fit-contain"' : '';
    const screenshotHTML = proj.screenshot
        ? `<img src="${proj.screenshot}" alt="${proj.title} screenshot" loading="lazy" decoding="async"${fitClass}>`
        : `<div class="project-screenshot-placeholder">${initials}</div>`;

    const bodyHTML = proj.points
        ? renderPoints(proj.points, 'project-points')
        : `<p>${proj.description}</p>`;

    const card = document.createElement('article');
    card.className = `project-card reveal${proj.screenshotLayout === 'wide' ? ' layout-wide' : ''}`;
    card.innerHTML = `
        <div class="project-top">
            <div class="project-screenshot${proj.screenshotBg ? ' has-bg' : ''}"${proj.screenshotBg ? ` style="background-color: ${proj.screenshotBg}"` : ''}>${screenshotHTML}</div>
            <div class="project-body">
                ${proj.category ? `<span class="project-category">${proj.category}</span>` : ''}
                <h3>${proj.title}</h3>
                ${proj.summary ? `<p class="project-summary">${proj.summary}</p>` : ''}
                <div class="project-badges">${badgeList(proj.skills, 'project-badge')}</div>
                <div class="project-actions">
                    <div class="project-links">${links}</div>
                    <button class="project-toggle" type="button">
                        <span class="toggle-label"></span>
                        ${icon('chevron-down', 'toggle-chevron')}
                    </button>
                </div>
            </div>
        </div>
        <div class="collapsible">
            <div class="collapsible-inner">
                <div class="project-details">${bodyHTML}</div>
            </div>
        </div>
    `;
    makeCollapsible(card, card.querySelector('.project-toggle'),
        { labelOpen: 'Hide details', labelClosed: 'Show details' });
    projectsList.appendChild(card);
});

// ── Education (one card per degree) ─────────────────────

document.getElementById('education-container').innerHTML = educationData.map(edu => `
    <article class="education-item reveal">
        <div class="edu-header">
            ${edu.logo ? `<img src="${edu.logo}" alt="${edu.institution} seal" class="edu-logo" width="64" height="64" loading="lazy">` : ''}
            <div class="edu-header-text">
                <h3 class="edu-degree">${edu.degree}</h3>
                <div class="edu-institution">${edu.institution}</div>
                <div class="edu-meta">
                    <span>${edu.date}</span>
                    ${edu.location ? `<span class="edu-location">${icon('location-dot')} ${edu.location}</span>` : ''}
                </div>
            </div>
            <div class="edu-gpa-badge">GPA ${edu.gpa}</div>
        </div>
        <div class="mini-label">Achievements</div>
        <div class="edu-awards">${badgeList(edu.awards.split(', '), 'edu-award-badge')}</div>
        <div class="mini-label">Coursework</div>
        <div class="edu-coursework">${badgeList(edu.coursework.split(', '), 'edu-course-tag')}</div>
    </article>
`).join('');

// ── Skills (all categories visible) ─────────────────────

document.getElementById('skills-grid').innerHTML = skillsData.map(cat => `
    <div class="skill-card reveal">
        <div class="skill-card-head">
            ${cat.icon ? `<span class="skill-icon">${icon(cat.icon)}</span>` : ''}
            <h3>${cat.skillType}</h3>
        </div>
        <div class="skill-badges">${badgeList(cat.skillsList, 'skill-badge')}</div>
    </div>
`).join('');

document.getElementById('year').textContent = new Date().getFullYear();

// Static icon placeholders in index.html
hydrateIcons();

// ── Theme toggle (initial theme is set by the inline script in index.html) ──

const root = document.documentElement;
const themeMeta = document.querySelectorAll('meta[name="theme-color"]');
document.querySelector('.theme-toggle').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    themeMeta.forEach(m => m.setAttribute('content', next === 'dark' ? '#141519' : '#faf9f6'));
    try { localStorage.setItem('theme', next); } catch { /* private mode */ }
});

// ── Contact dialog ───────────────────────────────────────
// Plain mailto links do nothing when no mail app is configured (common on
// desktops), so every Contact button opens a dialog with copy + webmail options.

const dialog = document.getElementById('contact-dialog');
const enc = encodeURIComponent(contactEmail);
document.querySelectorAll('.contact-email-text').forEach(el => { el.textContent = contactEmail; });
document.querySelectorAll('[data-contact], #mail-app').forEach(a => { a.href = `mailto:${contactEmail}`; });
document.getElementById('mail-gmail').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc}`;
document.getElementById('mail-outlook').href = `https://outlook.office.com/mail/deeplink/compose?to=${enc}`;

document.querySelectorAll('[data-contact]').forEach(a => a.addEventListener('click', (e) => {
    if (typeof dialog.showModal !== 'function') return; // very old browser: plain mailto
    e.preventDefault();
    setMenu(false);
    dialog.showModal();
}));
dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
// Click on the backdrop closes it
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog.querySelectorAll('.mail-option').forEach(a => a.addEventListener('click', () => dialog.close()));

const copyBtn = document.getElementById('copy-email');
const copyText = async (text) => {
    // navigator.clipboard only exists on https/localhost; fall back for LAN testing
    if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
    const ta = Object.assign(document.createElement('textarea'), { value: text });
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    dialog.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
};
copyBtn.addEventListener('click', async () => {
    try {
        await copyText(contactEmail);
        copyBtn.classList.add('copied');
        copyBtn.querySelector('.copy-label').textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyBtn.querySelector('.copy-label').textContent = 'Copy';
        }, 1800);
    } catch { /* clipboard blocked: the address is still visible to select */ }
});

// ── Header: height var, scroll progress, active section ─

const header = document.getElementById('site-header');
const progress = document.getElementById('scroll-progress');

// Anchor jumps land below the sticky header (see `scroll-padding-top` in CSS)
const syncHeaderHeight = () =>
    root.style.setProperty('--header-h', `${header.offsetHeight}px`);
syncHeaderHeight();
window.addEventListener('resize', syncHeaderHeight);

const onScroll = () => {
    const max = root.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    header.classList.toggle('scrolled', window.scrollY > 8);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Highlight the nav link of the section crossing the upper part of the viewport
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === entry.target.id));
    });
}, { rootMargin: '-35% 0px -60% 0px' });
document.querySelectorAll('main section').forEach(s => sectionObserver.observe(s));

// ── Reveal-on-scroll: desktop only, and never with reduced motion ──
// On phones, content is always visible so jumping to a section never shows it mid-fade.

const revealEnabled = matchMedia('(min-width: 769px) and (prefers-reduced-motion: no-preference)').matches;
if (revealEnabled) {
    root.classList.add('reveal-on');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// ── Mobile menu ─────────────────────────────────────────

const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open) {
    hamburgerBtn.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
}

hamburgerBtn.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
// Tapping outside the open drawer closes it
document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('open') && !header.contains(e.target)) setMenu(false);
});
