import React from 'react';
import {
  ExternalLink,
  Code2,
  GitBranch,
  Layers,
  Workflow,
  Server,
  Cloud,
  CheckCircle2,
  FileText,
  Palette,
  Container,
  Cpu,
  ArrowRight,
  ShieldCheck,
  Compass
} from 'lucide-react';

export const SEToolsPage = () => {
  // Nine Software Engineering Tools
  const seTools = [
    {
      id: 1,
      name: "GitHub",
      url: "https://github.com/",
      category: "Version Control & Code Hosting",
      icon: GitBranch,
      badgeColor: "bg-slate-900 text-white",
      purpose: "Cloud-based hosting service for Git repositories providing distributed version control, pull-request reviews, issue management, and team collaboration.",
      agriConnectRole: "Serves as the primary source code repository hosting the Agri Connect React frontend and Express backend. Manages feature branching, team code reviews, and commit history across release milestones.",
      statusNote: "Central repository hosting Agri Connect source code and documentation."
    },
    {
      id: 2,
      name: "Netlify",
      url: "https://www.netlify.com/",
      category: "Cloud Web Hosting & Edge CDN",
      icon: Cloud,
      badgeColor: "bg-teal-700 text-white",
      purpose: "Serverless cloud web hosting platform optimized for modern frontend applications, offering automated Git-triggered builds, serverless functions, and global CDN delivery.",
      agriConnectRole: "Candidate cloud hosting provider for deploying the Agri Connect React single-page application (SPA), enabling instant deploy previews on pull requests and edge-cached static asset delivery.",
      statusNote: "Architectural deployment target for hosting the client SPA."
    },
    {
      id: 3,
      name: "Vercel",
      url: "https://vercel.com/",
      category: "Frontend Cloud Platform",
      icon: Layers,
      badgeColor: "bg-black text-white",
      purpose: "Frontend cloud platform built for modern JavaScript frameworks that provides global edge delivery, automatic preview environments, and seamless Git integrations.",
      agriConnectRole: "Alternative cloud deployment environment for hosting the Agri Connect Vite React application, providing low-latency distribution for farmers and buyers accessing the marketplace across varied network speeds.",
      statusNote: "Evaluation platform for edge-rendered frontend hosting."
    },
    {
      id: 4,
      name: "Jira",
      url: "https://www.atlassian.com/software/jira",
      category: "Agile Project & Issue Tracking",
      icon: CheckCircle2,
      badgeColor: "bg-blue-700 text-white",
      purpose: "Industry-standard issue tracking and agile project management software supporting Scrum boards, Kanban workflows, sprint backlogs, and milestone progress metrics.",
      agriConnectRole: "Used in project planning to structure user stories for the four roles (Farmer, Buyer, Delivery Partner, Admin), map sprint deliverables, and track feature tickets from backlog to completion.",
      statusNote: "Project management framework for agile sprint planning."
    },
    {
      id: 5,
      name: "Confluence",
      url: "https://www.atlassian.com/software/confluence",
      category: "Technical Documentation & Knowledge Base",
      icon: FileText,
      badgeColor: "bg-blue-600 text-white",
      purpose: "Collaborative team workspace designed to centralize requirements specifications, architecture documentation, decision records, and technical runbooks.",
      agriConnectRole: "Acts as the single source of truth for Agri Connect technical documentation, storing the Software Requirements Specification (SRS), relational database data dictionary, and API interface contracts.",
      statusNote: "Documentation repository for project specifications."
    },
    {
      id: 6,
      name: "Figma",
      url: "https://www.figma.com/",
      category: "UI/UX Prototyping & Interface Design",
      icon: Palette,
      badgeColor: "bg-purple-700 text-white",
      purpose: "Collaborative browser-based vector graphics editor and prototyping tool for designing digital user experiences, design systems, and responsive wireframes.",
      agriConnectRole: "Applied during the UI/UX design phase to construct the modern green and white agricultural visual theme, responsive layout grids, role-specific navigation schemes, and checkout wireframes.",
      statusNote: "Design tool referenced for creating UI color palettes and component layouts."
    },
    {
      id: 7,
      name: "Docker",
      url: "https://www.docker.com/",
      category: "Containerization & Environment Parity",
      icon: Container,
      badgeColor: "bg-sky-600 text-white",
      purpose: "Open platform for developing, shipping, and running applications inside lightweight, portable, and isolated containers across different operating systems.",
      agriConnectRole: "Configured to containerize the Node.js Express API server and MySQL 8.0 database service, ensuring identical environment configurations between developer machines, faculty evaluation environments, and servers.",
      statusNote: "Containerization tooling for multi-tier microservices packaging."
    },
    {
      id: 8,
      name: "Kubernetes",
      url: "https://kubernetes.io/",
      category: "Container Orchestration & Scaling",
      icon: Cpu,
      badgeColor: "bg-indigo-700 text-white",
      purpose: "Open-source container orchestration engine that automates the deployment, horizontal autoscaling, load balancing, and self-healing of containerized applications.",
      agriConnectRole: "Architected as the production enterprise orchestration layer to automatically scale API pods during seasonal harvest surges when thousands of farmers upload crops simultaneously.",
      statusNote: "Enterprise architectural standard planned for large-scale container orchestration."
    },
    {
      id: 9,
      name: "GitHub Actions",
      url: "https://github.com/features/actions",
      category: "CI/CD & Workflow Automation",
      icon: Workflow,
      badgeColor: "bg-slate-800 text-white",
      purpose: "Continuous Integration and Continuous Delivery (CI/CD) platform directly embedded into GitHub that automates build, test, and deployment workflows via YAML pipeline definitions.",
      agriConnectRole: "Employed to run automated React build checks (`npm run build`), linting verification, and continuous deployment triggers whenever code is merged into the `main` branch.",
      statusNote: "CI/CD automation pipeline for code verification and build checks."
    }
  ];

  // 7 Stages of the Software Development Life Cycle (SDLC)
  const workflowStages = [
    {
      stage: "1. Planning",
      title: "Requirements Gathering & Feasibility",
      description: "Identifying agricultural market bottlenecks, interviewing smallholder farmers, and defining core functional needs for all 4 user roles into an approved Software Requirements Specification (SRS).",
      deliverable: "SRS Document, Stakeholder Matrix, Feasibility Report"
    },
    {
      stage: "2. Design",
      title: "System Architecture & UI/UX Modeling",
      description: "Developing the 3-tier architecture, defining normalized MySQL relational schemas (DDL), planning JWT security boundaries, and designing responsive green-and-white UI wireframes.",
      deliverable: "ER Diagrams, Figma Wireframes, API Specifications"
    },
    {
      stage: "3. Coding",
      title: "Modular Frontend & Backend Implementation",
      description: "Building responsive React client components with Tailwind CSS, establishing state management contexts (Auth, Cart, Products, Orders), and writing Express.js REST API controllers.",
      deliverable: "Source Code, Modular Component Hierarchy, State Providers"
    },
    {
      stage: "4. Version Control",
      title: "Git Branching & Collaborative Review",
      description: "Maintaining repository integrity using Git workflows. Developers create isolated feature branches, conduct code reviews, and maintain clean semantic commit histories.",
      deliverable: "Git Commits, Pull Requests, Merge Logs"
    },
    {
      stage: "5. Testing",
      title: "Functional Verification & Quality Assurance",
      description: "Performing role-based user acceptance testing (UAT), stock reservation validation, OTP security checks, and cross-browser responsiveness tests across desktop and mobile devices.",
      deliverable: "Test Cases, OTP Flow Validation, Build Sanity Checks"
    },
    {
      stage: "6. Deployment",
      title: "Build Automation & Production Release",
      description: "Packaging assets via Vite bundler, containerizing backend services, and hosting the frontend on modern edge CDN platforms for low-latency national accessibility.",
      deliverable: "Optimized Production Bundles, Container Images, Live URL"
    },
    {
      stage: "7. Maintenance",
      title: "Monitoring, Backups & Feature Iteration",
      description: "Continuous telemetry tracking, database indexing optimizations for high query volumes, periodic backups of transaction logs, and rolling out user feedback updates.",
      deliverable: "Audit Logs, Health Metrics, Versioned Patch Releases"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
            <Code2 className="w-4 h-4 text-emerald-600" />
            <span>Academic & Professional SE Tooling Reference</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Software Engineering Tools & Project Lifecycle
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A comprehensive mapping of industry-standard software engineering tools, methodologies, and the complete Software Development Life Cycle (SDLC) governing the <strong>Agri Connect</strong> project.
          </p>
        </div>

        {/* Section 1: Nine SE Tools Grid */}
        <section className="space-y-8">
          <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                Tools & Technologies
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">
                Required Software Engineering Tools Stack
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              9 Industry-standard tools analyzed for the Agri Connect architecture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {seTools.map((tool) => {
              const IconComponent = tool.icon;
              return (
                <div
                  key={tool.id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    {/* Header with Icon and Badge */}
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${tool.badgeColor}`}>
                        {tool.category}
                      </span>
                    </div>

                    {/* Tool Name and External Link */}
                    <div>
                      <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {tool.name}
                      </h3>
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-xs text-emerald-600 hover:text-emerald-700 font-semibold mt-1 break-all"
                      >
                        <span>{tool.url}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>

                    {/* Purpose of the tool */}
                    <div className="space-y-1">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Purpose of Tool
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {tool.purpose}
                      </p>
                    </div>

                    {/* How it relates to Agri Connect */}
                    <div className="space-y-1 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center space-x-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Application to Agri Connect</span>
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {tool.agriConnectRole}
                      </p>
                    </div>
                  </div>

                  {/* Working External Link Action Button */}
                  <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 italic">
                      Opens official website in new tab
                    </span>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                    >
                      <span>Visit {tool.name}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Software Development Life Cycle (SDLC) Workflow */}
        <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm space-y-10">
          <div className="max-w-3xl">
            <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
              Engineering Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
              The Software Development Workflow in Agri Connect
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Agri Connect follows a structured, iterative Software Engineering methodology designed to deliver high reliability, clean code organization, and transparent agricultural trading.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflowStages.map((wf, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between space-y-4 hover:border-emerald-300 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                      {wf.stage}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">Phase 0{idx + 1}</span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900">{wf.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {wf.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/60 text-[11px] text-slate-500">
                  <span className="font-bold text-slate-700 block mb-0.5">Key Deliverables:</span>
                  <span>{wf.deliverable}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Academic Transparency Note */}
          <div className="bg-emerald-50/70 rounded-2xl p-5 border border-emerald-200 flex items-start space-x-3 text-xs text-emerald-900">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Software Engineering Academic Compliance & Integrity Note</p>
              <p className="text-slate-600 text-[11px] mt-0.5 leading-relaxed">
                In strict adherence to software engineering ethics, the tools listed above represent the formal tools framework recommended and studied for enterprise agricultural marketplace engineering. GitHub and GitHub Actions directly manage repository versioning and build validation, while platforms such as Jira, Confluence, Figma, Netlify, Vercel, Docker, and Kubernetes represent documented architectural models and prototyping tools aligned with the college syllabus requirements.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SEToolsPage;
