
import React, { useState, useCallback } from 'react';
import { Search, BookOpen, Video, FileText, ChevronRight, Loader2, RefreshCcw } from 'lucide-react';
import { AppState, StudyPlan } from './types';
import { generateMedicalStudyPlan } from './services/geminiService';
import NoteCard from './components/NoteCard';

const SUGGESTIONS = ["Action Potential", "Cardiac Cycle", "Renin Angiotensin System", "Krebs Cycle", "Meningitis Pathophysiology"];

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [status, setStatus] = useState<AppState>(AppState.IDLE);
  const [studyPlan, setStudyPlan] = useState<StudyPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (searchTopic?: string) => {
    const activeTopic = searchTopic || topic;
    if (!activeTopic.trim()) return;

    setStatus(AppState.LOADING);
    setError(null);

    try {
      const data = await generateMedicalStudyPlan(activeTopic);
      setStudyPlan(data);
      setStatus(AppState.SUCCESS);
    } catch (err) {
      setError('Failed to generate study materials. Please try again.');
      setStatus(AppState.ERROR);
    }
  }, [topic]);

  const handleSuggestionClick = (suggestion: string) => {
    setTopic(suggestion);
    handleSearch(suggestion);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <BookOpen size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">MedNotes<span className="text-blue-600">AI</span></h1>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-blue-600 transition-colors">Physiology</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Biochemistry</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Pathology</a>
            <a href="#" className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full hover:bg-blue-100 transition-colors">Free Library</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Search Section */}
        <section className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            MBBS Topics, <span className="text-blue-600">Automated.</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
            Get professional medical explanations, curated high-yield videos, and structured handwritten-style notes for any topic instantly.
          </p>

          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-32 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="Enter a medical topic (e.g. Action Potential)..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              disabled={status === AppState.LOADING}
            />
            <button
              onClick={() => handleSearch()}
              disabled={status === AppState.LOADING}
              className="absolute right-2 top-2 bottom-2 bg-blue-600 text-white px-6 rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {status === AppState.LOADING ? <Loader2 className="animate-spin" size={18} /> : 'Generate'}
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-6">
            <span className="text-sm text-slate-500 mr-2 py-1">Try:</span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => handleSuggestionClick(s)}
                className="text-xs font-medium px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded-full text-slate-600 transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </section>

        {/* Results Section */}
        {status === AppState.LOADING && (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-slate-500 font-medium animate-pulse">Consulting the medical database...</p>
          </div>
        )}

        {status === AppState.ERROR && (
          <div className="max-w-md mx-auto bg-red-50 border border-red-200 p-6 rounded-2xl text-center">
            <p className="text-red-600 font-medium mb-4">{error}</p>
            <button
              onClick={() => handleSearch()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <RefreshCcw size={18} /> Retry
            </button>
          </div>
        )}

        {status === AppState.SUCCESS && studyPlan && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Resources Grid */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-100 text-red-600 flex items-center justify-center rounded-xl">
                  <Video size={20} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Curated Video Resources</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {studyPlan.resources.map((res, i) => (
                  <a
                    key={i}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded uppercase tracking-wider">{res.source}</span>
                      <ChevronRight className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" size={20} />
                    </div>
                    <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">{res.title}</h4>
                  </a>
                ))}
              </div>
            </div>

            {/* Explanation Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1 space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-indigo-100 text-indigo-600 flex items-center justify-center rounded-xl">
                    <FileText size={20} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Topic Overview</h3>
                </div>
                <div className="prose prose-slate bg-white p-6 rounded-2xl border border-slate-200 shadow-sm leading-relaxed text-slate-700">
                  {studyPlan.explanation.split('\n').map((para, i) => (
                    <p key={i} className="mb-4">{para}</p>
                  ))}
                </div>
              </div>

              {/* Notes Section */}
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 text-amber-600 flex items-center justify-center rounded-xl">
                      <BookOpen size={20} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">Revise & Remember</h3>
                  </div>
                  <button 
                    onClick={() => window.print()}
                    className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-1"
                  >
                    Save as PDF
                  </button>
                </div>
                <NoteCard sections={studyPlan.handwrittenNotes} />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 py-10 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} MedNotes AI. Empowering MBBS students with AI-driven learning.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
