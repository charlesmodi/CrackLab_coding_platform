import React from 'react';
import { User, Mail, Phone, MapPin, Linkedin, Github, Globe, Award, Briefcase, Code, CheckCircle2, ArrowRight } from 'lucide-react';
import { DEFAULT_RESUME } from '../data/resumeTemplates';

interface CharlesProfileViewProps {
  onNavigateTab: (tab: string) => void;
}

export const CharlesProfileView: React.FC<CharlesProfileViewProps> = ({ onNavigateTab }) => {
  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-6 py-6 text-gray-900 space-y-6">
      {/* Top Banner Card */}
      <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-xl font-bold text-indigo-700 font-mono shrink-0 shadow-xs">
              CM
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{DEFAULT_RESUME.fullName}</h1>
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Target: Google / Meta L5
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">{DEFAULT_RESUME.title}</p>
              <div className="flex items-center flex-wrap gap-4 text-xs text-gray-500 mt-2">
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-indigo-600" /> {DEFAULT_RESUME.email}</span>
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-indigo-600" /> {DEFAULT_RESUME.phone}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-indigo-600" /> {DEFAULT_RESUME.location}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigateTab('resume')}
              className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>View ATS Match Resume</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Skills Matrix & Featured Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 4 cols: Skills Matrix & Contact links */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-3.5">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5 text-indigo-600" /> Technical Skills Matrix
            </h3>
            {Object.entries(DEFAULT_RESUME.skills).map(([cat, skills]) => (
              <div key={cat} className="space-y-1.5 text-xs">
                <span className="text-[10px] uppercase font-mono font-medium text-gray-500">{cat}</span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((s, idx) => (
                    <span key={idx} className="text-[11px] px-2.5 py-0.5 rounded-md bg-gray-50 border border-gray-200 text-gray-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Social & Portfolio links */}
          <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-3 text-xs">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Profiles & Links</h3>
            <div className="space-y-2 font-mono">
              <a href={DEFAULT_RESUME.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 hover:bg-indigo-50 border border-gray-200 hover:border-indigo-200 text-indigo-700 transition-colors">
                <Linkedin className="w-4 h-4 text-indigo-600" /> LinkedIn: {DEFAULT_RESUME.linkedin}
              </a>
              <a href={DEFAULT_RESUME.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 transition-colors">
                <Github className="w-4 h-4 text-gray-700" /> GitHub: {DEFAULT_RESUME.github}
              </a>
              <a href={DEFAULT_RESUME.portfolio} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-200 text-emerald-700 transition-colors">
                <Globe className="w-4 h-4 text-emerald-600" /> Portfolio: {DEFAULT_RESUME.portfolio}
              </a>
            </div>
          </div>
        </div>

        {/* Right 8 cols: Featured Projects & Experience */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-600" />
              <span>Featured Flagship Projects</span>
            </h2>

            <div className="space-y-4">
              {DEFAULT_RESUME.projects.map((proj) => (
                <div key={proj.id} className="p-4.5 rounded-xl bg-gray-50/70 border border-gray-200 space-y-2.5">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-sm font-bold text-gray-900">{proj.title}</h3>
                    <span className="text-xs font-mono text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">{proj.metrics}</span>
                  </div>
                  <p className="text-xs text-gray-600">{proj.description}</p>
                  <div className="flex flex-wrap gap-1.5 my-2">
                    {proj.techStack.map((t, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-700 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-gray-700">
                    {proj.bulletPoints.map((bp, bIdx) => (
                      <li key={bIdx}>{bp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
