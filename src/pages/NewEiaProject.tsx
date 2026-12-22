import { useState, type ChangeEvent, type FormEvent } from "react";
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
  Zap,
  Wind,
  Recycle,
  Truck,
  Scale,
  Building2,
  Save,
  ChevronRight,
  ClipboardList,
  Clock,
  Plus,
  Trash2,
} from "lucide-react";

/* =====================================================
   TYPES
===================================================== */

type FieldType = "text" | "number" | "textarea" | "select" | "date";

type FieldConfig = {
  name: string;
  label: string;
  type?: FieldType;
  placeholder?: string;
  required?: boolean;
  options?: string[];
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

const createEmptyRow = (fields: FieldConfig[]): FormValues => {
  const row: FormValues = {};

  fields.forEach((field) => {
    row[field.name] = "";
  });

  return row;
};

/* =====================================================
   FIELD HELPERS
===================================================== */

const text = (
  name: string,
  label: string,
  required = false,
  placeholder = ""
): FieldConfig => ({
  name,
  label,
  type: "text",
  required,
  placeholder: placeholder || `Enter ${label.toLowerCase()}`,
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
  placeholder: `Enter ${label.toLowerCase()}`,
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
  placeholder: `Enter ${label.toLowerCase()}`,
});

const select = (
  name: string,
  label: string,
  options: string[],
  required = false
): FieldConfig => ({
  name,
  label,
  type: "select",
  options,
  required,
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
   INDUSTRIAL SECTIONS — ALL 13
===================================================== */

const industrialSubSections: SectionConfig[] = [

  /* 1. PROJECT IDENTIFICATION */

  {
    id: "1",
    title: "Project Identification & Classification",
    description: "Project identification, classification, location and investment details.",
    icon: Building2,

    fields: [
      text("projectTitle", "Project Title", true),
      text("companyName", "Project Proponent / Company Name", true),

      select("projectType", "Project Type", [
        "New Project",
        "Expansion",
        "Modernization",
        "Modification",
      ], true),

      text("industrySector", "Industry Sector", true),

      select("industryCategory", "Industry Category", [
        "Red Category",
        "Orange Category",
        "Green Category",
        "White Category",
        "Not Classified",
      ], true),

      text("industrySubCategory", "Industry Sub-Category"),

      textarea("projectDescription", "Project Description", true),

      text("location", "Project Address / Location", true),
      text("state", "State", true),
      text("district", "District", true),
      text("taluka", "Taluka"),
      text("village", "Village"),
      text("plotNumber", "Plot / Survey Number"),

      number("projectArea", "Total Project Area (Hectares)", true),
      number("builtUpArea", "Built-up Area (Sq. M.)"),
      number("greenBeltArea", "Green Belt Area (Sq. M.)"),
      number("projectCost", "Project Cost (₹ Lakhs)", true),
      number("employment", "Proposed Employment"),

      textarea("existingLandUse", "Existing Land Use"),
      textarea("surroundingLandUse", "Surrounding Land Use"),
    ],
  },

  /* 2. RAW MATERIAL */

  {
    id: "2",
    title: "Raw Material Inventory",
    description: "Raw material types, consumption, sourcing and storage information.",
    icon: Package,

    fields: [
      textarea("rawMaterialDescription", "Raw Material Inventory Description"),
      textarea("materialHandling", "Material Handling Procedure"),
    ],

    groups: [
      group(
        "materials",
        "Raw Materials",
        "Add all raw materials required for manufacturing.",
        [
          text("materialName", "Material Name", true),
          select("category", "Material Category", [
            "Chemical",
            "Mineral",
            "Metal",
            "Agricultural",
            "Fuel",
            "Other",
          ], true),
          text("chemicalComposition", "Chemical Composition"),
          text("casNumber", "CAS Number"),
          select("physicalState", "Physical State", [
            "Solid",
            "Liquid",
            "Gas",
            "Powder",
            "Other",
          ]),
          number("dailyQuantity", "Daily Consumption"),
          number("monthlyQuantity", "Monthly Consumption"),
          number("annualQuantity", "Annual Consumption", true),
          select("unit", "Unit", [
            "Kg",
            "MT",
            "Litres",
            "KL",
            "Nos",
            "Other",
          ], true),
          text("source", "Source / Supplier"),
          select("transportMode", "Transportation Mode", [
            "Road",
            "Rail",
            "Ship",
            "Pipeline",
            "Other",
          ]),
          number("storageCapacity", "Storage Capacity"),
          select("storageMethod", "Storage Method", [
            "Covered Storage",
            "Open Storage",
            "Tanks",
            "Silos",
            "Warehouse",
            "Other",
          ]),
          select("hazardous", "Hazardous Material?", [
            "Yes",
            "No",
          ], true),
          text("msdsReference", "MSDS Reference / Document Name"),
        ]
      ),
    ],
  },

  /* 3. MANUFACTURING PROCESS */

  {
    id: "3",
    title: "Manufacturing & Production Process",
    description: "Manufacturing technology, process stages, operating conditions and process resources.",
    icon: Factory,

    fields: [
      text("manufacturingTechnology", "Manufacturing Technology", true),

      select("processType", "Process Type", [
        "Batch Process",
        "Continuous Process",
        "Semi-Continuous Process",
        "Other",
      ], true),

      textarea("processDescription", "Complete Manufacturing Process Description", true),

      textarea("processSteps", "Detailed Manufacturing Process Steps", true),

      textarea("chemicalReactions", "Chemical Reactions Involved"),

      number("operatingTemperature", "Operating Temperature (°C)"),
      number("operatingPressure", "Operating Pressure"),
      number("processDuration", "Process Duration (Hours)"),

      number("productionLines", "Number of Production Lines"),
      number("workingHoursPerDay", "Working Hours Per Day"),
      number("workingDaysPerYear", "Working Days Per Year"),

      textarea("processWaterRequirement", "Process-wise Water Requirement"),
      textarea("processEnergyRequirement", "Process-wise Energy Requirement"),

      textarea("processEmissions", "Process-wise Air Emissions"),
      textarea("processWastewater", "Process-wise Wastewater Generation"),
      textarea("processWaste", "Process-wise Solid / Hazardous Waste"),

      textarea("pollutionControlMeasures", "Pollution Control Measures"),

      text("processFlowDiagram", "Process Flow Diagram File Name"),
    ],

    groups: [
      group(
        "processStages",
        "Manufacturing Process Stages",
        "Add individual stages of the manufacturing process.",
        [
          text("stageName", "Process Stage Name", true),
          textarea("stageDescription", "Stage Description"),
          text("inputs", "Raw Material / Inputs"),
          text("outputs", "Products / Outputs"),
          number("temperature", "Temperature (°C)"),
          number("pressure", "Pressure"),
          number("duration", "Duration (Hours)"),
        ]
      ),
    ],
  },

  /* 4. FINISHED PRODUCTS */

  {
    id: "4",
    title: "Finished Products & Capacity",
    description: "Product details, existing and proposed manufacturing capacity.",
    icon: Package,

    fields: [
      textarea("productDescription", "Overall Product Description"),
      textarea("qualitySpecifications", "Product Quality Specifications"),
      textarea("marketDetails", "Market / End Use Details"),
    ],

    groups: [
      group(
        "products",
        "Finished Products",
        "Add details of all finished products.",
        [
          text("productName", "Product Name", true),
          text("productCategory", "Product Category"),
          textarea("description", "Product Description"),
          number("existingCapacity", "Existing Capacity"),
          number("proposedCapacity", "Proposed Capacity", true),
          number("dailyCapacity", "Daily Production Capacity"),
          number("monthlyCapacity", "Monthly Production Capacity"),
          number("annualCapacity", "Annual Production Capacity", true),
          select("unit", "Capacity Unit", [
            "Kg/Day",
            "MT/Day",
            "Litres/Day",
            "KL/Day",
            "Units/Day",
            "MT/Year",
            "Units/Year",
          ], true),
          text("packaging", "Packaging Details"),
          number("storageCapacity", "Storage Capacity"),
          text("endUse", "Product End Use"),
        ]
      ),
    ],
  },

  /* 5. BY-PRODUCTS */

  {
    id: "5",
    title: "By-Products & Co-Products",
    description: "By-product generation, recovery, reuse and disposal information.",
    icon: Recycle,

    fields: [
      textarea("recoveryProcess", "By-product Recovery Process"),
      textarea("reusePlan", "Reuse / Recycling Plan"),
      textarea("disposalPlan", "Disposal Plan"),
    ],

    groups: [
      group(
        "byproducts",
        "By-Products & Co-Products",
        "Add all by-products and co-products generated.",
        [
          text("productName", "By-product / Co-product Name", true),
          textarea("generationProcess", "Generation Process"),
          number("dailyQuantity", "Daily Quantity"),
          number("monthlyQuantity", "Monthly Quantity"),
          number("annualQuantity", "Annual Quantity", true),
          select("unit", "Unit", [
            "Kg",
            "MT",
            "Litres",
            "KL",
            "Nos",
          ]),
          textarea("physicalCharacteristics", "Physical Characteristics"),
          textarea("chemicalCharacteristics", "Chemical Characteristics"),
          select("reusePotential", "Reuse / Recovery Potential", [
            "Yes",
            "No",
            "Partially",
          ]),
          text("reuseDetails", "Reuse Details"),
          text("authorizedReceiver", "Authorized Receiver / User"),
          text("disposalMethod", "Disposal Method"),
          number("storageCapacity", "Storage Capacity"),
        ]
      ),
    ],
  },

  /* 6. WATER REQUIREMENT */

  {
    id: "6",
    title: "Water Requirement & Water Balance",
    description: "Water sources, consumption, treatment, recycling and wastewater balance.",
    icon: Droplets,

    fields: [
      number("totalWaterRequirement", "Total Water Requirement (KLD)", true),
      number("freshWaterRequirement", "Fresh Water Requirement (KLD)"),
      number("recycledWater", "Recycled Water (KLD)"),
      number("groundWater", "Groundwater Requirement (KLD)"),
      number("surfaceWater", "Surface Water Requirement (KLD)"),
      number("municipalWater", "Municipal Water Requirement (KLD)"),

      textarea("waterSource", "Water Source Details"),
      textarea("waterPermission", "Water Permission / NOC Details"),

      number("totalWastewater", "Total Wastewater Generation (KLD)"),
      number("waterRecycled", "Water Recycled / Reused (KLD)"),

      textarea("waterTreatment", "Water Treatment Facilities"),
      textarea("waterBalanceDiagram", "Water Balance Diagram Details"),
      textarea("waterConservation", "Water Conservation Measures"),
    ],

    groups: [
      group(
        "waterUses",
        "Water Consumption by Activity",
        "Enter water requirement for each activity.",
        [
          text("activity", "Activity / Usage", true),
          number("quantity", "Water Requirement (KLD)", true),
          select("waterType", "Water Type", [
            "Fresh Water",
            "Recycled Water",
            "Groundwater",
            "Surface Water",
            "Municipal Water",
          ]),
          text("source", "Water Source"),
          text("treatment", "Treatment Required"),
        ]
      ),
    ],
  },

  /* 7. FUEL & ENERGY */

  {
    id: "7",
    title: "Fuel & Energy Inventory",
    description: "Fuel consumption, electricity demand and renewable energy details.",
    icon: Zap,

    fields: [
      number("connectedLoad", "Connected Electrical Load (KW)"),
      number("maximumDemand", "Maximum Power Demand (KVA)"),
      number("annualElectricity", "Annual Electricity Consumption (KWh)"),
      number("captivePower", "Captive Power Generation (MW)"),
      number("renewableEnergy", "Renewable Energy Generation (KW)"),
      textarea("electricitySource", "Electricity Source"),
      textarea("energyConservation", "Energy Conservation Measures"),
      textarea("backupPower", "Backup Power Arrangement"),
    ],

    groups: [
      group(
        "fuels",
        "Fuel Inventory",
        "Add details of all fuels used in the project.",
        [
          text("fuelName", "Fuel Name", true),
          select("fuelType", "Fuel Type", [
            "Coal",
            "Diesel",
            "Furnace Oil",
            "PNG",
            "LPG",
            "Biomass",
            "Natural Gas",
            "Other",
          ], true),
          number("dailyConsumption", "Daily Consumption"),
          number("monthlyConsumption", "Monthly Consumption"),
          number("annualConsumption", "Annual Consumption", true),
          select("unit", "Unit", [
            "Kg",
            "MT",
            "Litres",
            "KL",
            "SCMD",
            "Other",
          ]),
          text("fuelSource", "Fuel Source / Supplier"),
          number("storageCapacity", "Storage Capacity"),
          number("grossCalorificValue", "Gross Calorific Value (GCV)"),
          number("sulphurContent", "Sulphur Content (%)"),
          number("ashContent", "Ash Content (%)"),
        ]
      ),
    ],
  },

  /* 8. AIR EMISSIONS */

  {
    id: "8",
    title: "Air Emission & Pollution Sources",
    description: "Point sources, fugitive emissions, pollutants and air pollution control systems.",
    icon: Wind,

    fields: [
      textarea("airQualityMonitoring", "Air Quality Monitoring Plan"),
      textarea("fugitiveControl", "Fugitive Emission Control Measures"),
      textarea("ambientAirQuality", "Ambient Air Quality Details"),
      textarea("monitoringFrequency", "Monitoring Frequency"),
    ],

    groups: [
      group(
        "emissionSources",
        "Air Emission Sources",
        "Add details of every emission source and stack.",
        [
          text("sourceName", "Emission Source Name", true),
          select("sourceType", "Source Type", [
            "Point Source",
            "Fugitive Source",
            "Stack",
            "Boiler",
            "DG Set",
            "Process Emission",
            "Other",
          ], true),
          text("stackId", "Stack ID"),
          number("stackHeight", "Stack Height (Meters)"),
          number("stackDiameter", "Stack Diameter (Meters)"),
          number("gasTemperature", "Gas Temperature (°C)"),
          number("gasFlow", "Gas Flow Rate (Nm³/Hr)"),
          text("fuelUsed", "Fuel Used"),
          number("pm", "Particulate Matter (PM)"),
          number("so2", "SO₂ Emission"),
          number("nox", "NOx Emission"),
          number("co", "CO Emission"),
          number("co2", "CO₂ Emission"),
          number("voc", "VOC Emission"),
          textarea("otherPollutants", "Other Pollutants"),
          textarea("controlEquipment", "Pollution Control Equipment"),
          textarea("monitoring", "Monitoring Arrangement"),
        ]
      ),
    ],
  },

  /* 9. WASTEWATER */

  {
    id: "9",
    title: "Wastewater & Effluent Generation",
    description: "Wastewater sources, characteristics, treatment and disposal details.",
    icon: Droplets,

    fields: [
      number("totalEffluent", "Total Effluent Generation (KLD)"),
      number("etpCapacity", "ETP Capacity (KLD)"),
      number("stpCapacity", "STP Capacity (KLD)"),
      select("zld", "Zero Liquid Discharge (ZLD)?", [
        "Yes",
        "No",
        "Proposed",
      ]),
      textarea("treatmentProcess", "Effluent Treatment Process"),
      textarea("reuseDetails", "Treated Water Reuse Details"),
      textarea("disposalDetails", "Final Disposal Details"),
      textarea("dischargePoint", "Discharge Point Details"),
      textarea("monitoringPlan", "Effluent Monitoring Plan"),
    ],

    groups: [
      group(
        "wastewaterStreams",
        "Wastewater Streams",
        "Add details of industrial, domestic and other wastewater streams.",
        [
          text("sourceName", "Wastewater Source", true),
          select("streamType", "Stream Type", [
            "Industrial",
            "Domestic",
            "Cooling",
            "Boiler",
            "Other",
          ], true),
          number("dailyQuantity", "Daily Quantity (KLD)", true),
          number("monthlyQuantity", "Monthly Quantity (KL)"),
          number("annualQuantity", "Annual Quantity (KL)"),
          number("ph", "pH"),
          number("bod", "BOD (mg/L)"),
          number("cod", "COD (mg/L)"),
          number("tss", "TSS (mg/L)"),
          number("tds", "TDS (mg/L)"),
          number("oilGrease", "Oil & Grease (mg/L)"),
          text("heavyMetals", "Heavy Metals"),
          text("treatmentMethod", "Treatment Method"),
          text("disposalMethod", "Disposal / Reuse Method"),
        ]
      ),
    ],
  },

  /* 10. SOLID & HAZARDOUS WASTE */

  {
    id: "10",
    title: "Solid & Hazardous Waste",
    description: "Waste generation, classification, handling, storage and disposal.",
    icon: Recycle,

    fields: [
      textarea("wasteManagementPlan", "Overall Waste Management Plan"),
      textarea("storageFacility", "Waste Storage Facility Details"),
      textarea("authorization", "Regulatory Authorization / Manifest Details"),
      textarea("emergencyHandling", "Emergency Waste Handling Procedure"),
    ],

    groups: [
      group(
        "wastes",
        "Solid & Hazardous Waste Details",
        "Add every type of waste generated by the project.",
        [
          text("wasteName", "Waste Name", true),
          text("wasteCategory", "Waste Category / Code"),
          text("generationSource", "Generation Source"),
          select("wasteType", "Waste Classification", [
            "Solid Waste",
            "Hazardous Waste",
            "Non-Hazardous Waste",
            "E-Waste",
            "Plastic Waste",
            "Biomedical Waste",
            "Other",
          ], true),
          number("dailyQuantity", "Daily Quantity"),
          number("monthlyQuantity", "Monthly Quantity"),
          number("annualQuantity", "Annual Quantity", true),
          select("unit", "Unit", [
            "Kg",
            "MT",
            "Litres",
            "KL",
            "Nos",
          ]),
          textarea("composition", "Waste Composition / Characteristics"),
          text("storageMethod", "Storage Method"),
          text("reuseMethod", "Reuse / Recycling Method"),
          text("treatmentMethod", "Treatment Method"),
          text("disposalMethod", "Final Disposal Method"),
          text("authorizedHandler", "Authorized Waste Handler"),
          text("authorizationNumber", "Authorization Number"),
        ]
      ),
    ],
  },

  /* 11. MACHINERY */

  {
    id: "11",
    title: "Machinery & Equipment Inventory",
    description: "Machinery capacity, specifications, energy usage and pollution control equipment.",
    icon: Cog,

    fields: [
      textarea("equipmentOverview", "Machinery & Equipment Overview"),
      textarea("maintenancePlan", "Equipment Maintenance Plan"),
      textarea("noiseControl", "Noise Control Measures"),
    ],

    groups: [
      group(
        "machinery",
        "Machinery & Equipment",
        "Add all major equipment and machinery.",
        [
          text("equipmentName", "Equipment Name", true),
          text("equipmentId", "Equipment ID"),
          text("manufacturer", "Manufacturer"),
          text("model", "Model Number"),
          number("quantity", "Quantity", true),
          number("installedCapacity", "Installed Capacity"),
          number("operatingCapacity", "Operating Capacity"),
          text("capacityUnit", "Capacity Unit"),
          number("powerRating", "Power Rating (KW)"),
          number("operatingHours", "Operating Hours / Day"),
          text("energySource", "Energy / Fuel Source"),
          number("waterRequirement", "Water Requirement (KLD)"),
          number("noiseLevel", "Noise Level (dB)"),
          text("installationLocation", "Installation Location"),
          text("pollutionControl", "Pollution Control Equipment"),
        ]
      ),
    ],
  },

  /* 12. TRANSPORTATION */

  {
    id: "12",
    title: "Transportation & Logistics",
    description: "Raw material and product transportation, vehicle movement and traffic management.",
    icon: Truck,

    fields: [
      textarea("transportOverview", "Transportation & Logistics Overview"),
      textarea("internalRoads", "Internal Road Details"),
      textarea("parkingDetails", "Parking Facilities"),
      textarea("trafficManagement", "Traffic Management Plan"),
      textarea("routeMap", "Transportation Route Map Details"),
      number("totalVehiclesPerDay", "Total Vehicles Per Day"),
      number("annualMaterialMovement", "Annual Material Movement"),
      number("distanceFromHighway", "Distance from National / State Highway (Km)"),
      textarea("loadingFacilities", "Loading / Unloading Facilities"),
    ],

    groups: [
      group(
        "transportModes",
        "Transportation Details",
        "Add each transportation mode used by the project.",
        [
          select("materialType", "Material Type", [
            "Raw Material",
            "Finished Product",
            "By-product",
            "Waste",
            "Other",
          ], true),
          select("transportMode", "Transport Mode", [
            "Road",
            "Rail",
            "Ship",
            "Pipeline",
            "Other",
          ], true),
          text("vehicleType", "Vehicle Type"),
          number("vehicleCount", "Vehicles Per Day"),
          number("vehicleCapacity", "Vehicle Capacity"),
          text("capacityUnit", "Capacity Unit"),
          number("distance", "Transportation Distance (Km)"),
          text("sourceDestination", "Source / Destination"),
          textarea("loadingUnloading", "Loading / Unloading Details"),
        ]
      ),
    ],
  },

  /* 13. MATERIAL & ENERGY BALANCE */

  {
    id: "13",
    title: "Material & Energy Balance",
    description: "Overall input-output balance for raw materials, products, water and energy.",
    icon: Scale,

    fields: [
      textarea("balanceMethodology", "Balance Calculation Methodology"),
      textarea("materialBalanceDiagram", "Material Balance Diagram Details"),
      textarea("waterBalanceDiagram", "Water Balance Diagram Details"),
      textarea("energyBalanceDiagram", "Energy Balance Diagram Details"),
      textarea("assumptions", "Calculation Assumptions"),
      textarea("remarks", "Additional Remarks"),
    ],

    groups: [
      group(
        "materialBalances",
        "Material Input / Output Balance",
        "Record material inputs, outputs and losses.",
        [
          text("itemName", "Material / Product Name", true),
          select("balanceType", "Balance Type", [
            "Raw Material Input",
            "Finished Product Output",
            "By-product Output",
            "Waste Output",
            "Material Loss",
            "Recycled Material",
          ], true),
          number("quantity", "Quantity", true),
          text("unit", "Unit"),
          text("sourceDestination", "Source / Destination"),
        ]
      ),

      group(
        "energyBalances",
        "Energy Balance",
        "Record energy sources, consumption and losses.",
        [
          text("energySource", "Energy Source", true),
          select("energyType", "Energy Type", [
            "Electricity",
            "Coal",
            "Diesel",
            "Natural Gas",
            "Biomass",
            "Solar",
            "Other",
          ]),
          number("inputQuantity", "Input Quantity"),
          number("consumption", "Consumption"),
          number("loss", "Energy Loss"),
          text("unit", "Unit"),
          textarea("remarks", "Remarks"),
        ]
      ),
    ],
  },
];

/* =====================================================
   MAIN PROJECT SECTIONS
===================================================== */

const mainSections = [
  { id: "basic", title: "Project Basic Information", icon: FileText },
  { id: "industrial", title: "Industrial Project & Production Process", icon: Factory },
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
    return saved ? { ...fallback as object, ...JSON.parse(saved) } as T : fallback;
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
    // Use empty row
  }

  return [createEmptyRow(fields)];
};

/* =====================================================
   COMPONENT
===================================================== */

export default function NewEiaProject() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("basic");

  const [selectedIndustrialSection, setSelectedIndustrialSection] =
    useState("1");

  /* BASIC INFORMATION */

  const initialBasic = {
    projectName: "",
    proponentName: "",
    projectType: "",
    projectCategory: "",
    location: "",
    state: "",
    district: "",
    taluka: "",
    village: "",
    projectArea: "",
    projectCost: "",
  };

  const [basicData, setBasicData] = useState(() =>
    readStorage("basicProjectData", initialBasic)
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

    /* Restore older Section 1 data */

    const oldProject = readStorage<FormValues>(
      "industrialProjectData",
      {}
    );

    result["1"] = {
      ...result["1"],
      ...oldProject,
    };

    /* Restore older Section 3 data */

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

    /* Restore old Raw Materials */

    try {
      const oldMaterials = localStorage.getItem("industrialRawMaterials");

      if (oldMaterials) {
        const parsed = JSON.parse(oldMaterials);

        if (Array.isArray(parsed) && parsed.length > 0) {
          result["2_materials"] = parsed.map((item) => ({
            materialName: item.materialName || "",
            category: item.category || "",
            chemicalComposition: "",
            casNumber: "",
            physicalState: "",
            dailyQuantity: item.quantity || "",
            monthlyQuantity: "",
            annualQuantity: "",
            unit: item.unit || "",
            source: item.source || "",
            transportMode: "",
            storageCapacity: "",
            storageMethod: item.storageMethod || "",
            hazardous: item.hazardous || "",
            msdsReference: "",
          }));
        }
      }
    } catch {
      // Keep default data
    }

    return result;
  });

  /* =====================================================
     HANDLERS
  ===================================================== */

  const handleBasicChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setBasicData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const saveBasic = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    localStorage.setItem(
      "basicProjectData",
      JSON.stringify(basicData)
    );

    alert("Project Basic Information saved successfully!");
  };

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
      [key]: previous[key].map((row, rowIndex) =>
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
        previous[key].length > 1
          ? previous[key].filter((_, i) => i !== index)
          : previous[key],
    }));
  };

  const saveIndustrialSection = (
    event: FormEvent<HTMLFormElement>,
    section: SectionConfig
  ) => {
    event.preventDefault();
    saveSection(section);
    alert(`${section.title} saved successfully!`);
  };

  const saveSection = (section: SectionConfig) => {
    const data = sectionData[section.id];

    localStorage.setItem(
      `industrialSection_${section.id}`,
      JSON.stringify(data)
    );

    /* Keep old keys working */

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

      localStorage.setItem(
        `industrialGroup_${key}`,
        JSON.stringify(groupData[key] || [])
      );

      if (key === "2_materials") {
        localStorage.setItem(
          "industrialRawMaterials",
          JSON.stringify(
            (groupData[key] || []).map((row, index) => ({
              id: index + 1,
              materialName: row.materialName || "",
              category: row.category || "",
              quantity: row.dailyQuantity || "",
              unit: row.unit || "",
              source: row.source || "",
              storageMethod: row.storageMethod || "",
              hazardous: row.hazardous || "",
            }))
          )
        );
      }
    });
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
            value={value || ""}
            onChange={(event) => onChange(event.target.value)}
            required={field.required}
          >
            <option value="">
              Select {field.label.toLowerCase()}
            </option>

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
            min={field.type === "number" ? 0 : undefined}
            step={field.type === "number" ? "any" : undefined}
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
     RENDER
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
              <span className="eia-eyebrow">PROJECT WORKSPACE</span>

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

          {/* BASIC INFORMATION */}

          {activeSection === "basic" && (
            <form
              onSubmit={saveBasic}
              className="eia-basic-form"
            >
              <div className="industrial-form-card">

                <div className="industrial-form-card-heading">
                  <div className="industrial-form-card-icon">
                    <Building2 size={20} />
                  </div>

                  <div>
                    <h4>Project Information</h4>
                    <p>
                      Enter the basic identification details of your project.
                    </p>
                  </div>
                </div>

                <div className="eia-form-grid">

                  <div className="eia-field">
                    <label>Project Name <span>*</span></label>
                    <input
                      name="projectName"
                      value={basicData.projectName}
                      onChange={handleBasicChange}
                      required
                      placeholder="Enter project name"
                    />
                  </div>

                  <div className="eia-field">
                    <label>Project Proponent Name <span>*</span></label>
                    <input
                      name="proponentName"
                      value={basicData.proponentName}
                      onChange={handleBasicChange}
                      required
                      placeholder="Enter proponent name"
                    />
                  </div>

                  <div className="eia-field">
                    <label>Project Type <span>*</span></label>
                    <select
                      name="projectType"
                      value={basicData.projectType}
                      onChange={handleBasicChange}
                      required
                    >
                      <option value="">Select project type</option>
                      <option value="Greenfield">Greenfield</option>
                      <option value="Brownfield">Brownfield</option>
                      <option value="Expansion">Expansion</option>
                      <option value="Modernization">Modernization</option>
                    </select>
                  </div>

                  <div className="eia-field">
                    <label>Project Category <span>*</span></label>
                    <select
                      name="projectCategory"
                      value={basicData.projectCategory}
                      onChange={handleBasicChange}
                      required
                    >
                      <option value="">Select category</option>
                      <option value="Category A">Category A</option>
                      <option value="Category B1">Category B1</option>
                      <option value="Category B2">Category B2</option>
                      <option value="Not Sure">Not Sure</option>
                    </select>
                  </div>

                  <div className="eia-field">
                    <label>Project Location <span>*</span></label>
                    <input
                      name="location"
                      value={basicData.location}
                      onChange={handleBasicChange}
                      required
                      placeholder="Enter project address"
                    />
                  </div>

                  <div className="eia-field">
                    <label>State <span>*</span></label>
                    <select
                      name="state"
                      value={basicData.state}
                      onChange={handleBasicChange}
                      required
                    >
                      <option value="">Select state</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Madhya Pradesh">Madhya Pradesh</option>
                      <option value="Goa">Goa</option>
                      <option value="Karnataka">Karnataka</option>
                    </select>
                  </div>

                  <div className="eia-field">
                    <label>District <span>*</span></label>
                    <input
                      name="district"
                      value={basicData.district}
                      onChange={handleBasicChange}
                      required
                      placeholder="Enter district"
                    />
                  </div>

                  <div className="eia-field">
                    <label>Taluka</label>
                    <input
                      name="taluka"
                      value={basicData.taluka}
                      onChange={handleBasicChange}
                      placeholder="Enter taluka"
                    />
                  </div>

                  <div className="eia-field">
                    <label>Village</label>
                    <input
                      name="village"
                      value={basicData.village}
                      onChange={handleBasicChange}
                      placeholder="Enter village"
                    />
                  </div>

                  <div className="eia-field">
                    <label>Total Project Area (Ha) <span>*</span></label>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      name="projectArea"
                      value={basicData.projectArea}
                      onChange={handleBasicChange}
                      required
                      placeholder="Enter area"
                    />
                  </div>

                  <div className="eia-field">
                    <label>Estimated Project Cost (₹) <span>*</span></label>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      name="projectCost"
                      value={basicData.projectCost}
                      onChange={handleBasicChange}
                      required
                      placeholder="Enter project cost"
                    />
                  </div>

                </div>
              </div>

              <div className="eia-form-actions">
                <button type="submit" className="eia-save-button">
                  Save & Continue
                  <ArrowRight size={18} />
                </button>
              </div>
            </form>
          )}

          {/* INDUSTRIAL SECTION */}

          {activeSection === "industrial" && (
            <div className="industrial-view">

              <button
                type="button"
                className="industrial-back-button"
                onClick={() => setActiveSection("basic")}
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
                          <div
                            className="industrial-form-card"
                            key={key}
                          >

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
                                    <p>
                                      Enter the details below.
                                    </p>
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
                              onClick={() =>
                                addGroupRow(key, item.fields)
                              }
                            >
                              <Plus size={18} />
                              Add Another Entry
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
                              <h4>Process Flow Diagram Upload</h4>
                              <p>
                                Upload the process flow diagram for reference.
                              </p>
                            </div>
                          </div>

                          <div className="manufacturing-upload-area">
                            <Upload size={35} />

                            <h4>Upload Process Flow Diagram</h4>

                            <p>PDF, PNG or JPG files are accepted.</p>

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

                                handleFieldChange(
                                  "3",
                                  "processFlowDiagram",
                                  file.name
                                );
                              }}
                            />

                            {sectionData["3"]?.processFlowDiagram && (
                              <div className="manufacturing-file-name">
                                <FileText size={18} />
                                <span>
                                  {sectionData["3"].processFlowDiagram}
                                </span>
                                <CheckCircle size={18} />
                              </div>
                            )}

                            <p className="manufacturing-upload-note">
                              Only the file name is saved in browser storage.
                              Actual file storage needs browser file storage
                              or backend integration.
                            </p>
                          </div>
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
                          onClick={() => {
                            // Form validation runs before submit.
                          }}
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

          {/* OTHER MAIN SECTIONS */}

          {activeSection !== "basic" &&
            activeSection !== "industrial" && (
              <div className="eia-form-card">
                <h3>Section Under Development</h3>

                <p>
                  This section will be developed after completion of the
                  Industrial Project & Production Process assessment.
                </p>
              </div>
            )}

        </main>
      </div>
    </div>
  );
}