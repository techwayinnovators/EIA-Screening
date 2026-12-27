import { useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  ArrowLeft, CloudSun, Wind, Droplets, Mountain, Volume2, Layers3, Trees,
  Waves, Recycle, Truck, Thermometer, Upload, Download, FileSpreadsheet,
  Map, CheckCircle2, Info, Leaf, FileText, MapPinned, Eye,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/environmental-parameters.css";

type UploadItem = { id: string; title: string; unit?: string; template?: string; description?: string };
type TextItem = { id: string; title: string; placeholder?: string };
type MapItem = { id: string; title: string; description?: string };
type ContentGroup = { title: string; notes?: string[]; textFields?: TextItem[]; maps?: MapItem[] };
type Section = {
  id: string; title: string; description: string; icon: typeof CloudSun; parameters?: string[];
  notes?: string[]; excel?: UploadItem[]; textFields?: TextItem[]; maps?: MapItem[];
  groups?: ContentGroup[];
};

const sections: Section[] = [
  {
    id: "meteorology", title: "Meteorological Environment", description: "Weather and atmospheric baseline monitoring data.", icon: CloudSun,
    notes: [
      'Baseline duration: one season (3 months), with the most common requirement being "avoiding the monsoon season". Actual EIA reports show that primary meteorological data collection periods are mostly October to December or March to May.',
      'Monitoring frequency: hourly continuous observation throughout the entire study period. Some reports also record temperature, humidity, and rainfall twice daily at 08:30 and 17:30.',
      'Standard radius: 10 km. Multiple EIA reports clearly state that the study area is a 10 km radius around the project site.',
    ],
    excel: [
      { id: "temperature", title: "Temperature", unit: "°C", template: "environmental/meteorology-temperature.xlsx" },
      { id: "relative-humidity", title: "Relative Humidity", unit: "%", template: "environmental/meteorology-relative-humidity.xlsx" },
      { id: "wind-speed", title: "Wind Speed", unit: "m/s", template: "environmental/meteorology-wind-speed.xlsx" },
      { id: "wind-direction", title: "Wind Direction", unit: "Degrees (°) / Cardinal direction", template: "environmental/meteorology-wind-direction.xlsx" },
      { id: "rainfall", title: "Rainfall", unit: "mm", template: "environmental/meteorology-rainfall.xlsx" },
      { id: "atmospheric-pressure", title: "Atmospheric Pressure", unit: "hPa", template: "environmental/meteorology-atmospheric-pressure.xlsx" },
      { id: "solar-radiation", title: "Solar Radiation", unit: "W/m²", template: "environmental/meteorology-solar-radiation.xlsx" },
    ],
  },
  {
    id: "air", title: "Ambient Air Quality", description: "Ambient air pollutant monitoring and laboratory results.", icon: Wind,
    parameters: ["PM₁₀", "PM₂.₅", "SO₂", "NO₂", "CO₂", "Ozone", "Ammonia", "Lead", "Benzo(a)pyrene", "Arsenic", "Nickel"],
    notes: [
      'Baseline duration: One season (excluding monsoon) is the most common requirement. A "season" refers to summer (March-May), post-monsoon (October-December), or winter (December-February). Some project TORs explicitly state "one complete season except monsoon".',
      'Monitoring frequency: Twice per week, 24 hours continuous, lasting for the entire season (typically 12 weeks, yielding approximately 24 observations per location). Some TORs require submission of raw data for all stations over 12 weeks, including minimum, maximum, average, and 98th percentile values.',
      'Standard radius: 10 km is the most commonly cited study radius.',
      'Number of locations: Typically, minimum 5-8 locations. Some TORs require "minimum 6 locations", "8 locations", or "minimum 5 locations". Location selection must consider predominant wind direction, population zones, and sensitive receptors (including protected forests).',
    ],
    excel: [{ id: "ambient-air-quality", title: "Ambient Air Quality Monitoring Data", template: "environmental/ambient-air-quality.xlsx", description: "Include station-wise raw data and minimum, maximum, average and 98th percentile values." }],
  },
  {
    id: "water", title: "Water Environment", description: "Surface water, groundwater and water quality characteristics.", icon: Droplets,
    notes: [
      'For water environment (surface water and groundwater) in Indian EIA, baseline monitoring is typically conducted once during the study period (one season, avoiding monsoon), with a study radius of 10 km; groundwater requires a minimum of 8 monitoring locations, and surface water typically requires 8–10 locations.',
      'Study radius: 10 km is the standard study area radius. Some township/area development projects use 2 km.',
      'Baseline Duration: One Season (3 months), Avoiding monsoon; River valley projects may require three Seasons.',
    ],
    excel: [
      { id: "water-physical", title: "Physical Parameters", template: "environmental/water-environment.xlsx" },
      { id: "water-chemical", title: "Chemical Parameters", template: "environmental/water-environment.xlsx" },
      { id: "water-nutrients", title: "Nutrients", template: "environmental/water-environment.xlsx" },
      { id: "water-heavy-metals", title: "Heavy Metals", template: "environmental/water-environment.xlsx" },
      { id: "water-microbiological", title: "Microbiological Parameters", template: "environmental/water-environment.xlsx" },
      { id: "water-characteristics", title: "Groundwater and Surface-water Characteristics", template: "environmental/water-environment.xlsx" },
    ],
  },
  {
    id: "soil", title: "Soil Environment", description: "Soil sampling, physical and chemical characteristics.", icon: Mountain,
    notes: [
      'For soil environment research in Indian EIA, baseline monitoring is typically conducted once (one season, avoiding the monsoon), with a study radius of 10 km; the number of sampling points is usually 5–10, and samples are collected from three depths (30 cm, 60 cm, 90 cm) and homogenized.',
      'Study radius: 10 km is the standard study area radius. Some township/area development projects only require soil sampling within the project site (2 points).',
      'Baseline duration: once during the study period, typically selecting one season avoiding the monsoon (summer/post-monsoon/winter). Unlike air quality (which requires twice-weekly monitoring), soil quality baseline data generally only requires one sampling campaign.',
      'Construction/operation phase monitoring: According to the EMP (Environmental Management Plan), soil monitoring frequency is typically once every six months or twice per year (pre-monsoon and post-monsoon). Some highway projects require once per season (excluding monsoon) for 3 years during construction phase.',
    ],
    excel: [{ id: "soil-data", title: "Soil Environment Monitoring Data", template: "environmental/soil-environment.xlsx", description: "Record sampling point, depth, physical and chemical test results." }],
  },
  {
    id: "noise", title: "Noise and Vibration", description: "Ambient noise levels and vibration monitoring.", icon: Volume2,
    notes: [
      'For noise and vibration in Indian EIA, the baseline noise study duration is typically one season (3 months, avoiding the monsoon), with a study radius of 10 km; vibration assessment is not universally mandatory for all projects, and when required (such as mining or blasting projects), monitoring is typically conducted during construction/blasting operations, with the assessment radius determined by the distance to sensitive receptors.',
      'Monitoring frequency and method: Noise monitoring at each location is conducted for 24 hours continuously, recording 5–10 minutes per hour, covering both daytime (6:00–22:00) and nighttime (22:00–6:00). Baseline noise is typically monitored once during the study period. During construction phase, monitoring frequency is monthly or quarterly.',
      'Study radius: 10 km is the standard study area radius. Noise monitoring locations are distributed within this radius, but the actual number of points is determined by project type and TOR.',
      'Baseline duration: one season (3 months, avoiding the monsoon). Multiple EIA documents explicitly state that primary data collection is conducted for "one season except rainy season". Some project TORs only require one month of baseline monitoring (avoiding the monsoon).',
    ],
    excel: [{ id: "noise-data", title: "Noise and Vibration Monitoring Data", template: "environmental/noise-vibration.xlsx" }],
  },
  {
    id: "geology", title: "Geology and Hydrogeology", description: "Geological setting, aquifers and groundwater conditions.", icon: Layers3,
    excel: [{ id: "geology-data", title: "Geology and Hydrogeology Data Collection", template: "environmental/geology-hydrogeology.xlsx", description: "Record regional geology, engineering geology, mineral resources, aquifer characteristics and groundwater levels." }],
    groups: [
      {
        title: "1. Regional and Site Geology",
        textFields: [
          { id: "geo-lithology", title: "1.1 Stratigraphic succession and lithology (rock types, distribution, and thickness)" },
          { id: "geo-structures", title: "Geological structures (folds, faults, joints, and fracture development)" },
          { id: "geo-geomorphology", title: "Geomorphology (landform types, slope, and elevation)" },
          { id: "geo-seismicity", title: "Seismicity and tectonic setting (historical earthquake records, fault activity)" },
        ],
      },
      {
        title: "2. Site Engineering Geology",
        textFields: [
          { id: "geo-soil-strata", title: "Soil stratification and thickness (weathered layer, fill layer, and bedrock surface depth)" },
          { id: "geo-bearing", title: "Bearing capacity and geotechnical parameters" },
          { id: "geo-slope", title: "Slope stability (especially for open-pit mining and slope engineering)" },
          { id: "geo-landslide", title: "Landslide susceptibility zones (whether the study area is located in a landslide-prone zone)" },
        ],
      },
      {
        title: "3. Mineral and Resource Background",
        textFields: [
          { id: "geo-mineral-overlap", title: "Whether the project area overlaps with mineral zones (requires GSI/NMDC certification)" },
          { id: "geo-mineral-history", title: "Distribution of existing mineral resources and mining history" },
        ],
      },
      {
        title: "Map and Thematic Map",
        maps: [
          { id: "geo-map", title: "Geological map (with stratigraphic and structural annotations)" },
          { id: "geomorph-map", title: "Geomorphological Map" },
          { id: "slope-drainage-map", title: "Slope map and drainage map" },
          { id: "erosion-map", title: "Erosion intensity map (for river valley/watershed projects)" },
        ],
      },
      {
        title: "Hydrogeology",
        notes: [
          "Industrial projects: At least 5–6 observation wells within a 5 km radius, and 3–4 outside the study area as control points.",
          "Mining projects: 10–12 monitoring wells within the core area and buffer zone, and 4–5 outside the buffer zone.",
          "Water quality monitoring wells: Industrial projects 5–6 within + 3–4 outside; mining projects 10–12 within buffer zone + 6–7 outside.",
        ],
      },
      {
        title: "1. Aquifer Characteristics",
        textFields: [
          { id: "hydro-aquifer-types", title: "Aquifer types (unconfined, confined, semi-confined) and distribution" },
          { id: "hydro-aquifer-media", title: "Aquifer media and water-bearing characteristics (weathered zone, fracture zone, vesicular zone)" },
          { id: "hydro-aquifer-thickness", title: "Aquifer thickness and hydraulic conductivity" },
          { id: "hydro-occurrence", title: "Groundwater occurrence conditions (phreatic water, confined water)" },
        ],
      },
      {
        title: "2. Groundwater Levels and Dynamics",
        textFields: [
          { id: "hydro-levels", title: "Pre-monsoon and post-monsoon groundwater table depths (mbgl)" },
          { id: "hydro-fluctuation", title: "Groundwater level fluctuation (seasonal variation)" },
          { id: "hydro-flow", title: "Groundwater flow direction (perpendicular to water table contours)" },
          { id: "hydro-trends", title: "Historical groundwater level fluctuation trends (hydrographs)" },
          { id: "hydro-recharge", title: "Groundwater recharge and budget" },
        ],
      },
    ],
  },
  {
    id: "land", title: "Land Use and Land Cover", description: "Land use classification and spatial distribution.", icon: Map,
    excel: [{ id: "lulc-data", title: "Land Use and Land Cover Data Collection", template: "environmental/land-use-land-cover.xlsx", description: "Record classification, project-site land use, spatial statistics and sensitive areas." }],
    groups: [
      {
        title: "Standard Study Radius and Classification",
        notes: [
          "Note: Standard Study Radius",
          "10 km radius: baseline LULC study for most projects.",
          "25 km radius: when the project is located near ecologically sensitive areas.",
          "2 km radius: some township projects only require land environment description within 2 km.",
          "1. Land Use/Land Cover Classification (based on NRSC classification system)",
          "Classification is typically conducted at Level I/II, with core categories.",
        ],
      },
      {
        title: "Project Site Land Use Breakdown",
        notes: ["Must list in detail the land use composition of the project site (identified/acquired), including government/private land, agricultural land, forest land, wasteland, water bodies, settlements, etc."],
        maps: [{ id: "lulc-site-breakdown", title: "Project site land use breakdown" }],
      },
      {
        title: "Spatial Distribution and Area Statistics",
        notes: [
          "Area (hectares or km²) and percentage of each land use category within the study area.",
          "Land use map (core zone + buffer zone).",
          "Pie chart or bar chart of land use structure.",
        ],
        maps: [
          { id: "lulc-area-statistics", title: "Area (hectares or km²) and percentage of each land use category within the study area" },
          { id: "lulc-map", title: "Land use map (core zone + buffer zone)" },
          { id: "lulc-chart", title: "Pie chart or bar chart of land use structure" },
        ],
      },
      {
        title: "Sensitive Areas and Restricted Land",
        maps: [
          { id: "lulc-forest-sensitive", title: "Whether involving forest land (if >40 ha, high-resolution satellite image delineation required)" },
          { id: "lulc-protected", title: "Distance from national parks, sanctuaries, biosphere reserves, and wildlife migration corridors within 10 km" },
          { id: "lulc-floodplain", title: "Floodplain of rivers" },
          { id: "lulc-eco-sensitive", title: "Ecologically sensitive areas" },
        ],
      },
    ],
  },
  {
    id: "terrestrial", title: "Terrestrial Ecology", description: "Flora, fauna and terrestrial habitat baseline information.", icon: Trees,
    notes: [
      'Preferred season: Non-monsoon season is recommended (summer March-May, post-monsoon October-December, winter December-February). River valley projects prefer monsoon season.',
      'Study Duration: 3 months (one season).', 'Study Area Radius: 10 km (standard).',
      'Baseline Study Season: Winter / Summer / Post-Monsoon / Monsoon.', 'Sampling Grid Method: 5 km × 5 km, 25% random.',
    ],
    excel: [{ id: "terrestrial-data", title: "Terrestrial Ecology Survey Data", template: "environmental/terrestrial-ecology.xlsx" }],
  },
  {
    id: "aquatic", title: "Aquatic Ecology", description: "Aquatic habitats, species and ecological observations.", icon: Waves,
    notes: [
      'If applicable — Construction phase: water quality and aquatic ecology monitoring typically once per season until construction completion.',
      'Operation phase: aquatic ecology (phytoplankton, zooplankton, benthos, fish composition) monitoring 3 times per year (pre-monsoon, monsoon, post-monsoon).',
      'Water quality monitoring: twice per year (pre-monsoon and post-monsoon) or once per year.',
    ],
    excel: [{ id: "aquatic-data", title: "Aquatic Ecology Survey Data", template: "environmental/aquatic-ecology.xlsx" }],
  },
  {
    id: "forest", title: "Forest and Biodiversity", description: "Forest areas, biodiversity and sensitive ecological features.", icon: Leaf,
    notes: [
      'For forest and biodiversity research in Indian EIA, the baseline survey duration is typically one season (3 months, avoiding the monsoon), with a study radius of 10 km. However, river valley/hydropower projects often require three seasons (pre-monsoon, monsoon, winter) of data, and some ecologically sensitive projects may require longer survey cycles.',
      'General projects: one season (avoiding the monsoon). The EIA Notification 2006 specifies that the study area is the buffer zone within 10 km of the project boundary, with baseline data collected for one season other than the monsoon.',
      'River valley/hydropower projects: Standard TORs explicitly require baseline data collection for three seasons (pre-monsoon, monsoon, winter). However, some river valley project TORs also state "one season (preferably monsoon)".',
      'Standard radius: 10 km. This is the core requirement of the EIA Notification 2006, covering the buffer zone around the project site or lease area.',
      'Buffer zone subdivision: The 10 km buffer zone can be further divided into 0–2 km, 2–5 km, 5–7 km, 7–10 km sub-zones (B1–B4).',
      'River valley projects: The study area includes not only the 10 km radius of the dam site and powerhouse, but also the catchment area up to the dam/barrage, the submergence area, and the downstream 10 km from the reservoir tail.',
    ],
    excel: [{ id: "forest-data", title: "Forest and Biodiversity Survey Data", template: "environmental/forest-biodiversity.xlsx" }],
  },
  {
    id: "waste", title: "Waste Generation and Management", description: "Waste streams, quantities, handling and disposal.", icon: Recycle,
    notes: [
      'Duration: No independent baseline monitoring period. Waste-related data collection is completed during the EIA study period (typically synchronized with other baseline surveys, lasting one season). If the project involves existing legacy waste dumps or existing disposal sites, surveys of these sites need to be arranged during the EIA study period. For example, in a certain project, the assessment of existing waste dumped at the site was completed in 2024, and as of February 2025, 15,324.74 tons had been cleared, with approximately 4,102.55 tons remaining.',
      'Radius: No independent waste study radius. It follows the overall EIA study area (typically 10 km). For example, in a regional integrated solid waste management project in Rewa, Madhya Pradesh, the EIA study area was explicitly defined as 10 km radius from the project site, with field data collection conducted from October to December 2017 (post-monsoon season). However, the core spatial focus of waste assessment is: project site (waste generation points, storage areas, treatment facilities); disposal/receiving sites (landfill, incineration plant, recycler locations); and transport routes (impact of waste transport vehicles on surrounding air and roads).',
    ],
    textFields: [{ id: "waste-details", title: "Waste generation, handling and management details", placeholder: "Describe waste type, quantity, source, storage, treatment, disposal and receiving facilities..." }],
    excel: [{ id: "waste-data", title: "Waste Generation and Management Data", template: "environmental/waste-management.xlsx" }],
  },
  {
    id: "traffic", title: "Traffic and Transportation", description: "Traffic counts, road network and transportation baseline.", icon: Truck,
    excel: [{ id: "traffic-data", title: "Traffic and Transportation Survey Data", template: "environmental/traffic-transportation.xlsx", description: "Record classified traffic counts, road inventory and level of service." }],
    notes: [
      'For the "Traffic and Transportation" component in Indian EIA, there is no unified mandatory baseline monitoring duration or fixed radius. It belongs to project engineering analysis and traffic impact assessment, with the core being traffic volume surveys (typically 7 days or 24-hour continuous counts) and road level of service (LOS) analysis. The study radius varies by project type, commonly 2 km, 5 km, or 10 km, determined by project-specific Terms of Reference (TOR).',
      'Traffic volume survey duration: The most common is 7 consecutive days of continuous traffic volume assessment. Some projects use 24-hour continuous counts (counted hourly and recorded by vehicle category).',
      'Overall EIA timeline: Traffic studies are conducted synchronously with other baseline surveys, typically completed within the EIA study period (approximately several months). For highway projects, the entire EIA task may be scheduled to complete within approximately 240 days.',
    ],
    textFields: [
      { id: "traffic-counts", title: "Traffic volume survey data", placeholder: "Enter survey dates, hourly counts, vehicle categories, direction-wise counts and peak-hour traffic..." },
      { id: "traffic-los", title: "Road network and Level of Service (LOS) analysis", placeholder: "Enter road width, road condition, junction details, capacity and LOS findings..." },
    ],
  },
  {
    id: "climate", title: "Climate Change and Greenhouse Gas Emission", description: "Climate risks, energy profile and greenhouse gas emissions.", icon: Thermometer,
    notes: [
      'For the "Climate Change and Greenhouse Gas (GHG) Emissions" component in Indian EIA, there is no independent baseline monitoring duration or fixed study radius. This is not a field-monitored environmental parameter like air, water, or noise, but rather a project carbon footprint accounting and climate risk assessment item. Its duration is reflected in project lifecycle (construction + operation) GHG accounting and long-term climate trend analysis; its radius follows the overall EIA study area (typically 10 km), but the core focus is on project boundary and energy/material consumption chains.',
      'Highway projects: IRC 104:1988 Amendment No. 1 (2019) explicitly requires climate change impact assessment and GHG emission tracking; projects in flood-prone areas require 100-year flood analysis (previously 50 years).',
      'Duration: There is no independent baseline monitoring period. GHG accounting covers the entire project lifecycle (construction period + operation period). Climate trend analysis typically uses',
      'Radius: There is no independent GHG study radius. It follows the overall EIA study area (typically 10 km).',
    ],
    textFields: [
      { id: "climate-risk", title: "Climate risk and resilience assessment", placeholder: "Describe climate hazards, vulnerability, adaptation and resilience measures..." },
      { id: "ghg-inventory", title: "Greenhouse gas inventory / carbon footprint", placeholder: "Enter fuel, electricity, process emissions, material consumption and emission calculations..." },
    ],
    excel: [{ id: "climate-data", title: "Climate Change and GHG Data", template: "environmental/climate-ghg.xlsx" }],
  },
];

const readStored = (key: string) => localStorage.getItem(key) || "";

function FormattedEnvironmentalNote({ text }: { text: string }) {
  const match = text.match(/^([^:]{2,70}:)\s*(.*)$/s);
  if (match) return <li><strong className="env-note-inline-heading">{match[1]}</strong>{match[2] && <span> {match[2]}</span>}</li>;
  return <li>{text}</li>;
}

export default function EnvironmentalParameters() {
  const [active, setActive] = useState("meteorology");
  const [draftMessage, setDraftMessage] = useState("");
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({});
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [files, setFiles] = useState<Record<string, File>>({});
  const [mapFiles, setMapFiles] = useState<Record<string, string>>(() => {
    const saved: Record<string, string> = {};
    sections.forEach((section) => {
      [...(section.maps || []), ...(section.groups || []).flatMap((group) => group.maps || [])]
        .forEach((item) => { saved[item.id] = readStored(`eiaMap_${item.id}`); });
    });
    return saved;
  });
  const [textValues, setTextValues] = useState<Record<string, string>>(() => {
    const saved: Record<string, string> = {};
    sections.forEach((section) => {
      [...(section.textFields || []), ...(section.groups || []).flatMap((group) => group.textFields || [])]
        .forEach((field) => { saved[field.id] = readStored(`eiaText_${field.id}`); });
    });
    return saved;
  });
  const [savedNames, setSavedNames] = useState<Record<string, string>>(() => {
    const saved: Record<string, string> = {};
    sections.forEach((section) => section.excel?.forEach((item) => { saved[item.id] = readStored(`eiaExcel_${item.id}`); }));
    return saved;
  });
  const fileInputs = useRef<Record<string, HTMLInputElement | null>>({});
  const mapInputs = useRef<Record<string, HTMLInputElement | null>>({});
  const current = useMemo(() => sections.find((section) => section.id === active) || sections[0], [active]);

  const renderCollapsibleNote = (key: string, title: string, notes: string[], footer?: string) => {
    const isExpanded = Boolean(expandedNotes[key]);
    return (
      <section className={`env-note-card ${isExpanded ? "is-expanded" : "is-collapsed"}`} key={key}>
        <div className="env-note-title">
          <Info size={19} />
          <strong>{title}</strong>
          <button
            type="button"
            className="env-note-toggle"
            aria-expanded={isExpanded}
            aria-label="View note"
            title="View note"
            onClick={() => setExpandedNotes((previous) => ({ ...previous, [key]: !previous[key] }))}
          >
            <Eye size={17} />
            <span>View note</span>
          </button>
        </div>
        {isExpanded ? (
          <>
            <ul>{notes.map((note, index) => <FormattedEnvironmentalNote key={index} text={note} />)}</ul>
            {footer && <small>{footer}</small>}
          </>
        ) : (
          <p className="env-note-summary">Note is minimized. Click <Eye size={13} /> <b>View note</b> to read the complete guidance.</p>
        )}
      </section>
    );
  };

  const handleExcel = (id: string) => (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!/\.(xlsx|xls)$/i.test(file.name)) { window.alert("Please upload an Excel workbook (.xlsx or .xls)."); event.target.value = ""; return; }
    setFiles((previous) => ({ ...previous, [id]: file }));
    setSavedNames((previous) => ({ ...previous, [id]: file.name }));
    localStorage.setItem(`eiaExcel_${id}`, file.name);
  };

  const downloadUpdated = (id: string) => {
    const file = files[id];
    if (!file) { window.alert("Please upload the completed Excel file first."); return; }
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = file.name.replace(/\.(xlsx|xls)$/i, "-updated.$&");
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleMap = (id: string) => (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!/\.(kml|kmz|shp|zip)$/i.test(file.name)) { window.alert("Please attach a KML, KMZ, SHP or zipped shapefile (.zip)."); event.target.value = ""; return; }
    setMapFiles((previous) => ({ ...previous, [id]: file.name }));
    localStorage.setItem(`eiaMap_${id}`, file.name);
  };

  const updateText = (id: string, value: string) => {
    setTextValues((previous) => ({ ...previous, [id]: value }));
    localStorage.setItem(`eiaText_${id}`, value);
  };

  const renderExcel = (item: UploadItem, index: number) => (
    <div className="env-upload-row" key={item.id}>
      <div className="env-param-index">{index + 1}</div>
      <div className="env-param-title"><strong>{item.title}</strong>{item.unit && <span>Measurement unit: {item.unit}</span>}{item.description && <span>{item.description}</span>}{(files[item.id]?.name || savedNames[item.id]) && <em><CheckCircle2 size={13} /> {files[item.id]?.name || savedNames[item.id]}</em>}</div>
      <a className="env-button env-button-light" href={`/templates/${item.template || "general-environmental-template.xlsx"}`} download><Download size={15} /> Download Template</a>
      <input ref={(node) => { fileInputs.current[item.id] = node; }} className="env-file-input" type="file" accept=".xlsx,.xls" onChange={handleExcel(item.id)} />
      <button type="button" className="env-button env-button-primary" onClick={() => fileInputs.current[item.id]?.click()}><Upload size={15} /> Upload Excel</button>
      <button type="button" className="env-button env-button-outline" disabled={!files[item.id]} onClick={() => downloadUpdated(item.id)}><FileSpreadsheet size={15} /> Download Updated Excel</button>
    </div>
  );

  const renderTextField = (field: TextItem) => (
    <div className="env-text-field" key={field.id}>
      <label className="env-label" htmlFor={field.id}>{field.title}</label>
      <textarea id={field.id} className="env-textarea" value={textValues[field.id] || ""} onChange={(event) => updateText(field.id, event.target.value)} placeholder={field.placeholder || `Enter ${field.title.toLowerCase()} details...`} />
    </div>
  );

  const renderMap = (item: MapItem) => (
    <div className="env-map-row" key={item.id}>
      <div className="env-map-icon"><MapPinned size={19} /></div>
      <div className="env-map-copy"><strong>{item.title}</strong>{item.description && <span>{item.description}</span>}{mapFiles[item.id] && <em><CheckCircle2 size={13} /> {mapFiles[item.id]}</em>}<small>Accepted formats: KML, KMZ, SHP or zipped shapefile (.zip)</small></div>
      <input ref={(node) => { mapInputs.current[item.id] = node; }} className="env-file-input" type="file" accept=".kml,.kmz,.shp,.zip,application/zip" onChange={handleMap(item.id)} />
      <button type="button" className="env-button env-button-primary" onClick={() => mapInputs.current[item.id]?.click()}><Upload size={15} /> Upload KML / Shape file</button>
    </div>
  );

  return (
    <div className="env-page">
      <header className="env-header">
        <div><Link to="/new-project" className="env-back"><ArrowLeft size={16} /> Back to New EIA Project</Link><span className="env-eyebrow">NEW EIA PROJECT / BASELINE STUDY</span><h1>Environmental Parameters</h1><p>Enter baseline findings and upload the relevant Excel data for each section.</p></div>
        <span className="env-draft"><span /> Project workspace</span>
      </header>
      <div className="env-layout">
        <aside className="env-sidebar">
          <div className="env-sidebar-title"><Layers3 size={18} /><span>Environmental Sections</span></div>
          <nav>{sections.map((section, index) => { const Icon = section.icon; return <button key={section.id} type="button" className={active === section.id ? "env-nav active" : "env-nav"} onClick={() => setActive(section.id)}><span className="env-nav-number">{String(index + 1).padStart(2, "0")}</span><Icon size={17} /><span>{section.title}</span></button>; })}</nav>
          <div className="env-sidebar-foot">13 environmental assessment sections</div>
        </aside>
        <main className="env-main">
          <div className="env-section-heading"><div className="env-section-icon"><current.icon size={23} /></div><div><span className="env-eyebrow">BASELINE ENVIRONMENTAL STUDY</span><h2>{current.title}</h2><p>{current.description}</p></div></div>

          {current.notes && renderCollapsibleNote(`section-${current.id}`, "Notes and monitoring guidance", current.notes, "Use the project-specific approved Terms of Reference (ToR) and applicable authority requirements to confirm the final scope.")}
          {current.parameters && <section className="env-card env-pollutants"><div className="env-card-head"><div><h3>Parameters to be monitored</h3><p>Include all listed pollutants in the sampling and laboratory analysis schedule.</p></div></div><div className="env-chip-list">{current.parameters.map((item) => <span className="env-chip" key={item}>{item}</span>)}</div></section>}
          {current.id === "geology" && <h3 className="env-major-heading">Geology</h3>}
          {current.id === "geology" && current.groups?.map((group, index) => (
            <section className="env-card env-group-card" key={`${group.title}-${index}`}>
              <h3 className="env-group-heading">{group.title}</h3>
              {group.notes && (group.title === "Hydrogeology" ? renderCollapsibleNote(`geology-hydro-${index}`, "Hydrogeology note", group.notes) : <div className="env-group-note"><ul>{group.notes.map((note, noteIndex) => <FormattedEnvironmentalNote key={noteIndex} text={note} />)}</ul></div>)}
              {group.textFields && <div className="env-fields-grid">{group.textFields.map(renderTextField)}</div>}
              {group.maps && <div className="env-map-list">{group.maps.map(renderMap)}</div>}
            </section>
          ))}
          {current.id === "land" && current.groups?.map((group, index) => (
            <section className="env-card env-group-card" key={`${group.title}-${index}`}>
              <h3 className="env-group-heading">{group.title}</h3>
              {index === 0 && group.notes ? renderCollapsibleNote("land-standard-radius", "View note", group.notes) : <>
                {group.notes && <div className="env-group-note"><ul>{group.notes.map((note, noteIndex) => <FormattedEnvironmentalNote key={noteIndex} text={note} />)}</ul></div>}
                {group.maps && <div className="env-map-list">{group.maps.map(renderMap)}</div>}
              </>}
            </section>
          ))}

          {current.excel && <section className="env-card"><div className="env-card-head"><div><h3><FileSpreadsheet size={17} /> Data / Excel Upload</h3><p>Download the template, complete the data and upload the workbook.</p></div><span className="env-count">{current.excel.length} {current.excel.length === 1 ? "file" : "files"}</span></div><div className="env-parameter-list">{current.excel.map(renderExcel)}</div></section>}

          {!current.groups && current.textFields && current.textFields.length > 0 && <section className="env-card"><div className="env-card-head"><div><h3><FileText size={17} /> Text Details</h3><p>Enter the relevant project information.</p></div></div><div className="env-fields-grid">{current.textFields.map(renderTextField)}</div></section>}

          {!current.groups && current.maps && current.maps.length > 0 && <section className="env-card"><div className="env-card-head"><div><h3><MapPinned size={17} /> KML / GIS Map Attachments</h3><p>Attach the spatial file corresponding to each map, location or land-use category listed below.</p></div><span className="env-count">{current.maps.length} map items</span></div><div className="env-map-list">{current.maps.map(renderMap)}</div></section>}

          {!current.groups && !current.excel && !current.textFields && !current.maps && <div className="env-placeholder"><div className="env-placeholder-icon"><current.icon size={30} /></div><h3>{current.title}</h3><p>There are no additional fields configured for this section yet.</p></div>}
          <div className="env-workflow"><button type="button" className="env-button env-button-outline" disabled={sections.findIndex(x => x.id === active) === 0} onClick={() => setActive(sections[Math.max(0, sections.findIndex(x => x.id === active)-1)].id)}>Previous</button><span role="status">{draftMessage}</span><button type="button" className="env-button env-button-light" onClick={() => { sections.forEach(section => { [...(section.textFields || []), ...(section.groups || []).flatMap(group => group.textFields || [])].forEach(field => localStorage.setItem(`eiaText_${field.id}`, textValues[field.id] || "")); section.excel?.forEach(item => localStorage.setItem(`eiaExcel_${item.id}`, savedNames[item.id] || "")); }); setDraftMessage("Entries saved on this device"); window.setTimeout(() => setDraftMessage(""), 2500); }}>Save Entries</button><button type="button" className="env-button env-button-primary" disabled={sections.findIndex(x => x.id === active) === sections.length-1} onClick={() => setActive(sections[Math.min(sections.length-1, sections.findIndex(x => x.id === active)+1)].id)}>Continue</button></div>
          <div className="env-footer-hint"><CheckCircle2 size={15} /> Your entries are saved automatically in this browser.</div>
        </main>
      </div>
    </div>
  );
}
