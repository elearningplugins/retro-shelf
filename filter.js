// Adult-content and Flash filter for Retro Shelf: loaded by index.html before the app script.

/** archive.org collections that hold adult or hidden-from-search items. */
const BLOCKED_COLLECTIONS = ['softwarelibrary_mature', 'deemphasize', 'no-preview'];
/** Adult terms in Lucene form: a trailing * matches any ending, quotes match a phrase. */
const BLOCKED_TERMS = ['fuck*', 'porn*', 'hentai*', 'sex', 'sexy*', 'sexual*', 'sexo*', 'sexx*', 'sextris', 'erotic*', 'eroge*', 'nude*', 'nudity', 'naked', 'nsfw', 'xxx*', 'lust', 'lustful', 'lusty', 'slut*', 'whore*', 'bitch*', 'cunt*', 'cock', 'cocks', 'pussy', 'penis*', 'vagina*', 'orgasm*', 'horny', 'lewd*', 'smut*', 'playboy*', 'playmate*', 'loli', 'lolita', 'lolicon', 'boob*', 'tits', 'titty', 'titties', 'bimbo*', 'strip', 'stripclub*', '"strip club"', 'stripper*', 'striptease', 'strippoker*', 'stripjak*', 'strip101', 'strip102', 'stiffy', 'softporn*', 'rule34', '"strip poker"', '"leisure suit"', '"larry vales"', '"custer\'s revenge"', '"dr. ruth"'];
const BLOCKED_SUBJECTS = [...BLOCKED_TERMS, 'adult', 'mature', '18+'];

function termToRegex(term) {
  if (term.startsWith('"')) return `\\b${term.slice(1, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\W+')}\\b`;
  if (term.endsWith('*')) return `\\b${term.slice(0, -1)}`;
  return `\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\w)`;
}
const BLOCKED_TITLE_RE = new RegExp(BLOCKED_TERMS.map(termToRegex).join('|'), 'i');
const BLOCKED_SUBJECT_RE = new RegExp(BLOCKED_SUBJECTS.map(termToRegex).join('|'), 'i');

/** Puts a title in matchable form: underscores become spaces and "comic strip" stops counting as "strip". */
function normalizeTitle(t) {
  return String(t).replace(/_/g, ' ').replace(/comic\W+strip/gi, 'comic');
}

function asList(v) { return Array.isArray(v) ? v : v ? [v] : []; }

/** True when an item's title, tags or collections mark it as adult content. */
function isBlocked(doc) {
  if (asList(doc.collection).some((c) => BLOCKED_COLLECTIONS.includes(c))) return true;
  if (asList(doc.title).some((t) => BLOCKED_TITLE_RE.test(normalizeTitle(t))) || BLOCKED_TITLE_RE.test(normalizeTitle(doc.identifier || ''))) return true;
  return asList(doc.subject).some((s) => String(s).split(/[;,]/).some((part) => BLOCKED_SUBJECT_RE.test(part)));
}

/** archive.org's Flash collections; their Shockwave games that run in DOSBox stay. */
const FLASH_COLLECTIONS = ['softwarelibrary_flash', 'flash_repair_shop'];

/** True when an item needs archive.org's Flash player (Ruffle), which Retro Shelf leaves out. */
function isFlash(meta) {
  return /^ruffle/.test(String((meta && meta.emulator) || ''));
}

/** True for a Flash collection, such as Software Library: Flash Games. */
function isFlashCollection(id) {
  return FLASH_COLLECTIONS.includes(id) || /^softwarelibrary_flash/.test(id);
}

/** The search-query clauses that leave adult items and Flash out of archive.org results. */
function blockedClauses() {
  return ` AND -emulator:ruffle* AND -(collection:(${FLASH_COLLECTIONS.join(' OR ')}) AND -emulator:dosbox*)`
    + ` AND -collection:(${BLOCKED_COLLECTIONS.join(' OR ')})`
    + ` AND -title:(${BLOCKED_TERMS.join(' OR ')})`
    + ` AND -subject:(${BLOCKED_SUBJECTS.map((s) => (s === '18+' ? '"18+"' : s)).join(' OR ')})`;
}
