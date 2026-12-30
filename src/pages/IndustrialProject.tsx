import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Package,
  Plus,
  Save,
  Trash2,
  Upload,
  Cog,
  Droplets,
  Factory,
  Recycle,
  Scale,
  Truck,
  Wind,
  Zap,
} from "lucide-react";
import "../styles/industrial-project.css";

type FieldType = "text" | "number" | "textarea" | "select" | "date";

type FieldConfig = {
  name: string;
  label: string;
  type?: FieldType;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  multiple?: boolean;
};

type GroupConfig = {
  key: string;
  title: string;
  description: string;
  fields: FieldConfig[];
};

type SectionConfig = {
  id: string;
  title: string;
  description: string;
  icon: typeof Building2;
  fields: FieldConfig[];
  groups?: GroupConfig[];
};

type FormValues = Record<string, string>;
type GroupValues = Record<string, FormValues[]>;

const createEmptyRow = (fields: FieldConfig[]): FormValues =>
  Object.fromEntries(fields.map((field) => [field.name, ""]));

const text = (
  name: string,
  label: string,
  required = false
): FieldConfig => ({ name, label, type: "text", required });

const textarea = (
  name: string,
  label: string,
  required = false
): FieldConfig => ({ name, label, type: "textarea", required });

const select = (
  name: string,
  label: string,
  options: string[],
  required = false,
  multiple = false
): FieldConfig => ({
  name,
  label,
  type: "select",
  options,
  required,
  multiple,
});

const group = (
  key: string,
  title: string,
  description: string,
  fields: FieldConfig[]
): GroupConfig => ({ key, title, description, fields });

const readObject = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value
      ? ({ ...(fallback as object), ...JSON.parse(value) } as T)
      : fallback;
  } catch {
    return fallback;
  }
};

const readRows = (key: string, fields: FieldConfig[]): FormValues[] => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");

    if (Array.isArray(value) && value.length) {
      return value.map((row) => ({
        ...createEmptyRow(fields),
        ...row,
      }));
    }
  } catch {
    /* use empty row */
  }

  return [createEmptyRow(fields)];
};

const industrialSubSections: SectionConfig[] = [
  /* 1. PROJECT IDENTIFICATION */

  {
    id: "1",
    title: "Project Identification & Classification",
    description:
      "Project identification, industrial classification, capacity, location and approval details.",
    icon: Building2,
    fields: [
      text("projectName", "Project name"),
      text("projectProponent", "Project proponent/company name"),
      text("industryType", "Industry type"),
      text("industrialSector", "Industrial sector and sub-sector"),
      text("projectCategory", "Project category (A or B, where applicable)"),
      text("greenfieldBrownfield", "Greenfield or Brownfield project"),
      text(
        "projectNature",
        "New project, expansion, modernization or capacity enhancement"
      ),
      text("existingProductionCapacity", "Existing production capacity"),
      text("proposedProductionCapacity", "Proposed production capacity"),
      text(
        "previousProduction",
        "Actual production during the previous three years, where applicable"
      ),
      text("operationalLife", "Proposed operational life"),
      text("operationalDays", "Number of operational days per year"),
      text("workingShifts", "Number of working shifts per day"),
      text("productionTargets", "Daily and annual production targets"),
      text("projectLandArea", "Project land area"),
      text("builtUpProcessArea", "Built-up and process area"),
      text(
        "projectLocationCoordinates",
        "Location of the project and geographical coordinates"
      ),
      text(
        "environmentalClearanceStatus",
        "Existing environmental clearance and Consent to Establish/Operate status, where applicable"
      ),
      text(
        "statutoryPermissions",
        "Applicable statutory permissions and approvals"
      ),
      text("implementationSchedule", "Project implementation schedule"),
    ],
  },

  /* 2. RAW MATERIAL INVENTORY */

  {
    id: "2",
    title: "Raw Material Inventory",
    description:
      "Raw material characteristics, quantity, origin, transportation, storage and wastage details.",
    icon: Package,
    fields: [],
    groups: [
      group(
        "materials",
        "Raw Material Details",
        "Add each raw material used by the project.",
        [
          text("name", "Name"),
          text("chemicalComposition", "Chemical Composition"),
          text("moistureContent", "Moisture content"),
          text("ashContent", "Ash content"),
          text("volatileMatter", "Volatile matter"),
          text("fixedCarbon", "Fixed carbon"),
          text("sulphurContent", "Sulphur content"),
          text("chlorideContent", "Chloride content"),
          text("fluorideContent", "Fluoride content"),
          text("heavyMetals", "Heavy metals"),
          text("traceElements", "Trace elements"),
          text("organicConstituents", "Organic constituents"),
          text("particleSizeDistribution", "Particle size distribution"),
          text("bulkDensity", "Bulk density"),
          text("calorificValue", "Calorific value"),
          text("mineralogicalComposition", "Mineralogical composition"),
          text("radioactiveElements", "Radioactive elements, where relevant"),
          text("casNumber", "CAS number"),
          select("physicalStatus", "Physical Status", [
            "Solid",
            "Liquid",
            "Gas",
          ]),
          select("quantity", "Quantity", ["kg/day", "Mt/day", "Mt/year"]),
          select("source", "Source", [
            "Mine",
            "supplier",
            "Agricultural Source",
            "other",
          ]),
        ]
      ),

      group(
        "geographicalOrigin",
        "Geographical Origin",
        "Add the geographical origin for each raw material source.",
        [
          text("village", "Village"),
          text("district", "District"),
          text("state", "State"),
          text("country", "Country"),
        ]
      ),

      group(
        "transportation",
        "Transportation",
        "Select the transportation mode and enter relevant details.",
        [
          select("transportMode", "Transportation", [
            "Road",
            "Rail",
            "Pipeline",
            "other",
          ]),
          text("transportDetails", "Transportation details"),
        ]
      ),

      group(
        "storageCapacity",
        "Storage Capacity",
        "Add storage capacity details.",
        [text("storageCapacity", "Storage capacity")]
      ),

      group(
        "storageMethod",
        "Storage Method",
        "Add each storage method used.",
        [
          select("storageMethod", "Storage Method", [
            "Silo",
            "Tank",
            "Warehouse",
            "Open Yard",
          ]),
        ]
      ),

      group(
        "storageCondition",
        "Storage Condition",
        "Add the storage conditions.",
        [
          text("temperature", "Temperature"),
          text("pressure", "Pressure"),
          text("moisture", "Moisture"),
          text("other", "other"),
        ]
      ),

      group(
        "chemicalCharacteristics",
        "Chemical Characteristics",
        "Add chemical characteristics.",
        [text("chemicalCharacteristics", "Chemical Characteristics")]
      ),

      group(
        "hazardClassification",
        "Hazard Classification",
        "Select all applicable hazard classifications.",
        [
          {
            name: "hazardClassification",
            label: "Hazard Classification",
            type: "text",
            placeholder: "Select applicable hazards",
          },
        ]
      ),

      group(
        "materialSafetyData",
        "Material Safety Data",
        "Add material safety data details.",
        [text("materialSafetyData", "Material safety data")]
      ),

      group(
        "wastage",
        "Wastage",
        "Add storage and handling losses.",
        [
          text("storageLoss", "Storage Loss"),
          text("handlingLosses", "Handling Losses"),
        ]
      ),
    ],
  },

  /* 3. MANUFACTURING AND PRODUCTION PROCESS */

  {
    id: "3",
    title: "Manufacturing & Production Process",
    description:
      "Manufacturing stages, process inputs, outputs, operating conditions and pollution control details.",
    icon: Factory,
    fields: [
      text("manufacturingProcessName", "Name of the manufacturing process"),
      textarea(
        "manufacturingStageDescription",
        "Description of each manufacturing stage"
      ),
      text("unitOperations", "Unit operations"),
      text("unitProcesses", "Unit processes"),
      text("chemicalReactions", "Chemical reactions"),
      text(
        "physicalChemicalTransformations",
        "Physical and chemical transformations"
      ),
      text("operatingTemperature", "Operating temperature"),
      text("operatingPressure", "Operating pressure"),
      text("processDuration", "Process duration"),
      text("productionCycle", "Production cycle"),
      text("machineryEquipment", "Machinery and equipment"),
      text("equipmentCapacity", "Equipment capacity"),
      text("fuelUsed", "Fuel used in each process"),
      text("waterConsumption", "Water consumption in each process"),
      text("electricityConsumption", "Electricity consumption in each process"),
      text("chemicalsCatalysts", "Chemicals and catalysts used"),
      text("processEmissions", "Process emissions"),
      text("processWastewater", "Process wastewater"),
      text("processSolidWaste", "Process-generated solid waste"),
      text("fugitiveEmissions", "Fugitive emissions"),
      text("heatGenerationLoss", "Heat generation and heat loss"),
      text("processEfficiency", "Process efficiency"),
      text("recyclingReuse", "Recycling and reuse of process materials"),
      text("cleanerProduction", "Cleaner production technologies"),
      text(
        "pollutionControlEquipment",
        "Pollution control equipment associated with each unit"
      ),
      text(
        "shutdownMaintenance",
        "Process shutdown and maintenance activities"
      ),
    ],
  },

  /* 4. FINISHED PRODUCTS */

  {
    id: "4",
    title: "Finished Products & Production Capacity",
    description:
      "Product details, production capacity, storage, packaging and market destination.",
    icon: Package,
    fields: [],
    groups: [
      group(
        "products",
        "Finished Product Details",
        "Add each finished product and its production details.",
        [
          text("productName", "Product name"),
          text("productCategory", "Product category"),
          text("chemicalComposition", "Product chemical composition"),
          text("physicalProperties", "Physical properties"),
          text("gradeQuality", "Grade and quality"),
          text("dailyProductionCapacity", "Daily production capacity"),
          text("annualProductionCapacity", "Annual production capacity"),
          text("actualAnnualProduction", "Actual annual production"),
          text("productStorageCapacity", "Product storage capacity"),
          text("packagingMethod", "Packaging method"),
          text("productTransportationMethod", "Product transportation method"),
          text("endUseApplication", "End-use application"),
          text("marketDestination", "Market destination"),
          text("qualityStandards", "Product quality standards"),
          text("rejectedProducts", "Rejected or off-specification products"),
        ]
      ),
    ],
  },

  /* 5. BY-PRODUCTS */

  {
    id: "5",
    title: "By-Products, Co-Products & Secondary Products",
    description:
      "Generation, recovery, reuse, sale and disposal details of secondary products.",
    icon: Recycle,
    fields: [],
    groups: [
      group(
        "byProducts",
        "By-Product / Co-Product Details",
        "Add each by-product, co-product or secondary product.",
        [
          select("productType", "Selection", [
            "By-Product",
            "Co-Product",
            "Secondary Product",
          ]),
          text("quantityGenerated", "Quantity generated per day and year"),
          text("composition", "Physical and chemical composition"),
          text("sourceProcess", "Source process"),
          text("recoveryMethod", "Recovery method"),
          text("storageMethod", "Storage method"),
          text("sameIndustryReuse", "Reuse within the same industry"),
          text("saleToIndustries", "Sale to other industries"),
          text(
            "otherManufacturingUtilization",
            "Utilization in other manufacturing processes"
          ),
          text("marketDemand", "Market demand"),
          text("transportation", "Transportation"),
          text("residualDisposal", "Residual material requiring disposal"),
        ]
      ),
    ],
  },

  /* 6. WATER REQUIREMENT */

  {
    id: "6",
    title: "Water Requirement & Water Balance",
    description:
      "Water sources, consumption, losses, treatment, reuse and final discharge.",
    icon: Droplets,
    fields: [],
    groups: [
      group(
        "waterBalance",
        "Water Requirement & Balance Details",
        "Add water requirement and balance information.",
        [
          text("sourceOfWater", "Source of water"),
          text("freshwaterConsumption", "Freshwater consumption"),
          text("groundwaterConsumption", "Groundwater consumption"),
          text("surfaceWaterConsumption", "Surface-water consumption"),
          text("recycledWater", "Recycled water"),
          text("processWater", "Process water"),
          text("coolingWater", "Cooling water"),
          text("boilerFeedWater", "Boiler-feed water"),
          text("domesticWater", "Domestic water"),
          text("gardeningGreenbeltWater", "Gardening and greenbelt water"),
          text("waterLosses", "Water losses"),
          text("evaporationLosses", "Evaporation losses"),
          text("wastewaterGeneration", "Wastewater generation"),
          text("effluentTreatmentCapacity", "Effluent treatment capacity"),
          text("reuseRecyclingQuantity", "Reuse and recycling quantity"),
          text("finalDischargeQuantity", "Final discharge quantity"),
          text("zldStatus", "Zero Liquid Discharge status, if applicable"),
        ]
      ),
    ],
  },

  /* 7. FUEL AND ENERGY */

  {
    id: "7",
    title: "Fuel & Energy Inventory",
    description: "Fuel types and energy sources used by the project.",
    icon: Zap,
    fields: [
      text("coal", "Coal"),
      text("lignite", "Lignite"),
      text("biomass", "Biomass"),
      text("diesel", "Diesel"),
      text("furnaceOil", "Furnace oil"),
      text("naturalGas", "Natural gas"),
      text("lpg", "LPG"),
      text("electricity", "Electricity"),
      text("renewableEnergy", "Renewable energy"),
      text("wasteDerivedFuels", "Waste-derived fuels, where permitted"),
    ],
  },

  /* 8. AIR EMISSION */

  {
    id: "8",
    title: "Air Emission & Pollution Sources",
    description:
      "Enter details for each listed air emission and pollution source.",
    icon: Wind,
    fields: [],
    groups: [
      group("cursing", "Cursing", "Add details for Cursing.", [
        text("details", "Cursing"),
      ]),
      group("grinding", "Grinding", "Add details for Grinding.", [
        text("details", "Grinding"),
      ]),
      group(
        "boilerOperation",
        "Boiler Operation",
        "Add details for Boiler Operation.",
        [text("details", "Boiler Operation")]
      ),
      group(
        "chemicalReaction",
        "Chemical reaction",
        "Add details for Chemical reaction.",
        [text("details", "Chemical reaction")]
      ),
      group("fuelStorage", "Fuel Storage", "Add details for Fuel Storage.", [
        text("details", "Fuel Storage"),
      ]),
      group(
        "materialHandling",
        "Material Handling",
        "Add details for Material Handling.",
        [text("details", "Material Handling")]
      ),
      group(
        "transportation",
        "Transportation",
        "Add details for Transportation.",
        [text("details", "Transportation")]
      ),
    ],
  },

  /* 9. WASTEWATER */

  {
    id: "9",
    title: "Wastewater & Effluent Generation",
    description:
      "Enter details for each wastewater and effluent source listed below.",
    icon: Droplets,
    fields: [],
    groups: [
      group(
        "processWastewater",
        "Process wastewater",
        "Add details for Process wastewater.",
        [text("details", "Process wastewater")]
      ),
      group(
        "coolingTowerBlowdown",
        "Cooling tower blowdown",
        "Add details for Cooling tower blowdown.",
        [text("details", "Cooling tower blowdown")]
      ),
      group(
        "boilerBlowdown",
        "Boiler blowdown",
        "Add details for Boiler blowdown.",
        [text("details", "Boiler blowdown")]
      ),
      group(
        "equipmentWashingWater",
        "Equipment washing water",
        "Add details for Equipment washing water.",
        [text("details", "Equipment washing water")]
      ),
      group(
        "floorWashingWater",
        "Floor washing water",
        "Add details for Floor washing water.",
        [text("details", "Floor washing water")]
      ),
      group(
        "laboratoryWastewater",
        "Laboratory wastewater",
        "Add details for Laboratory wastewater.",
        [text("details", "Laboratory wastewater")]
      ),
      group(
        "domesticSewage",
        "Domestic sewage",
        "Add details for Domestic sewage.",
        [text("details", "Domestic sewage")]
      ),
      group(
        "stormwaterContamination",
        "Stormwater contamination",
        "Add details for Stormwater contamination.",
        [text("details", "Stormwater contamination")]
      ),
      group(
        "effluentTreatmentProcess",
        "Effluent treatment process",
        "Add details for Effluent treatment process.",
        [text("details", "Effluent treatment process")]
      ),
      group(
        "treatedWaterQuality",
        "Treated water quality",
        "Add details for Treated water quality.",
        [text("details", "Treated water quality")]
      ),
      group(
        "finalDisposalReuse",
        "Final disposal or reuse",
        "Add details for Final disposal or reuse.",
        [text("details", "Final disposal or reuse")]
      ),
    ],
  },

  /* 10. SOLID AND HAZARDOUS WASTE */

  {
    id: "10",
    title: "Solid & Hazardous Waste Generation",
    description:
      "Waste generation, characteristics, storage, treatment, recycling and disposal.",
    icon: Recycle,
    fields: [],
    groups: [
      group(
        "solidHazardousWaste",
        "Solid & Hazardous Waste Details",
        "Add each solid or hazardous waste stream.",
        [
          text("wasteName", "Waste name"),
          text("wasteCategory", "Waste category"),
          text("sourceProcess", "Source process"),
          text("quantityGenerated", "Quantity generated"),
          text("physicalState", "Physical state"),
          text("chemicalComposition", "Chemical composition"),
          text("hazardCharacteristics", "Hazard characteristics"),
          text("storageMethod", "Storage method"),
          text("treatmentMethod", "Treatment method"),
          text("reuseRecycling", "Reuse or recycling"),
          text("authorizedDisposalFacility", "Authorized disposal facility"),
          text(
            "transportManifest",
            "Transportation and manifest details, where applicable"
          ),
        ]
      ),
    ],
  },

  /* 11. MACHINERY AND EQUIPMENT */

  {
    id: "11",
    title: "Machinery & Equipment Inventory",
    description: "Record machinery and equipment inventory information.",
    icon: Cog,
    fields: [
      textarea(
        "machineryEquipmentInventory",
        "Record equipment name, number, capacity, fuel, electricity requirement, operating hours, noise generation, vibration, emissions, maintenance frequency and pollution-control systems."
      ),
    ],
  },

  /* 12. TRANSPORTATION AND LOGISTICS */

  {
    id: "12",
    title: "Transportation & Logistics",
    description:
      "Raw material, product and waste movement, vehicle details and transport impacts.",
    icon: Truck,
    fields: [],
    groups: [
      group(
        "transportLogistics",
        "Transportation & Logistics Details",
        "Add transportation and logistics details.",
        [
          text("rawMaterialTransportation", "Raw material transportation"),
          text(
            "finishedProductTransportation",
            "Finished product transportation"
          ),
          text("byProductTransportation", "By-product transportation"),
          text("wasteTransportation", "Waste transportation"),
          text("dailyVehicleMovement", "Daily vehicle movement"),
          text("vehicleTypeCapacity", "Vehicle type and capacity"),
          text("roadConnectivity", "Road connectivity"),
          text("trafficDensity", "Traffic density"),
          text("loadingUnloading", "Loading and unloading operations"),
          text(
            "transportRoutesSettlements",
            "Transport routes and nearby settlements"
          ),
          text(
            "transportImpacts",
            "Transport-related dust, noise and emissions"
          ),
        ]
      ),
    ],
  },

  /* 13. MATERIAL AND ENERGY BALANCE */

  {
    id: "13",
    title: "Material and Energy Balance",
    description:
      "Enter total input quantity and output quantities in metric tonnes (MT).",
    icon: Scale,
    fields: [],
  },
];

export default function IndustrialProject() {
  const [selectedId, setSelectedId] = useState("1");

  const [values, setValues] = useState<Record<string, FormValues>>(() => {
    const result: Record<string, FormValues> = {};

    industrialSubSections.forEach((section) => {
      const defaults = createEmptyRow(section.fields);
      result[section.id] = readObject(
        `industrialSection_${section.id}`,
        defaults
      );
    });

    const legacy = readObject<FormValues>("industrialProjectData", {});
    result["1"] = { ...result["1"], ...legacy };

    return result;
  });

  const [rows, setRows] = useState<GroupValues>(() => {
    const result: GroupValues = {};

    industrialSubSections.forEach((section) =>
      section.groups?.forEach((item) => {
        const key = `${section.id}_${item.key}`;
        result[key] = readRows(`industrialGroup_${key}`, item.fields);
      })
    );

    return result;
  });

  const [uploadNames, setUploadNames] = useState<Record<string, string>>(
    () => readObject("industrialUploadNames", {})
  );

  const [savedMessage, setSavedMessage] = useState("");

  const current = useMemo(
    () => industrialSubSections.find((section) => section.id === selectedId)!,
    [selectedId]
  );

  const updateValue = (
    sectionId: string,
    name: string,
    value: string
  ) =>
    setValues((prev) => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        [name]: value,
      },
    }));

  const updateRow = (
    key: string,
    index: number,
    name: string,
    value: string
  ) =>
    setRows((prev) => ({
      ...prev,
      [key]: (prev[key] || []).map((row, i) =>
        i === index ? { ...row, [name]: value } : row
      ),
    }));

  const save = (section: SectionConfig) => {
    const sectionValues = values[section.id] || {};

    localStorage.setItem(
      `industrialSection_${section.id}`,
      JSON.stringify(sectionValues)
    );

    if (section.id === "1") {
      localStorage.setItem(
        "industrialProjectData",
        JSON.stringify(sectionValues)
      );
    }

    section.groups?.forEach((item) => {
      const key = `${section.id}_${item.key}`;

      localStorage.setItem(
        `industrialGroup_${key}`,
        JSON.stringify(rows[key] || [])
      );
    });

    localStorage.setItem(
      "industrialUploadNames",
      JSON.stringify(uploadNames)
    );

    setSavedMessage(`${section.title} saved successfully.`);

    window.setTimeout(() => setSavedMessage(""), 3000);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    save(current);

    const index = industrialSubSections.findIndex(
      (section) => section.id === selectedId
    );

    if (index < industrialSubSections.length - 1) {
      setSelectedId(industrialSubSections[index + 1].id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const changeFile = (key: string, file: File | undefined) => {
    if (!file) return;

    const valid = [
      "application/pdf",
      "image/png",
      "image/jpeg",
      "image/svg+xml",
    ].includes(file.type);

    if (!valid) {
      window.alert("Please select a PDF, PNG, JPG or SVG file.");
      return;
    }

    const next = { ...uploadNames, [key]: file.name };

    setUploadNames(next);

    localStorage.setItem("industrialUploadNames", JSON.stringify(next));
  };

  const renderField = (
    field: FieldConfig,
    value: string,
    onChange: (value: string) => void,
    prefix: string
  ) => {
    const id = `${prefix}_${field.name}`;

    return (
      <div className="ip-field" key={field.name}>
        <label htmlFor={id}>
          {field.label}
          {field.required && <span> *</span>}
        </label>

        {field.type === "textarea" ? (
          <textarea
            id={id}
            rows={3}
            value={value || ""}
            placeholder={
              field.placeholder || `Enter ${field.label.toLowerCase()}`
            }
            required={field.required}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : field.type === "select" ? (
          <select
            id={id}
            multiple={field.multiple}
            value={
              field.multiple
                ? (value || "").split(",").filter(Boolean)
                : value || ""
            }
            required={field.required}
            onChange={(e) =>
              onChange(
                field.multiple
                  ? Array.from(e.target.selectedOptions)
                      .map((option) => option.value)
                      .join(",")
                  : e.target.value
              )
            }
          >
            {!field.multiple && (
              <option value="">Select {field.label}</option>
            )}

            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={id}
            type={field.type || "text"}
            min={field.type === "number" ? 0 : undefined}
            step={field.type === "number" ? "any" : undefined}
            value={value || ""}
            placeholder={
              field.placeholder || `Enter ${field.label.toLowerCase()}`
            }
            required={field.required}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
      </div>
    );
  };

  const move = (direction: number) => {
    save(current);

    const index = industrialSubSections.findIndex(
      (section) => section.id === selectedId
    );

    const next = Math.max(
      0,
      Math.min(industrialSubSections.length - 1, index + direction)
    );

    setSelectedId(industrialSubSections[next].id);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const Icon = current.icon;

  const outputFields = [
    { key: "mainProduct", label: "Main Product" },
    { key: "byProduct", label: "By-product" },
    { key: "recoveredMaterial", label: "Recovered Material" },
    { key: "wasteResidues", label: "Waste and Residues" },
    { key: "processLosses", label: "Process Losses and Emissions" },
  ];

  return (
    <div className="ip-page">
      <header className="ip-header">
        <div>
          <Link to="/new-project" className="ip-back">
            <ArrowLeft size={16} /> Back to New EIA Project
          </Link>

          <span className="ip-eyebrow">PROJECT ASSESSMENT</span>

          <h1>Industrial Project and Production Process Analysis</h1>

          <p>
            Enter project, production, resource, emission and process
            information.
          </p>
        </div>

        <div className="ip-counter">
          Section {current.id} of {industrialSubSections.length}
        </div>
      </header>

      <div className="ip-layout">
        <aside className="ip-sidebar">
          <div className="ip-sidebar-title">
            <Building2 size={18} /> Industrial Assessment
          </div>

          <nav>
            {industrialSubSections.map((section, index) => {
              const ItemIcon = section.icon;

              return (
                <button
                  key={section.id}
                  type="button"
                  className={
                    selectedId === section.id ? "ip-nav active" : "ip-nav"
                  }
                  onClick={() => setSelectedId(section.id)}
                >
                  <span className="ip-nav-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <ItemIcon size={17} />

                  <span>{section.title}</span>

                  {selectedId === section.id && <ChevronRight size={15} />}
                </button>
              );
            })}
          </nav>

          <div className="ip-sidebar-foot">
            Your entries are saved in this browser when you select Save
            Section.
          </div>
        </aside>

        <main className="ip-main">
          <div className="ip-section-heading">
            <span className="ip-icon">
              <Icon size={22} />
            </span>

            <div>
              <span className="ip-section-kicker">
                INDUSTRIAL ASSESSMENT · {current.id.padStart(2, "0")}
              </span>

              <h2>{current.title}</h2>

              <p>{current.description}</p>
            </div>
          </div>

          <form onSubmit={submit}>
            {current.id === "13" && (
              <section className="ip-card">
                <div className="ip-card-heading">
                  <div>
                    <h3>Material and Energy Balance</h3>
                    <p>
                      Record each material category under both output and
                      input. Enter quantities in metric tonnes (MT).
                    </p>
                  </div>
                </div>

                <div className="ip-table-wrap">
                  <table className="ip-table ip-balance-table">
                    <thead>
                      <tr>
                        <th>Output / Input Category</th>
                        <th>Output Quantity (MT)</th>
                        <th>Input Quantity (MT)</th>
                      </tr>
                    </thead>

                    <tbody>
                      {outputFields.map((field) => (
                        <tr key={field.key}>
                          <td>{field.label}</td>

                          <td>
                            <input
                              aria-label={`${field.label} output quantity`}
                              type="number"
                              min="0"
                              step="any"
                              value={
                                values["13"]?.[`${field.key}Output`] || ""
                              }
                              onChange={(e) =>
                                updateValue(
                                  "13",
                                  `${field.key}Output`,
                                  e.target.value
                                )
                              }
                              placeholder="MT"
                            />
                          </td>

                          <td>
                            <input
                              aria-label={`${field.label} input quantity`}
                              type="number"
                              min="0"
                              step="any"
                              value={
                                values["13"]?.[`${field.key}Input`] || ""
                              }
                              onChange={(e) =>
                                updateValue(
                                  "13",
                                  `${field.key}Input`,
                                  e.target.value
                                )
                              }
                              placeholder="MT"
                            />
                          </td>
                        </tr>
                      ))}

                      <tr className="ip-total-row">
                        <td>Total</td>

                        <td>
                          {outputFields
                            .reduce(
                              (total, field) =>
                                total +
                                (Number(
                                  values["13"]?.[`${field.key}Output`]
                                ) || 0),
                              0
                            )
                            .toFixed(2)}{" "}
                          MT
                        </td>

                        <td>
                          {outputFields
                            .reduce(
                              (total, field) =>
                                total +
                                (Number(
                                  values["13"]?.[`${field.key}Input`]
                                ) || 0),
                              0
                            )
                            .toFixed(2)}{" "}
                          MT
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="ip-upload-note">
                  Use consistent units and reporting period for all input and
                  output quantities. Review the balance before continuing.
                </p>
              </section>
            )}

            {current.fields.length > 0 && (
              <section className="ip-card">
                <div className="ip-card-heading">
                  <h3>{current.title}</h3>
                  <span>{current.fields.length} fields</span>
                </div>

                <div className="ip-grid">
                  {current.fields.map((field) =>
                    renderField(
                      field,
                      values[current.id]?.[field.name] || "",
                      (value) =>
                        updateValue(current.id, field.name, value),
                      current.id
                    )
                  )}
                </div>
              </section>
            )}

            {current.groups?.map((item) => {
              const key = `${current.id}_${item.key}`;

              const groupRows = rows[key] || [
                createEmptyRow(item.fields),
              ];

              return (
                <section className="ip-card" key={key}>
                  <div className="ip-card-heading">
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <span>{groupRows.length} entries</span>
                  </div>

                  {item.key === "hazardClassification" ? (
                    <div className="ip-hazard-options">
                      {["Flammable", "Corrosive", "Toxic", "Other"].map(
                        (hazard, index) => {
                          const selected = (
                            rows[key]?.[0]?.hazardClassification || ""
                          )
                            .split(",")
                            .filter(Boolean);

                          return (
                            <label
                              className="ip-check-option"
                              key={hazard}
                            >
                              <input
                                type="checkbox"
                                checked={selected.includes(hazard)}
                                onChange={(e) => {
                                  const updated = e.target.checked
                                    ? [...selected, hazard]
                                    : selected.filter(
                                        (value) => value !== hazard
                                      );

                                  setRows((prev) => ({
                                    ...prev,
                                    [key]: [
                                      {
                                        ...createEmptyRow(item.fields),
                                        ...(prev[key]?.[0] || {}),
                                        hazardClassification:
                                          updated.join(","),
                                      },
                                    ],
                                  }));
                                }}
                              />

                              <span>
                                {index + 1}. {hazard}
                              </span>
                            </label>
                          );
                        }
                      )}
                    </div>
                  ) : (
                    groupRows.map((row, index) => (
                      <div
                        className="ip-repeat-card"
                        key={`${key}_${index}`}
                      >
                        <div className="ip-repeat-heading">
                          <strong>
                            {item.title} {index + 1}
                          </strong>

                          <button
                            type="button"
                            disabled={groupRows.length === 1}
                            onClick={() =>
                              setRows((prev) => ({
                                ...prev,
                                [key]: prev[key].filter(
                                  (_, i) => i !== index
                                ),
                              }))
                            }
                          >
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>

                        <div className="ip-grid">
                          {item.fields.map((field) =>
                            renderField(
                              field,
                              row[field.name] || "",
                              (value) =>
                                updateRow(
                                  key,
                                  index,
                                  field.name,
                                  value
                                ),
                              `${key}_${index}`
                            )
                          )}
                        </div>
                      </div>
                    ))
                  )}

                  {item.key !== "hazardClassification" && (
                    <button
                      type="button"
                      className="ip-add"
                      onClick={() =>
                        setRows((prev) => ({
                          ...prev,
                          [key]: [
                            ...(prev[key] || []),
                            createEmptyRow(item.fields),
                          ],
                        }))
                      }
                    >
                      <Plus size={16} /> Add another entry
                    </button>
                  )}
                </section>
              );
            })}

            {/* PROCESS FLOW ATTACHMENTS */}

            {current.id === "3" && (
              <section className="ip-card">
                <div className="ip-card-heading">
                  <div>
                    <h3>Process Flow Attachments</h3>
                    <p>
                      Upload the manufacturing process flow diagram and
                      process flow chart.
                    </p>
                  </div>
                </div>

                <div className="ip-flow-upload-grid">
                  {[
                    {
                      key: "processFlowDiagram",
                      title: "Process Flow Diagram",
                    },
                    {
                      key: "processFlowChart",
                      title: "Process Flow Chart",
                    },
                  ].map((item) => (
                    <div className="ip-flow-upload" key={item.key}>
                      <strong>{item.title}</strong>

                      <label className="ip-file-box">
                        <Upload size={20} />

                        <span>
                          {uploadNames[item.key]
                            ? "Replace File"
                            : "Choose File"}
                        </span>

                        <input
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg,.svg"
                          onChange={(e) => {
                            changeFile(item.key, e.target.files?.[0]);
                            e.target.value = "";
                          }}
                        />
                      </label>

                      {uploadNames[item.key] && (
                        <div className="ip-upload-actions">
                          <span>
                            <CheckCircle2 size={15} />
                            {uploadNames[item.key]}
                          </span>

                          <button
                            type="button"
                            className="ip-secondary"
                            onClick={() => {
                              const next = { ...uploadNames };
                              delete next[item.key];

                              setUploadNames(next);

                              localStorage.setItem(
                                "industrialUploadNames",
                                JSON.stringify(next)
                              );
                            }}
                          >
                            <Trash2 size={14} />
                            Remove
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <p className="ip-upload-note">
                  Selected filenames are retained in this browser.
                  Permanent file storage requires server-side upload
                  integration.
                </p>
              </section>
            )}

            <div className="ip-actions">
              <span className="ip-saved">
                {savedMessage && (
                  <>
                    <CheckCircle2 size={15} />
                    {savedMessage}
                  </>
                )}
              </span>

              <button
                type="button"
                className="ip-secondary"
                onClick={() => save(current)}
              >
                <Save size={16} /> Save Section
              </button>

              <button type="submit" className="ip-primary">
                Save &amp; Continue <ArrowRight size={16} />
              </button>
            </div>

            <div className="ip-actions ip-pager">
              <button
                type="button"
                className="ip-secondary"
                disabled={current.id === "1"}
                onClick={() => move(-1)}
              >
                <ArrowLeft size={16} /> Previous Section
              </button>

              <button
                type="button"
                className="ip-primary"
                disabled={
                  current.id === String(industrialSubSections.length)
                }
                onClick={() => move(1)}
              >
                Next Section <ArrowRight size={16} />
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}