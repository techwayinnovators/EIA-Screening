import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  FileText,
  Eye,
  Pencil,
  Download,
  Trash2,
  FolderOpen,
  Clock,
  X,
  Building2,
} from "lucide-react";

import "../styles/drafted-eia-project.css";

type Draft = {
  id: string;
  projectName: string;
  updatedAt: string;
  storage: Record<string, string>;
};

const STORAGE_KEY = "eiaDraftedProjects";

const PDF_PATH = "/Drafted_EIA_Report.pdf";

export default function DraftedEiaProject() {
  const navigate = useNavigate();

  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [selectedDraft, setSelectedDraft] = useState<Draft | null>(null);

  const loadDrafts = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      setDrafts(saved ? JSON.parse(saved) : []);
    } catch {
      setDrafts([]);
    }
  };

  useEffect(() => {
    loadDrafts();
  }, []);

  const editDraft = (draft: Draft) => {
    Object.entries(draft.storage).forEach(([key, value]) => {
      localStorage.setItem(key, value);
    });

    localStorage.setItem("eiaActiveDraftId", draft.id);

    navigate("/new-project/industrial-project");
  };

  const deleteDraft = (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this draft?"
    );

    if (!confirmDelete) return;

    const updated = drafts.filter((draft) => draft.id !== id);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    setDrafts(updated);

    if (selectedDraft?.id === id) {
      setSelectedDraft(null);
    }
  };

  return (
    <div className="draft-page">

      {/* HEADER */}

      <header className="draft-header">
        <div className="draft-header-inner">

          <button
            className="draft-back"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>

          <span className="draft-eyebrow">
            ENVIRONMENTAL ASSESSMENT
          </span>

          <h1>Drafted EIA Projects</h1>

          <p>
            View, manage and continue your saved Environmental
            Impact Assessment projects.
          </p>

        </div>
      </header>

      {/* MAIN CONTENT */}

      <main className="draft-container">

        <div className="draft-title-row">

          <div>
            <span className="draft-section-label">
              PROJECT MANAGEMENT
            </span>

            <h2>Saved Projects</h2>

            <p>
              Manage your previously saved EIA project drafts.
            </p>
          </div>

          <div className="draft-count">
            <FolderOpen size={19} />
            {drafts.length} Saved Projects
          </div>

        </div>

        {/* EMPTY STATE */}

        {drafts.length === 0 ? (

          <div className="draft-empty">

            <div className="draft-empty-icon">
              <FileText size={35} />
            </div>

            <h3>No Drafted Projects Found</h3>

            <p>
              Your saved EIA projects will appear here.
              Create a new project and select Save as Draft.
            </p>

            <button
              className="draft-primary-button"
              onClick={() => navigate("/new-project")}
            >
              Create New EIA Project
            </button>

          </div>

        ) : (

          <div className="draft-table-wrapper">

            <table className="draft-table">

              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Last Updated</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {drafts.map((draft) => (

                  <tr key={draft.id}>

                    <td>
                      <div className="draft-project-name">

                        <span className="draft-project-icon">
                          <Building2 size={20} />
                        </span>

                        <div>
                          <strong>{draft.projectName}</strong>
                          <small>EIA Project</small>
                        </div>

                      </div>
                    </td>

                    <td>
                      {new Date(draft.updatedAt).toLocaleString()}
                    </td>

                    <td>
                      <span className="draft-status">
                        Draft
                      </span>
                    </td>

                    <td>

                      <div className="draft-actions">

                        <button
                          title="View Draft"
                          className="draft-action view"
                          onClick={() => setSelectedDraft(draft)}
                        >
                          <Eye size={17} />
                          View
                        </button>

                        <button
                          title="Edit Draft"
                          className="draft-action edit"
                          onClick={() => editDraft(draft)}
                        >
                          <Pencil size={17} />
                          Edit
                        </button>

                        {/* DOWNLOAD EIA REPORT PDF */}

                        <a
                          title="Download EIA Report PDF"
                          className="draft-action download"
                          href={PDF_PATH}
                          download="Drafted_EIA_Report.pdf"
                        >
                          <Download size={17} />
                          Download PDF
                        </a>

                        <button
                          title="Delete Draft"
                          className="draft-action delete"
                          onClick={() => deleteDraft(draft.id)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        <div className="draft-note">
          <Clock size={17} />

          Drafts are saved locally in this browser.
          Clearing browser storage may remove saved drafts.
        </div>

      </main>

      {/* VIEW MODAL */}

      {selectedDraft && (

        <div
          className="draft-modal-overlay"
          onClick={() => setSelectedDraft(null)}
        >

          <div
            className="draft-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="draft-modal-header">

              <div>
                <span className="draft-section-label">
                  PROJECT DETAILS
                </span>

                <h2>{selectedDraft.projectName}</h2>
              </div>

              <button
                onClick={() => setSelectedDraft(null)}
                className="draft-close"
              >
                <X size={20} />
              </button>

            </div>

            <div className="draft-modal-body">

              <div className="draft-detail">
                <span>Project Name</span>
                <strong>{selectedDraft.projectName}</strong>
              </div>

              <div className="draft-detail">
                <span>Last Updated</span>
                <strong>
                  {new Date(selectedDraft.updatedAt).toLocaleString()}
                </strong>
              </div>

              <div className="draft-detail">
                <span>Project Status</span>
                <strong>Draft</strong>
              </div>

              <div className="draft-detail">
                <span>Industrial Assessment</span>
                <strong>
                  {selectedDraft.storage.industrialProjectData
                    ? "Information Available"
                    : "Not Started"}
                </strong>
              </div>

            </div>

            <div className="draft-modal-footer">

              <button
                className="draft-secondary-button"
                onClick={() => setSelectedDraft(null)}
              >
                Close
              </button>

              <button
                className="draft-primary-button"
                onClick={() => editDraft(selectedDraft)}
              >
                <Pencil size={16} />
                Edit Draft
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}