import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Factory,
  Leaf,
  Users,
  Wallet,
  Archive,
  Download,
  Save,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Upload,
  FileText,
} from "lucide-react";

const mainSections = [
  {
    id: "industrial",
    title: "Industrial Project & Production Process",
    icon: Factory,
    route: "/new-project/industrial-project",
  },
  {
    id: "environmental",
    title: "Environmental Parameters",
    icon: Leaf,
    route: "/new-project/environmental-parameters",
  },
  {
    id: "social",
    title: "Social Parameters",
    icon: Users,
    route: "/new-project/social-parameters",
  },
  {
    id: "economic",
    title: "Economical Parameters",
    icon: Wallet,
    route: "/new-project/economic-parameters",
  },
];

function TemplateDownloadPanel() {
  const [dprName, setDprName] = useState(
    () => localStorage.getItem("eiaDprUploadName") || ""
  );

  const packs = [
    {
      title: "Environmental Parameters",
      detail:
        "Download the Excel templates for environmental assessment sections.",
      href: "/template-downloads/Environmental-Parameters-Templates.zip",
    },
    {
      title: "Social Parameters",
      detail:
        "Download the Excel templates for social assessment sections.",
      href: "/template-downloads/Social-Parameters-Templates.zip",
    },
    {
      title: "Economical Parameters",
      detail:
        "Download the Excel templates for economic assessment sections.",
      href: "/template-downloads/Economical-Parameters-Templates.zip",
    },
  ];

  const handleDprUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedExtensions = [".pdf", ".doc", ".docx"];
    const valid = allowedExtensions.some((extension) =>
      file.name.toLowerCase().endsWith(extension)
    );

    if (!valid) {
      alert("Please select a PDF, DOC or DOCX file.");
      event.target.value = "";
      return;
    }

    setDprName(file.name);
    localStorage.setItem("eiaDprUploadName", file.name);
  };

  return (
    <>
      <section className="eia-template-panel">
        <div className="eia-template-panel-heading">
          <div>
            <span className="eia-eyebrow">ASSESSMENT RESOURCES</span>
            <h3>Excel Template Downloads</h3>
            <p>
              Download the supplied Excel templates for each assessment
              category.
            </p>
          </div>

          <Archive size={25} />
        </div>

        <div className="eia-template-grid">
          {packs.map((pack) => (
            <article className="eia-template-card" key={pack.title}>
              <h4>{pack.title}</h4>

              <p>{pack.detail}</p>

              <a
                href={pack.href}
                download
                className="eia-primary-button eia-template-download"
              >
                <Download size={16} />
                Download ZIP
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="eia-template-panel eia-dpr-upload-panel">
        <div className="eia-template-panel-heading">
          <div>
            <span className="eia-eyebrow">PROJECT DOCUMENTS</span>
            <h3>Upload DPR</h3>
            <p>Upload the Detailed Project Report for reference.</p>
          </div>

          <Upload size={25} />
        </div>

        <div className="eia-dpr-upload-content">
          <p>Accepted formats: PDF, DOC and DOCX.</p>

          <input
            id="dpr-upload"
            type="file"
            accept=".pdf,.doc,.docx"
            hidden
            onChange={handleDprUpload}
          />

          <label
            htmlFor="dpr-upload"
            className="eia-primary-button eia-template-download"
          >
            <Upload size={16} />
            {dprName ? "Replace DPR" : "Upload DPR"}
          </label>

          {dprName && (
            <p className="eia-template-unavailable">
              <FileText size={16} /> Selected file: {dprName}
            </p>
          )}

          <p className="eia-review-note">
            Only the file name is saved in browser storage. The actual
            document is not uploaded to a server.
          </p>
        </div>
      </section>
    </>
  );
}

function ProjectReview({
  onNavigate,
}: {
  onNavigate: (id: string) => void;
}) {
  const [submittedAt, setSubmittedAt] = useState(
    () => localStorage.getItem("eiaProjectSubmittedAt") || ""
  );

  const submitProject = () => {
    const timestamp = new Date().toISOString();

    const submission = {
      submittedAt: timestamp,
      industrial: localStorage.getItem("industrialProjectData") || "",
      environmental:
        localStorage.getItem("eiaEnvironmentalParameters") || "",
      social: localStorage.getItem("eiaSocialParameters") || "",
      economical: localStorage.getItem("eiaEconomicParameters") || "",
    };

    localStorage.setItem(
      "eiaProjectSubmission",
      JSON.stringify(submission)
    );

    localStorage.setItem("eiaProjectSubmittedAt", timestamp);

    setSubmittedAt(timestamp);

    alert("Project submission record saved successfully.");
  };

  return (
    <section className="eia-form-card">
      <h3>Project Review</h3>

      <p>
        Review the assessment sections before submitting the project.
      </p>

      <div className="eia-review-list">
        {mainSections.map((section) => (
          <div className="eia-review-row" key={section.id}>
            <span>{section.title}</span>

            <button
              type="button"
              className="eia-secondary-button"
              onClick={() => onNavigate(section.id)}
            >
              Review Section
              <ArrowRight size={15} />
            </button>
          </div>
        ))}
      </div>

      <div className="eia-final-submit-panel">
        <div>
          <h3>Final Submission</h3>

          <p>
            Save the final submission record in this browser.
          </p>

          {submittedAt && (
            <small className="eia-submit-success">
              Submission recorded:{" "}
              {new Date(submittedAt).toLocaleString()}
            </small>
          )}
        </div>

        <button
          type="button"
          className="eia-primary-button"
          onClick={submitProject}
        >
          <CheckCircle size={17} />
          {submittedAt ? "Update Submission" : "Submit Project"}
        </button>
      </div>

      <p className="eia-review-note">
        This version stores submission information locally in the browser.
        Server-side submission requires backend integration.
      </p>
    </section>
  );
}

export default function NewEiaProject() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("industrial");

  // SAVE AS DRAFT
  const saveDraft = () => {
    let projectName = "";

    try {
      const projectData = JSON.parse(
        localStorage.getItem("industrialProjectData") || "{}"
      );

      projectName = projectData.projectName?.trim() || "";
    } catch {
      projectName = "";
    }

    if (!projectName) {
      alert(
        "Please enter and save the Project Name in Project Identification & Classification before saving the draft."
      );
      return;
    }

    type DraftRecord = {
      id: string;
      projectName: string;
      updatedAt: string;
      storage: Record<string, string>;
    };

    let savedDrafts: DraftRecord[] = [];

    try {
      savedDrafts = JSON.parse(
        localStorage.getItem("eiaDraftedProjects") || "[]"
      );
    } catch {
      savedDrafts = [];
    }

    const activeDraftId = localStorage.getItem("eiaActiveDraftId");

    const storage: Record<string, string> = {};

    // Save all project-related data
    const keysToSave = [
      "industrialProjectData",
      "industrialUploadNames",
      "eiaEnvironmentalParameters",
      "eiaSocialParameters",
      "eiaEconomicParameters",
      "eiaDprUploadName",
      "eiaProjectSubmittedAt",
      "eiaProjectSubmission",
    ];

    keysToSave.forEach((key) => {
      const value = localStorage.getItem(key);

      if (value !== null) {
        storage[key] = value;
      }
    });

    // Save all industrial section data
    for (let i = 1; i <= 13; i++) {
      const key = `industrialSection_${i}`;
      const value = localStorage.getItem(key);

      if (value !== null) {
        storage[key] = value;
      }
    }

    // Save all industrial group data
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      if (key?.startsWith("industrialGroup_")) {
        const value = localStorage.getItem(key);

        if (value !== null) {
          storage[key] = value;
        }
      }
    }

    const draftId =
      activeDraftId ||
      (typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `draft_${Date.now()}`);

    const draft: DraftRecord = {
      id: draftId,
      projectName,
      updatedAt: new Date().toISOString(),
      storage,
    };

    const existingIndex = savedDrafts.findIndex(
      (item) => item.id === draftId
    );

    if (existingIndex >= 0) {
      savedDrafts[existingIndex] = draft;
    } else {
      savedDrafts.push(draft);
    }

    localStorage.setItem(
      "eiaDraftedProjects",
      JSON.stringify(savedDrafts)
    );

    localStorage.setItem("eiaActiveDraftId", draftId);

    alert("Your EIA Project Draft has been saved successfully!");

    navigate("/drafted-projects");
  };

  const handleNavigation = (sectionId: string) => {
    const section = mainSections.find(
      (item) => item.id === sectionId
    );

    if (section) {
      navigate(section.route);
      return;
    }

    setActiveSection(sectionId);
  };

  return (
    <div className="eia-page">
      {/* PAGE HEADER */}

      <header className="eia-header">
        <div className="eia-header-content">
          <div>
            <button
              type="button"
              className="eia-home-back"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={16} />
              Back to Home
            </button>

            <span className="eia-header-label">
              ENVIRONMENTAL ASSESSMENT
            </span>

            <h1>New EIA Project</h1>

            <p>
              Environmental Impact Assessment Project Registration
            </p>

            {/* SAVE AS DRAFT BUTTON */}

            <button
              type="button"
              className="eia-save-button"
              onClick={saveDraft}
            >
              <Save size={17} />
              Save as Draft
            </button>
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT */}

      <div className="eia-layout">
        {/* SIDEBAR */}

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
                  onClick={() => handleNavigation(section.id)}
                >
                  <span className="eia-nav-icon">
                    <Icon size={18} />
                  </span>

                  <span className="eia-nav-text">
                    {section.title}
                  </span>

                  <ChevronRight
                    size={17}
                    className="eia-nav-arrow"
                  />
                </button>
              );
            })}

            <button
              type="button"
              className={
                activeSection === "downloads"
                  ? "eia-nav active"
                  : "eia-nav"
              }
              onClick={() => setActiveSection("downloads")}
            >
              <span className="eia-nav-icon">
                <Download size={18} />
              </span>

              <span className="eia-nav-text">
                Excel Template Downloads
              </span>

              <ChevronRight size={17} />
            </button>

            <button
              type="button"
              className={
                activeSection === "review"
                  ? "eia-nav active"
                  : "eia-nav"
              }
              onClick={() => setActiveSection("review")}
            >
              <span className="eia-nav-icon">
                <CheckCircle size={18} />
              </span>

              <span className="eia-nav-text">
                Review & Submit
              </span>

              <ChevronRight size={17} />
            </button>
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
              <span className="eia-eyebrow">
                PROJECT WORKSPACE
              </span>

              <h2>
                {activeSection === "downloads"
                  ? "Excel Template Downloads"
                  : activeSection === "review"
                    ? "Review & Submit"
                    : "New EIA Project"}
              </h2>

              <p>
                Provide the required information to complete your
                environmental assessment.
              </p>
            </div>
          </div>

          {/* TEMPLATE DOWNLOADS */}

          {activeSection === "downloads" && (
            <TemplateDownloadPanel />
          )}

          {/* REVIEW */}

          {activeSection === "review" && (
            <ProjectReview onNavigate={handleNavigation} />
          )}

          {/* INDUSTRIAL */}

          {activeSection === "industrial" && (
            <section className="industrial-launch-card">
              <div className="industrial-launch-icon">
                <Factory size={30} />
              </div>

              <div>
                <span className="industrial-launch-kicker">
                  INDUSTRIAL ASSESSMENT
                </span>

                <h3>
                  Industrial Project & Production Process
                </h3>

                <p>
                  Complete project identification, raw materials,
                  manufacturing process, products, utilities, emissions,
                  waste, machinery, logistics and material-energy balance.
                </p>

                <button
                  type="button"
                  className="eia-save-button"
                  onClick={() =>
                    navigate("/new-project/industrial-project")
                  }
                >
                  Open Industrial Assessment
                  <ArrowRight size={17} />
                </button>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
