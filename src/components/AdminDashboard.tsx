import { useState, useMemo } from 'react';
import { getSubmissions } from '../lib/db';
import { surveyData } from '../data/survey';
import * as XLSX from 'xlsx';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Question } from '../types';

export default function AdminDashboard({ onExit }: { onExit: () => void }) {
  const submissions = getSubmissions();

  const [isSending, setIsSending] = useState(false);

  const getExcelBase64 = () => {
    const dataToExport = submissions.map(sub => {
      const row: any = {
        ID: sub.id,
        Timestamp: new Date(sub.timestamp).toLocaleString(),
      };
      
      surveyData.forEach(category => {
        category.questions.forEach(q => {
          row[`${q.id}. ${q.text}`] = sub.responses[q.id] || '';
          if (q.drillDown) {
            row[`${q.drillDown.id}. ${q.drillDown.text}`] = sub.responses[q.drillDown.id] || '';
          }
        });
      });
      return row;
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Survey Data');
    return XLSX.write(workbook, { type: 'base64', bookType: 'xlsx' });
  };

  const handleDownloadExcel = () => {
    const dataToExport = submissions.map(sub => {
      const row: any = {
        ID: sub.id,
        Timestamp: new Date(sub.timestamp).toLocaleString(),
      };
      
      surveyData.forEach(category => {
        category.questions.forEach(q => {
          row[`${q.id}. ${q.text}`] = sub.responses[q.id] || '';
          if (q.drillDown) {
            row[`${q.drillDown.id}. ${q.drillDown.text}`] = sub.responses[q.drillDown.id] || '';
          }
        });
      });
      return row;
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Survey Data');
    XLSX.writeFile(workbook, 'disney_survey_data.xlsx');
  };

  const handleSendEmail = async () => {
    setIsSending(true);
    try {
      const res = await fetch("/api/auth/status");
      const authStatus = await res.json();
      
      if (!authStatus.authenticated) {
        window.location.href = "/api/auth/google";
        return;
      }

      const excelBase64 = getExcelBase64();
      
      const sendRes = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "taekyung.kang@ksdb.co.kr",
          subject: "Disney In Concert 설문조사 결과 데이터",
          body: "설문조사 결과 데이터를 첨부하여 보내드립니다.\n\n해당 메일은 시스템에서 자동으로 발송되었습니다.",
          attachmentName: "disney_survey_data.xlsx",
          attachmentBase64: excelBase64,
        }),
      });

      if (!sendRes.ok) {
        if (sendRes.status === 401) {
          window.location.href = "/api/auth/google";
          return;
        }
        throw new Error("Failed to send email");
      }
      
      alert("성공적으로 이메일을 발송했습니다!");
    } catch (e) {
      console.error(e);
      alert("이메일 발송 중 오류가 발생했습니다.");
    } finally {
      setIsSending(false);
    }
  };

  const stats = useMemo(() => {
    const result: Record<string, any[]> = {};
    
    surveyData.forEach(category => {
      category.questions.forEach(q => {
        if (q.type === 'rating') {
          const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
          submissions.forEach(sub => {
            const val = sub.responses[q.id] as number;
            if (val && counts[val as keyof typeof counts] !== undefined) {
              counts[val as keyof typeof counts]++;
            }
          });
          result[q.id] = [
            { rating: '1점', count: counts[1] },
            { rating: '2점', count: counts[2] },
            { rating: '3점', count: counts[3] },
            { rating: '4점', count: counts[4] },
            { rating: '5점', count: counts[5] }
          ];
        }
      });
    });
    
    return result;
  }, [submissions]);

  const ratingQuestions = surveyData.flatMap(c => c.questions.filter(q => q.type === 'rating'));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8 bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">관리자 대시보드</h1>
            <p className="text-slate-400">총 제출된 설문 수: {submissions.length}개</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={handleSendEmail}
              disabled={isSending}
              className={`text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2 ${isSending ? 'bg-blue-400 cursor-wait' : 'bg-blue-600 hover:bg-blue-500'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              {isSending ? "발송 중..." : "이메일 발송"}
            </button>
            <button 
              onClick={handleDownloadExcel}
              className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="16" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              Excel 다운로드
            </button>
            <button 
              onClick={onExit}
              className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-medium transition-colors border border-slate-700"
            >
              종료
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ratingQuestions.map((q) => (
            <div key={q.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
              <h3 className="text-sm font-bold text-slate-300 mb-4 h-10 line-clamp-2" title={q.text}>
                <span className="text-fuchsia-400 mr-1">{q.id}.</span>
                {q.text}
              </h3>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats[q.id]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="rating" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                    <Tooltip 
                      cursor={{fill: '#1e293b'}} 
                      contentStyle={{backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff'}} 
                      itemStyle={{color: '#e879f9'}}
                    />
                    <Bar dataKey="count" fill="#d946ef" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
