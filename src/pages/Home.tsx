import {
    ClipboardCheck,
    FilePlus2,
    FileText,
    FileX,
    ArrowRight,
    ShieldCheck,
    Leaf,
    Building2
  } from "lucide-react";
  
  import Header from "../components/Header";
  import ProjectCard from "../components/ProjectCard";
  
  export default function Home() {
  
    return (
      <div className="page-wrapper">
  
        <Header />
  
        {/* HERO SECTION */}
  
        <section className="hero-section">
  
          <div className="hero-content">
  
            <div className="hero-badge">
              <Leaf size={16} />
              Environmental Assessment Portal
            </div>
  
            <h1>
              Environmental Impact
              <span> Assessment Portal</span>
            </h1>
  
            <p>
              Simplifying environmental project screening.
              Identify EIA applicability through project
              category and capacity-based assessment.
            </p>
  
            <a href="#project-options" className="primary-button">
              Explore Services
              <ArrowRight size={19} />
            </a>
  
          </div>
  
          <div className="hero-visual">
  
            <div className="visual-circle">
              <div className="visual-inner">
                <Leaf size={75} strokeWidth={1.2} />
              </div>
            </div>
  
            <div className="floating-card floating-card-one">
              <ShieldCheck size={22} />
              <div>
                <strong>Project Screening</strong>
                <span>Structured Assessment</span>
              </div>
            </div>
  
            <div className="floating-card floating-card-two">
              <Building2 size={22} />
              <div>
                <strong>Industrial Projects</strong>
                <span>Environmental Compliance</span>
              </div>
            </div>
  
          </div>
  
        </section>
  
  
        {/* PROJECT OPTIONS */}
  
        <section className="project-section" id="project-options">
  
          <div className="section-heading">
  
            <span className="section-label">
              OUR SERVICES
            </span>
  
            <h2>
              EIA Project Management
            </h2>
  
            <p>
              Select an option below to proceed with
              your environmental assessment requirements.
            </p>
  
          </div>
  
  
          <div className="project-grid">
  
            <ProjectCard
              number="01"
              title="Screening of Project"
              description="Check whether your proposed industrial project requires EIA based on project type and capacity."
              icon={<ClipboardCheck size={27} />}
              active={true}
              link="/screening"
            />
  
          <ProjectCard
           number="02"
           title="New EIA Project"
           description="Manage and register new Environmental Impact Assessment projects."
          icon={<FilePlus2 size={27} />}
          active={true}
          link="/new-project"
           />
  
          <ProjectCard
            number="03"
             title="Drafted EIA Project"
             description="Access and manage projects with prepared EIA documentation."
            icon={<FileText size={27} />}
             active={true}
             link="/drafted-projects"
            />
  
            <ProjectCard
              number="04"
              title="Rejected EIA Project"
              description="View and manage rejected Environmental Impact Assessment projects."
              icon={<FileX size={27} />}
            />
  
          </div>
  
        </section>
  
  
        {/* ABOUT SECTION */}
  
        <section className="about-section" id="about">
  
          <div className="about-icon">
            <Leaf size={32} />
          </div>
  
          <div>
            <span className="section-label">
              ABOUT THE PORTAL
            </span>
  
            <h2>Making Environmental Impact Assessment Simple</h2>
  
            <p>
              This portal is designed by Mr. Nilesh Shejwal and Dr. Satish Patil, Dr. Babasaheb Ambedkar Marathwada University, Chhatrapati Sambhajinagar. The Portal is a centralized digital platform designed to collect, store, manage, process, and analyse environmental, social, and economic data required for Environmental Impact Assessment studies. It aims to streamline EIA data management, facilitate systematic impact assessment, and support informed decision-making for sustainable project development.
            </p>
          </div>
  
        </section>
  
  
        {/* FOOTER */}
  
        <footer className="footer" id="contact">
  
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