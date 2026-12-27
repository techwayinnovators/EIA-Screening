import { useMemo, useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, Wallet, Users, BriefcaseBusiness, Sprout, Wheat, Droplets,
  Store, MapPinned, Building2, ShieldCheck, Factory, Landmark, FileSpreadsheet,
  Download, Upload, CheckCircle2, Eye, EyeOff, ChevronRight, FileText,
} from "lucide-react";
import economicData from "../data_economic.json";
import "../styles/economic-parameters.css";

type Block = { type: "paragraph"; text: string } | { type: "note"; text: string; tables?: string[][][] } | { type: "table"; rows: string[][] };
type EconomicSection = { id: string; title: string; sourceHeading: string; blocks: Block[] };
const sections = economicData as EconomicSection[];
const icons = [Wallet, Users, BriefcaseBusiness, Sprout, Droplets, Store, MapPinned, Building2, ShieldCheck, Factory, Landmark];

const templates: Record<string, { id: string; title: string; file: string }[]> = {
  "1": [{ id: "household", title: "Household Income Status", file: "1.4.1 EIA_Economic_Household_Income_Status_Template.xlsx" }],
  "2": [{ id: "employment", title: "Employment Generation", file: "1.4.2 EIA_Economic_Employment_Generation_Template.xlsx" }],
  "3": [{ id: "direct-indirect", title: "Direct and Indirect Employment Generation", file: "1.4.3 EIA_Economic_Direct_Indirect_Employment_Generation_Template.xlsx" }],
  "4": [
    { id: "agriculture", title: "Agricultural Production and Allied Activities", file: "1.4.4 EIA_Economic_Agricultural_Production_Allied_Activities_Template.xlsx" },
    { id: "crop", title: "Crop Production", file: "1.4.5 EIA_Economic_Crop_Production_Template.xlsx" },
  ],
  "5": [{ id: "irrigation", title: "Irrigation and Livestock", file: "1.4.6 EIA_Economic_Irrigation_and_Livestock_Template.xlsx" }],
  "6": [{ id: "business", title: "Local Business and Trades", file: "1.4.7 EIA_Economic_Local_Business_and_Trades_Template.xlsx" }],
};

const safeRead = <T,>(key: string, fallback: T): T => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; }
  catch { return fallback; }
};

function parseChoices(expected: string): string[] {
  const colon = expected.indexOf(":");
  if (colon < 0) return [];
  return expected.slice(colon + 1).split(/,|;(?=\s*[A-Z])/).map((x) => x.trim()).filter(Boolean);
}

function fieldKind(expected: string): "yesno" | "multiselect" | "select" | "date" | "number" | "textarea" | "text" {
  const e = expected.toLowerCase();
  if (/yes\s*\/\s*no|yes\/no/.test(e)) return "yesno";
  if (e.includes("multiple selection")) return "multiselect";
  if (e.includes("selection")) return "select";
  if (e.includes("date")) return "date";
  if (e.includes("numeric") || e.includes("number of") || e.includes("numeric:")) return "number";
  if (e.includes("text") || e.includes("description")) return "textarea";
  return "text";
}

function InputForQuestion({ id, expected, value, onChange }: { id: string; expected: string; value: string; onChange: (value: string) => void }) {
  const kind = fieldKind(expected);
  const choices = parseChoices(expected);
  const unitMatch = expected.match(/(?:Numeric|number|Date|Text)[^:]*:\s*(.*)$/i);
  const hint = unitMatch?.[1] || expected;
  if (kind === "yesno") return <div className="eco-radio-group">{["Yes", "No", ...(expected.toLowerCase().includes("not applicable") ? ["Not applicable"] : []), ...(expected.toLowerCase().includes("not known") ? ["Not known"] : [])].map((v) => <label key={v}><input type="radio" name={id} checked={value === v} onChange={() => onChange(v)} />{v}</label>)}</div>;
  if (kind === "select") return <select id={id} value={value} onChange={(e) => onChange(e.target.value)}><option value="">Select an option</option>{choices.map((c) => <option key={c} value={c}>{c}</option>)}</select>;
  if (kind === "multiselect") {
    const selected = value ? value.split("||") : [];
    return <div className="eco-check-grid">{choices.map((c) => <label key={c}><input type="checkbox" checked={selected.includes(c)} onChange={(e) => onChange(e.target.checked ? [...selected, c].join("||") : selected.filter((x) => x !== c).join("||"))} />{c}</label>)}</div>;
  }
  if (kind === "textarea") return <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={hint} rows={3} />;
  return <input id={id} type={kind === "number" ? "number" : kind === "date" ? "date" : "text"} min={kind === "number" ? "0" : undefined} step={kind === "number" ? "any" : undefined} value={value} onChange={(e) => onChange(e.target.value)} placeholder={kind === "number" ? hint : "Enter response"} />;
}


function FormattedNote({ text }: { text: string }) {
  const lines = text.replace(/\s+(?=(?:Survey tips|Important(?: methodological distinction| methodological point)?|Data sources|Reporting tip|Methods|Formulas(?:\s*[–-]\s*[^:]+)?)\s*:)/gi, "\n").split(/\n+/).map((line) => line.trim()).filter(Boolean);
  return <div className="eco-note-content">{lines.map((line, index) => {
    const heading = /^(Formulas(?:\s*[–-]\s*[^:]+)?|Data sources|Survey tips|Important(?: methodological distinction| methodological point)?|Reporting tip|Methods|Additional calculations(?:\s*[–-]\s*[^:]+)?|Note)\s*:?$/i.test(line) || /^(Formulas(?:\s*[–-]\s*[^:]+)?|Data sources|Survey tips|Important(?: methodological distinction| methodological point)?|Reporting tip|Methods|Additional calculations(?:\s*[–-]\s*[^:]+)?|Note)\s*:/i.test(line);
    const formula = /(?:=|÷|×|%)/.test(line) && !heading;
    if (heading) { const parts = line.match(/^([^:]+):?\s*(.*)$/); return <div className="eco-note-line" key={index}><strong>{parts?.[1]}</strong>{parts?.[2] && <p>{parts[2]}</p>}</div>; }
    return <p className={formula ? "eco-formula-line" : ""} key={index}>{formula && <span aria-hidden="true">• </span>}{line}</p>;
  })}</div>;
}


function TemplateRows({ items, uploadedFiles, savedFileNames, fileInputs, handleFile, downloadUpdated }: any) {
  return <section className="eco-template-card"><div className="eco-template-head"><div><h3><FileSpreadsheet size={18} /> Excel data template</h3><p>Download the relevant workbook, complete it and upload the filled workbook.</p></div></div>{items.filter(Boolean).map((t: any) => <div className="eco-upload-row" key={t.id}><div className="eco-template-name"><strong>{t.title}</strong><small>{uploadedFiles[t.id]?.name || savedFileNames[t.id] || "No workbook uploaded yet"}</small></div><a className="eco-button eco-button-light" href={`/templates/economical/${encodeURIComponent(t.file)}`} download><Download size={15} /> Download Template</a><input ref={(node) => { fileInputs.current[t.id] = node; }} type="file" accept=".xlsx,.xls" hidden onChange={handleFile(t.id)} /><button className="eco-button eco-button-primary" type="button" onClick={() => fileInputs.current[t.id]?.click()}><Upload size={15} /> Upload Data</button><button className="eco-button eco-button-outline" type="button" disabled={!uploadedFiles[t.id]} onClick={() => downloadUpdated(t.id)}><Download size={15} /> Download Updated Excel</button></div>)}</section>;
}

export default function EconomicParameters() {
  const [active, setActive] = useState(sections[0]?.id || "1");
  const [answers, setAnswers] = useState<Record<string, string>>(() => safeRead("eiaEconomicAnswers", {}));
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({});
    const [uploadedFiles, setUploadedFiles] = useState<Record<string, File>>({});
  const [savedFileNames, setSavedFileNames] = useState<Record<string, string>>(() => safeRead("eiaEconomicFileNames", {}));
  const fileInputs = useRef<Record<string, HTMLInputElement | null>>({});
  const current = useMemo(() => sections.find((s) => s.id === active) || sections[0], [active]);
  const cleanHeading = (value: string) => value.replace(/^\s*\d+(?:\.\d+)*\.?\s*/, "").replace(/\.$/, "").trim();
  const saveAnswers = () => { localStorage.setItem("eiaEconomicAnswers", JSON.stringify(answers)); window.alert("Your entries have been saved on this device."); };
  const sectionIndex = sections.findIndex((section) => section.id === current.id);
  const goToSection = (offset: number) => { const next = sections[sectionIndex + offset]; if (next) { setActive(next.id); window.scrollTo({ top: 0, behavior: "smooth" }); } };

  const updateAnswer = (id: string, value: string) => {
    setAnswers((previous) => {
      const next = { ...previous, [id]: value };
      localStorage.setItem("eiaEconomicAnswers", JSON.stringify(next));
      return next;
    });
  };

  const handleFile = (id: string) => (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!/\.(xlsx|xls)$/i.test(file.name)) { window.alert("Please upload an Excel workbook (.xlsx or .xls)."); event.target.value = ""; return; }
    setUploadedFiles((p) => ({ ...p, [id]: file }));
    setSavedFileNames((p) => { const next = { ...p, [id]: file.name }; localStorage.setItem("eiaEconomicFileNames", JSON.stringify(next)); return next; });
  };

  const downloadUpdated = (id: string) => {
    const file = uploadedFiles[id];
    if (!file) { window.alert("Please upload the completed Excel workbook first. Previously selected file names are shown for reference, but the file must be selected again after reloading the page."); return; }
    const url = URL.createObjectURL(file); const a = document.createElement("a");
    a.href = url; a.download = file.name.replace(/\.(xlsx|xls)$/i, "_updated.$&");
    document.body.appendChild(a); a.click(); a.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const renderTable = (block: Extract<Block, { type: "table" }>, blockIndex: number) => {
    const rows = block.rows.slice(1).filter((row) => row.length >= 2 && row.some((cell) => cell.trim()));
    if (!rows.length) return null;
    const isQuestionTable = /question/i.test(block.rows[0]?.[1] || "") || /common question/i.test(block.rows[0]?.[1] || "");
    if (!isQuestionTable) return <div className="eco-table-wrap" key={`table-${blockIndex}`}><table className="eco-reference-table"><thead><tr>{block.rows[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>;
    return <section className="eco-form-card" key={`table-${blockIndex}`}><div className="eco-form-card-heading"><FileText size={17} /><span>{block.rows[0][1] || "Data collection questions"}</span><small>{rows.length} questions</small></div><div className="eco-question-list">{rows.map((row, i) => {
      const no = row[0] || String(i + 1); const question = row[1] || "Enter information"; const expected = row[2] || "Text";
      const id = `${current.id}-${blockIndex}-${i}`;
      return <div className="eco-question" key={id}><div className="eco-question-copy"><span className="eco-question-number">{no}</span><label htmlFor={id}>{question}</label><small>{expected}</small></div><div className="eco-answer"><InputForQuestion id={id} expected={expected} value={answers[id] || ""} onChange={(v) => updateAnswer(id, v)} /></div></div>;
    })}</div></section>;
  };

  return <div className="eco-page">
    <header className="eco-header"><div><Link to="/new-project" className="eco-back"><ArrowLeft size={16} /> Back to New EIA Project</Link><span className="eco-eyebrow">NEW EIA PROJECT / SOCIO-ECONOMIC BASELINE</span><h1>Economical Parameters</h1><p>Capture household income, employment, land and property, infrastructure investment, environmental costs and government revenue.</p></div><div className="eco-header-badge"><Wallet size={17} /> Economic assessment</div></header>
    <div className="eco-layout">
      <aside className="eco-sidebar"><div className="eco-sidebar-title"><Wallet size={18} /> Economic Sections</div><nav>{sections.map((s, i) => { const Icon = icons[i] || FileText; return <button type="button" key={s.id} className={active === s.id ? "eco-nav active" : "eco-nav"} onClick={() => setActive(s.id)}><Icon size={17} /><span className="eco-nav-index">{String(i + 1).padStart(2, "0")}</span><span>{s.title}</span>{active === s.id && <ChevronRight size={16} className="eco-nav-arrow" />}</button>; })}</nav><div className="eco-sidebar-foot">{sections.length} economic assessment sections</div></aside>
      <main className="eco-main"><div className="eco-section-heading"><div className="eco-heading-icon"><Wallet size={22} /></div><div><span className="eco-eyebrow">ECONOMICAL PARAMETERS</span><h2>{current.title}</h2><p>Enter baseline information, complete the relevant data tables and attach supporting workbooks.</p></div></div>
        {current.blocks.map((block, index) => {
          if (block.type === "note") return <div key={`note-group-${index}`}> <section className="eco-note-card"><div className="eco-note-head"><div><span className="eco-note-kicker">GUIDANCE / IMPORTANT NOTE</span><strong>Reference note</strong></div><button type="button" aria-expanded={Boolean(expandedNotes[`${current.id}-${index}`])} onClick={() => setExpandedNotes((p) => ({ ...p, [`${current.id}-${index}`]: !p[`${current.id}-${index}`] }))}>{expandedNotes[`${current.id}-${index}`] ? <EyeOff size={16} /> : <Eye size={16} />}{expandedNotes[`${current.id}-${index}`] ? "Hide note" : "View note"}</button></div>{expandedNotes[`${current.id}-${index}`] && <><FormattedNote text={block.text} />{block.tables?.map((rows, tableIndex) => <div className="eco-table-wrap" key={tableIndex}><table className="eco-reference-table"><thead><tr>{rows[0]?.map((h, i) => <th key={i}>{h}</th>)}</tr></thead><tbody>{rows.slice(1).map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>)}</>}</section>{current.id === "4" && <TemplateRows items={[templates["4"][index === 1 ? 0 : 1]]} uploadedFiles={uploadedFiles} savedFileNames={savedFileNames} fileInputs={fileInputs} handleFile={handleFile} downloadUpdated={downloadUpdated} />}</div>;
          if (block.type === "paragraph") {
            const text = block.text;
            const numbered = /^(\d+(?:\.\d+)*\.?)\s+(.+)$/.exec(text.trim());
            const isNote = /^note\s*:/i.test(text) || /^this module/i.test(text) || /^use the current/i.test(text) || /^additional information/i.test(text) || /^where applicable/i.test(text);
            if (isNote) return <section className="eco-note-card eco-inline-note" key={`para-${index}`}><div className="eco-note-head"><strong>{cleanHeading(text.split(":")[0])}</strong><button type="button" onClick={() => setExpandedNotes((p) => ({ ...p, [`${current.id}-${index}`]: !p[`${current.id}-${index}`] }))}>{expandedNotes[`${current.id}-${index}`] ? <EyeOff size={16} /> : <Eye size={16} />}{expandedNotes[`${current.id}-${index}`] ? "Hide note" : "View note"}</button></div>{expandedNotes[`${current.id}-${index}`] && <p>{text.replace(/^Note\s*:?\s*/i, "")}</p>}</section>;
            if (numbered) {
              const depth = numbered[1].split(".").filter(Boolean).length;
              const HeadingTag = depth <= 1 ? "h3" : depth === 2 ? "h4" : "h5";
              return <HeadingTag className={`eco-numbered-heading eco-depth-${Math.min(depth, 3)}`} key={`para-${index}`}><span className="eco-heading-number">{numbered[1].replace(/\.$/, "")}</span><span>{numbered[2].replace(/\.$/, "")}</span></HeadingTag>;
            }
            return <h3 className="eco-description" key={`para-${index}`}>{cleanHeading(text)}</h3>;
          }
          return renderTable(block, index);
        })}
        {templates[current.id] && current.id !== "4" && <section className="eco-template-card"><div className="eco-template-head"><div><h3><FileSpreadsheet size={18} /> Excel data templates</h3><p>Download the relevant workbook, enter the data in its worksheets, then upload your completed workbook. You can download a copy of the uploaded workbook using the final download option.</p></div><span>{templates[current.id].length} template{templates[current.id].length > 1 ? "s" : ""}</span></div>{templates[current.id].map((t) => <div className="eco-upload-row" key={t.id}><div className="eco-template-name"><strong>{t.title}</strong><small>{uploadedFiles[t.id]?.name || savedFileNames[t.id] || "No workbook uploaded yet"}</small></div><a className="eco-button eco-button-light" href={`/templates/economical/${encodeURIComponent(t.file)}`} download><Download size={15} /> Download Template</a><input ref={(node) => { fileInputs.current[t.id] = node; }} type="file" accept=".xlsx,.xls" hidden onChange={handleFile(t.id)} /><button className="eco-button eco-button-primary" type="button" onClick={() => fileInputs.current[t.id]?.click()}><Upload size={15} /> Upload Data</button><button className="eco-button eco-button-outline" type="button" disabled={!uploadedFiles[t.id]} onClick={() => downloadUpdated(t.id)}><Download size={15} /> Download Updated Excel</button>{(uploadedFiles[t.id] || savedFileNames[t.id]) && <span className="eco-uploaded"><CheckCircle2 size={14} /> {uploadedFiles[t.id] ? "Workbook selected" : "Previously uploaded file name saved"}</span>}</div>)}</section>}
        <div className="eco-workflow-actions"><button type="button" className="eco-button eco-button-outline" onClick={() => goToSection(-1)} disabled={sectionIndex === 0}>Previous</button><button type="button" className="eco-button eco-button-light" onClick={saveAnswers}><CheckCircle2 size={15} /> Save Entries</button><button type="button" className="eco-button eco-button-primary" onClick={() => goToSection(1)} disabled={sectionIndex === sections.length - 1}>Continue <ChevronRight size={16} /></button></div>
      </main>
    </div>
  </div>;
}
