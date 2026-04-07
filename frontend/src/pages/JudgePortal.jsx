import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { Award, CheckCircle, Clock, ExternalLink, ArrowLeft, Star, MessageSquare } from 'lucide-react';
import { FadeIn, SlideIn, ScaleIn } from '../components/Animations';

const JudgePortal = () => {
  const { hackathonId } = useParams();
  const [hackathon, setHackathon] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [scoreData, setScoreData] = useState({ score: 5, comments: '' });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [hRes, sRes] = await Promise.all([
          api.get(`/hackathons/${hackathonId}`),
          api.get(`/submissions/hackathon/${hackathonId}`)
        ]);
        setHackathon(hRes.data);
        setSubmissions(sRes.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching judge portal data:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [hackathonId]);

  const handleScoreSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/scores', {
        submissionId: selectedSubmission._id,
        score: scoreData.score,
        comments: scoreData.comments
      });
      alert('Score submitted successfully!');
      setSelectedSubmission(null);
      setScoreData({ score: 5, comments: '' });
      // Refresh submissions to show updated status if needed
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit score');
    }
  };

  if (loading) return <div className="text-center py-20 font-bold text-gray-500 animate-pulse">Loading Judge Portal...</div>;

  return (
    <div className="space-y-8 pb-20">
      <SlideIn direction="left">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all mb-4">
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center bg-gradient-to-r from-blue-50 to-white">
          <div>
            <h1 className="text-3xl font-black text-gray-900">{hackathon?.title}</h1>
            <p className="text-gray-500 font-medium mt-1">Judging Panel Command Center</p>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-inner border border-gray-100 text-center">
            <span className="text-3xl font-black text-blue-600 leading-none">{submissions.length}</span>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Submissions</p>
          </div>
        </div>
      </SlideIn>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2 px-2">
            <Award className="text-blue-600" />
            Project Submissions
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {submissions.map((sub, idx) => (
              <FadeIn key={sub._id} delay={idx * 0.1}>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between group">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-lg text-gray-900">{sub.teamId?.name || 'Unknown Team'}</h3>
                      <span className="px-2 py-0.5 bg-green-50 text-green-600 text-[10px] font-bold rounded uppercase">Submitted</span>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-500 font-medium">
                      <a href={sub.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-blue-600">
                        <ExternalLink size={14} /> Github
                      </a>
                      {sub.demoLink && (
                        <a href={sub.demoLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-blue-600">
                          <ExternalLink size={14} /> Demo
                        </a>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedSubmission(sub)}
                    className="px-6 py-2 bg-gray-900 text-white rounded-xl font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-gray-200"
                  >
                    Grade Project
                  </button>
                </div>
              </FadeIn>
            ))}
            {submissions.length === 0 && (
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl p-12 text-center">
                <p className="text-gray-400 font-bold">No submissions yet to grade.</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          {selectedSubmission ? (
            <ScaleIn>
              <div className="bg-white p-8 rounded-3xl shadow-2xl border border-blue-100 ring-4 ring-blue-50 sticky top-8">
                <h2 className="text-xl font-black mb-6 text-gray-900">Grading: {selectedSubmission.teamId.name}</h2>
                <form onSubmit={handleScoreSubmit} className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block flex justify-between">
                      Score (1-10)
                      <span className="text-blue-600 text-lg font-black">{scoreData.score}</span>
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      value={scoreData.score}
                      onChange={(e) => setScoreData({ ...scoreData, score: parseInt(e.target.value) })}
                    />
                    <div className="flex justify-between mt-2 text-[10px] font-bold text-gray-400">
                      <span>NOVICE</span>
                      <span>EXPERT</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Judge's Feedback</label>
                    <textarea
                      placeholder="What did you think of the implementation?"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all h-32 resize-none"
                      value={scoreData.comments}
                      onChange={(e) => setScoreData({ ...scoreData, comments: e.target.value })}
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSubmission(null)}
                      className="flex-1 bg-gray-100 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-200 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-[2] bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                    >
                      Submit Evaluation
                    </button>
                  </div>
                </form>
              </div>
            </ScaleIn>
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8 text-center sticky top-8">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 border border-gray-100 text-gray-300">
                <Star size={32} />
              </div>
              <h3 className="font-bold text-gray-900">Ready to Grade?</h3>
              <p className="text-sm text-gray-500 mt-2">Select a submission from the list to start evaluating technical merit and creativity.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JudgePortal;
