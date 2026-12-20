import { useState } from "react";

import {
  ArrowLeft,
  ClipboardCheck,
  Leaf,
  Search,
  RotateCcw,
  ShieldCheck
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Screening() {

  const [selectedProject, setSelectedProject] = useState("");
  const [capacity, setCapacity] = useState("");

  const [submitted, setSubmitted] = useState(false);


  // Temporary project conditions.
  // Actual condition names will be added later.

  const projectConditions = Array.from(
    { length: 37 },
    (_, index) => ({
      id: index + 1,
      name: `Condition ${String(index + 1).padStart(2, "0")}`
    })
  );


  const handleSubmit = (e: React.FormEvent) => {

    e.preventDefault();

    if (!selectedProject || !capacity || Number(capacity) <= 0) {
      return;
    }

    setSubmitted(true);

  };


  const handleReset = () => {

    setSelectedProject("");
    setCapacity("");
    setSubmitted(false);

  };


  return (

    <div className="page-wrapper">

      {/* HEADER */}

      <header className="screening-header">

        <Link to="/" className="back-link">
          <ArrowLeft size={19} />
          Back to Home
        </Link>

        <div className="screening-logo">
          <Leaf size={24} />
          <span>EIA PORTAL</span>
        </div>

      </header>


      {/* SCREENING CONTENT */}

      <main className="screening-main">

        <div className="screening-heading">

          <div className="screening-icon">
            <ClipboardCheck size={32} />
          </div>

          <span className="section-label">
            PROJECT ASSESSMENT
          </span>

          <h1>Screening of Project</h1>

          <p>
            Select your project category and enter its
            proposed capacity to proceed with the
            initial EIA applicability screening.
          </p>

        </div>


        {/* FORM CARD */}

        <div className="screening-card">

          <div className="form-card-heading">

            <div>
              <h2>Project Details</h2>

              <p>
                Enter the required information below.
              </p>
            </div>

            <span className="step-indicator">
              STEP 01
            </span>

          </div>


          <form onSubmit={handleSubmit}>

            {/* PROJECT DROPDOWN */}

            <div className="form-group">

              <label htmlFor="project">
                01. Project Activity 
                <span className="required">*</span>
              </label>

              <select
                id="project"
                value={selectedProject}
                onChange={(e) => {
                  setSelectedProject(e.target.value);
                  setSubmitted(false);
                }}
                required
              >

                <option value="">
                  Choose a project condition
                </option>

                {projectConditions.map((project) => (

                  <option
                    key={project.id}
                    value={project.id}
                  >
                    {project.name}
                  </option>

                ))}

              </select>

              <small>
                Select one condition from the available
                37 project conditions.
              </small>

            </div>


            {/* CAPACITY INPUT */}

            <div className="form-group">

              <label htmlFor="capacity">
                02. Project Capacity
                <span className="required">*</span>
              </label>

              <input
                id="capacity"
                type="number"
                min="0"
                step="any"
                placeholder="Enter project capacity"
                value={capacity}
                onChange={(e) => {
                  setCapacity(e.target.value);
                  setSubmitted(false);
                }}
                required
              />

              <small>
                Enter the proposed project capacity.
                The applicable unit will depend on the
                selected project condition.
              </small>

            </div>


            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="submit-button"
            >

              <Search size={20} />
              Submit for Screening

            </button>

          </form>


          {/* RESULT */}

          {submitted && (

            <div className="result-box">

              <div className="result-icon">
                <ClipboardCheck size={27} />
              </div>

              <div>

                <h3>Details Submitted Successfully</h3>

                <p>
                  Your selected condition is Condition{" "}
                  {String(selectedProject).padStart(2, "0")}
                  {" "}and the entered capacity is {capacity}.
                </p>

                <strong>
                  EIA applicability rules are not configured yet.
                  The final result will appear here after the
                  37 conditions and their capacity criteria
                  are added.
                </strong>

              </div>

            </div>

          )}


          <button
            type="button"
            className="reset-button"
            onClick={handleReset}
          >

            <RotateCcw size={16} />
            Reset Form

          </button>

        </div>


        <div className="screening-note">

          <ShieldCheck size={19} />

          <p>
            This screening portal is intended for preliminary
            assessment. Final EIA applicability must be
            verified against the applicable regulatory
            notification and amendments.
          </p>

        </div>

      </main>


      {/* FOOTER */}

      <footer className="footer screening-footer">

        <div>
          <h3>EIA PORTAL</h3>
          <p>Environmental Assessment & Project Screening</p>
        </div>

        <span>
          © 2026 EIA Portal. All rights reserved.
        </span>

      </footer>

    </div>

  );

}