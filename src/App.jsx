import { Outlet, Route, Routes } from "react-router-dom";
import ScrollManager, { BackToTop } from "./components/ScrollManager.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Community from "./pages/Community.jsx";
import Donations from "./pages/Donations.jsx";
import Transparency from "./pages/Transparency.jsx";
import MonthlyReport from "./pages/MonthlyReport.jsx";
import YearReports from "./pages/YearReports.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import { useLanguage } from "./context/LanguageContext.jsx";

function Layout() {
  const { t } = useLanguage();
  return (
    <>
      <a className="skip-link" href="#main">
        {t("common.skip")}
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main">
        <Outlet />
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
