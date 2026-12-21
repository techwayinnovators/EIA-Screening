import { useState, type ChangeEvent, type FormEvent } from "react";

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
  MapPin,
  Building2,
  Save,
  ChevronRight,
  ClipboardList,
  Clock,
  Plus,
  Trash2,
} from "lucide-react";

/* ========================================
   INDUSTRIAL SECTIONS
======================================== */

const industrialSubSections = [
  { number: "1.2.1.1", title: "Project Identification & Classification", description: "Project details, industry classification and location.", icon: Building2 },
  { number: "1.2.1.2", title: "Raw Material Inventory", description: "Raw material details, quantity and storage.", icon: Package },
  { number: "1.2.1.3", title: "Manufacturing & Production Process", description: "Manufacturing stages and production activities.", icon: Factory },
  { number: "1.2.1.4", title: "Finished Products & Capacity", description: "Product details and production capacity.", icon: Package },
  { number: "1.2.1.5", title: "By-Products & Co-Products", description: "By-products, recovery and reuse details.", icon: Recycle },
  { number: "1.2.1.6", title: "Water Requirement & Water Balance", description: "Water sources, consumption and recycling.", icon: Droplets },
  { number: "1.2.1.7", title: "Fuel & Energy Inventory", description: "Fuel consumption and energy requirements.", icon: Zap },
  { number: "1.2.1.8", title: "Air Emission & Pollution Sources", description: "Emission sources and pollution control.", icon: Wind },
  { number: "1.2.1.9", title: "Wastewater & Effluent Generation", description: "Wastewater generation and treatment.", icon: Droplets },
  { number: "1.2.1.10", title: "Solid & Hazardous Waste", description: "Waste classification and disposal.", icon: Recycle },
  { number: "1.2.1.11", title: "Machinery & Equipment Inventory", description: "Equipment capacity and energy consumption.", icon: Cog },
  { number: "1.2.1.12", title: "Transportation & Logistics", description: "Transportation and traffic details.", icon: Truck },
  { number: "1.2.1.13", title: "Material & Energy Balance", description: "Material input, output and energy balance.", icon: Scale },
];

/* ========================================
   TYPES
======================================== */

type IndustrialFormData = {
  projectTitle: string;
  companyName: string;
  projectType: string;
  industrySector: string;
  industryCategory: string;
  industrySubCategory: string;
  location: string;
  state: string;
  district: string;
  taluka: string;
  village: string;
  plotNumber: string;
  projectArea: string;
  builtUpArea: string;
  projectCost: string;
  employment: string;
  projectDescription: string;
};

const initialIndustrialForm: IndustrialFormData = {
  projectTitle: "",
  companyName: "",
  projectType: "",
  industrySector: "",
  industryCategory: "",
  industrySubCategory: "",
  location: "",
  state: "",
  district: "",
  taluka: "",
  village: "",
  plotNumber: "",
  projectArea: "",
  builtUpArea: "",
  projectCost: "",
  employment: "",
  projectDescription: "",
};

/* ========================================
   RAW MATERIAL TYPES
======================================== */

type RawMaterialItem = {
  id: number;
  materialName: string;
  category: string;
  quantity: string;
  unit: string;
  source: string;
  storageMethod: string;
  hazardous: string;
};

const createRawMaterial = (): RawMaterialItem => ({
  id: Date.now() + Math.random(),
  materialName: "",
  category: "",
  quantity: "",
  unit: "",
  source: "",
  storageMethod: "",
  hazardous: "",
});

/* ========================================
   MANUFACTURING PROCESS TYPES
======================================== */

type ManufacturingProcessData = {
  processName: string;
  productName: string;
  processDescription: string;
  productionCapacity: string;
  capacityUnit: string;
  productionLines: string;
  workingHoursPerDay: string;
  workingDaysPerYear: string;
  majorMachinery: string;
  powerRequirement: string;
  waterRequirement: string;
  wasteGeneration: string;
  pollutionControlMeasures: string;
  processFlowDiagram: string;
};

const initialManufacturingProcess: ManufacturingProcessData = {
  processName: "",
  productName: "",
  processDescription: "",
  productionCapacity: "",
  capacityUnit: "",
  productionLines: "",
  workingHoursPerDay: "",
  workingDaysPerYear: "",
  majorMachinery: "",
  powerRequirement: "",
  waterRequirement: "",
  wasteGeneration: "",
  pollutionControlMeasures: "",
  processFlowDiagram: "",
};

/* ========================================
   MAIN COMPONENT
======================================== */

export default function NewEiaProject() {
  const [activeSection, setActiveSection] = useState("basic");

  const [selectedIndustrialSection, setSelectedIndustrialSection] =
    useState<string>("1.2.1.1");

  const [industrialFormData, setIndustrialFormData] =
    useState<IndustrialFormData>(() => {
      try {
        const savedData = localStorage.getItem("industrialProjectData");

        return savedData
          ? { ...initialIndustrialForm, ...JSON.parse(savedData) }
          : initialIndustrialForm;
      } catch {
        return initialIndustrialForm;
      }
    });

  const [rawMaterials, setRawMaterials] = useState<RawMaterialItem[]>(() => {
    try {
      const saved = localStorage.getItem("industrialRawMaterials");
      return saved ? JSON.parse(saved) : [createRawMaterial()];
    } catch {
      return [createRawMaterial()];
    }
  });

  const [manufacturingProcessData, setManufacturingProcessData] =
    useState<ManufacturingProcessData>(() => {
      try {
        const saved = localStorage.getItem("industrialManufacturingProcess");

        return saved
          ? {
              ...initialManufacturingProcess,
              ...JSON.parse(saved),
            }
          : initialManufacturingProcess;
      } catch {
        return initialManufacturingProcess;
      }
    });

  const [formData, setFormData] = useState({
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
  });

  const sections = [
    { id: "basic", title: "Project Basic Information", icon: FileText },
    { id: "industrial", title: "Industrial Project & Production Process", icon: Factory },
    { id: "environmental", title: "Environmental Parameters", icon: Leaf },
    { id: "social", title: "Social Parameters", icon: Users },
    { id: "economic", title: "Economic Parameters", icon: Wallet },
    { id: "documents", title: "Document Upload", icon: Upload },
    { id: "review", title: "Review & Submit", icon: CheckCircle },
  ];

  const currentIndustrialSection = industrialSubSections.find(
    (section) => section.number === selectedIndustrialSection
  );

  /* ========================================
     BASIC HANDLERS
  ======================================== */

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleIndustrialChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    setIndustrialFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    localStorage.setItem("basicProjectData", JSON.stringify(formData));

    alert("Project Basic Information saved successfully!");
  };

  const handleIndustrialSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    localStorage.setItem(
      "industrialProjectData",
      JSON.stringify(industrialFormData)
    );

    alert("Project details saved successfully!");
  };

  const saveIndustrialDraft = () => {
    localStorage.setItem(
      "industrialProjectData",
      JSON.stringify(industrialFormData)
    );

    alert("Draft saved successfully!");
  };

  /* ========================================
     RAW MATERIAL HANDLERS
  ======================================== */

  const handleRawMaterialChange = (
    id: number,
    field: keyof RawMaterialItem,
    value: string
  ) => {
    setRawMaterials((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const addRawMaterial = () => {
    setRawMaterials((previous) => [
      ...previous,
      createRawMaterial(),
    ]);
  };

  const removeRawMaterial = (id: number) => {
    setRawMaterials((previous) =>
      previous.length > 1
        ? previous.filter((item) => item.id !== id)
        : previous
    );
  };

  const saveRawMaterials = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    localStorage.setItem(
      "industrialRawMaterials",
      JSON.stringify(rawMaterials)
    );

    alert("Raw Material Inventory saved successfully!");
  };

  const saveRawMaterialDraft = () => {
    localStorage.setItem(
      "industrialRawMaterials",
      JSON.stringify(rawMaterials)
    );

    alert("Raw Material Draft saved successfully!");
  };

  /* ========================================
     MANUFACTURING HANDLERS
  ======================================== */

  const handleManufacturingChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    setManufacturingProcessData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleManufacturingFileChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/png",
      "image/jpeg",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select a PDF, PNG or JPG file.");
      event.target.value = "";
      return;
    }

    setManufacturingProcessData((previous) => ({
      ...previous,
      processFlowDiagram: file.name,
    }));
  };

  const saveManufacturingProcess = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    localStorage.setItem(
      "industrialManufacturingProcess",
      JSON.stringify(manufacturingProcessData)
    );

    alert("Manufacturing & Production Process saved successfully!");
  };

  const saveManufacturingDraft = () => {
    localStorage.setItem(
      "industrialManufacturingProcess",
      JSON.stringify(manufacturingProcessData)
    );

    alert("Manufacturing Process Draft saved successfully!");
  };

  /* ========================================
     FORM FIELD COMPONENTS
  ======================================== */

  const renderInput = (
    label: string,
    name: keyof IndustrialFormData,
    placeholder: string,
    required = false,
    type = "text"
  ) => (
    <div className="eia-field">
      <label htmlFor={name}>
        {label} {required && <span>*</span>}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        value={industrialFormData[name]}
        onChange={handleIndustrialChange}
        placeholder={placeholder}
        required={required}
      />
    </div>
  );

  const renderSelect = (
    label: string,
    name: keyof IndustrialFormData,
    options: string[],
    required = false
  ) => (
    <div className="eia-field">
      <label htmlFor={name}>
        {label} {required && <span>*</span>}
      </label>

      <select
        id={name}
        name={name}
        value={industrialFormData[name]}
        onChange={handleIndustrialChange}
        required={required}
      >
        <option value="">Select {label.toLowerCase()}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  /* ========================================
     RENDER
  ======================================== */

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

        {/* MAIN PROJECT SIDEBAR */}

        {activeSection !== "industrial" && (
          <aside className="eia-sidebar">

            <div className="eia-sidebar-heading">
              <ClipboardList size={19} />
              <h3>Project Sections</h3>
            </div>

            <div className="eia-sidebar-list">
              {sections.map((section) => {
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
                    onClick={() => setActiveSection(section.id)}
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
                  sections.find(
                    (section) => section.id === activeSection
                  )?.title
                }
              </h2>

              <p>
                Provide the required information to complete your assessment.
              </p>
            </div>
          </div>

          {/* ========================================
              INDUSTRIAL SECTION
          ======================================== */}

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

                {/* INDUSTRIAL SIDEBAR */}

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
                        selectedIndustrialSection === section.number;

                      return (
                        <button
                          type="button"
                          key={section.number}
                          className={
                            isActive
                              ? "industrial-nav-item active"
                              : "industrial-nav-item"
                          }
                          onClick={() =>
                            setSelectedIndustrialSection(section.number)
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

                {/* FORM WORKSPACE */}

                <div className="industrial-form-workspace">

                  <div className="industrial-form-topbar">

                    <div>
                      <span className="industrial-form-eyebrow">
                        INDUSTRIAL PROJECT DETAILS
                      </span>

                      <h3>{currentIndustrialSection?.title}</h3>

                      <p>{currentIndustrialSection?.description}</p>
                    </div>

                    <div className="industrial-form-status">
                      <span className="eia-status-dot"></span>
                      In Progress
                    </div>

                  </div>

                  {/* ========================================
                      PROJECT IDENTIFICATION
                  ======================================== */}

                  {selectedIndustrialSection === "1.2.1.1" ? (

                    <form
                      onSubmit={handleIndustrialSubmit}
                      className="industrial-data-form"
                    >

                      <div className="industrial-form-card">

                        <div className="industrial-form-card-heading">
                          <div className="industrial-form-card-icon">
                            <Building2 size={20} />
                          </div>

                          <div>
                            <h4>Project Identification</h4>
                            <p>
                              Enter the primary details of the proposed project.
                            </p>
                          </div>
                        </div>

                        <div className="eia-form-grid">

                          {renderInput("Project Title", "projectTitle", "Enter project title", true)}

                          {renderInput("Project Proponent / Company Name", "companyName", "Enter company or organization name", true)}

                          {renderSelect("Project Type", "projectType", [
                            "New Project",
                            "Expansion",
                            "Modernization",
                            "Modification",
                          ], true)}

                          {renderInput("Industry Sector", "industrySector", "Enter industry sector", true)}

                          {renderSelect("Industry Category", "industryCategory", [
                            "Red Category",
                            "Orange Category",
                            "Green Category",
                            "White Category",
                            "Not Classified",
                          ], true)}

                          {renderInput("Industry Sub-Category", "industrySubCategory", "Enter industry sub-category")}

                        </div>

                      </div>

                      <div className="industrial-form-card">

                        <div className="industrial-form-card-heading">
                          <div className="industrial-form-card-icon">
                            <MapPin size={20} />
                          </div>

                          <div>
                            <h4>Project Location</h4>
                            <p>
                              Provide the geographical location of the project site.
                            </p>
                          </div>
                        </div>

                        <div className="eia-form-grid">

                          {renderInput("Project Address / Location", "location", "Enter complete project address", true)}

                          {renderInput("State", "state", "Enter state", true)}

                          {renderInput("District", "district", "Enter district", true)}

                          {renderInput("Taluka", "taluka", "Enter taluka")}

                          {renderInput("Village", "village", "Enter village")}

                          {renderInput("Plot / Survey Number", "plotNumber", "Enter plot or survey number")}

                        </div>

                      </div>

                      <div className="industrial-form-card">

                        <div className="industrial-form-card-heading">
                          <div className="industrial-form-card-icon">
                            <Scale size={20} />
                          </div>

                          <div>
                            <h4>Project Area & Investment</h4>
                            <p>
                              Enter project land, built-up area and investment details.
                            </p>
                          </div>
                        </div>

                        <div className="eia-form-grid">

                          {renderInput("Total Project Area (Hectares)", "projectArea", "Enter area in hectares", true, "number")}

                          {renderInput("Built-up Area (Sq. M.)", "builtUpArea", "Enter built-up area", false, "number")}

                          {renderInput("Project Cost (₹ Lakhs)", "projectCost", "Enter project cost", true, "number")}

                          {renderInput("Proposed Employment", "employment", "Enter number of employees", false, "number")}

                        </div>

                      </div>

                      <div className="industrial-form-card">

                        <div className="industrial-form-card-heading">
                          <div className="industrial-form-card-icon">
                            <FileText size={20} />
                          </div>

                          <div>
                            <h4>Project Description</h4>
                            <p>
                              Provide a brief overview of the proposed industrial project.
                            </p>
                          </div>
                        </div>

                        <div className="industrial-description-field">

                          <label htmlFor="projectDescription">
                            Project Description <span>*</span>
                          </label>

                          <textarea
                            id="projectDescription"
                            name="projectDescription"
                            value={industrialFormData.projectDescription}
                            onChange={handleIndustrialChange}
                            placeholder="Describe the proposed project, objectives, major activities and project scope..."
                            rows={6}
                            required
                          />

                        </div>

                      </div>

                      <div className="industrial-form-actions">

                        <button
                          type="button"
                          className="industrial-draft-button"
                          onClick={saveIndustrialDraft}
                        >
                          <Save size={17} />
                          Save Draft
                        </button>

                        <button type="submit" className="eia-save-button">
                          Save & Continue
                          <ArrowRight size={18} />
                        </button>

                      </div>

                    </form>

                  ) : selectedIndustrialSection === "1.2.1.2" ? (

                    /* ========================================
                       RAW MATERIAL INVENTORY
                    ======================================== */

                    <form
                      onSubmit={saveRawMaterials}
                      className="industrial-data-form"
                    >

                      <div className="industrial-form-card">

                        <div className="industrial-form-card-heading">
                          <div className="industrial-form-card-icon">
                            <Package size={20} />
                          </div>

                          <div>
                            <h4>Raw Material Inventory</h4>
                            <p>
                              Enter details of all raw materials required for the project.
                            </p>
                          </div>
                        </div>

                        {rawMaterials.map((material, index) => (
                          <div className="raw-material-card" key={material.id}>

                            <div className="raw-material-card-heading">

                              <div>
                                <h4>Material {index + 1}</h4>
                                <p>
                                  Raw material details and storage information
                                </p>
                              </div>

                              <button
                                type="button"
                                className="raw-material-remove"
                                onClick={() => removeRawMaterial(material.id)}
                                disabled={rawMaterials.length === 1}
                              >
                                <Trash2 size={16} />
                                Remove
                              </button>

                            </div>

                            <div className="eia-form-grid">

                              <div className="eia-field">
                                <label>Material Name <span>*</span></label>

                                <input
                                  value={material.materialName}
                                  onChange={(e) =>
                                    handleRawMaterialChange(material.id, "materialName", e.target.value)
                                  }
                                  placeholder="Enter material name"
                                  required
                                />
                              </div>

                              <div className="eia-field">
                                <label>Material Category <span>*</span></label>

                                <select
                                  value={material.category}
                                  onChange={(e) =>
                                    handleRawMaterialChange(material.id, "category", e.target.value)
                                  }
                                  required
                                >
                                  <option value="">Select category</option>
                                  <option value="Chemical">Chemical</option>
                                  <option value="Mineral">Mineral</option>
                                  <option value="Metal">Metal</option>
                                  <option value="Agricultural">Agricultural</option>
                                  <option value="Fuel">Fuel</option>
                                  <option value="Other">Other</option>
                                </select>
                              </div>

                              <div className="eia-field">
                                <label>Required Quantity <span>*</span></label>

                                <input
                                  type="number"
                                  min="0"
                                  step="any"
                                  value={material.quantity}
                                  onChange={(e) =>
                                    handleRawMaterialChange(material.id, "quantity", e.target.value)
                                  }
                                  placeholder="Enter quantity"
                                  required
                                />
                              </div>

                              <div className="eia-field">
                                <label>Unit <span>*</span></label>

                                <select
                                  value={material.unit}
                                  onChange={(e) =>
                                    handleRawMaterialChange(material.id, "unit", e.target.value)
                                  }
                                  required
                                >
                                  <option value="">Select unit</option>
                                  <option value="Kg">Kilogram (Kg)</option>
                                  <option value="MT">Metric Ton (MT)</option>
                                  <option value="Litres">Litres</option>
                                  <option value="KL">Kilolitres (KL)</option>
                                  <option value="Nos">Numbers (Nos)</option>
                                  <option value="Other">Other</option>
                                </select>
                              </div>

                              <div className="eia-field">
                                <label>Source / Supplier</label>

                                <input
                                  value={material.source}
                                  onChange={(e) =>
                                    handleRawMaterialChange(material.id, "source", e.target.value)
                                  }
                                  placeholder="Enter supplier or source"
                                />
                              </div>

                              <div className="eia-field">
                                <label>Storage Method</label>

                                <select
                                  value={material.storageMethod}
                                  onChange={(e) =>
                                    handleRawMaterialChange(material.id, "storageMethod", e.target.value)
                                  }
                                >
                                  <option value="">Select storage method</option>
                                  <option value="Covered Storage">Covered Storage</option>
                                  <option value="Open Storage">Open Storage</option>
                                  <option value="Tanks">Storage Tanks</option>
                                  <option value="Silos">Silos</option>
                                  <option value="Warehouse">Warehouse</option>
                                  <option value="Other">Other</option>
                                </select>
                              </div>

                              <div className="eia-field">
                                <label>Hazardous Material? <span>*</span></label>

                                <select
                                  value={material.hazardous}
                                  onChange={(e) =>
                                    handleRawMaterialChange(material.id, "hazardous", e.target.value)
                                  }
                                  required
                                >
                                  <option value="">Select option</option>
                                  <option value="Yes">Yes</option>
                                  <option value="No">No</option>
                                </select>
                              </div>

                            </div>

                          </div>
                        ))}

                        <button
                          type="button"
                          className="raw-material-add-button"
                          onClick={addRawMaterial}
                        >
                          <Plus size={18} />
                          Add Another Material
                        </button>

                      </div>

                      <div className="industrial-form-actions">

                        <button
                          type="button"
                          className="industrial-draft-button"
                          onClick={saveRawMaterialDraft}
                        >
                          <Save size={17} />
                          Save Draft
                        </button>

                        <button type="submit" className="eia-save-button">
                          Save & Continue
                          <ArrowRight size={18} />
                        </button>

                      </div>

                    </form>

                  ) : selectedIndustrialSection === "1.2.1.3" ? (

                    /* ========================================
                       MANUFACTURING & PRODUCTION PROCESS
                    ======================================== */

                    <form
                      onSubmit={saveManufacturingProcess}
                      className="industrial-data-form"
                    >

                      {/* PROCESS INFORMATION */}

                      <div className="industrial-form-card">

                        <div className="industrial-form-card-heading">
                          <div className="industrial-form-card-icon">
                            <Factory size={20} />
                          </div>

                          <div>
                            <h4>Manufacturing Process Information</h4>
                            <p>
                              Provide details about the manufacturing process and products.
                            </p>
                          </div>
                        </div>

                        <div className="eia-form-grid">

                          <div className="eia-field">
                            <label>
                              Manufacturing Process Name <span>*</span>
                            </label>

                            <input
                              name="processName"
                              value={manufacturingProcessData.processName}
                              onChange={handleManufacturingChange}
                              placeholder="Enter manufacturing process name"
                              required
                            />
                          </div>

                          <div className="eia-field">
                            <label>
                              Product Name <span>*</span>
                            </label>

                            <input
                              name="productName"
                              value={manufacturingProcessData.productName}
                              onChange={handleManufacturingChange}
                              placeholder="Enter product name"
                              required
                            />
                          </div>

                        </div>

                        <div className="industrial-description-field">
                          <label>
                            Manufacturing Process Description <span>*</span>
                          </label>

                          <textarea
                            name="processDescription"
                            value={manufacturingProcessData.processDescription}
                            onChange={handleManufacturingChange}
                            placeholder="Describe the complete manufacturing process, major stages, activities and operations..."
                            rows={5}
                            required
                          />
                        </div>

                      </div>

                      {/* PRODUCTION CAPACITY */}

                      <div className="industrial-form-card">

                        <div className="industrial-form-card-heading">
                          <div className="industrial-form-card-icon">
                            <Package size={20} />
                          </div>

                          <div>
                            <h4>Production Capacity & Operations</h4>
                            <p>
                              Enter production capacity and operational schedule.
                            </p>
                          </div>
                        </div>

                        <div className="eia-form-grid">

                          <div className="eia-field">
                            <label>
                              Production Capacity <span>*</span>
                            </label>

                            <input
                              type="number"
                              min="0"
                              step="any"
                              name="productionCapacity"
                              value={manufacturingProcessData.productionCapacity}
                              onChange={handleManufacturingChange}
                              placeholder="Enter production capacity"
                              required
                            />
                          </div>

                          <div className="eia-field">
                            <label>
                              Capacity Unit <span>*</span>
                            </label>

                            <select
                              name="capacityUnit"
                              value={manufacturingProcessData.capacityUnit}
                              onChange={handleManufacturingChange}
                              required
                            >
                              <option value="">Select capacity unit</option>
                              <option value="Kg/Day">Kg / Day</option>
                              <option value="MT/Day">MT / Day</option>
                              <option value="Litres/Day">Litres / Day</option>
                              <option value="KL/Day">KL / Day</option>
                              <option value="Units/Day">Units / Day</option>
                              <option value="MT/Year">MT / Year</option>
                              <option value="Units/Year">Units / Year</option>
                            </select>
                          </div>

                          <div className="eia-field">
                            <label>Number of Production Lines</label>

                            <input
                              type="number"
                              min="0"
                              step="1"
                              name="productionLines"
                              value={manufacturingProcessData.productionLines}
                              onChange={handleManufacturingChange}
                              placeholder="Enter number of lines"
                            />
                          </div>

                          <div className="eia-field">
                            <label>Working Hours Per Day</label>

                            <input
                              type="number"
                              min="0"
                              max="24"
                              step="any"
                              name="workingHoursPerDay"
                              value={manufacturingProcessData.workingHoursPerDay}
                              onChange={handleManufacturingChange}
                              placeholder="Enter working hours"
                            />
                          </div>

                          <div className="eia-field">
                            <label>Working Days Per Year</label>

                            <input
                              type="number"
                              min="0"
                              max="366"
                              step="1"
                              name="workingDaysPerYear"
                              value={manufacturingProcessData.workingDaysPerYear}
                              onChange={handleManufacturingChange}
                              placeholder="Enter working days"
                            />
                          </div>

                        </div>

                      </div>

                      {/* MACHINERY AND RESOURCES */}

                      <div className="industrial-form-card">

                        <div className="industrial-form-card-heading">
                          <div className="industrial-form-card-icon">
                            <Cog size={20} />
                          </div>

                          <div>
                            <h4>Machinery & Resource Requirements</h4>
                            <p>
                              Enter machinery, electricity and water requirements.
                            </p>
                          </div>
                        </div>

                        <div className="industrial-description-field">
                          <label>Major Machinery & Equipment</label>

                          <textarea
                            name="majorMachinery"
                            value={manufacturingProcessData.majorMachinery}
                            onChange={handleManufacturingChange}
                            placeholder="List major machinery, equipment and their purpose..."
                            rows={4}
                          />
                        </div>

                        <div className="eia-form-grid">

                          <div className="eia-field">
                            <label>Power Requirement (KW)</label>

                            <input
                              type="number"
                              min="0"
                              step="any"
                              name="powerRequirement"
                              value={manufacturingProcessData.powerRequirement}
                              onChange={handleManufacturingChange}
                              placeholder="Enter power requirement"
                            />
                          </div>

                          <div className="eia-field">
                            <label>Water Requirement (KLD)</label>

                            <input
                              type="number"
                              min="0"
                              step="any"
                              name="waterRequirement"
                              value={manufacturingProcessData.waterRequirement}
                              onChange={handleManufacturingChange}
                              placeholder="Enter water requirement"
                            />
                          </div>

                        </div>

                      </div>

                      {/* ENVIRONMENTAL DETAILS */}

                      <div className="industrial-form-card">

                        <div className="industrial-form-card-heading">
                          <div className="industrial-form-card-icon">
                            <Recycle size={20} />
                          </div>

                          <div>
                            <h4>Environmental Management</h4>
                            <p>
                              Provide information about waste generation and pollution control.
                            </p>
                          </div>
                        </div>

                        <div className="industrial-description-field">
                          <label>Waste Generation During Process</label>

                          <textarea
                            name="wasteGeneration"
                            value={manufacturingProcessData.wasteGeneration}
                            onChange={handleManufacturingChange}
                            placeholder="Describe the types of waste generated during manufacturing..."
                            rows={4}
                          />
                        </div>

                        <div className="industrial-description-field">
                          <label>Pollution Control Measures</label>

                          <textarea
                            name="pollutionControlMeasures"
                            value={manufacturingProcessData.pollutionControlMeasures}
                            onChange={handleManufacturingChange}
                            placeholder="Describe measures for air, water, noise and waste pollution control..."
                            rows={4}
                          />
                        </div>

                      </div>

                      {/* PROCESS FLOW DIAGRAM */}

                      <div className="industrial-form-card">

                        <div className="industrial-form-card-heading">
                          <div className="industrial-form-card-icon">
                            <Upload size={20} />
                          </div>

                          <div>
                            <h4>Process Flow Diagram</h4>
                            <p>
                              Upload the manufacturing process flow diagram.
                            </p>
                          </div>
                        </div>

                        <div className="manufacturing-upload-area">

                          <Upload size={35} />

                          <h4>Upload Process Flow Diagram</h4>

                          <p>
                            Select a PDF, PNG or JPG file.
                          </p>

                          <input
                            type="file"
                            className="manufacturing-file-input"
                            accept=".pdf,.png,.jpg,.jpeg"
                            onChange={handleManufacturingFileChange}
                          />

                          {manufacturingProcessData.processFlowDiagram && (
                            <div className="manufacturing-file-name">
                              <FileText size={18} />

                              <span>
                                {manufacturingProcessData.processFlowDiagram}
                              </span>

                              <CheckCircle size={18} />
                            </div>
                          )}

                          <p className="manufacturing-upload-note">
                            Note: The selected file name is saved in this browser.
                            Actual file storage requires backend integration.
                          </p>

                        </div>

                      </div>

                      {/* FORM ACTIONS */}

                      <div className="industrial-form-actions">

                        <button
                          type="button"
                          className="industrial-draft-button"
                          onClick={saveManufacturingDraft}
                        >
                          <Save size={17} />
                          Save Draft
                        </button>

                        <button type="submit" className="eia-save-button">
                          Save & Continue
                          <ArrowRight size={18} />
                        </button>

                      </div>

                    </form>

                  ) : (

                    /* OTHER INDUSTRIAL FORMS */

                    <div className="industrial-empty-state">

                      <div className="industrial-empty-icon">
                        <FileText size={30} />
                      </div>

                      <h3>{currentIndustrialSection?.title}</h3>

                      <p>
                        The detailed assessment form for this section will be
                        implemented according to the EIA requirements.
                      </p>

                      <div className="industrial-empty-note">
                        <Clock size={17} />
                        Form configuration pending
                      </div>

                    </div>

                  )}

                </div>

              </div>

            </div>

          )}

          {/* ========================================
              BASIC INFORMATION
          ======================================== */}

          {activeSection === "basic" && (

            <form
              onSubmit={handleSubmit}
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
                      value={formData.projectName}
                      onChange={handleChange}
                      required
                      placeholder="Enter project name"
                    />
                  </div>

                  <div className="eia-field">
                    <label>Project Proponent Name <span>*</span></label>

                    <input
                      name="proponentName"
                      value={formData.proponentName}
                      onChange={handleChange}
                      required
                      placeholder="Enter proponent name"
                    />
                  </div>

                  <div className="eia-field">
                    <label>Project Type <span>*</span></label>

                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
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
                      value={formData.projectCategory}
                      onChange={handleChange}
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
                      value={formData.location}
                      onChange={handleChange}
                      required
                      placeholder="Enter project address"
                    />
                  </div>

                  <div className="eia-field">
                    <label>State <span>*</span></label>

                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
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
                      value={formData.district}
                      onChange={handleChange}
                      required
                      placeholder="Enter district"
                    />
                  </div>

                  <div className="eia-field">
                    <label>Taluka</label>

                    <input
                      name="taluka"
                      value={formData.taluka}
                      onChange={handleChange}
                      placeholder="Enter taluka"
                    />
                  </div>

                  <div className="eia-field">
                    <label>Village</label>

                    <input
                      name="village"
                      value={formData.village}
                      onChange={handleChange}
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
                      value={formData.projectArea}
                      onChange={handleChange}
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
                      value={formData.projectCost}
                      onChange={handleChange}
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

          {/* OTHER MAIN SECTIONS */}

          {activeSection !== "basic" &&
            activeSection !== "industrial" && (

              <div className="eia-form-card">
                <h3>Section Under Development</h3>

                <p>
                  The required assessment fields will be added according
                  to the project requirements.
                </p>
              </div>

            )}

        </main>

      </div>

    </div>
  );
}