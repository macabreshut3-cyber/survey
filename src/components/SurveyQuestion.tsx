import { Question, SurveyResponses } from '../types';
import Rating from './Rating';
import { motion, AnimatePresence } from 'motion/react';

interface SurveyQuestionProps {
  question: Question;
  responses: SurveyResponses;
  onChange: (id: string, value: string | number) => void;
}

export default function SurveyQuestion({ question, responses, onChange }: SurveyQuestionProps) {
  const value = responses[question.id];
  const showDrillDown =
    question.type === 'rating' &&
    question.drillDown &&
    typeof value === 'number' &&
    question.drillDown.condition(value);

  return (
    <div className="mb-8">
      <label className="block text-lg font-medium text-slate-200 mb-4 leading-relaxed">
        <span className="text-fuchsia-400 font-bold mr-2">{question.id}.</span>
        {question.text}
      </label>

      {question.type === 'rating' && (
        <div className="mb-2">
          <Rating
            value={(value as number) || 0}
            onChange={(val) => onChange(question.id, val)}
          />
          <div className="flex justify-between w-40 mt-1 text-xs text-slate-400">
            <span>매우 불만족</span>
            <span>매우 만족</span>
          </div>
        </div>
      )}

      {question.type === 'textarea' && (
        <textarea
          value={(value as string) || ''}
          onChange={(e) => onChange(question.id, e.target.value)}
          className="w-full h-32 bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent transition-all resize-none backdrop-blur-sm"
          placeholder="자유롭게 작성해 주세요."
        />
      )}

      <AnimatePresence>
        {showDrillDown && question.drillDown && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <div className="p-5 bg-slate-800/60 border border-slate-700/50 rounded-xl backdrop-blur-md">
              <p className="text-slate-300 font-medium mb-3">
                <span className="text-cyan-400 mr-2">{question.drillDown.id}.</span>
                {question.drillDown.text}
              </p>
              <div className="flex flex-col gap-3">
                {question.drillDown.options.map((option, idx) => (
                  <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input
                        type="radio"
                        name={question.drillDown!.id}
                        value={option}
                        checked={responses[question.drillDown!.id] === option}
                        onChange={() => onChange(question.drillDown!.id, option)}
                        className="peer sr-only"
                      />
                      <div className="w-5 h-5 rounded-full border-2 border-slate-500 peer-checked:border-cyan-400 transition-colors" />
                      <div className="absolute w-2.5 h-2.5 rounded-full bg-cyan-400 scale-0 peer-checked:scale-100 transition-transform" />
                    </div>
                    <span className="text-slate-400 group-hover:text-slate-200 peer-checked:text-slate-200 transition-colors">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
