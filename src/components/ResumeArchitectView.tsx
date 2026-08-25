import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Trash2, 
  Printer, 
  Copy, 
  RefreshCw, 
  Briefcase, 
  Code, 
  GraduationCap, 
  Layers, 
  ExternalLink,
  Search,
  Check,
  ChevronRight
} from 'lucide-react';
import { ResumeData, ATSProject, ATSAnalysisResult } from '../types';
import { DEFAULT_RESUME, ROLE_BASED_PROJECT_TEMPLATES } from '../data/resumeTemplates';
import confetti from 'canvas-confetti';

interface ResumeArchitectViewProps {
  onAddXP?: (points: number) => void;
}

export const ResumeArchitectView: React.FC<ResumeArchitectViewProps> = ({ onAddXP }) => {
  const [resume, setResume] = useState<ResumeData>(DEFAULT_RESUME);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview' | 'ats_audit'>('editor');
  const [editorSection, setEditorSection] = useState<'target' | 'summary' | 'projects' | 'experience' | 'skills' | 'education'>('projects');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [atsResult, setAtsResult] = useState<ATSAnalysisResult | null>(null);
  const [copied, setCopied] = useState(false);

  // Trigger ATS analysis with backend Gemini endpoint
  const handleAnalyzeATS = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/gemini/resume-ats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: JSON.stringify(resume),
          jobDescription: resume.jobDescription,
          targetRole: resume.targetRole,
          targetCompany: resume.targetCompany,
        }),
      });

      const data = await response.json();
      setAtsResult(data);
      setActiveTab('ats_audit');

      if (data.atsScore && data.atsScore >= 75) {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
        });
        if (onAddXP) onAddXP(75);
      }
    } catch (err) {
      console.error('Error analyzing ATS:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Add a role-specific project from templates
  const handleAddTemplateProject = (role: string) => {
    const templates = ROLE_BASED_PROJECT_TEMPLATES[role] || ROLE_BASED_PROJECT_TEMPLATES['Full Stack Engineer'];
    if (templates && templates.length > 0) {
      const newProj = {
        ...templates[Math.floor(Math.random() * templates.length)],
        id: 'proj-' + Date.now(),
      };
      setResume((prev) => ({
        ...prev,
        projects: [newProj, ...prev.projects],
      }));
    }
  };

  // Apply AI Recommended Project
  const handleApplyRecommendedProject = (recProj: any) => {
    const newProj: ATSProject = {
      id: 'proj-ai-' + Date.now(),
      title: recProj.title,
      role: resume.targetRole || 'Lead Engineer',
      techStack: recProj.techStack || ['TypeScript', 'Node.js', 'Redis'],
      description: recProj.description,
      bulletPoints: recProj.bulletPoints || [],
      metrics: 'Quantified impact aligned to JD specifications',
      whyItMatters: recProj.whyItMatters || 'Matches critical JD skills',
    };
    setResume((prev) => ({
      ...prev,
      projects: [newProj, ...prev.projects],
    }));
    setActiveTab('editor');
    setEditorSection('projects');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const plainText = `
${resume.fullName}
${resume.title}
${resume.email} | ${resume.phone} | ${resume.location}
LinkedIn: ${resume.linkedin} | GitHub: ${resume.github}

PROFESSIONAL SUMMARY
${resume.summary}

SKILLS
• Languages: ${resume.skills.languages.join(', ')}
• Frontend: ${resume.skills.frontend.join(', ')}
• Backend: ${resume.skills.backend.join(', ')}
• Database: ${resume.skills.database.join(', ')}
• DevOps & Cloud: ${resume.skills.cloudDevOps.join(', ')}
• Architecture: ${resume.skills.architecture.join(', ')}

FEATURED PROJECTS
${resume.projects
  .map(
    (p) => `${p.title} | ${p.role}
Tech Stack: ${p.techStack.join(', ')}
Metrics: ${p.metrics}
${p.bulletPoints.map((b) => `• ${b}`).join('\n')}
`
  )
  .join('\n')}

WORK EXPERIENCE
${resume.experience
  .map(
    (e) => `${e.role} — ${e.company} (${e.startDate} - ${e.endDate})
${e.bulletPoints.map((b) => `• ${b}`).join('\n')}
`
  )
  .join('\n')}

EDUCATION
${resume.education
  .map((ed) => `${ed.degree} — ${ed.institution} (${ed.year})\n${ed.details}`)
  .join('\n')}
    `.trim();

    navigator.clipboard.writeText(plainText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-6 py-6 text-gray-900">
      {/* Top Banner & Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 p-5 rounded-xl bg-white border border-gray-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-gray-900">
                  ATS Resume Architect & JD Matcher
                </h1>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  FAANG / Big Tech Compliant
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Build clean, parser-friendly resumes with quantifiable STAR projects tailored to your target company's job description.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          {/* Tab Switcher */}
          <div className="flex items-center p-1 rounded-lg bg-gray-100 border border-gray-200 text-xs">
            <button
              onClick={() => setActiveTab('editor')}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                activeTab === 'editor' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Resume Editor
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                activeTab === 'preview' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Document Preview
            </button>
            <button
              onClick={() => {
                if (!atsResult) handleAnalyzeATS();
                else setActiveTab('ats_audit');
              }}
              className={`px-3 py-1.5 rounded-md font-medium flex items-center gap-1.5 transition-all ${
                activeTab === 'ats_audit' ? 'bg-indigo-600 text-white shadow-xs' : 'text-indigo-600 hover:text-indigo-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>ATS Score & Audit {atsResult ? `(${atsResult.atsScore}%)` : ''}</span>
            </button>
          </div>

          <button
            onClick={handleAnalyzeATS}
            disabled={isAnalyzing}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs shadow-xs transition-all cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
            <span>{isAnalyzing ? 'Matching JD...' : 'Check ATS Score'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-xs font-medium text-gray-700 shadow-xs transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-gray-500" />
            <span>Print / PDF</span>
          </button>

          <button
            onClick={handleCopyText}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-gray-50 border border-gray-200 text-xs font-medium text-gray-700 shadow-xs transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-gray-500" />}
            <span>{copied ? 'Copied' : 'Copy Text'}</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Side: Editor Section or ATS Audit Controls */}
        <div className={`${activeTab === 'preview' ? 'lg:col-span-4' : 'lg:col-span-6'} space-y-4`}>
          {/* Section Navigation Tabs inside Editor */}
          {activeTab === 'editor' && (
            <div className="flex items-center gap-1 p-1 rounded-lg bg-gray-100 border border-gray-200 overflow-x-auto no-scrollbar text-xs">
              {[
                { id: 'projects', label: '🎯 Role Projects', count: resume.projects.length },
                { id: 'target', label: '📋 Target & JD' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setEditorSection(tab.id as any)}
                  className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap transition-all cursor-pointer ${
                    editorSection === tab.id
                      ? 'bg-white text-indigo-600 shadow-xs font-semibold'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label} {tab.count !== undefined ? `(${tab.count})` : ''}
                </button>
              ))}
            </div>
          )}

          {/* Section 1: Role-Specific Projects (Most Important Requirement!) */}
          {activeTab === 'editor' && editorSection === 'projects' && (
            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                    <Code className="w-4 h-4 text-indigo-600" />
                    Role-Specific Engineering Projects
                  </h2>
                  <p className="text-xs text-gray-500">
                    High-impact projects with quantifiable metrics designed to match your Job Description.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleAddTemplateProject(resume.targetRole)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-xs text-indigo-700 font-medium border border-indigo-200 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Project Template</span>
                  </button>
                </div>
              </div>

              {/* Quick Template Selector Buttons */}
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs overflow-x-auto">
                <span className="text-gray-500 text-[11px] font-medium shrink-0">Quick Add:</span>
                {['Full Stack Engineer', 'Frontend Engineer', 'Backend / Distributed Systems Engineer'].map((role) => (
                  <button
                    key={role}
                    onClick={() => handleAddTemplateProject(role)}
                    className="px-2.5 py-1 rounded bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 text-[11px] font-medium shrink-0 shadow-2xs transition-colors"
                  >
                    + {role}
                  </button>
                ))}
              </div>

              {/* Projects List */}
              <div className="space-y-4">
                {resume.projects.map((proj, pIdx) => (
                  <div key={proj.id} className="p-4 rounded-lg bg-gray-50 border border-gray-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 mr-2">
                        <label className="text-[10px] text-gray-500 font-semibold uppercase">PROJECT TITLE</label>
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) => {
                            const updated = [...resume.projects];
                            updated[pIdx].title = e.target.value;
                            setResume({ ...resume, projects: updated });
                          }}
                          className="w-full bg-white border border-gray-200 rounded-md px-2.5 py-1.5 text-xs text-gray-900 focus:outline-none focus:border-indigo-500 font-medium"
                        />
                      </div>
                      <button
                        onClick={() => {
                          const updated = resume.projects.filter((_, i) => i !== pIdx);
                          setResume({ ...resume, projects: updated });
                        }}
                        className="text-gray-400 hover:text-rose-600 p-1 transition-colors"
                        title="Delete project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="text-[10px] text-gray-500 font-semibold uppercase">YOUR ROLE</label>
                        <input
                          type="text"
                          value={proj.role}
                          onChange={(e) => {
                            const updated = [...resume.projects];
                            updated[pIdx].role = e.target.value;
                            setResume({ ...resume, projects: updated });
                          }}
                          className="w-full bg-white border border-gray-200 rounded-md px-2.5 py-1.5 text-xs text-gray-800 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-gray-500 font-semibold uppercase">TECH STACK (comma separated)</label>
                        <input
                          type="text"
                          value={proj.techStack.join(', ')}
                          onChange={(e) => {
                            const updated = [...resume.projects];
                            updated[pIdx].techStack = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                            setResume({ ...resume, projects: updated });
                          }}
                          className="w-full bg-white border border-gray-200 rounded-md px-2.5 py-1.5 text-xs text-gray-800 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] text-gray-500 font-semibold uppercase">QUANTIFIABLE METRICS (STAR RESULT)</label>
                      <input
                        type="text"
                        value={proj.metrics}
                        onChange={(e) => {
                          const updated = [...resume.projects];
                          updated[pIdx].metrics = e.target.value;
                          setResume({ ...resume, projects: updated });
                        }}
                        placeholder="e.g. 50k+ req/sec • Sub-50ms latency • 99.99% reliability"
                        className="w-full bg-white border border-gray-200 rounded-md px-2.5 py-1.5 text-xs text-emerald-700 focus:outline-none focus:border-indigo-500 font-mono font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] text-gray-500 font-semibold uppercase">BULLET POINTS (Google X-Y-Z formula)</label>
                      <div className="space-y-2 mt-1">
                        {proj.bulletPoints.map((bp, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-1.5">
                            <span className="text-indigo-600 text-xs mt-1.5">•</span>
                            <textarea
                              rows={2}
                              value={bp}
                              onChange={(e) => {
                                const updated = [...resume.projects];
                                updated[pIdx].bulletPoints[bIdx] = e.target.value;
                                setResume({ ...resume, projects: updated });
                              }}
                              className="w-full bg-white border border-gray-200 rounded-md px-2.5 py-1.5 text-xs text-gray-800 focus:outline-none focus:border-indigo-500"
                            />
                            <button
                              onClick={() => {
                                const updated = [...resume.projects];
                                updated[pIdx].bulletPoints = updated[pIdx].bulletPoints.filter((_, i) => i !== bIdx);
                                setResume({ ...resume, projects: updated });
                              }}
                              className="text-gray-400 hover:text-rose-600 p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => {
                            const updated = [...resume.projects];
                            updated[pIdx].bulletPoints.push('Architected [Feature], as measured by [Metric], by implementing [Technology].');
                            setResume({ ...resume, projects: updated });
                          }}
                          className="text-[11px] text-indigo-600 hover:underline flex items-center gap-1 font-medium mt-1"
                        >
                          <Plus className="w-3 h-3" /> Add bullet point
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 2: Target Role & Job Description */}
          {activeTab === 'editor' && editorSection === 'target' && (
            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-4">
              <div>
                <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-indigo-600" />
                  Target Role & Job Description (JD)
                </h2>
                <p className="text-xs text-gray-500">
                  Paste the JD from Google, Meta, Amazon, or any employer to match keywords and get custom project advice.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">TARGET ROLE</label>
                  <input
                    type="text"
                    value={resume.targetRole}
                    onChange={(e) => setResume({ ...resume, targetRole: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-1.5 text-xs text-gray-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">TARGET COMPANY</label>
                  <input
                    type="text"
                    value={resume.targetCompany}
                    onChange={(e) => setResume({ ...resume, targetCompany: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-1.5 text-xs text-gray-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-gray-500 font-semibold uppercase">PASTE JOB DESCRIPTION (JD)</label>
                <textarea
                  rows={8}
                  value={resume.jobDescription}
                  onChange={(e) => setResume({ ...resume, jobDescription: e.target.value })}
                  placeholder="Paste the full job requirements, responsibilities, and required qualifications here..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-md p-3 text-xs text-gray-900 focus:outline-none focus:border-indigo-500 leading-relaxed font-mono"
                />
              </div>

              <button
                onClick={handleAnalyzeATS}
                disabled={isAnalyzing}
                className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Analyze Match & Suggest Tailored Projects</span>
              </button>
            </div>
          )}

          {/* Section 3: Summary */}
          {activeTab === 'editor' && editorSection === 'summary' && (
            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-sm font-semibold text-gray-900">Professional Summary (ATS Hook)</h2>
              <textarea
                rows={5}
                value={resume.summary}
                onChange={(e) => setResume({ ...resume, summary: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-md p-3 text-xs text-gray-900 focus:outline-none focus:border-indigo-500 leading-relaxed"
              />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">FULL NAME</label>
                  <input
                    type="text"
                    value={resume.fullName}
                    onChange={(e) => setResume({ ...resume, fullName: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-1.5 text-xs text-gray-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">HEADLINE / TITLE</label>
                  <input
                    type="text"
                    value={resume.title}
                    onChange={(e) => setResume({ ...resume, title: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-1.5 text-xs text-gray-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Section 4: Experience */}
          {activeTab === 'editor' && editorSection === 'experience' && (
            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-900">Work Experience</h2>
                <button
                  onClick={() => {
                    const newExp = {
                      id: 'exp-' + Date.now(),
                      role: 'Software Engineer',
                      company: 'New Company',
                      location: 'City, State',
                      startDate: 'Jan 2022',
                      endDate: 'Present',
                      bulletPoints: ['Developed [Feature] using [Tech], achieving [Impact].'],
                    };
                    setResume({ ...resume, experience: [newExp, ...resume.experience] });
                  }}
                  className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-xs text-indigo-700 font-medium border border-indigo-200 flex items-center gap-1 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Experience
                </button>
              </div>

              <div className="space-y-4">
                {resume.experience.map((exp, idx) => (
                  <div key={exp.id} className="p-4 rounded-lg bg-gray-50 border border-gray-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => {
                          const updated = [...resume.experience];
                          updated[idx].role = e.target.value;
                          setResume({ ...resume, experience: updated });
                        }}
                        className="bg-transparent text-sm font-semibold text-gray-900 focus:outline-none border-b border-gray-300 w-1/2"
                      />
                      <button
                        onClick={() => {
                          const updated = resume.experience.filter((_, i) => i !== idx);
                          setResume({ ...resume, experience: updated });
                        }}
                        className="text-gray-400 hover:text-rose-600 p-1 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="Company"
                        value={exp.company}
                        onChange={(e) => {
                          const updated = [...resume.experience];
                          updated[idx].company = e.target.value;
                          setResume({ ...resume, experience: updated });
                        }}
                        className="bg-white border border-gray-200 rounded px-2.5 py-1.5 text-xs text-gray-800"
                      />
                      <input
                        type="text"
                        placeholder="Location"
                        value={exp.location}
                        onChange={(e) => {
                          const updated = [...resume.experience];
                          updated[idx].location = e.target.value;
                          setResume({ ...resume, experience: updated });
                        }}
                        className="bg-white border border-gray-200 rounded px-2.5 py-1.5 text-xs text-gray-800"
                      />
                      <input
                        type="text"
                        placeholder="Dates"
                        value={`${exp.startDate} - ${exp.endDate}`}
                        onChange={(e) => {
                          const updated = [...resume.experience];
                          const [s, end] = e.target.value.split('-');
                          updated[idx].startDate = s?.trim() || exp.startDate;
                          updated[idx].endDate = end?.trim() || exp.endDate;
                          setResume({ ...resume, experience: updated });
                        }}
                        className="bg-white border border-gray-200 rounded px-2.5 py-1.5 text-xs text-gray-800"
                      />
                    </div>

                    <div className="space-y-2">
                      {exp.bulletPoints.map((bp, bIdx) => (
                        <textarea
                          key={bIdx}
                          rows={2}
                          value={bp}
                          onChange={(e) => {
                            const updated = [...resume.experience];
                            updated[idx].bulletPoints[bIdx] = e.target.value;
                            setResume({ ...resume, experience: updated });
                          }}
                          className="w-full bg-white border border-gray-200 rounded px-2.5 py-1.5 text-xs text-gray-800 focus:outline-none focus:border-indigo-500"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 5: Skills */}
          {activeTab === 'editor' && editorSection === 'skills' && (
            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-sm font-semibold text-gray-900">Technical Skills (Keywords for ATS Scanners)</h2>
              {Object.entries(resume.skills).map(([category, items]) => (
                <div key={category}>
                  <label className="text-[10px] text-gray-500 font-semibold uppercase">{category}</label>
                  <input
                    type="text"
                    value={Array.isArray(items) ? (items as string[]).join(', ') : String(items || '')}
                    onChange={(e) => {
                      const updatedSkills = {
                        ...resume.skills,
                        [category]: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      };
                      setResume({ ...resume, skills: updatedSkills });
                    }}
                    className="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-1.5 text-xs text-gray-900 focus:outline-none focus:border-indigo-500 mt-1"
                  />
                </div>
              ))}
            </div>
          )}

          {/* ATS Audit Results Panel */}
          {activeTab === 'ats_audit' && (
            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <div>
                  <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    ATS Optimization & Match Breakdown
                  </h2>
                  <p className="text-xs text-gray-500">
                    Evaluation against {resume.targetCompany || 'Big Tech'} JD
                  </p>
                </div>
                {atsResult && (
                  <div className="text-right">
                    <div className="text-2xl font-black text-indigo-600 font-mono">
                      {atsResult.atsScore} / 100
                    </div>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold uppercase">
                      {atsResult.atsScore >= 80 ? 'Strong Match' : atsResult.atsScore >= 65 ? 'Moderate Match' : 'Needs Optimization'}
                    </span>
                  </div>
                )}
              </div>

              {atsResult ? (
                <div className="space-y-4">
                  {/* Summary */}
                  <div className="p-3.5 rounded-lg bg-gray-50 border border-gray-200 text-xs leading-relaxed text-gray-700">
                    <p className="font-semibold text-gray-900 mb-1">Executive Recruiter Assessment:</p>
                    {atsResult.matchSummary}
                  </div>

                  {/* Keyword Match Chips */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900 mb-2">Keyword Density Analysis</h3>
                    <div className="space-y-2.5">
                      <div>
                        <span className="text-[11px] text-emerald-700 font-semibold">Matched Keywords ({atsResult.keywordMatch.matched.length}):</span>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {atsResult.keywordMatch.matched.map((kw, i) => (
                            <span key={i} className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-medium flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" /> {kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      {atsResult.keywordMatch.missing.length > 0 && (
                        <div>
                          <span className="text-[11px] text-rose-700 font-semibold">Missing Critical Keywords from JD:</span>
                          <div className="flex flex-wrap gap-1.5 mt-1">
                            {atsResult.keywordMatch.missing.map((kw, i) => (
                              <span key={i} className="px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-medium flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3 text-rose-600" /> {kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Recommended Projects to Boost ATS Score */}
                  {atsResult.recommendedProjects && atsResult.recommendedProjects.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold text-indigo-700 flex items-center gap-1.5">
                        <Code className="w-3.5 h-3.5" />
                        Recommended Projects Tailored for this JD
                      </h3>
                      {atsResult.recommendedProjects.map((recProj, i) => (
                        <div key={i} className="p-3.5 rounded-lg bg-indigo-50/50 border border-indigo-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-gray-900">{recProj.title}</h4>
                            <button
                              onClick={() => handleApplyRecommendedProject(recProj)}
                              className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-[11px] transition-colors"
                            >
                              + Add to Resume
                            </button>
                          </div>
                          <p className="text-[11px] text-gray-700">{recProj.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {recProj.techStack?.map((t: string, idx: number) => (
                              <span key={idx} className="text-[10px] px-1.5 py-0.5 rounded bg-white border border-gray-200 text-gray-700 font-mono font-medium">
                                {t}
                              </span>
                            ))}
                          </div>
                          <p className="text-[11px] text-indigo-700 font-medium">Why this passes ATS: {recProj.whyItMatters}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Actionable Improvements */}
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900 mb-1.5">Actionable ATS Formatting Rules</h3>
                    <ul className="space-y-1 text-xs text-gray-700 list-disc list-inside">
                      {atsResult.actionableImprovements.map((imp, idx) => (
                        <li key={idx} className="leading-snug">{imp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <RefreshCw className="w-8 h-8 text-gray-400 mx-auto mb-2 animate-spin" />
                  <p className="text-xs text-gray-500">Analyzing resume against job description...</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Side: Live Document Preview (ATS Machine Compliant Clean Sheet) */}
        <div className={`${activeTab === 'preview' ? 'lg:col-span-8' : 'lg:col-span-6'}`}>
          <div className="p-3.5 rounded-t-xl bg-gray-50 border-t border-x border-gray-200 flex items-center justify-between text-xs text-gray-600">
            <span className="font-mono text-[11px] font-semibold text-gray-700">DOCUMENT PREVIEW (8.5" × 11" ATS FORMAT)</span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-700 text-[11px] font-medium">Single Column • Parser Safe</span>
            </div>
          </div>

          {/* Printable White Canvas Container */}
          <div className="bg-white text-black p-6 sm:p-8 rounded-b-xl shadow-xs overflow-y-auto max-h-[850px] font-sans text-xs leading-normal border-x border-b border-gray-200">
            {/* Header / Contact Info */}
            <div className="text-center border-b pb-3 mb-3 border-gray-300">
              <h1 className="text-xl font-bold tracking-tight text-gray-900 uppercase">
                {resume.fullName || 'Charles Modi'}
              </h1>
              <p className="text-xs font-semibold text-gray-700 mt-0.5">
                {resume.title}
              </p>
              <div className="flex items-center justify-center flex-wrap gap-2 text-[11px] text-gray-600 mt-1">
                <span>{resume.email}</span>
                <span>•</span>
                <span>{resume.phone}</span>
                <span>•</span>
                <span>{resume.location}</span>
              </div>
              <div className="flex items-center justify-center flex-wrap gap-3 text-[10px] text-indigo-700 mt-1 font-medium">
                <span>{resume.linkedin}</span>
                <span>•</span>
                <span>{resume.github}</span>
                <span>•</span>
                <span>{resume.portfolio}</span>
              </div>
            </div>

            {/* Summary */}
            {resume.summary && (
              <div className="mb-3">
                <h2 className="text-xs font-bold uppercase text-gray-900 border-b border-gray-400 pb-0.5 mb-1 tracking-wider">
                  Professional Summary
                </h2>
                <p className="text-[11px] text-gray-800 leading-relaxed text-justify">
                  {resume.summary}
                </p>
              </div>
            )}

            {/* Technical Skills */}
            <div className="mb-3">
              <h2 className="text-xs font-bold uppercase text-gray-900 border-b border-gray-400 pb-0.5 mb-1 tracking-wider">
                Technical Skills & Architecture
              </h2>
              <div className="space-y-0.5 text-[11px] text-gray-800">
                <p><strong className="text-gray-900">Languages:</strong> {resume.skills.languages.join(', ')}</p>
                <p><strong className="text-gray-900">Frontend:</strong> {resume.skills.frontend.join(', ')}</p>
                <p><strong className="text-gray-900">Backend & Microservices:</strong> {resume.skills.backend.join(', ')}</p>
                <p><strong className="text-gray-900">Databases & Caching:</strong> {resume.skills.database.join(', ')}</p>
                <p><strong className="text-gray-900">Cloud & DevOps:</strong> {resume.skills.cloudDevOps.join(', ')}</p>
                <p><strong className="text-gray-900">Systems & Architecture:</strong> {resume.skills.architecture.join(', ')}</p>
              </div>
            </div>

            {/* Role-Specific Featured Projects (Explicitly Highlighted!) */}
            {resume.projects.length > 0 && (
              <div className="mb-3">
                <h2 className="text-xs font-bold uppercase text-gray-900 border-b border-gray-400 pb-0.5 mb-1 tracking-wider flex items-center justify-between">
                  <span>Role-Specific Engineering Projects</span>
                  <span className="text-[9px] font-normal normal-case text-gray-500">Tailored to {resume.targetRole}</span>
                </h2>
                <div className="space-y-2 mt-1">
                  {resume.projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex items-baseline justify-between">
                        <h3 className="text-xs font-bold text-gray-900">
                          {proj.title} <span className="font-normal text-[10px] text-gray-600">| {proj.role}</span>
                        </h3>
                        <span className="text-[10px] font-mono text-gray-500 font-semibold">{proj.metrics}</span>
                      </div>
                      <p className="text-[10px] text-gray-600 italic">
                        Technologies: {proj.techStack.join(', ')}
                      </p>
                      <ul className="list-disc list-outside ml-4 mt-0.5 space-y-0.5 text-[10.5px] text-gray-800">
                        {proj.bulletPoints.map((bp, bIdx) => (
                          <li key={bIdx} className="leading-snug">{bp}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Work Experience */}
            {resume.experience.length > 0 && (
              <div className="mb-3">
                <h2 className="text-xs font-bold uppercase text-gray-900 border-b border-gray-400 pb-0.5 mb-1 tracking-wider">
                  Professional Experience
                </h2>
                <div className="space-y-2 mt-1">
                  {resume.experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex items-baseline justify-between">
                        <h3 className="text-xs font-bold text-gray-900">{exp.role}</h3>
                        <span className="text-[10px] text-gray-600">{exp.startDate} – {exp.endDate}</span>
                      </div>
                      <div className="flex items-baseline justify-between text-[10px] text-gray-700 font-medium">
                        <span>{exp.company}</span>
                        <span>{exp.location}</span>
                      </div>
                      <ul className="list-disc list-outside ml-4 mt-0.5 space-y-0.5 text-[10.5px] text-gray-800">
                        {exp.bulletPoints.map((bp, bIdx) => (
                          <li key={bIdx} className="leading-snug">{bp}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {resume.education.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase text-gray-900 border-b border-gray-400 pb-0.5 mb-1 tracking-wider">
                  Education & Honors
                </h2>
                <div className="space-y-1 mt-1">
                  {resume.education.map((ed, idx) => (
                    <div key={idx} className="flex items-baseline justify-between text-[11px]">
                      <div>
                        <strong className="text-gray-900">{ed.degree}</strong> – <span className="text-gray-700">{ed.institution}</span>
                        <p className="text-[10px] text-gray-600">{ed.details}</p>
                      </div>
                      <span className="text-[10px] text-gray-600 shrink-0 font-medium">{ed.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
