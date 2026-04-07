import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Star, MessageSquare, Send, CheckCircle } from 'lucide-react';

const Scoring = () => {
  const { hackathonId } = useParams();
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scores, setScores] = useState({ innovation: 5, impact: 5, design: 5, feedback: '' });

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const { data } = await api.get(`/submissions/hackathon/${hackathonId}`);
        setSubmissions(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching submissions:', error);
        setLoading(false);
      }
    };
    fetchSubmissions();
  }, [hackathonId]);

  const handleScoreSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSubmission) return;

    try {
      await api.post('/scores', {
        ...scores,
        submissionId: selectedSubmission._id
      });
      alert('Score submitted successfully!');
      setSelectedSubmission(null);
      setScores({ innovation: 5, impact: 5, design: 5, feedback: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Scoring failed');
    }
  };

  if (loading) return <div className="text-center py-20 italic">Reviewing projects for you...</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4 space-y-6">
        <h1 className="text-2xl font-black text-gray-900 border-l-4 border-blue-600 pl-4 py-1">Submissions</h1>
        <div className="space-y-3">
          {submissions.length === 0 ? (
             <p className="text-gray-400 p-4 border border-dashed rounded-xl">No submissions yet.</p>
          ) : (
            submissions.map((s) => (
              <button
                key={s._id}
                onClick={() => setSelectedSubmission(s)}
                className={`w-full p-4 rounded-2xl text-left border-2 transition-all ${
                  selectedSubmission?._id === s._id
                    ? 'bg-blue-50 border-blue-600 ring-4 ring-blue-100 shadow-md'
                    : 'bg-white border-gray-100 hover:border-blue-200 hover:bg-gray-50 shadow-sm'
                }`}
              >
                <div className="font-bold text-gray-900">{s.teamId.name}</div>
                <div className="text-xs text-gray-500 mt-1 uppercase font-black tracking-widest truncate">{s.githubLink}</div>
              </button>
            ))
          )}
        </div>
      </div>

      <div className="lg:col-span-8">
        {selectedSubmission ? (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="p-8 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black text-gray-900">{selectedSubmission.teamId.name}</h2>
                <a href={selectedSubmission.githubLink} target="_blank" className="text-blue-600 text-sm font-bold flex items-center gap-1 mt-1 hover:underline">
                  Visit Github <Send size={14} />
                </a>
              </div>
              {selectedSubmission.demoLink && (
                <a href={selectedSubmission.demoLink} target="_blank" className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-600 transition-colors">
                  View Demo
                </a>
              )}
            </div>

            <form onSubmit={handleScoreSubmit} className="p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {['Innovation', 'Impact', 'Design'].map((metric) => (
                  <div key={metric} className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-black text-gray-400 uppercase tracking-widest">{metric}</label>
                      <span className="text-2xl font-black text-blue-600">{scores[metric.toLowerCase()]}<span className="text-gray-300 text-sm">/10</span></span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      value={scores[metric.toLowerCase()]}
                      onChange={(e) => setScores({...scores, [metric.toLowerCase()]: parseInt(e.target.value)})}
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <label className="text-sm font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <MessageSquare size={16} /> Feedback
                </label>
                <textarea
                  className="w-full p-6 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none h-32 resize-none transition-all"
                  placeholder="Provide constructive feedback for the team..."
                  value={scores.feedback}
                  onChange={(e) => setScores({...scores, feedback: e.target.value})}
                ></textarea>
              </div>

              <button className="w-full py-4 bg-blue-600 text-white font-black text-lg rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100">
                Submit Evaluation
              </button>
            </form>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center p-10 bg-white rounded-3xl border-2 border-dashed border-gray-200 text-center">
             <Star size={64} className="text-gray-100 mb-4" />
             <h3 className="text-xl font-bold text-gray-400">Select a project to start scoring</h3>
             <p className="text-gray-400 max-w-xs mt-2 italic text-sm">Evaluate based on innovation, design, and potential impact.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Scoring;
