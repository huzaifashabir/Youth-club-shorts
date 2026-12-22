import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CaseList from "../components/CaseList.jsx";
import ShareBar from "../components/ShareBar.jsx";
import DonationGroupCta from "../components/DonationGroupCta.jsx";
import { findReport, getNeighbours } from "../utils/reports.js";
import { formatPKR, periodLabel } from "../utils/accounting.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import useMeta from "../utils/useMeta.js";

export default function MonthlyReport() {
  const { year, month } = useParams();
  const { t } = useLanguage();
  const report = findReport(year, month);
  const tm = (m) => t(`months.${m}`);
  const label = report ? periodLabel(report, tm) : "";
  useMeta(
    report ? `${label} — ${t("meta.report.title")}` : t("meta.notFound.title"),
    report
      ? `${t("meta.report.desc")} (${periodLabel(report)})`
      : t("meta.notFound.desc"),
  );

  if (!report) {
    return (
      <section className="section report-nf">
        <div className="container">
          <h1>{t("report.notFoundTitle")}</h1>
          <p>{t("report.notFoundText")}</p>
          <Link to="/transparency" className="btn btn--dark">
            <ArrowLeft size={18} aria-hidden="true" className="flip-rtl" />{" "}
            {t("common.back")}
          </Link>
        </div>
      </section>
    );
  }

  const { previous, next } = getNeighbours(report);
  const n = report.caseCount;

  return (
    <>
      <header className="rhead">
        <div className="container">
          <Link to={`/transparency/${report.year}`} className="rhead__back">
            <ArrowLeft size={18} aria-hidden="true" className="flip-rtl" />{" "}
            {t("report.backYear", { year: report.year })}
          </Link>
          <h1>{label}</h1>
          <dl className="stats stats--dark stats--three rhead__stats">
            <div className="stat">
              <dt>{t("rep.total")}</dt>
              <dd dir="ltr">{formatPKR(report.total)}</dd>
            </div>
            <div className="stat">
              <dt>{t("rep.spent")}</dt>
              <dd dir="ltr">{formatPKR(report.spend)}</dd>
            </div>
            <div className="stat">
              <dt>{t("rep.left")}</dt>
              <dd dir="ltr">{formatPKR(report.left)}</dd>
            </div>
          </dl>
          <ShareBar report={report} />
          {report.demo && (
            <p className="rhead__demo">
              <span className="tag tag--demo">{t("common.exampleData")}</span>{" "}
              {t("common.exampleNote")}
            </p>
          )}
        </div>
      </header>

      <section className="section rbody">
        <div className="container">
          <div className="rbody__single">
            <h2 className="rbody__title">
              {t("rep.listTitle")}{" "}
              <span>{n === 1 ? t("rep.oneCase") : t("rep.nCases", { n })}</span>
            </h2>
            {n > 0 ? (
              <CaseList cases={report.cases} />
            ) : (
              <p className="rcard__none">{t("rep.noSpend")}</p>
            )}
            {report.note && (
              <p className="rside__cut" dir="auto">
                {report.note}
              </p>
            )}
          </div>
        </div>
        <nav className="container rnav" aria-label="Report navigation">
          {previous ? (
            <Link to={previous.path} className="rnav__prev">
              <ArrowLeft size={18} aria-hidden="true" className="flip-rtl" />{" "}
              {t("report.previous")}: {periodLabel(previous, tm)}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={next.path} className="rnav__next">
              {t("report.next")}: {periodLabel(next, tm)}{" "}
              <ArrowRight size={18} aria-hidden="true" className="flip-rtl" />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </section>
      <DonationGroupCta />
    </>
  );
}
