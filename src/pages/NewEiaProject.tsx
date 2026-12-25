import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import {
  FileText,
  Factory,
  Leaf,
  Users,
  Wallet,
  Upload,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Package,
  Cog,
  Droplets,
  Wind,
  Recycle,
  Truck,
  Building2,
  Save,
  ChevronRight,
  ClipboardList,
  Clock,
  Plus,
  Trash2,
  Zap,
  Scale,
  Download,
  FileSpreadsheet,
} from "lucide-react";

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

type SocialSubSection = {
  id: string;
  title: string;
  file: string;
};

const createEmptyRow = (fields: FieldConfig[]): FormValues =>
  Object.fromEntries(fields.map((field) => [field.name, ""]));

const text = (
  name: string,
  label: string,
  required = false
): FieldConfig => ({
  name,
  label,
  type: "text",
  required,
});

const number = (
  name: string,
  label: string,
  required = false
): FieldConfig => ({
  name,
  label,
  type: "number",
  required,
});

const textarea = (
  name: string,
  label: string,
  required = false
): FieldConfig => ({
  name,
  label,
  type: "textarea",
  required,
});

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
): GroupConfig => ({
  key,
  title,
  description,
  fields,
});

/* =====================================================
   SOCIAL PARAMETERS SUBSECTIONS
===================================================== */

const socialSubSections: SocialSubSection[] = [
  {
    id: "1",
    title: "Population and demographic Characteristics",
    file: "1.3.1 EIA_Social_Population_Demographic_Data_Template.xlsx",
  },
  {
    id: "2",
    title: "Household Characteristics",
    file: "1.3.2 EIA_Social_Household_Characteristics_Template.xlsx",
  },
  {
    id: "3",
    title: "Literacy and Educational status",
    file: "1.3.3 EIA_Social_Literacy_Educational_Status_Template.xlsx",
  },
  {
    id: "4",
    title: "Occupational Distribution",
    file: "1.3.4 EIA_Social_Occupational_Distribution_Livelihood_Template.xlsx",
  },
  {
    id: "5",
    title: "Community Health",
    file: "1.3.5 EIA_Social_Community_Health_Status_Template.xlsx",
  },
  {
    id: "6",
    title: "Drinking Water Assessment",
    file: "1.3.6 EIA_Social_Drinking_Water_Assessment_Template.xlsx",
  },
  {
    id: "7",
    title: "Sanitation and Hygiene",
    file: "1.3.7 EIA_Social_Sanitation_Hygiene_Status_Template.xlsx",
  },
  {
    id: "8",
    title: "Housing Condition",
    file: "1.3.8 EIA_Social_Housing_Condition_Status_Template.xlsx",
  },
  {
    id: "9",
    title: "Public Infrastructure",
    file: "1.3.9 EIA_Social_Public_Infrastructure_Status_Template.xlsx",
  },
  {
    id: "10",
    title: "Vulnerable Population Group",
    file: "1.3.10 EIA_Social_Vulnerable_and_Disadvantaged_Groups_Template.xlsx",
  },
  {
    id: "11",
    title: "Scheduled Castes and Scheduled Tribes",
    file: "1.3.11 EIA_Social_SC_ST_Status_Template.xlsx",
  },
  {
    id: "12",
    title: "Indigenous and Traditional Communities Status (if applicable)",
    file: "1.3.12 EIA_Social_Indigenous_Traditional_Communities_Template.xlsx",
  },
  {
    id: "13",
    title: "Cultural and Archaeological Heritage",
    file: "1.3.13 EIA_Social_Cultural_Archaeological_Heritage_Status_Template.xlsx",
  },
  {
    id: "14",
    title: "Religious and Community Places",
    file: "1.3.14 EIA_Social_Religious_and_Community_Places_Status_Template.xlsx",
  },
  {
    id: "15",
    title: "Land Acquisition and Displacement",
    file: "1.3.15 EIA_Social_Land_Acquisition_and_Displacement_Status_Template.xlsx",
  },
  {
    id: "16",
    title: "Resettlement and Rehabilitation",
    file: "1.3.16 EIA_Social_Resettlement_and_Rehabilitation_Status_Template.xlsx",
  },
  {
    id: "17",
    title: "Livelihood Dependency on Natural Resources",
    file: "1.3.17 EIA_Social_Livelihood_Dependency_Natural_Resources_Template.xlsx",
  },
  {
    id: "18",
    title: "Gender-related Impact",
    file: "1.3.18 EIA_Gender_Status_Women_Natural_Resource_Livelihood_Template.xlsx",
  },
];

/* =====================================================
   INDUSTRIAL PROJECT SUBSECTIONS
===================================================== */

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
          select("quantity", "Quantity", [
            "kg/day",
            "Mt/day",
            "Mt/year",
          ]),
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
        [
          text("chemicalCharacteristics", "Chemical Characteristics"),
        ]
      ),

      group(
        "hazardClassification",
        "Hazard Classification",
        "Select all applicable hazard classifications.",
        [
          select(
            "hazardClassification",
            "Hazard Classification",
            ["Flammable", "Corrosive", "Toxic", "Other"],
            false,
            true
          ),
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

/* =====================================================
   MAIN PROJECT SECTIONS
===================================================== */

const mainSections = [
  {
    id: "industrial",
    title: "Industrial Project & Production Process",
    icon: Factory,
  },
  { id: "environmental", title: "Environmental Parameters", icon: Leaf },
  { id: "social", title: "Social Parameters", icon: Users },
  { id: "economic", title: "Economic Parameters", icon: Wallet },
  { id: "documents", title: "Document Upload", icon: Upload },
  { id: "review", title: "Review & Submit", icon: CheckCircle },
];

/* =====================================================
   SAFE LOCAL STORAGE HELPERS
===================================================== */

const readStorage = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);

    return saved
      ? ({ ...(fallback as object), ...JSON.parse(saved) } as T)
      : fallback;
  } catch {
    return fallback;
  }
};

const readRows = (
  key: string,
  fields: FieldConfig[]
): FormValues[] => {
  try {
    const saved = localStorage.getItem(key);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((row) => ({
          ...createEmptyRow(fields),
          ...row,
        }));
      }
    }
  } catch {
    // Return a fresh row when stored data cannot be read.
  }

  return [createEmptyRow(fields)];
};

/* =====================================================
   COMPONENT
===================================================== */

export default function NewEiaProject() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("industrial");

  const [selectedIndustrialSection, setSelectedIndustrialSection] =
    useState("1");

  /* SOCIAL UPLOAD DATA */

  const [socialUploads, setSocialUploads] = useState<Record<string, string>>(
    () => readStorage("socialParameterUploads", {})
  );

  /* INDUSTRIAL SECTION DATA */

  const [sectionData, setSectionData] = useState<
    Record<string, FormValues>
  >(() => {
    const result: Record<string, FormValues> = {};

    industrialSubSections.forEach((section) => {
      const defaults: FormValues = {};

      section.fields.forEach((field) => {
        defaults[field.name] = "";
      });

      result[section.id] = readStorage(
        `industrialSection_${section.id}`,
        defaults
      );
    });

    const oldProject = readStorage<FormValues>(
      "industrialProjectData",
      {}
    );

    result["1"] = {
      ...result["1"],
      ...oldProject,
    };

    const oldManufacturing = readStorage<FormValues>(
      "industrialManufacturingProcess",
      {}
    );

    result["3"] = {
      ...result["3"],
      ...oldManufacturing,
    };

    return result;
  });

  /* REPEATABLE GROUP DATA */

  const [groupData, setGroupData] = useState<GroupValues>(() => {
    const result: GroupValues = {};

    industrialSubSections.forEach((section) => {
      section.groups?.forEach((item) => {
        const key = `${section.id}_${item.key}`;

        result[key] = readRows(
          `industrialGroup_${key}`,
          item.fields
        );
      });
    });

    /* RESTORE OLD RAW MATERIAL DATA */

    try {
      const oldMaterials = localStorage.getItem(
        "industrialRawMaterials"
      );

      if (
        oldMaterials &&
        !localStorage.getItem("industrialGroup_2_materials")
      ) {
        const parsed = JSON.parse(oldMaterials);

        if (Array.isArray(parsed) && parsed.length > 0) {
          const materialFields =
            industrialSubSections
              .find((section) => section.id === "2")
              ?.groups?.find((item) => item.key === "materials")
              ?.fields || [];

          result["2_materials"] = parsed.map((item) => ({
            ...createEmptyRow(materialFields),
            name: item.materialName || item.name || "",
            quantity: item.quantity || item.dailyQuantity || "",
            source: item.source || "",
            physicalStatus: item.physicalStatus || "",
            chemicalComposition: item.chemicalComposition || "",
            casNumber: item.casNumber || "",
          }));
        }
      }
    } catch {
      // Keep initialized rows.
    }

    return result;
  });

  /* =====================================================
     HANDLERS
  ===================================================== */

  const handleFieldChange = (
    sectionId: string,
    name: string,
    value: string
  ) => {
    setSectionData((previous) => ({
      ...previous,
      [sectionId]: {
        ...previous[sectionId],
        [name]: value,
      },
    }));
  };

  const handleGroupChange = (
    key: string,
    index: number,
    name: string,
    value: string
  ) => {
    setGroupData((previous) => ({
      ...previous,
      [key]: (previous[key] || []).map((row, rowIndex) =>
        rowIndex === index
          ? { ...row, [name]: value }
          : row
      ),
    }));
  };

  const addGroupRow = (
    key: string,
    fields: FieldConfig[]
  ) => {
    setGroupData((previous) => ({
      ...previous,
      [key]: [
        ...(previous[key] || []),
        createEmptyRow(fields),
      ],
    }));
  };

  const removeGroupRow = (
    key: string,
    index: number
  ) => {
    setGroupData((previous) => ({
      ...previous,
      [key]:
        (previous[key] || []).length > 1
          ? previous[key].filter((_, rowIndex) => rowIndex !== index)
          : previous[key],
    }));
  };

  /* SOCIAL EXCEL UPLOAD HANDLER */

  const handleSocialUpload = (
    sectionId: string,
    file: File | undefined
  ) => {
    if (!file) return;

    const isExcelFile =
      file.name.toLowerCase().endsWith(".xlsx") ||
      file.name.toLowerCase().endsWith(".xls");

    if (!isExcelFile) {
      alert("Please select an Excel file (.xlsx or .xls).");
      return;
    }

    const updatedUploads = {
      ...socialUploads,
      [sectionId]: file.name,
    };

    setSocialUploads(updatedUploads);

    localStorage.setItem(
      "socialParameterUploads",
      JSON.stringify(updatedUploads)
    );
  };

  const saveSection = (section: SectionConfig) => {
    const data = sectionData[section.id] || {};

    localStorage.setItem(
      `industrialSection_${section.id}`,
      JSON.stringify(data)
    );

    if (section.id === "1") {
      localStorage.setItem(
        "industrialProjectData",
        JSON.stringify(data)
      );
    }

    if (section.id === "3") {
      localStorage.setItem(
        "industrialManufacturingProcess",
        JSON.stringify(data)
      );
    }

    section.groups?.forEach((item) => {
      const key = `${section.id}_${item.key}`;
      const rows = groupData[key] || [];

      localStorage.setItem(
        `industrialGroup_${key}`,
        JSON.stringify(rows)
      );

      if (key === "2_materials") {
        localStorage.setItem(
          "industrialRawMaterials",
          JSON.stringify(
            rows.map((row, index) => ({
              id: index + 1,
              materialName: row.name || "",
              quantity: row.quantity || "",
              unit: "",
              source: row.source || "",
              physicalStatus: row.physicalStatus || "",
              chemicalComposition: row.chemicalComposition || "",
              casNumber: row.casNumber || "",
            }))
          )
        );
      }
    });
  };

  const saveIndustrialSection = (
    event: FormEvent<HTMLFormElement>,
    section: SectionConfig
  ) => {
    event.preventDefault();

    saveSection(section);

    alert(`${section.title} saved successfully!`);
  };

  const saveDraft = (section: SectionConfig) => {
    saveSection(section);

    alert(`${section.title} draft saved successfully!`);
  };

  const goToNextSection = (section: SectionConfig) => {
    saveSection(section);

    const currentIndex = industrialSubSections.findIndex(
      (item) => item.id === section.id
    );

    if (currentIndex < industrialSubSections.length - 1) {
      setSelectedIndustrialSection(
        industrialSubSections[currentIndex + 1].id
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      alert("All Industrial Assessment sections have been reached.");
    }
  };

  /* =====================================================
     FIELD RENDERER
  ===================================================== */

  const renderField = (
    field: FieldConfig,
    value: string,
    onChange: (value: string) => void,
    prefix: string
  ) => {
    const fieldId = `${prefix}_${field.name}`;

    return (
      <div className="eia-field" key={field.name}>
        <label htmlFor={fieldId}>
          {field.label}
          {field.required && <span> *</span>}
        </label>

        {field.type === "textarea" ? (
          <textarea
            id={fieldId}
            value={value || ""}
            onChange={(event) => onChange(event.target.value)}
            placeholder={field.placeholder}
            rows={4}
            required={field.required}
          />
        ) : field.type === "select" ? (
          <select
            id={fieldId}
            value={
              field.multiple
                ? (value || "").split(",").filter(Boolean)
                : value || ""
            }
            multiple={field.multiple}
            onChange={(event) => {
              const selectedValue = field.multiple
                ? Array.from(
                    event.target.selectedOptions,
                    (option) => option.value
                  ).join(",")
                : event.target.value;

              onChange(selectedValue);
            }}
            required={field.required}
          >
            {!field.multiple && (
              <option value="">
                Select {field.label.toLowerCase()}
              </option>
            )}

            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={fieldId}
            type={field.type || "text"}
            value={value || ""}
            onChange={(event) => onChange(event.target.value)}
            placeholder={field.placeholder}
            required={field.required}
          />
        )}
      </div>
    );
  };

  /* =====================================================
     CURRENT SECTION
  ===================================================== */

  const currentSection = industrialSubSections.find(
    (section) => section.id === selectedIndustrialSection
  );

  /* =====================================================
     FILE UPLOAD BOX
  ===================================================== */

  const renderUploadBox = (
    title: string,
    fieldName: string,
    description: string
  ) => (
    <div className="manufacturing-upload-area" key={fieldName}>
      <Upload size={35} />

      <h4>{title}</h4>

      <p>{description}</p>

      <input
        type="file"
        className="manufacturing-file-input"
        accept=".pdf,.png,.jpg,.jpeg"
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (!file) return;

          const allowed = [
            "application/pdf",
            "image/png",
            "image/jpeg",
          ];

          if (!allowed.includes(file.type)) {
            alert("Please select a PDF, PNG or JPG file.");
            event.target.value = "";
            return;
          }

          handleFieldChange("3", fieldName, file.name);
        }}
      />

      {sectionData["3"]?.[fieldName] && (
        <div className="manufacturing-file-name">
          <FileText size={18} />

          <span>{sectionData["3"][fieldName]}</span>

          <CheckCircle size={18} />
        </div>
      )}

      <p className="manufacturing-upload-note">
        Only the file name is saved in browser storage.
        The selected file itself is not stored.
      </p>
    </div>
  );

  /* =====================================================
     MATERIAL BALANCE TOTAL
  ===================================================== */

  const outputFields = [
    { key: "mainProduct", label: "Main Product" },
    { key: "byProduct", label: "By_Product" },
    { key: "recoveredMaterial", label: "Recovered Material" },
    { key: "wasteResidues", label: "Waste and Residues" },
    { key: "processLosses", label: "Process Losses and Emissions" },
  ];

  const materialBalanceTotal = outputFields.reduce(
    (total, field) =>
      total + (Number(sectionData["13"]?.[field.key]) || 0),
    0
  );

  /* =====================================================
     MAIN RENDER
  ===================================================== */

  return (
    <div className="eia-page">

      {/* PAGE HEADER */}

      <header className="eia-header">
        <div className="eia-header-content">
          <div>
            <span className="eia-header-label">
              ENVIRONMENTAL ASSESSMENT
            </span>

            <h1>New EIA Project</h1>

            <p>
              Environmental Impact Assessment Project Registration
            </p>
          </div>

          <div className="eia-header-status">
            <span className="eia-status-dot"></span>
            Draft Project
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT */}

      <div
        className={`eia-layout ${
          activeSection === "industrial" ? "industrial-mode" : ""
        }`}
      >

        {/* MAIN SIDEBAR */}

        {activeSection !== "industrial" && (
          <aside className="eia-sidebar">

            <div className="eia-sidebar-heading">
              <ClipboardList size={19} />
              <h3>Project Sections</h3>
            </div>

            <div className="eia-sidebar-list">
              {mainSections.map((section) => {
                const Icon = section.icon;

                return (
                  <button
                    key={section.id}
                    type="button"
                    className={
                      activeSection === section.id
                        ? "eia-nav active"
                        : "eia-nav"
                    }
                    onClick={() => section.id === "environmental" ? navigate("/new-project/environmental-parameters") : setActiveSection(section.id)}
                  >
                    <span className="eia-nav-icon">
                      <Icon size={18} />
                    </span>

                    <span className="eia-nav-text">
                      {section.title}
                    </span>

                    {activeSection === section.id && (
                      <ChevronRight
                        size={17}
                        className="eia-nav-arrow"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="eia-sidebar-help">
              <div className="eia-help-icon">
                <Clock size={18} />
              </div>

              <div>
                <strong>Project Progress</strong>
                <p>Complete each section to proceed.</p>
              </div>
            </div>

          </aside>
        )}

        {/* MAIN CONTENT */}

        <main className="eia-content">

          <div className="eia-content-heading">
            <div>
              <span className="eia-eyebrow">
                PROJECT WORKSPACE
              </span>

              <h2>
                {
                  mainSections.find(
                    (section) => section.id === activeSection
                  )?.title
                }
              </h2>

              <p>
                Provide the required information to complete your assessment.
              </p>
            </div>
          </div>

          {/* INDUSTRIAL SECTION */}

          {activeSection === "industrial" && (
            <div className="industrial-view">

              <button
                type="button"
                className="industrial-back-button"
                onClick={() => setActiveSection("environmental")}
              >
                <ArrowLeft size={17} />
                Back to Project Sections
              </button>

              <div className="industrial-workspace">

                {/* INDUSTRIAL NAVIGATION */}

                <aside className="industrial-navigation">

                  <div className="industrial-navigation-heading">
                    <span>INDUSTRIAL ASSESSMENT</span>
                    <h3>Assessment Details</h3>
                    <p>
                      Select a section to enter its information.
                    </p>
                  </div>

                  <div className="industrial-navigation-list">
                    {industrialSubSections.map((section) => {
                      const Icon = section.icon;

                      const isActive =
                        selectedIndustrialSection === section.id;

                      return (
                        <button
                          type="button"
                          key={section.id}
                          className={
                            isActive
                              ? "industrial-nav-item active"
                              : "industrial-nav-item"
                          }
                          onClick={() =>
                            setSelectedIndustrialSection(section.id)
                          }
                        >
                          <span className="industrial-nav-icon">
                            <Icon size={18} />
                          </span>

                          <span className="industrial-nav-label">
                            {section.title}
                          </span>

                          {isActive && <ChevronRight size={16} />}
                        </button>
                      );
                    })}
                  </div>

                </aside>

                {/* INDUSTRIAL FORM */}

                <div className="industrial-form-workspace">

                  <div className="industrial-form-topbar">
                    <div>
                      <span className="industrial-form-eyebrow">
                        INDUSTRIAL PROJECT DETAILS
                      </span>

                      <h3>{currentSection?.title}</h3>
                      <p>{currentSection?.description}</p>
                    </div>

                    <div className="industrial-form-status">
                      <span className="eia-status-dot"></span>
                      In Progress
                    </div>
                  </div>

                  {currentSection && (
                    <form
                      key={currentSection.id}
                      onSubmit={(event) =>
                        saveIndustrialSection(event, currentSection)
                      }
                      className="industrial-data-form"
                    >

                      {/* MATERIAL AND ENERGY BALANCE */}

                      {currentSection.id === "13" && (
                        <div className="industrial-form-card">

                          <div className="industrial-form-card-heading">
                            <div className="industrial-form-card-icon">
                              <Scale size={20} />
                            </div>

                            <div>
                              <h4>Material and Energy Balance</h4>
                              <p>
                                Enter input and output quantities in metric tonnes (MT).
                              </p>
                            </div>
                          </div>

                          <div className="eia-field material-input-field">
                            <label>Input Quantity (MT)</label>

                            <input
                              type="number"
                              min="0"
                              step="any"
                              value={sectionData["13"]?.inputMT || ""}
                              onChange={(event) =>
                                handleFieldChange(
                                  "13",
                                  "inputMT",
                                  event.target.value
                                )
                              }
                              placeholder="Enter input quantity"
                            />
                          </div>

                          <div className="material-balance-table-wrapper">
                            <table className="material-balance-table">
                              <thead>
                                <tr>
                                  <th>Output Category</th>
                                  <th>Quantity (MT)</th>
                                </tr>
                              </thead>

                              <tbody>
                                {outputFields.map((field) => (
                                  <tr key={field.key}>
                                    <td>{field.label}</td>

                                    <td>
                                      <input
                                        type="number"
                                        min="0"
                                        step="any"
                                        value={
                                          sectionData["13"]?.[field.key] || ""
                                        }
                                        onChange={(event) =>
                                          handleFieldChange(
                                            "13",
                                            field.key,
                                            event.target.value
                                          )
                                        }
                                        placeholder="Enter quantity"
                                      />
                                    </td>
                                  </tr>
                                ))}

                                <tr className="material-balance-total">
                                  <td>Total</td>
                                  <td>
                                    {materialBalanceTotal.toFixed(2)} MT
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>

                        </div>
                      )}

                      {/* STANDARD FIELDS */}

                      {currentSection.fields.length > 0 && (
                        <div className="industrial-form-card">

                          <div className="industrial-form-card-heading">
                            <div className="industrial-form-card-icon">
                              <currentSection.icon size={20} />
                            </div>

                            <div>
                              <h4>{currentSection.title}</h4>
                              <p>
                                Enter the required information for this assessment.
                              </p>
                            </div>
                          </div>

                          <div className="eia-form-grid">
                            {currentSection.fields.map((field) =>
                              renderField(
                                field,
                                sectionData[currentSection.id]?.[field.name] || "",
                                (value) =>
                                  handleFieldChange(
                                    currentSection.id,
                                    field.name,
                                    value
                                  ),
                                currentSection.id
                              )
                            )}
                          </div>

                        </div>
                      )}

                      {/* REPEATABLE GROUPS */}

                      {currentSection.groups?.map((item) => {
                        const key = `${currentSection.id}_${item.key}`;
                        const rows = groupData[key] || [];

                        return (
                          <div className="industrial-form-card" key={key}>

                            <div className="industrial-form-card-heading">
                              <div className="industrial-form-card-icon">
                                <Package size={20} />
                              </div>

                              <div>
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>
                              </div>
                            </div>

                            {rows.map((row, index) => (
                              <div
                                className="raw-material-card"
                                key={`${key}_${index}`}
                              >

                                <div className="raw-material-card-heading">
                                  <div>
                                    <h4>
                                      {item.title} {index + 1}
                                    </h4>
                                    <p>Enter the details below.</p>
                                  </div>

                                  <button
                                    type="button"
                                    className="raw-material-remove"
                                    disabled={rows.length === 1}
                                    onClick={() =>
                                      removeGroupRow(key, index)
                                    }
                                  >
                                    <Trash2 size={16} />
                                    Remove
                                  </button>
                                </div>

                                <div className="eia-form-grid">
                                  {item.fields.map((field) =>
                                    renderField(
                                      field,
                                      row[field.name] || "",
                                      (value) =>
                                        handleGroupChange(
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
                            ))}

                            <button
                              type="button"
                              className="raw-material-add-button"
                              onClick={() => addGroupRow(key, item.fields)}
                            >
                              <Plus size={18} />
                              Add More
                            </button>

                          </div>
                        );
                      })}

                      {/* PROCESS FLOW FILE UPLOAD */}

                      {currentSection.id === "3" && (
                        <div className="industrial-form-card">

                          <div className="industrial-form-card-heading">
                            <div className="industrial-form-card-icon">
                              <Upload size={20} />
                            </div>

                            <div>
                              <h4>Process Flow Files</h4>
                              <p>
                                Upload the process flow diagram and process flow chart separately.
                              </p>
                            </div>
                          </div>

                          {renderUploadBox(
                            "Process flow diagram",
                            "processFlowDiagram",
                            "Upload the process flow diagram. PDF, PNG or JPG files are accepted."
                          )}

                          {renderUploadBox(
                            "Process flow chart",
                            "processFlowChart",
                            "Upload the process flow chart. PDF, PNG or JPG files are accepted."
                          )}

                        </div>
                      )}

                      {/* ACTIONS */}

                      <div className="industrial-form-actions">

                        <button
                          type="button"
                          className="industrial-draft-button"
                          onClick={() => saveDraft(currentSection)}
                        >
                          <Save size={17} />
                          Save Draft
                        </button>

                        <button
                          type="submit"
                          className="eia-save-button"
                        >
                          Save & Continue
                          <ArrowRight size={18} />
                        </button>

                      </div>

                      {/* PREVIOUS / NEXT */}

                      <div className="industrial-form-actions">

                        <button
                          type="button"
                          className="industrial-draft-button"
                          disabled={currentSection.id === "1"}
                          onClick={() => {
                            const index =
                              industrialSubSections.findIndex(
                                (item) => item.id === currentSection.id
                              );

                            if (index > 0) {
                              setSelectedIndustrialSection(
                                industrialSubSections[index - 1].id
                              );
                            }
                          }}
                        >
                          <ArrowLeft size={17} />
                          Previous Section
                        </button>

                        <button
                          type="button"
                          className="eia-save-button"
                          onClick={() => goToNextSection(currentSection)}
                        >
                          Next Section
                          <ArrowRight size={18} />
                        </button>

                      </div>

                    </form>
                  )}

                </div>
              </div>
            </div>
          )}

          {/* SOCIAL PARAMETERS SECTION */}

          {activeSection === "social" && (
            <div className="social-parameters-view">

              <div className="social-parameters-header">
                <div>
                  <span className="industrial-form-eyebrow">
                    SOCIAL ASSESSMENT
                  </span>

                  <h3>Social Parameters</h3>

                  <p>
                    Download the Excel template for each subsection, fill in
                    the required information, and select the completed Excel
                    file to attach it to this assessment.
                  </p>
                </div>

                <div className="social-parameters-count">
                  <Users size={20} />
                  <span>{socialSubSections.length} Templates</span>
                </div>
              </div>

              <div className="social-template-grid">

                {socialSubSections.map((item) => {
                  const uploadedFile = socialUploads[item.id];

                  return (
                    <div
                      className="social-template-card"
                      key={item.id}
                    >

                      <div className="social-template-card-top">
                        <div className="social-template-icon">
                          <FileSpreadsheet size={23} />
                        </div>

                        <span className="social-template-number">
                          {item.id.padStart(2, "0")}
                        </span>
                      </div>

                      <h4>{item.title}</h4>

                      <p className="social-template-description">
                        Download the Excel template and upload the completed
                        file for this subsection.
                      </p>

                      <a
                        href={`/templates/social/${encodeURIComponent(item.file)}`}
                        download={item.file}
                        className="social-download-button"
                      >
                        <Download size={17} />
                        Download Excel Template
                      </a>

                      <div className="social-upload-divider"></div>

                      <label
                        htmlFor={`social-upload-${item.id}`}
                        className="social-upload-button"
                      >
                        <Upload size={17} />
                        Upload Completed Excel
                      </label>

                      <input
                        id={`social-upload-${item.id}`}
                        type="file"
                        accept=".xlsx,.xls"
                        className="social-hidden-file-input"
                        onChange={(event) => {
                          handleSocialUpload(
                            item.id,
                            event.target.files?.[0]
                          );

                          event.target.value = "";
                        }}
                      />

                      {uploadedFile ? (
                        <div className="social-uploaded-file">
                          <FileSpreadsheet size={17} />

                          <span title={uploadedFile}>
                            {uploadedFile}
                          </span>

                          <CheckCircle size={17} />
                        </div>
                      ) : (
                        <p className="social-upload-hint">
                          No completed data file selected.
                        </p>
                      )}

                    </div>
                  );
                })}

              </div>

              <div className="social-storage-note">
                <FileText size={18} />

                <p>
                  The selected Excel file name is saved in this browser only.
                  The actual Excel file is not uploaded to a server or stored
                  permanently.
                </p>
              </div>

            </div>
          )}

          {/* OTHER MAIN SECTIONS */}

          {activeSection !== "industrial" &&
            activeSection !== "social" && (
              <div className="eia-form-card">
                <h3>Section Under Development</h3>

                <p>
                  This section will be developed after the required assessment fields are provided.
                </p>
              </div>
            )}

        </main>
      </div>
    </div>
  );
}