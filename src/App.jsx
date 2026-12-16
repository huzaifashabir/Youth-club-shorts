import { lazy, Suspense } from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import ScrollManager, { BackToTop } from './components/ScrollManager.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import { useLanguage } from './context/LanguageContext.jsx';

const About = lazy(() => import('./pages/About.jsx'));
const Community = lazy(() => import('./pages/Community.jsx'));
const Donations = lazy(() => import('./pages/Donations.jsx'));
const Transparency = lazy(() => import('./pages/Transparency.jsx'));
const MonthlyReport = lazy(() => import('./pages/MonthlyReport.jsx'));
const YearReports = lazy(() => import('./pages/YearReports.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function Layout() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip-link" href="#main">{t('common.skip')}</a>
      <ScrollManager />
      <Navbar />
      <main id="main">
        <div key={pathname} className="page-enter">
          <Suspense fallback={<div className="page-loading" aria-hidden="true" />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="community" element={<Community />} />
        <Route path="donations" element={<Donations />} />
        <Route path="transparency" element={<Transparency />} />
        <Route path="transparency/:year" element={<YearReports />} />
        <Route path="transparency/:year/:month" element={<MonthlyReport />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
