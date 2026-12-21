// Inline SVG icons. Only the icons imported here end up in the bundle,
// which replaces the ~1 MB Font Awesome CDN stylesheet + webfonts.
// To add one: import it below and give it a short name in `ICONS`.
import {
    faPaperPlane, faEnvelope, faArrowDown, faArrowUp, faBriefcase,
    faScrewdriverWrench, faGraduationCap, faStar, faChevronDown, faFileLines,
    faLocationDot, faCode, faBrain, faServer, faDatabase, faGears, faRobot,
    faSun, faMoon, faCopy, faCheck, faXmark, faArrowUpRightFromSquare,
} from '@fortawesome/free-solid-svg-icons';
import { faLinkedinIn, faGithub, faCcVisa, faGoogle, faMicrosoft } from '@fortawesome/free-brands-svg-icons';

const ICONS = {
    'paper-plane': faPaperPlane,
    'envelope': faEnvelope,
    'arrow-down': faArrowDown,
    'arrow-up': faArrowUp,
    'briefcase': faBriefcase,
    'screwdriver-wrench': faScrewdriverWrench,
    'graduation-cap': faGraduationCap,
    'star': faStar,
    'chevron-down': faChevronDown,
    'file-lines': faFileLines,
    'location-dot': faLocationDot,
    'code': faCode,
    'brain': faBrain,
    'server': faServer,
    'database': faDatabase,
    'gears': faGears,
    'robot': faRobot,
    'sun': faSun,
    'moon': faMoon,
    'copy': faCopy,
    'check': faCheck,
    'xmark': faXmark,
    'external': faArrowUpRightFromSquare,
    'linkedin': faLinkedinIn,
    'github': faGithub,
    'cc-visa': faCcVisa,
    'google': faGoogle,
    'microsoft': faMicrosoft,
};

/** SVG markup for an icon name; sized by font-size via the `.ico` class. */
export const icon = (name, extraClass = '') => {
    const def = ICONS[name];
    if (!def) return '';
    const [w, h, , , path] = def.icon;
    const d = Array.isArray(path) ? path.join(' ') : path;
    return `<svg class="ico ${extraClass}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"><path fill="currentColor" d="${d}"/></svg>`;
};

/** Replaces every `<span data-icon="name">` placeholder under `root` with its SVG. */
export const hydrateIcons = (root = document) => {
    root.querySelectorAll('[data-icon]').forEach(el => {
        el.outerHTML = icon(el.dataset.icon, el.className);
    });
};
