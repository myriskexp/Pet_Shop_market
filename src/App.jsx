import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LabelList, Cell } from "recharts";
import { content, chartData } from "./content.js";
import myriskexpLogo from "./assets/myriskexp-logo.png";

const BLUE = "#2563eb";
const NAVY = "#1e3a5f";
const TEAL = "#0891b2";
const AMBER = "#d97706";

const Section = ({ id, title, children }) => (
  <section id={id} className="mb-12 scroll-mt-20">
    <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-600 pb-2 mb-5">{title}</h2>
    {children}
  </section>
);

const SubSection = ({ title, children }) => (
  <div className="mb-8">
    <h3 className="text-lg font-semibold text-slate-700 mb-3">{title}</h3>
    {children}
  </div>
);

const KPI = ({ label, value, sub }) => (
  <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg p-4 border border-slate-200 text-center">
    <div className="text-2xl font-bold text-blue-700">{value}</div>
    <div className="text-sm font-medium text-slate-600 mt-1">{label}</div>
    {sub && <div className="text-xs text-slate-500 mt-2 leading-snug">{sub}</div>}
  </div>
);

const Table = ({ headers, rows, total }) => (
  <div className="overflow-x-auto mb-3">
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th key={i} className="bg-slate-700 text-white px-3 py-2 text-left font-medium border border-slate-600 align-top">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
            {row.map((cell, j) => (
              <td key={j} className="px-3 py-2 border border-slate-200 text-slate-700 align-top">{cell}</td>
            ))}
          </tr>
        ))}
        {total && (
          <tr className="bg-blue-50 font-semibold">
            {total.map((cell, j) => (
              <td key={j} className="px-3 py-2 border border-slate-200 text-slate-800">{cell}</td>
            ))}
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

const Callout = ({ type = "info", title, children }) => {
  const styles = {
    info: "bg-blue-50 border-blue-400 text-blue-900",
    warning: "bg-amber-50 border-amber-500 text-amber-900",
  };
  return (
    <div className={`border-l-4 ${styles[type]} p-4 rounded-r-lg mb-4 text-sm leading-relaxed`}>
      {title && <div className="font-semibold mb-1">{title}</div>}
      {children}
    </div>
  );
};

const Note = ({ children }) => <p className="text-xs text-slate-500 leading-relaxed mb-4">{children}</p>;

const ChartBox = ({ title, note, height = 260, children }) => (
  <figure className="border border-slate-200 rounded-lg p-3 mb-4 bg-white" role="img" aria-label={title}>
    <figcaption className="text-sm font-medium text-slate-700 mb-2">{title}</figcaption>
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>{children}</ResponsiveContainer>
    </div>
    {note && <div className="text-xs text-slate-500 mt-2">{note}</div>}
  </figure>
);

const fmt = (lang) => (n, d = 1) =>
  n.toLocaleString(lang === "es" ? "es-CO" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("psm-lang");
      if (saved === "es" || saved === "en") return saved;
    } catch { /* sin almacenamiento */ }
    return typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("en") ? "en" : "es";
  });
  const [active, setActive] = useState("resumen");
  const t = content[lang];
  const f = fmt(lang);
  const ev = t.evidence;

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.docTitle;
    try { localStorage.setItem("psm-lang", lang); } catch { /* sin almacenamiento */ }
  }, [lang, t]);

  useEffect(() => {
    const ids = t.nav.map((n) => n.id);
    const onScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 120) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [t]);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const chainsData = chartData.chains.map((c) => ({ name: c.key, v: c.v }));
  const denomData = ev.denomBars.map((name, i) => ({ name, v: chartData.denominators[i] }));
  const usData = chartData.usRanges.map((c) => ({ name: c.key, r: c.r }));
  const salesData = ev.salesBars.map((name, i) => ({ name, v: chartData.sales[i] }));
  const foodData = ev.catsBars.map((name, i) => ({ name, v: chartData.food[i] }));

  const axisTick = { fontSize: 12, fill: "#475569" };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-800">
      {/* Cabecera */}
      <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900 text-white px-4 sm:px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start justify-between gap-4 mb-4">
            <a href="https://github.com/myriskexp" target="_blank" rel="noreferrer" title="MyRiskExp">
              <img src={myriskexpLogo} alt="MyRiskExp" className="h-12 w-12 md:h-14 md:w-14 drop-shadow" />
            </a>
            <div className="flex rounded overflow-hidden border border-blue-300 text-xs font-semibold" role="group" aria-label={t.langLabel}>
              {["es", "en"].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-3 py-1.5 ${lang === l ? "bg-white text-blue-900" : "bg-transparent text-blue-100 hover:bg-white/10"}`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <div className="text-xs tracking-wide text-blue-300 mb-3">{t.kicker}</div>
          <h1 className="text-2xl sm:text-3xl font-bold leading-tight">{t.title}</h1>
        </div>
      </header>

      {/* Navegación por anclas */}
      <nav className="sticky top-0 z-10 bg-white border-b border-slate-200 shadow-sm" aria-label="Secciones">
        <div className="max-w-5xl mx-auto overflow-x-auto">
          <div className="flex gap-1 py-2 px-2">
            {t.nav.map((s) => (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors ${active === s.id ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* 1. Resumen */}
        <Section id="resumen" title={t.summary.title}>
          <p className="mb-2"><strong>{t.summary.decisionLabel}</strong> {t.summary.decision}</p>
          <p className="mb-4"><strong>{t.summary.answerLabel}</strong> {t.summary.answer}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {t.summary.kpis.map((k, i) => <KPI key={i} {...k} />)}
          </div>
          <ul className="list-disc pl-5 space-y-2 mb-4 text-sm leading-relaxed">
            {t.summary.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
          <Callout type="warning">{t.summary.limits}</Callout>
        </Section>

        {/* 2. Contexto */}
        <Section id="contexto" title={t.context.title}>
          <ul className="space-y-2 text-sm leading-relaxed">
            {t.context.items.map(([label, text], i) => (
              <li key={i}><strong>{label}</strong> {text}</li>
            ))}
          </ul>
        </Section>

        {/* 3. Evidencia */}
        <Section id="evidencia" title={ev.title}>
          <SubSection title={ev.sizeTitle}>
            <Table headers={ev.sizeHeaders} rows={ev.sizeRows} />
            <Callout type="warning" title={ev.warnTitle}>{ev.warn}</Callout>
          </SubSection>

          <SubSection title={ev.colTitle}>
            <Table headers={ev.colHeaders} rows={ev.colRows} total={ev.colTotal} />
            <Note>{ev.colNote}</Note>
            <ChartBox title={ev.colChartTitle} height={240}>
              <BarChart data={chainsData} margin={{ top: 16, right: 16, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={axisTick} />
                <YAxis tick={axisTick} />
                <Tooltip formatter={(v) => f(v, 1)} />
                <Bar dataKey="v" fill={NAVY} isAnimationActive={false}>
                  <LabelList dataKey="v" position="top" formatter={(v) => f(v, 1)} style={{ fontSize: 12, fill: "#334155" }} />
                </Bar>
              </BarChart>
            </ChartBox>
          </SubSection>

          <SubSection title={ev.denomTitle}>
            <Table headers={ev.denomHeaders} rows={ev.denomRows} />
            <Note>{ev.denomNote}</Note>
            <ChartBox title={ev.denomChartTitle} height={200}>
              <BarChart data={denomData} layout="vertical" margin={{ top: 4, right: 40, left: 8, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 12]} tick={axisTick} unit="%" />
                <YAxis type="category" dataKey="name" width={150} tick={axisTick} />
                <Tooltip formatter={(v) => `${f(v, 1)}%`} />
                <Bar dataKey="v" isAnimationActive={false}>
                  {denomData.map((_, i) => <Cell key={i} fill={i === 0 ? TEAL : BLUE} />)}
                  <LabelList dataKey="v" position="right" formatter={(v) => `${f(v, 1)}%`} style={{ fontSize: 12, fill: "#334155" }} />
                </Bar>
              </BarChart>
            </ChartBox>
          </SubSection>

          <SubSection title={ev.usTitle}>
            <Table headers={ev.usHeaders} rows={ev.usRows} />
            <Note>{ev.usNote}</Note>
            <ChartBox title={ev.usChartTitle} note={ev.usChartNote} height={260}>
              <BarChart data={usData} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 25]} tick={axisTick} unit="%" />
                <YAxis type="category" dataKey="name" width={110} tick={axisTick} />
                <Tooltip formatter={(v) => `${v[0]}% – ${v[1]}%`} />
                <Bar dataKey="r" fill={AMBER} isAnimationActive={false} />
              </BarChart>
            </ChartBox>
            <ChartBox title={ev.salesTitle} height={200}>
              <BarChart data={salesData} layout="vertical" margin={{ top: 4, right: 40, left: 8, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 16]} tick={axisTick} />
                <YAxis type="category" dataKey="name" width={130} tick={axisTick} />
                <Tooltip formatter={(v) => f(v, 2)} />
                <Bar dataKey="v" isAnimationActive={false}>
                  {salesData.map((_, i) => <Cell key={i} fill={[NAVY, BLUE, TEAL][i]} />)}
                  <LabelList dataKey="v" position="right" formatter={(v) => f(v, v < 10 ? 2 : 1)} style={{ fontSize: 12, fill: "#334155" }} />
                </Bar>
              </BarChart>
            </ChartBox>
          </SubSection>

          <SubSection title={ev.somTitle}>
            <Table headers={ev.somHeaders} rows={ev.somRows} />
            <Note>{ev.somNote}</Note>
          </SubSection>

          <SubSection title={ev.catsTitle}>
            <p className="text-sm leading-relaxed mb-3">{ev.cats}</p>
            <ChartBox title={ev.catsChartTitle} height={180}>
              <BarChart data={foodData} layout="vertical" margin={{ top: 4, right: 40, left: 8, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 5]} tick={axisTick} />
                <YAxis type="category" dataKey="name" width={70} tick={axisTick} />
                <Tooltip formatter={(v) => f(v, 2)} />
                <Bar dataKey="v" fill={NAVY} isAnimationActive={false}>
                  <LabelList dataKey="v" position="right" formatter={(v) => f(v, 2)} style={{ fontSize: 12, fill: "#334155" }} />
                </Bar>
              </BarChart>
            </ChartBox>
          </SubSection>
        </Section>

        {/* 4. Implicaciones */}
        <Section id="implicaciones" title={t.implications.title}>
          <p className="text-sm mb-3">{t.implications.intro}</p>
          <Table headers={t.implications.headers} rows={t.implications.rows} />
          <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed">
            {t.implications.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        </Section>

        {/* 5. Cómo lo sabemos */}
        <Section id="como-sabemos" title={t.how.title}>
          <ul className="space-y-2 text-sm leading-relaxed mb-4">
            {t.how.items.map(([label, text], i) => (
              <li key={i}><strong>{label}</strong> {text}</li>
            ))}
          </ul>
          <Callout type="info">
            <strong>{t.how.sourcesLabel}</strong> {t.how.sources}
          </Callout>
          <p className="text-sm text-slate-600">
            {t.how.code}{" "}
            <a className="underline text-blue-700" href="https://github.com/myriskexp/Pet_Shop_market" target="_blank" rel="noreferrer">
              github.com/myriskexp/Pet_Shop_market
            </a>
          </p>
        </Section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 text-xs text-slate-500 space-y-1">
          <div>{t.footer.by}</div>
          <div>
            GitHub:{" "}
            <a className="underline" href="https://github.com/myriskexp" target="_blank" rel="noreferrer">
              https://github.com/myriskexp
            </a>
          </div>
          <div>{t.footer.rights}</div>
        </div>
      </footer>
    </div>
  );
}
