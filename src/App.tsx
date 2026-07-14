import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { surveyData } from './data/survey';
import { SurveyResponses } from './types';
import StarryBackground from './components/StarryBackground';
import SurveyQuestion from './components/SurveyQuestion';
import { saveSubmission, saveMultipleSubmissions, getSubmissions } from './lib/db';
import { generateDummyResponse } from './lib/dummyGenerator';
import AdminDashboard from './components/AdminDashboard';

function DummyDataGenerator() {
  const [isOpen, setIsOpen] = useState(false);
  const [count, setCount] = useState(10);
  const [message, setMessage] = useState('');

  const handleGenerate = () => {
    const dummies = Array.from({ length: count }, () => generateDummyResponse());
    saveMultipleSubmissions(dummies);
    setMessage(`성공적으로 ${count}개의 더미 데이터가 저장되었습니다. (총 ${getSubmissions().length}개)`);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mb-4 p-4 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl flex flex-col gap-3 w-72"
          >
            <h3 className="text-white font-bold">더미 데이터 생성</h3>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                value={count} 
                onChange={e => setCount(Math.max(1, parseInt(e.target.value) || 1))}
                className="bg-slate-800 text-white border border-slate-700 px-3 py-1.5 rounded-lg w-20 outline-none focus:border-fuchsia-500"
                min="1"
              />
              <span className="text-slate-400">개</span>
            </div>
            <button 
              onClick={handleGenerate}
              className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white py-2 rounded-lg transition-colors font-medium"
            >
              생성 및 DB 저장
            </button>
            {message && <p className="text-sm text-green-400 leading-tight">{message}</p>}
          </motion.div>
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
        title="테스트 도구"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><line x1="12" y1="22" x2="12" y2="12"></line></svg>
      </button>
    </div>
  );
}

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState<SurveyResponses>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [adminMode, setAdminMode] = useState(false);
  const [adminTriggerTime, setAdminTriggerTime] = useState<number>(0);

  useEffect(() => {
    if (!adminTriggerTime) return;

    const now = Date.now();
    if (now - adminTriggerTime > 5000) {
      setAdminTriggerTime(0);
      return;
    }

    let keys = '';
    const handleKeyDown = (e: KeyboardEvent) => {
      keys += e.key;
      if (keys.endsWith('1234')) {
        setAdminMode(true);
        setAdminTriggerTime(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    const timeout = setTimeout(() => {
      setAdminTriggerTime(0);
      window.removeEventListener('keydown', handleKeyDown);
    }, 5000);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timeout);
    };
  }, [adminTriggerTime]);

  const handleAdminTrigger = () => {
    setAdminTriggerTime(Date.now());
  };

  const currentCategory = surveyData[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === surveyData.length - 1;

  const handleResponseChange = (id: string, value: string | number) => {
    setResponses((prev) => ({ ...prev, [id]: value }));
  };

  const handleNext = () => {
    if (!isLastStep) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentStep((p) => p + 1);
    } else {
      saveSubmission(responses);
      setIsSubmitted(true);
    }
  };

  const handlePrev = () => {
    if (!isFirstStep) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentStep((p) => p - 1);
    }
  };

  if (adminMode) {
    return <AdminDashboard onExit={() => setAdminMode(false)} />;
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen text-slate-200 font-sans flex items-center justify-center p-6 relative">
        <StarryBackground />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-10 text-center shadow-2xl"
        >
          <div className="w-20 h-20 bg-gradient-to-tr from-fuchsia-500 to-cyan-400 rounded-full mx-auto flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(232,121,249,0.5)]">
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4 font-serif text-white tracking-tight">Thank You!</h2>
          <p className="text-slate-400 leading-relaxed">
            설문에 참여해 주셔서 감사합니다.<br />
            더욱 마법 같은 공연으로 보답하겠습니다.
          </p>
        </motion.div>
        <DummyDataGenerator />
      </div>
    );
  }

  return (
    <div className="min-h-screen text-slate-200 font-sans selection:bg-fuchsia-500/30">
      <StarryBackground />
      
      {/* Header */}
      <header className="sticky top-0 z-10 bg-slate-950/60 backdrop-blur-md border-b border-slate-800/50 pt-12 pb-6 px-6">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <h1 
            className="text-3xl md:text-4xl font-serif font-bold text-center text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)] mb-2 cursor-pointer select-none"
            onClick={handleAdminTrigger}
          >
            <span className="text-pink-400 bg-[#9bbb1a]">Disney</span> In Concert
          </h1>
          <p className="text-fuchsia-300 font-medium tracking-widest text-sm uppercase mb-6">
            Beyond The Magic
          </p>
          
          {/* Progress Bar */}
          <div className="w-full max-w-md flex gap-2">
            {surveyData.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                  idx <= currentStep ? 'bg-gradient-to-r from-fuchsia-500 to-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]' : 'bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-6 py-12 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 md:p-10 shadow-2xl">
              <h2 className="text-2xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 border-b border-slate-700/50 pb-4">
                {currentCategory.category}
              </h2>
              
              <div className="space-y-10">
                {currentCategory.questions.map((q) => (
                  <SurveyQuestion
                    key={q.id}
                    question={q}
                    responses={responses}
                    onChange={handleResponseChange}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-10">
          <button
            onClick={handlePrev}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              isFirstStep 
                ? 'opacity-0 pointer-events-none' 
                : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
          >
            이전
          </button>
          
          <button
            onClick={handleNext}
            className="px-8 py-3 bg-gradient-to-r from-fuchsia-600 to-fuchsia-500 hover:from-fuchsia-500 hover:to-fuchsia-400 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(192,38,211,0.4)] hover:shadow-[0_0_30px_rgba(192,38,211,0.6)] transition-all transform hover:-translate-y-0.5"
          >
            {isLastStep ? '제출하기' : '다음'}
          </button>
        </div>
      </main>

      <DummyDataGenerator />
    </div>
  );
}
