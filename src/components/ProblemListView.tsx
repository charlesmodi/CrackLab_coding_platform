import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Shuffle, 
  CheckCircle2, 
  Circle, 
  Flame, 
  ChevronRight, 
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
  TrendingUp,
  Building2,
  Calendar,
  Play,
  Layers,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { Problem } from '../types';
import { getAll1000Problems, ALL_DOMAINS, DOMAIN_TOPICS_MAP } from '../data/questions';

interface ProblemListViewProps {
  onSelectProblem: (problem: Problem) => void;
  solvedProblemIds: number[];
}

export const ProblemListView: React.FC<ProblemListViewProps> = ({
  onSelectProblem,
  solvedProblemIds,
}) => {
  const allProblems = useMemo(() => getAll1000Problems(), []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('All Domains');
  const [selectedTopic, setSelectedTopic] = useState<string>('All Topics');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedCompany, setSelectedCompany] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Todo' | 'Solved'>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(50);

  const domains = useMemo(() => ['All Domains', ...ALL_DOMAINS], []);

  const currentTopics = useMemo(() => {
    if (selectedDomain === 'All Domains') {
      return ['All Topics'];
    }
    return ['All Topics', ...(DOMAIN_TOPICS_MAP[selectedDomain] || [])];
  }, [selectedDomain]);

  const companies = ['All', 'Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Uber', 'Bloomberg'];

  // Filter problems based on user criteria
  const filteredProblems = useMemo(() => {
    return allProblems.filter((p) => {
      // Search title & description & topics
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(q) || String(p.id).includes(q) || p.slug.includes(q);
        const matchTopic = p.topics.some((t) => t.toLowerCase().includes(q));
        const matchCompany = p.companies.some((c) => c.toLowerCase().includes(q));
        if (!matchTitle && !matchTopic && !matchCompany) return false;
      }

      // Domain / Category
      if (selectedDomain !== 'All Domains' && p.category !== selectedDomain) {
        return false;
      }

      // Topic
      if (selectedTopic !== 'All Topics' && !p.topics.includes(selectedTopic)) {
        return false;
      }

      // Difficulty
      if (selectedDifficulty !== 'All' && p.difficulty !== selectedDifficulty) {
        return false;
      }

      // Company
      if (selectedCompany !== 'All' && !p.companies.includes(selectedCompany)) {
        return false;
      }

      // Solved Status
      const isSolved = solvedProblemIds.includes(p.id) || p.isSolved;
      if (statusFilter === 'Solved' && !isSolved) return false;
      if (statusFilter === 'Todo' && isSolved) return false;

      return true;
    });
  }, [allProblems, searchQuery, selectedDomain, selectedTopic, selectedDifficulty, selectedCompany, statusFilter, solvedProblemIds]);

  // Reset to page 1 on filter changes
  const handleDomainChange = (domain: string) => {
    setSelectedDomain(domain);
    setSelectedTopic('All Topics');
    setCurrentPage(1);
  };

  const handleTopicChange = (topic: string) => {
    setSelectedTopic(topic);
    setCurrentPage(1);
  };

  const handlePickRandom = () => {
    if (filteredProblems.length > 0) {
      const randomP = filteredProblems[Math.floor(Math.random() * filteredProblems.length)];
      onSelectProblem(randomP);
    } else if (allProblems.length > 0) {
      const randomP = allProblems[Math.floor(Math.random() * allProblems.length)];
      onSelectProblem(randomP);
    }
  };

  // Pagination slicing
  const totalPages = Math.max(1, Math.ceil(filteredProblems.length / pageSize));
  const paginatedProblems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredProblems.slice(start, start + pageSize);
  }, [filteredProblems, currentPage, pageSize]);

  // Stats calculation
  const totalCount = allProblems.length;
  const solvedCount = allProblems.filter((p) => solvedProblemIds.includes(p.id) || p.isSolved).length;
  const easyCount = allProblems.filter((p) => p.difficulty === 'Easy').length;
  const easySolved = allProblems.filter((p) => p.difficulty === 'Easy' && (solvedProblemIds.includes(p.id) || p.isSolved)).length;
  const medCount = allProblems.filter((p) => p.difficulty === 'Medium').length;
  const medSolved = allProblems.filter((p) => p.difficulty === 'Medium' && (solvedProblemIds.includes(p.id) || p.isSolved)).length;
  const hardCount = allProblems.filter((p) => p.difficulty === 'Hard').length;
  const hardSolved = allProblems.filter((p) => p.difficulty === 'Hard' && (solvedProblemIds.includes(p.id) || p.isSolved)).length;

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-6 py-5 text-gray-900">
      {/* Top Header Banner: 1000 Question Master Bank */}
      <div className="mb-5 p-4 rounded-xl bg-gradient-to-r from-indigo-50 via-white to-gray-50 border border-indigo-100 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-gray-900">1000 Topic-Wise Technical Interview Bank</h1>
              <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold">1,000 Questions</span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Curated taxonomy spanning DSA, JavaScript, React, Node.js, SQL, System Design, LLD, CS Fundamentals & Behavioral.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-xs text-gray-500 block">Total Solved</span>
            <span className="text-sm font-mono font-bold text-indigo-600">{solvedCount} / {totalCount}</span>
          </div>
          <button
            onClick={handlePickRandom}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Random Problem</span>
          </button>
        </div>
      </div>

      {/* Domain Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-3 border-b border-gray-200">
        {domains.map((dom) => (
          <button
            key={dom}
            onClick={() => handleDomainChange(dom)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
              selectedDomain === dom
                ? 'bg-indigo-600 text-white shadow-xs font-semibold'
                : 'bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {dom}
          </button>
        ))}
      </div>

      {/* Topic Sub-pills (if domain selected) */}
      {selectedDomain !== 'All Domains' && currentTopics.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5 mb-4">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mr-1">Topics:</span>
          {currentTopics.map((top) => (
            <button
              key={top}
              onClick={() => handleTopicChange(top)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedTopic === top
                  ? 'bg-indigo-100 text-indigo-800 border border-indigo-300 font-semibold'
                  : 'bg-gray-50 text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {top}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8-9 cols: Search, Filter bar & Problem Table */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-4">
          {/* Controls row */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-gray-200 shadow-xs">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search across 1000 questions (title, topic, code like Q0105)..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
              />
            </div>

            {/* Dropdown Filters */}
            <div className="flex items-center flex-wrap gap-2 text-xs">
              {/* Domain / Track Dropdown */}
              <select
                value={selectedDomain}
                onChange={(e) => handleDomainChange(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 text-gray-700 font-medium focus:outline-none focus:border-indigo-500"
              >
                {domains.map((d) => (
                  <option key={d} value={d}>
                    {d === 'All Domains' ? 'Track: All Tracks' : `Track: ${d}`}
                  </option>
                ))}
              </select>

              {/* Difficulty Dropdown */}
              <select
                value={selectedDifficulty}
                onChange={(e) => {
                  setSelectedDifficulty(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 text-gray-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="All">Difficulty: All</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
                <option value="Core">Core</option>
              </select>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as any);
                  setCurrentPage(1);
                }}
                className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 text-gray-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="All">Status: All</option>
                <option value="Todo">Todo</option>
                <option value="Solved">Solved</option>
              </select>

              {/* Company Filter */}
              <select
                value={selectedCompany}
                onChange={(e) => {
                  setSelectedCompany(e.target.value);
                  setCurrentPage(1);
                }}
                className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 text-gray-700 focus:outline-none focus:border-indigo-500"
              >
                {companies.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'Company: All' : `${c}`}
                  </option>
                ))}
              </select>

              {/* Page Size */}
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 text-gray-700 focus:outline-none focus:border-indigo-500 font-mono text-[11px]"
              >
                <option value={25}>25 / page</option>
                <option value={50}>50 / page</option>
                <option value={100}>100 / page</option>
              </select>
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between text-xs text-gray-500 px-1">
            <span>
              Showing <span className="font-semibold text-gray-900">{filteredProblems.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}</span> to <span className="font-semibold text-gray-900">{Math.min(currentPage * pageSize, filteredProblems.length)}</span> of <span className="font-semibold text-indigo-600 font-mono">{filteredProblems.length}</span> questions
            </span>
            <span>Page {currentPage} of {totalPages}</span>
          </div>

          {/* Problems Table */}
          <div className="rounded-xl bg-white border border-gray-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 bg-gray-50/80 font-medium">
                    <th className="py-3 px-3 w-12 text-center">Status</th>
                    <th className="py-3 px-3 w-16 text-center">Code</th>
                    <th className="py-3 px-4">Title</th>
                    <th className="py-3 px-3">Domain / Topic</th>
                    <th className="py-3 px-3 w-24">Difficulty</th>
                    <th className="py-3 px-3 w-28 font-mono">Acceptance</th>
                    <th className="py-3 px-3 w-24 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginatedProblems.map((problem) => {
                    const isSolved = solvedProblemIds.includes(problem.id) || problem.isSolved;
                    const codeStr = `Q${String(problem.id).padStart(4, '0')}`;
                    return (
                      <tr
                        key={problem.id}
                        onClick={() => onSelectProblem(problem)}
                        className="hover:bg-indigo-50/40 transition-colors cursor-pointer group"
                      >
                        {/* Status Checkbox */}
                        <td className="py-3 px-3 text-center">
                          {isSolved ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto fill-emerald-100" />
                          ) : (
                            <Circle className="w-4 h-4 text-gray-300 mx-auto group-hover:text-gray-400" />
                          )}
                        </td>

                        {/* Question Code */}
                        <td className="py-3 px-3 text-center">
                          <span className="font-mono text-[11px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded font-semibold">
                            {codeStr}
                          </span>
                        </td>

                        {/* Title & Topic Tags */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                              {problem.title}
                            </span>
                            {problem.frequency && problem.frequency > 90 && (
                              <span className="flex items-center gap-0.5 text-[10px] text-amber-600 font-mono" title="High frequency interview question">
                                <Flame className="w-3 h-3 fill-amber-500 text-amber-500" />
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                            {problem.topics.slice(0, 3).map((topic, tIdx) => (
                              <span
                                key={tIdx}
                                className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 font-medium"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        </td>

                        {/* Domain / Topic */}
                        <td className="py-3 px-3 text-gray-600">
                          <span className="text-[11px] text-gray-800 font-medium block">{problem.category}</span>
                          <span className="text-[10px] text-gray-400">{problem.topics[0]}</span>
                        </td>

                        {/* Difficulty */}
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap ${
                              problem.difficulty === 'Easy'
                                ? 'text-emerald-700 bg-emerald-50 border border-emerald-200'
                                : problem.difficulty === 'Medium'
                                ? 'text-amber-800 bg-amber-50 border border-amber-200'
                                : problem.difficulty === 'Hard'
                                ? 'text-rose-700 bg-rose-50 border border-rose-200'
                                : 'text-purple-700 bg-purple-50 border border-purple-200'
                            }`}
                          >
                            {problem.difficulty}
                          </span>
                        </td>

                        {/* Acceptance */}
                        <td className="py-3 px-3 text-gray-600 font-mono text-[11px]">
                          {problem.acceptanceRate}
                        </td>

                        {/* Action Solve Button */}
                        <td className="py-3 px-3 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectProblem(problem);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-50 group-hover:bg-indigo-600 text-indigo-600 group-hover:text-white text-xs font-semibold transition-all shadow-2xs cursor-pointer"
                          >
                            <Play className="w-3 h-3" />
                            <span>Solve</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredProblems.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-gray-500">
                        No problems found matching your search or filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50/50">
                <div className="text-xs text-gray-500">
                  Page <span className="font-semibold text-gray-900">{currentPage}</span> of <span className="font-semibold text-gray-900">{totalPages}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    className="p-1.5 rounded-md border border-gray-200 bg-white text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    title="First page"
                  >
                    <ChevronsLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-1.5 rounded-md border border-gray-200 bg-white text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    title="Previous page"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>

                  {/* Page numbers */}
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum = currentPage - 2 + i;
                    if (currentPage < 3) pageNum = 1 + i;
                    if (currentPage > totalPages - 2) pageNum = totalPages - 4 + i;
                    if (pageNum < 1 || pageNum > totalPages) return null;

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-7 h-7 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          currentPage === pageNum
                            ? 'bg-indigo-600 text-white'
                            : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-1.5 rounded-md border border-gray-200 bg-white text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    title="Next page"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                    className="p-1.5 rounded-md border border-gray-200 bg-white text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    title="Last page"
                  >
                    <ChevronsRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right 3-4 cols: Sidebar stats, Daily challenge, Company packs */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-4">
          {/* Daily Problem Card */}
          <div className="p-5 rounded-xl bg-white border border-gray-200 relative overflow-hidden shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Problem of the Day
              </span>
              <span className="text-[10px] text-gray-400">Day 12 / 30</span>
            </div>
            <h3 className="text-sm font-bold text-gray-900 mb-1">
              Q0707. Consistent Hashing
            </h3>
            <p className="text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed">
              Design a distributed hash ring with virtual nodes and rebalancing for high-scale caching.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                Medium • System Design
              </span>
              <button
                onClick={() => {
                  const p = allProblems.find((item) => item.id === 707) || allProblems[0];
                  onSelectProblem(p);
                }}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1 transition-colors shadow-xs cursor-pointer"
              >
                <span>Solve Now</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Session Progress Card */}
          <div className="p-5 rounded-xl bg-white border border-gray-200 space-y-3.5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-gray-900 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
                <span>1000 Question Master Progress</span>
              </h3>
              <span className="text-xs font-mono text-indigo-600 font-bold">
                {solvedCount} / {totalCount}
              </span>
            </div>

            {/* Main Progress Bar */}
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 transition-all duration-500"
                style={{ width: `${(solvedCount / Math.max(1, totalCount)) * 100}%` }}
              />
            </div>

            {/* Breakdown */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 text-center">
              <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                <div className="text-[10px] text-emerald-700 font-semibold">Easy</div>
                <div className="text-xs font-bold text-gray-900 font-mono mt-0.5">
                  {easySolved} / {easyCount}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                <div className="text-[10px] text-amber-800 font-semibold">Medium</div>
                <div className="text-xs font-bold text-gray-900 font-mono mt-0.5">
                  {medSolved} / {medCount}
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                <div className="text-[10px] text-rose-700 font-semibold">Hard</div>
                <div className="text-xs font-bold text-gray-900 font-mono mt-0.5">
                  {hardSolved} / {hardCount}
                </div>
              </div>
            </div>
          </div>

          {/* Domain Category Breakdown */}
          <div className="p-5 rounded-xl bg-white border border-gray-200 space-y-3 shadow-xs">
            <h3 className="text-xs font-semibold text-gray-900 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>Question Bank Taxonomy</span>
            </h3>
            <div className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
              {ALL_DOMAINS.map((domain, idx) => {
                const count = allProblems.filter(p => p.category === domain).length;
                return (
                  <button
                    key={idx}
                    onClick={() => handleDomainChange(domain)}
                    className="w-full flex items-center justify-between p-2 rounded-lg bg-gray-50 hover:bg-indigo-50/50 border border-gray-200 text-xs transition-colors cursor-pointer text-left"
                  >
                    <span className="font-medium text-gray-800 truncate pr-2">{domain}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-indigo-700 border border-indigo-100 font-mono font-semibold">
                      {count} Qs
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Top Companies Question Packs */}
          <div className="p-5 rounded-xl bg-white border border-gray-200 space-y-3 shadow-xs">
            <h3 className="text-xs font-semibold text-gray-900 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>Target Company Packs</span>
            </h3>
            <div className="space-y-1.5">
              {[
                { name: 'Google High Frequency', count: 180 },
                { name: 'Meta Top Questions', count: 210 },
                { name: 'Amazon Blind 75 / Top 150', count: 240 },
                { name: 'Uber & Netflix Distributed', count: 130 },
              ].map((pack, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const comp = pack.name.split(' ')[0];
                    setSelectedCompany(comp);
                    setCurrentPage(1);
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs transition-colors cursor-pointer"
                >
                  <span className="font-medium text-gray-800">{pack.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-gray-600 border border-gray-200 font-mono">
                    {pack.count} Qs
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
