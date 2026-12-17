import { useEffect, useLayoutEffect, useMemo } from 'react';
import { createBrowserRouter, RouterProvider, Outlet, useLocation, useMatches } from 'react-router-dom';
import HomePage from './pages/HomePage.js';
import AboutPage from './pages/AboutPage.js';
import HowToPage from './pages/HowToPage.js';
import SystemCardPage from './pages/SystemCardPage.js';
import ChatDashboardPage from './pages/ChatDashboardPage.js';
import AdminPage from './pages/AdminPage.js';
import ScenarioOverridesPage from './pages/ScenarioOverridesPage.js';
import BatchPage from './pages/BatchPage.js';
import ChatViewer from './pages/ChatViewer.js';
import RegisterPage from './pages/RegisterPage.js';
import RegisterCompletePage from './pages/RegisterCompletePage.js';
import LoginPage from './pages/LoginPage.js';
import LogoutPage from './pages/LogoutPage.js';
import ResetRequestPage from './pages/ResetRequestPage.js';
import ResetVerifyPage from './pages/ResetVerifyPage.js';
import ResetCompletePage from './pages/ResetCompletePage.js';
import { GcdsHeader, GcdsBreadcrumbs, GcdsBreadcrumbsItem, GcdsFooter } from '@gcds-core/components-react';
import StatusMessage from './components/admin/StatusMessage.js';
import { useRouteChangeFocus } from './hooks/useRouteChangeFocus.js';
import { usePageMetadata } from './hooks/usePageMetadata.js';
import { useLangToggleLang } from './hooks/useLangToggleLang.js';
import { installPagingFocusGuard } from './utils/admin/dataTableAccessibility.js';
import './styles/global.css';
import './styles/admin.css';
import './styles/chat.css';

// Site-wide DataTables paging focus hand-off (see the function's comment).
installPagingFocusGuard();
import UsersPage from './pages/UsersPage.js';
import AccountPage from './pages/AccountPage.js';
import EvalPage from './pages/EvalPage.js';
import EvalDashboardPage from './pages/EvalDashboardPage.js';
import AutoEvalDashboardPage from './pages/AutoEvalDashboardPage.js';
import DatabasePage from './pages/DatabasePage.js';
import SettingsPage from './pages/SettingsPage.js';
import VectorPage from './pages/VectorPage.js';
import { AuthProvider } from './contexts/AuthContext.js';
import { useAuth } from './contexts/AuthContext.js';
import { RoleProtectedRoute } from './components/RoleProtectedRoute.js';
import { useHasAnyRole } from './components/RoleBasedUI.js';
import MetricsPage from './pages/MetricsPage.js';
import PublicDashboardPage from './pages/PublicDashboardPage.js';
import PartnerDashboardPage from './pages/PartnerDashboardPage.js';
import AiAnalysisPage from './pages/AiAnalysisPage.js';
import TechnicalMetricsPage from './pages/TechnicalMetricsPage.js';
import SessionPage from './pages/SessionPage.js';
import ConnectivityPage from './pages/ConnectivityPage.js';
import ExperimentalAnalysisPage from './pages/experimental/ExperimentalAnalysisPage.js';
import ExperimentalDatasetsPage from './pages/experimental/ExperimentalDatasetsPage.js';
import ExperimentalCreateDatasetPage from './pages/experimental/ExperimentalCreateDatasetPage.js';
import ExperimentalBatchResultsPage from './pages/experimental/ExperimentalBatchResultsPage.js';
import ExperimentalSuitePage from './pages/experimental/ExperimentalSuitePage.js';
import NotFoundPage from './pages/404.js';
import { useTranslations } from './hooks/useTranslations.js';
import { translatePathSegments, getPath } from './utils/routes.js';
import { HOW_TOS } from './config/howTos.js';
import { PUBLIC_HOME_ROUTE_PATHS, isPublicAuthExemptPath } from './config/appRoutePaths.js';
import { getAdminFooterProps } from './utils/admin/adminFooterLinks.js';
import { normalizePathname } from './utils/normalizePathname.js';


const getAlternatePath = (currentPath, currentLang) => {
  const newLang = currentLang === 'en' ? 'fr' : 'en';

  // Split into segments. Leading slash produces an empty first segment.
  const segments = currentPath.split('/'); // ['', 'ai-answers', 'en', 'page']
  // Debug: log incoming path and computed segments
  try {
    console.debug('[getAlternatePath] currentPath:', currentPath, 'currentLang:', currentLang, 'segments:', segments);
  } catch (e) {
    // ignore in non-browser environments
  }
  const prefixes = ['ai-answers', 'reponses-ia'];

  const hadPrefix = segments[1] && prefixes.includes(segments[1]);

  // Determine where the language would appear (after prefix if present, else first segment)
  const langIndex = hadPrefix ? 2 : 1;
  const hasLang = segments[langIndex] === 'en' || segments[langIndex] === 'fr';

  // Compute the rest of path after the language (if present) or after the prefix/first
  const restSegments = hasLang ? segments.slice(langIndex + 1) : segments.slice(langIndex);

  // If original had a prefix, map the new language to its canonical prefix.
  const langToPrefix = { en: 'ai-answers', fr: 'reponses-ia' };

  const newSegments = [''];
  if (hadPrefix) {
    newSegments.push(langToPrefix[newLang]);
  }

  // Always include the language segment (when toggling we include it explicitly).
  newSegments.push(newLang);

  if (restSegments && restSegments.length) {
    newSegments.push(...translatePathSegments(restSegments, currentLang, newLang));
  }

  const result = newSegments.join('/') || `/${newLang}`;
  try {
    console.debug('[getAlternatePath] hadPrefix:', hadPrefix, 'langIndex:', langIndex, 'hasLang:', hasLang, 'restSegments:', restSegments, 'result:', result);
  } catch (e) {
    // ignore
  }
  return result;
};

// Compute both the current language and the alternate lang href (preserving search/hash).
// Returns an object: { alternateLangHref, currentLang }
// Exported for direct unit testing (App.computeAlternateLangHref.test.js) - this is
// shared logic that drives the site-wide EN/FR header toggle for every route,
// document.documentElement.lang, and OG/SEO metadata, so it's covered directly
// rather than only indirectly through a full App render.
export const computeAlternateLangHref = (location) => {
  // location is the object from react-router; pathname does not include protocol/host
  try {
    console.debug('[computeAlternateLangHref] location:', location);
  } catch (e) {
    // ignore
  }

  const path = (location && location.pathname) || '/';
  const pathSegments = path.split('/');
  // Debug: show computed path and segments
  try {
    console.debug('[computeAlternateLangHref] path:', path, 'pathSegments:', pathSegments);
  } catch (e) {
    // ignore
  }
  const prefixes = { 'ai-answers': 'en', 'reponses-ia': 'fr' };

  // Detect host-based prefix (subdomain) like ai-answers.alpha.canada.ca
  // react-router's location object doesn't include `hostname`/`protocol` in the
  // browser; fall back to `window.location` when available.
  const runtimeHostname = (location && location.hostname) || (typeof window !== 'undefined' && window.location && window.location.hostname) || '';
  const runtimeProtocol = (location && location.protocol) || (typeof window !== 'undefined' && window.location && window.location.protocol) || '';
  // Use host (may include port) for replacement so we can preserve ports like :3000
  const runtimeHostWithPort = (typeof window !== 'undefined' && window.location && window.location.host) || runtimeHostname;
  const hostPrefixMatch = runtimeHostname.match(/^(ai-answers|reponses-ia)(?:\.|$)/);
  const hostPrefix = hostPrefixMatch ? hostPrefixMatch[1] : null;
  const hadHostPrefix = !!hostPrefix;

  let currentLang = 'en';
  if (pathSegments[1] === 'en' || pathSegments[1] === 'fr') {
    currentLang = pathSegments[1];
  } else if (pathSegments[1] && prefixes[pathSegments[1]]) {
    if (pathSegments[2] === 'en' || pathSegments[2] === 'fr') {
      currentLang = pathSegments[2];
    } else {
      currentLang = prefixes[pathSegments[1]]; // infer from path prefix
    }
  } else if (pathSegments[2] && (pathSegments[2] === 'en' || pathSegments[2] === 'fr')) {
    currentLang = pathSegments[2];
  } else if (hadHostPrefix) {
    // Infer language from host prefix when path doesn't contain language or site prefix
    currentLang = prefixes[hostPrefix] || currentLang;
  }

  try {
    console.debug('[computeAlternateLangHref] hostname:', runtimeHostname, 'hostPrefix:', hostPrefix, 'hadHostPrefix:', hadHostPrefix, 'currentLang:', currentLang);
  } catch (e) {
    // ignore
  }

  const search = (location && location.search) || (typeof window !== 'undefined' ? window.location.search : '');
  const hash = (location && location.hash) || (typeof window !== 'undefined' ? window.location.hash : '');

  // Review mode (?chat=...&review=1&adminLang=...): the route's own `lang`
  // (this path segment) is pinned to the reviewed chat's own pageLanguage -
  // WCAG 3.1.2 / official-languages.md Rule 2, never collapsed to a
  // different language than what the end user actually saw - so it must
  // never change on toggle. Only `adminLang` (the reviewing admin's own UI
  // language - ChatReviewPage.js's H1/nav, this App shell's own
  // header/footer/status banner, and ChatInterface.js's inline eval tooling
  // all key off it, per HomePage.js's `adminLang` derivation) should follow
  // the toggle here. The chat transcript itself (bubbles, citation heading)
  // is keyed off `lang`, untouched by this branch, so it stays put too.
  const searchParams = new URLSearchParams(search);
  if (searchParams.get('review') === '1') {
    const effectiveAdminLang = searchParams.get('adminLang') || currentLang;
    const newAdminLang = effectiveAdminLang === 'en' ? 'fr' : 'en';
    searchParams.set('adminLang', newAdminLang);
    const alternateLangHref = `${path}?${searchParams.toString()}${hash || ''}`;
    return { alternateLangHref, currentLang: effectiveAdminLang };
  }

  const alternatePath = getAlternatePath(path, currentLang);

  // If the original site uses a host prefix (subdomain), toggle that subdomain
  // and return an absolute URL; otherwise return a relative path. Use the
  // runtimeProtocol/runtimeHostWithPort computed above and preserve search/hash
  // by falling back to window.location when react-router's location doesn't
  // include them.
  const langToPrefix = { en: 'ai-answers', fr: 'reponses-ia' };
  const newLang = currentLang === 'en' ? 'fr' : 'en';
  let alternateLangHref;
  if (hadHostPrefix) {
    // Replace the first label of the hostname while preserving any port.
    const [hostOnly, port] = runtimeHostWithPort.split(':');
    const hostLabels = hostOnly.split('.');
    hostLabels[0] = langToPrefix[newLang];
    const newHost = hostLabels.join('.') + (port ? ':' + port : '');
    const search = (location && location.search) || (typeof window !== 'undefined' ? window.location.search : '');
    const hash = (location && location.hash) || (typeof window !== 'undefined' ? window.location.hash : '');
    alternateLangHref = `${runtimeProtocol}//${newHost}${alternatePath}${search || ''}${hash || ''}`;
  } else {
    const search = (location && location.search) || (typeof window !== 'undefined' ? window.location.search : '');
    const hash = (location && location.hash) || (typeof window !== 'undefined' ? window.location.hash : '');
    alternateLangHref = `${alternatePath}${search || ''}${hash || ''}`;
  }

  try {
    console.debug('[computeAlternateLangHref] currentLang:', currentLang, 'alternatePath:', alternatePath, 'alternateLangHref:', alternateLangHref);
  } catch (e) {
    // ignore
  }

  return { alternateLangHref, currentLang };
};

const NotFoundRoute = () => {
  const location = useLocation();
  const { currentLang } = computeAlternateLangHref(location);
  return <NotFoundPage lang={currentLang} />;
};

const AppLayout = () => {
  const location = useLocation();

  const { alternateLangHref, currentLang } = computeAlternateLangHref(location);
  const { t } = useTranslations(currentLang);
  const { currentUser, sessionWarningVisible, loading: authLoading } = useAuth();
  const requireAuthForChat = typeof window !== 'undefined' && window.RUNTIME_CONFIG && window.RUNTIME_CONFIG.REQUIRE_AUTH_FOR_CHAT;
  const matches = useMatches();
  const is404 = matches.some(m => m.handle?.is404);
  const isAdminOrPartner = useHasAnyRole(['admin', 'partner']);
  // Chat review is the chat page plus ?review=1, so it has no admin route to
  // flag. Role is checked for both: anyone can open a review URL, and
  // signed-out visitors briefly sit on a protected route before the redirect.
  const isChatReview = PUBLIC_HOME_ROUTE_PATHS.includes(normalizePathname(location.pathname))
    && new URLSearchParams(location.search).get('review') === '1';
  const onAdminFooterPage = matches.some(m => m.handle?.adminFooter) || isChatReview;
  const adminFooter = isAdminOrPartner && onAdminFooterPage;
  // No footer until the sign-in check is done, so it never shows the public
  // links and then swaps (the page body waits for the same check).
  const hideFooter = onAdminFooterPage && authLoading;
  const adminFooterProps = useMemo(
    () => (adminFooter ? getAdminFooterProps(currentLang, t) : {}),
    [adminFooter, currentLang, t]
  );
  // isChatReviewMode/skipRouteFocus derivation and the <title>/meta-tag
  // effect used to live inline here - extracted to usePageMetadata.js (see
  // its own header for why no existing library replaces it).
  const { skipRouteFocus } = usePageMetadata(currentLang, t, currentUser?.role);

  // Moves focus to <main> on every navigate()-driven route change (see
  // useRouteChangeFocus.js for the full reasoning) - fixes ExperimentalSuitePage.js,
  // ExperimentalAnalysisPage.js, RegisterPage.js/ResetVerifyPage.js/
  // ResetCompletePage.js for free, wired once here instead of per call site.
  const mainRef = useRouteChangeFocus(location.key, { skip: skipRouteFocus });

  // Set the html lang attribute synchronously (before paint/microtasks) so that
  // GCDS web components (gcds-header, gcds-footer) resolve the correct language
  // the first time their componentWillLoad reads the ancestor [lang] attribute.
  // A useEffect here fires too late: it runs after those components have already
  // initialized off the stale <html lang="en"> from index.html, briefly rendering
  // untranslated skip-link and footer text on French page loads.
  useLayoutEffect(() => {
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  // Puts lang on the header's language link, which GC DS leaves off.
  useLangToggleLang(currentLang);

  useEffect(() => {
    // Removed the auth expiration checker setup
  }, []);

  // Track virtual page views ONLY for public pages (not admin routes)
  useEffect(() => {
    const isPublicPage = location.pathname === '/en' || location.pathname === '/fr' || location.pathname === '/';

    if (isPublicPage && typeof window !== 'undefined' && window._satellite) {
      window._satellite.track('pageview');
    }
  }, [location.pathname]);

  // <title>/lang/dcterms/og/twitter meta-tag updates now live in
  // usePageMetadata.js (see above).

  return (
    <>
      {/* header-chrome is flex (see global.css) so the Beta banner can carry
          `order: -1` - it renders after GcdsHeader in the DOM (its skip link
          lives in shadow DOM, so anything ahead of it in light DOM sat ahead
          of the skip link too, on every route). `order` only changes visual
          position, so sighted users see the banner first as before, while AT
          reading order now goes straight to the header/skip link. */}
      <div className="header-chrome">
        <GcdsHeader
          lang={currentLang}
          langHref={alternateLangHref}
          skipToHref="#main-content"
        >
          <GcdsBreadcrumbs slot="breadcrumb">
            {/* Show AI Answers breadcrumb on About, system card and 404 pages */}
            {(location.pathname.includes('/en/about') || location.pathname.includes('/fr/a-propos') ||
              location.pathname.includes(getPath('system-card', 'en')) || location.pathname.includes(getPath('system-card', 'fr')) || is404) && (
              <GcdsBreadcrumbsItem href={currentLang === 'fr' ? '/fr' : '/en'}>
                {t('notFound.breadcrumb')}
              </GcdsBreadcrumbsItem>
            )}
            {/* The card is reached from the About page, so About is its
                parent crumb. */}
            {(location.pathname.includes(getPath('system-card', 'en')) || location.pathname.includes(getPath('system-card', 'fr'))) && (
              <GcdsBreadcrumbsItem href={getPath('about', currentLang)}>
                {t('aboutPage.title')}
              </GcdsBreadcrumbsItem>
            )}
          </GcdsBreadcrumbs>
        </GcdsHeader>
        {!is404 && (
          <section className="alpha-top">
            <div className="container">
              <small>
                <span className="alpha-label">{t('homepage.status.label')}</span>&nbsp;&nbsp;
                {t('homepage.status.description')}
              </small>
            </div>
          </section>
        )}
      </div>
      {/* Was GcdsNotice — its render is a plain <section>, no role/aria-live at
          all (verified against its compiled source), so this box got
          silently inserted into the DOM with zero announcement to screen
          reader users whenever sessionWarningVisible flipped true mid-task.
          GcdsNotice is fine for static, in-page content that doesn't change;
          this appears/disappears, so it needs StatusMessage, which announces
          it through the shared live announcer. See
          docs/coding-agent-docs/status-and-error-messaging.md. No explicit
          focus-move — this is ambient, non-blocking info (same category as
          other StatusMessage successes that don't move focus), not a
          blocking error like AnnouncedError's model. */}
      {currentUser && sessionWarningVisible && !isPublicAuthExemptPath(location.pathname, requireAuthForChat) && (
        <div className="container-custom mb-400">
          <StatusMessage variant="warning">
            <p><strong>{t('auth.sessionWarning.title')}</strong></p>
            <p>{t('auth.sessionWarning.message')}</p>
          </StatusMessage>
        </div>
      )}
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {/* Outlet will be replaced by the matching route's element */}
        <Outlet />
      </main>
      {/* Remount when switching between admin and public footer, as a safeguard
          against admin links lingering in GcdsFooter's stored link objects. */}
      {!hideFooter && (
        <GcdsFooter
          key={adminFooter ? 'admin' : 'default'}
          display={is404 ? 'full' : 'compact'}
          lang={currentLang}
          {...adminFooterProps}
        />
      )}
    </>
  );
};

export default function App() {
  const router = useMemo(() => {
    const homeEn = <HomePage lang="en" />;
    const homeFr = <HomePage lang="fr" />;
    const runtimeHostname = (typeof window !== 'undefined' && window.location && window.location.hostname) || '';
    const hostPrefixMatch = runtimeHostname.match(/^(ai-answers|reponses-ia)(?:\.|$)/);
    const defaultLang = hostPrefixMatch && hostPrefixMatch[1] === 'reponses-ia' ? 'fr' : 'en';
    const homeDefault = defaultLang === 'fr' ? homeFr : homeEn;
    const requireAuthForChat = typeof window !== 'undefined' && window.RUNTIME_CONFIG && window.RUNTIME_CONFIG.REQUIRE_AUTH_FOR_CHAT;
    // skipRouteFocus: ChatInterface's own async textarea autofocus lives
    // only on this route - see useRouteChangeFocus's `skip` option and its
    // call site in AppLayout for why the generic route-change focus hook
    // has to stay out of its way here rather than racing it.
    // canadaCaTitle: public pages get "- Canada.ca" on their <title> (see
    // pageTitle.js).
    const homeRouteEntries = PUBLIC_HOME_ROUTE_PATHS.map((path) => ({
      path,
      element: path === '/fr' ? homeFr : homeEn,
      handle: { skipRouteFocus: true, canadaCaTitle: true },
    }));
    homeRouteEntries[0] = { path: '/', element: homeDefault, handle: { skipRouteFocus: true, canadaCaTitle: true } };

    // TODO: most route paths here (and in config/appRoutePaths.js) are
    // hardcoded strings that duplicate ROUTE_SLUGS. Switch them all to
    // getPath(name, lang) in their own PR, with a test that every route
    // matches its getPath() value, so a slug rename can't silently 404.
    const publicRoutes = [
      ...(requireAuthForChat ? [] : homeRouteEntries),
      { path: '/en/about', element: <AboutPage lang="en" /> },
      { path: '/fr/a-propos', element: <AboutPage lang="fr" /> },
      { path: getPath('system-card', 'en'), element: <SystemCardPage lang="en" /> },
      { path: getPath('system-card', 'fr'), element: <SystemCardPage lang="fr" /> },
      { path: '/en/signin', element: <LoginPage lang="en" />, handle: { titleKey: 'login.title' } },
      { path: '/fr/se-connecter', element: <LoginPage lang="fr" />, handle: { titleKey: 'login.title' } },
      { path: '/en/reset-request', element: <ResetRequestPage lang="en" />, handle: { titleKey: 'reset.request.title' } },
      { path: '/fr/reinitialisation', element: <ResetRequestPage lang="fr" />, handle: { titleKey: 'reset.request.title' } },
      { path: '/en/reset-verify', element: <ResetVerifyPage lang="en" />, handle: { titleKey: 'reset.verify.title' } },
      { path: '/fr/verification-reinitialisation', element: <ResetVerifyPage lang="fr" />, handle: { titleKey: 'reset.verify.title' } },
      { path: '/en/reset-complete', element: <ResetCompletePage lang="en" />, handle: { titleKey: 'reset.complete.title' } },
      { path: '/fr/reinitialisation-reussie', element: <ResetCompletePage lang="fr" />, handle: { titleKey: 'reset.complete.title' } },
      { path: '/en/register', element: <RegisterPage lang="en" />, handle: { titleKey: 'signup.title' } },
      { path: '/fr/s-inscrire', element: <RegisterPage lang="fr" />, handle: { titleKey: 'signup.title' } },
      { path: '/en/register-complete', element: <RegisterCompletePage lang="en" />, handle: { titleKey: 'signup.complete.title' } },
      { path: '/fr/finaliser-inscription', element: <RegisterCompletePage lang="fr" />, handle: { titleKey: 'signup.complete.title' } },
      { path: '/en/logout', element: <LogoutPage lang="en" /> },
      { path: '/fr/deconnexion', element: <LogoutPage lang="fr" /> },
      { path: '*', element: <NotFoundRoute />, handle: { is404: true, titleKey: 'notFound.title', canadaCaTitle: true } }
    ];

    const protectedRoutes = [
      ...(requireAuthForChat ? [
        ...homeRouteEntries.map((route) => ({
          ...route,
          roles: ['admin', 'partner'],
        })),
      ] : []),
      { path: '/en/chat-dashboard', element: <ChatDashboardPage lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'admin.chatDashboard.title' } },
      { path: '/fr/tableau-de-bord', element: <ChatDashboardPage lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'admin.chatDashboard.title' } },
      { path: '/en/admin', element: <AdminPage lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'admin.title', partnerTitleKey: 'admin.partnerTitle' } },
      { path: '/fr/admin', element: <AdminPage lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'admin.title', partnerTitleKey: 'admin.partnerTitle' } },
      { path: '/en/batch', element: <BatchPage lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'batch.title' } },
      { path: '/fr/lot', element: <BatchPage lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'batch.title' } },
      { path: '/en/chat-viewer', element: <ChatViewer lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'logging.title' } },
      { path: '/fr/visualiseur-de-clavardage', element: <ChatViewer lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'logging.title' } },
      { path: '/en/account', element: <AccountPage lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'account.title' } },
      { path: '/fr/compte', element: <AccountPage lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'account.title' } },
      { path: '/en/users', element: <UsersPage lang="en" />, roles: ['admin'], handle: { titleKey: 'users.title' } },
      { path: '/fr/utilisateurs', element: <UsersPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'users.title' } },
      { path: '/en/eval', element: <EvalPage lang="en" />, roles: ['admin'], handle: { titleKey: 'admin.navigation.eval' } },
      { path: '/fr/evaluation', element: <EvalPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'admin.navigation.eval' } },
      { path: '/en/eval-dashboard', element: <EvalDashboardPage lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'admin.evalDashboard.title' } },
      { path: '/fr/tableau-de-bord-evaluation', element: <EvalDashboardPage lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'admin.evalDashboard.title' } },
      { path: '/en/auto-eval-dashboard', element: <AutoEvalDashboardPage lang="en" />, roles: ['admin'], handle: { titleKey: 'admin.autoEvalDashboard.title' } },
      { path: '/fr/tableau-de-bord-auto-evaluation', element: <AutoEvalDashboardPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'admin.autoEvalDashboard.title' } },
      { path: '/en/metrics', element: <MetricsPage lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'metrics.title' } },
      { path: '/fr/metriques', element: <MetricsPage lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'metrics.title' } },
      { path: '/en/public-dashboard', element: <PublicDashboardPage lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'publicDashboard.title' } },
      { path: '/fr/tableau-de-bord-public', element: <PublicDashboardPage lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'publicDashboard.title' } },
      { path: '/en/partner-dashboard', element: <PartnerDashboardPage lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'partnerDashboard.title' } },
      { path: '/fr/tableau-de-bord-partenaire', element: <PartnerDashboardPage lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'partnerDashboard.title' } },
      { path: getPath('ai-analysis', 'en'), element: <AiAnalysisPage lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'admin.aiAnalysis.title' } },
      { path: getPath('ai-analysis', 'fr'), element: <AiAnalysisPage lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'admin.aiAnalysis.title' } },
      { path: '/en/technical-metrics', element: <TechnicalMetricsPage lang="en" />, roles: ['admin'], handle: { titleKey: 'technicalMetrics.title' } },
      { path: '/fr/metriques-techniques', element: <TechnicalMetricsPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'technicalMetrics.title' } },
      { path: '/en/sessions', element: <SessionPage lang="en" />, roles: ['admin'], handle: { titleKey: 'admin.session.title' } },
      { path: '/fr/sessions', element: <SessionPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'admin.session.title' } },
      { path: '/en/scenario-overrides', element: <ScenarioOverridesPage lang="en" />, roles: ['admin', 'partner'], handle: { titleKey: 'scenarioOverrides.title' } },
      { path: '/fr/derogation-scenarios', element: <ScenarioOverridesPage lang="fr" />, roles: ['admin', 'partner'], handle: { titleKey: 'scenarioOverrides.title' } },
      { path: '/en/settings', element: <SettingsPage lang="en" />, roles: ['admin'], handle: { titleKey: 'settings.title' } },
      { path: '/fr/parametres', element: <SettingsPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'settings.title' } },
      { path: '/en/database', element: <DatabasePage lang="en" />, roles: ['admin'], handle: { titleKey: 'admin.database.title' } },
      { path: '/fr/base-de-donnees', element: <DatabasePage lang="fr" />, roles: ['admin'], handle: { titleKey: 'admin.database.title' } },
      { path: '/en/vector', element: <VectorPage lang="en" />, roles: ['admin'], handle: { titleKey: 'vector.title' } },
      { path: '/fr/vecteur', element: <VectorPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'vector.title' } },
      { path: '/en/connectivity', element: <ConnectivityPage lang="en" />, roles: ['admin'], handle: { titleKey: 'connectivity.title' } },
      { path: '/fr/connectivite', element: <ConnectivityPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'connectivity.title' } },
      // No titleKey: HowToPage is markdown-driven (useMarkdownWithFrontmatter)
      // and already sets its own document.title from frontmatter via
      // __CUSTOM_METADATA_ACTIVE, which this effect's isCustomMetadataPage
      // check already skips - a titleKey here would just be dead code.
      ...HOW_TOS.flatMap((howTo) => ([
        {
          path: getPath(howTo.route, 'en'),
          element: <HowToPage lang="en" howToId={howTo.id} />,
          roles: ['admin', 'partner'],
        },
        {
          path: getPath(howTo.route, 'fr'),
          element: <HowToPage lang="fr" howToId={howTo.id} />,
          roles: ['admin', 'partner'],
        },
      ])),
      { path: '/en/experimental/analysis', element: <ExperimentalAnalysisPage lang="en" />, roles: ['admin'], handle: { titleKey: 'experimental.analysis.title' } },
      { path: '/fr/experimental/analyse', element: <ExperimentalAnalysisPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'experimental.analysis.title' } },
      { path: '/en/experimental/datasets', element: <ExperimentalDatasetsPage lang="en" />, roles: ['admin'], handle: { titleKey: 'experimental.datasets.title' } },
      { path: '/fr/experimental/ensembles-de-donnees', element: <ExperimentalDatasetsPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'experimental.datasets.title' } },
      { path: '/en/experimental/create-dataset', element: <ExperimentalCreateDatasetPage lang="en" />, roles: ['admin'], handle: { titleKey: 'experimental.datasets.createDatasetTitle' } },
      { path: '/fr/experimental/creer-ensemble-de-donnees', element: <ExperimentalCreateDatasetPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'experimental.datasets.createDatasetTitle' } },
      { path: '/en/experimental/analysis/:batchId', element: <ExperimentalBatchResultsPage lang="en" />, roles: ['admin'], handle: { titleKey: 'experimental.results.title' } },
      { path: '/fr/experimental/analyse/:batchId', element: <ExperimentalBatchResultsPage lang="fr" />, roles: ['admin'], handle: { titleKey: 'experimental.results.title' } },
      { path: '/en/experimental/suites/:datasetId', element: <ExperimentalSuitePage lang="en" />, roles: ['admin'], handle: { titleKey: 'experimental.suite.title' } },
      { path: '/fr/experimental/suites-de-tests/:datasetId', element: <ExperimentalSuitePage lang="fr" />, roles: ['admin'], handle: { titleKey: 'experimental.suite.title' } }
    ];

    // sessions routes are defined in the protectedRoutes array above

    return createBrowserRouter([
      {
        element: (
          <AuthProvider>
            <AppLayout />
          </AuthProvider>
        ),
        children: [
          ...publicRoutes,
          ...protectedRoutes.map(route => ({
            path: route.path,
            // Chat home is only here when REQUIRE_AUTH_FOR_CHAT is on (staging);
            // it keeps the public footer anyway.
            handle: PUBLIC_HOME_ROUTE_PATHS.includes(route.path)
              ? route.handle
              : { ...route.handle, adminFooter: true },
            element: (
              <RoleProtectedRoute roles={route.roles} lang={route.path === '/fr' || route.path.startsWith('/fr/') ? 'fr' : 'en'}>
                {route.element}
              </RoleProtectedRoute>
            )
          }))
        ]
      }
    ]);
  }, []);

  return (
    <RouterProvider router={router} />
  );
}
