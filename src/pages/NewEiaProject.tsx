import { useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import {
  Factory,
  Leaf,
  Users,
  Wallet,
  Archive,
  Download,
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
  Upload,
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
  { id: "industrial", title: "Industrial Project and Production Process Analysis", icon: Factory },
  { id: "environmental", title: "Environmental Parameters", icon: Leaf },
  { id: "social", title: "Social Parameters", icon: Users },
  { id: "economic", title: "Economical Parameters", icon: Wallet },
  { id: "downloads", title: "Excel Template Downloads", icon: Download },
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

const socialFields = [
  { key: "population", label: "Population and demographic profile", hint: "Population, households, age and gender distribution in the study area." },
  { key: "settlements", label: "Settlements and affected villages", hint: "Village names, distance from project site and affected households." },
  { key: "livelihood", label: "Livelihood and occupational profile", hint: "Primary and secondary occupations, workers and livelihood dependence." },
  { key: "education", label: "Education and literacy", hint: "Schools, colleges, literacy levels and access to education." },
  { key: "health", label: "Healthcare and public health facilities", hint: "Hospitals, PHCs, clinics, health access and prevalent concerns." },
  { key: "amenities", label: "Basic amenities and public services", hint: "Drinking water, sanitation, electricity, roads and public services." },
  { key: "vulnerable", label: "Vulnerable groups and social profile", hint: "SC/ST communities, women-headed households, elderly and other vulnerable groups, where relevant." },
  { key: "land", label: "Land acquisition and resettlement", hint: "Land requirements, affected families, compensation and rehabilitation measures, where applicable." },
  { key: "consultation", label: "Community consultation and concerns", hint: "Stakeholder feedback, concerns raised and proposed responses." },
  { key: "impact", label: "Social impacts and management measures", hint: "Positive and adverse impacts, mitigation, community development and monitoring." },
];

function SocialParameters() {
  const [values, setValues] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem("eiaSocialParameters") || "{}"); } catch { return {}; }
  });
  const [active, setActive] = useState(socialFields[0].key);
  const save = () => { localStorage.setItem("eiaSocialParameters", JSON.stringify(values)); alert("Social parameters saved."); };
  const current = socialFields.find((f) => f.key === active)!;
  return <section className="eia-form-card social-workspace">
    <div className="social-section-list">{socialFields.map((f) => <button type="button" key={f.key} className={active===f.key?"social-section active":"social-section"} onClick={()=>setActive(f.key)}>{f.label}<ChevronRight size={16}/></button>)}</div>
    <div className="social-editor"><h3>{current.label}</h3><p>{current.hint}</p><label htmlFor={`social-${active}`}>Assessment details</label><textarea id={`social-${active}`} rows={9} value={values[active] || ""} onChange={(e)=>setValues(v=>({...v,[active]:e.target.value}))} placeholder="Enter baseline findings, survey observations and relevant references..."/><div className="eia-action-row"><button type="button" className="eia-primary-button" onClick={save}><Save size={16}/> Save Entries</button><button type="button" className="eia-secondary-button" onClick={()=>setActive(socialFields[Math.min(socialFields.findIndex(f=>f.key===active)+1,socialFields.length-1)].key)}>Next Section <ArrowRight size={16}/></button></div></div>
  </section>;
}

function ProjectReview({onNavigate}:{onNavigate:(id:string)=>void}) {
  const [submittedAt, setSubmittedAt] = useState<string>(() => localStorage.getItem("eiaProjectSubmittedAt") || "");
  const checks = [
    {label:"Industrial Project and Production Process Analysis",key:"industrial"},
    {label:"Environmental Parameters",key:"environmental"},
    {label:"Social Parameters",key:"social"},
    {label:"Economical Parameters",key:"economic"},
  ];
  const submitProject = () => {
    const timestamp = new Date().toISOString();
    const submission = {
      submittedAt: timestamp,
      industrial: Object.keys(localStorage).filter((key) => key.startsWith("industrialSection_") || key.startsWith("industrialRows_")),
      environmental: localStorage.getItem("eiaEnvironmentalParameters") || "",
      social: localStorage.getItem("eiaSocialParameters") || "",
      economical: localStorage.getItem("eiaEconomicParameters") || "",
    };
    localStorage.setItem("eiaProjectSubmission", JSON.stringify(submission));
    localStorage.setItem("eiaProjectSubmittedAt", timestamp);
    setSubmittedAt(timestamp);
  };
  return <section className="eia-form-card">
    <h3>Project Review</h3>
    <p>Open each assessment section to review the information before final submission.</p>
    <div className="eia-review-list">{checks.map(c=><div className="eia-review-row" key={c.key}><span>{c.label}</span><button type="button" className="eia-secondary-button" onClick={()=>onNavigate(c.key)}>Review Section <ArrowRight size={15}/></button></div>)}</div>
    <div className="eia-final-submit-panel">
      <div><h3>Final Submission</h3><p>Save a final submission record for this project in this browser.</p>{submittedAt && <small className="eia-submit-success">Submission recorded: {new Date(submittedAt).toLocaleString()}</small>}</div>
      <button type="button" className="eia-primary-button" onClick={submitProject}><CheckCircle size={17}/> {submittedAt ? "Update Final Submission" : "Submit Project"}</button>
    </div>
    <p className="eia-review-note">This version records the submission locally in the browser. Server-side submission and authority filing require backend integration.</p>
  </section>;
}

function TemplateDownloadPanel() {
  const dprInput = useRef<HTMLInputElement | null>(null);
  const [dprName, setDprName] = useState(() => localStorage.getItem("eiaDprUploadName") || "");
  const packs = [
    {title:"Project Identification & Classification",detail:"Complete the project identification form in the Industrial Assessment workspace. No Excel template pack was supplied for this section.",href:"",empty:true},
    {title:"Environmental Parameters",detail:"Download the original Excel template folder supplied for all environmental assessment sections.",href:"/template-downloads/Environmental-Parameters-Templates.zip"},
    {title:"Social Parameters",detail:"Download the original Excel template folder supplied for all social assessment sections.",href:"/template-downloads/Social-Parameters-Templates.zip"},
    {title:"Economical Parameters",detail:"Download the original Excel template folder supplied for all economic assessment sections.",href:"/template-downloads/Economical-Parameters-Templates.zip"},
  ];
  return <>
    <section className="eia-template-panel">
      <div className="eia-template-panel-heading"><div><span className="eia-eyebrow">ASSESSMENT RESOURCES</span><h3>Excel Template Downloads</h3><p>Download the supplied template ZIP packages for each assessment area.</p></div><Archive size={25}/></div>
      <div className="eia-template-grid">{packs.map((pack)=><article className="eia-template-card" key={pack.title}><h4>{pack.title}</h4><p>{pack.detail}</p>{pack.empty ? <span className="eia-template-unavailable">No Excel templates supplied</span> : <a className="eia-primary-button eia-template-download" href={pack.href} download><Archive size={16}/> Download ZIP</a>}</article>)}</div>
    </section>

    <section className="eia-template-panel eia-dpr-upload-panel">
      <div className="eia-template-panel-heading"><div><span className="eia-eyebrow">PROJECT DOCUMENTS</span><h3>Upload DPR (Detailed Project Report)</h3><p>Upload the project DPR separately from the Excel template downloads.</p></div><Upload size={25}/></div>
      <div className="eia-dpr-upload-content">
        <p>Attach the project DPR document for reference during the EIA assessment. Accepted formats: PDF, DOC and DOCX.</p>
        <input ref={dprInput} type="file" accept=".pdf,.doc,.docx" hidden onChange={(event)=>{const file=event.target.files?.[0]; if(file){setDprName(file.name);localStorage.setItem("eiaDprUploadName",file.name);}}}/>
        <button type="button" className="eia-primary-button eia-template-download" onClick={()=>dprInput.current?.click()}><Upload size={16}/> {dprName ? "Replace DPR" : "Upload DPR"}</button>
        {dprName && <p className="eia-template-unavailable">Selected file: {dprName}</p>}
      </div>
    </section>
  </>;
}

export default function NewEiaProject() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("industrial");

  const [selectedIndustrialSection, setSelectedIndustrialSection] =
    useState("1");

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

  const saveSectionProgress = (section: SectionConfig) => {
    saveSection(section);
    alert(`${section.title} saved successfully.`);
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

  // Retain legacy industrial form helpers for compatibility with stored project data.
  void [handleFieldChange, handleGroupChange, addGroupRow, removeGroupRow,
    saveIndustrialSection, saveSectionProgress, goToNextSection, renderField, currentSection];

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="eia-page">

      {/* PAGE HEADER */}

      <header className="eia-header">
        <div className="eia-header-content">
          <div>
            <button type="button" className="eia-home-back" onClick={() => navigate("/")}>
              <ArrowLeft size={16} /> Back to Home
            </button>
            <span className="eia-header-label">
              ENVIRONMENTAL ASSESSMENT
            </span>

            <h1>New EIA Project</h1>

            <p>
              Environmental Impact Assessment Project Registration
            </p>
          </div>

        </div>
      </header>

      {/* MAIN LAYOUT */}

      <div className="eia-layout">

        {/* MAIN SIDEBAR */}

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
                    onClick={() => section.id === "industrial" ? navigate("/new-project/industrial-project") : section.id === "environmental" ? navigate("/new-project/environmental-parameters") : section.id === "economic" ? navigate("/new-project/economic-parameters") : section.id === "social" ? navigate("/new-project/social-parameters") : setActiveSection(section.id)}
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

          {activeSection === "downloads" && <TemplateDownloadPanel />}

          {/* INDUSTRIAL SECTION */}

          {activeSection === "industrial" && (
            <section className="industrial-launch-card">
              <div className="industrial-launch-icon"><Factory size={30} /></div>
              <div>
                <span className="industrial-launch-kicker">INDUSTRIAL ASSESSMENT</span>
                <h3>Industrial Project and Production Process Analysis</h3>
                <p>Complete project identification, raw materials, manufacturing process, products, utilities, emissions, waste, machinery, logistics and material-energy balance in a dedicated assessment workspace.</p>
                <button type="button" className="eia-save-button" onClick={() => navigate("/new-project/industrial-project")}>Open Industrial Assessment <ArrowRight size={17} /></button>
              </div>
            </section>
          )}

          {/* SOCIAL PARAMETERS */}
          {activeSection === "social" && <SocialParameters />}

          {/* REVIEW AND SUBMIT */}
          {activeSection === "review" && <ProjectReview onNavigate={(id) => id === "social" ? navigate("/new-project/social-parameters") : id === "industrial" ? navigate("/new-project/industrial-project") : id === "environmental" ? navigate("/new-project/environmental-parameters") : id === "economic" ? navigate("/new-project/economic-parameters") : setActiveSection(id)} />}

        </main>
      </div>
    </div>
  );
}