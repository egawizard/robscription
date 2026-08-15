import React, { useState } from 'react';
import { FeedbackEntry } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { MessageSquare, Star, CheckCircle2, Send } from 'lucide-react';

interface CommunityReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  feedbacks: FeedbackEntry[];
  onAddFeedback: (entry: FeedbackEntry) => void;
}

export const CommunityReviewModal: React.FC<CommunityReviewModalProps> = ({
  isOpen,
  onClose,
  feedbacks,
  onAddFeedback
}) => {
  const { t } = useLanguage();
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('Community Reviewer');
  const [category, setCategory] = useState<FeedbackEntry['category']>('Website UI');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message || !author) return;

    const newEntry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      author,
      role,
      category,
      message,
      rating,
      timestamp: 'Just now'
    };

    onAddFeedback(newEntry);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setMessage('');
    }, 1500);
  };

  const categoryLabel = (cat: string) => {
    if (cat === 'Website UI') return t.catUI;
    if (cat === 'Protocol Logic') return t.catLogic;
    if (cat === 'Indexer Performance') return t.catIndexer;
    return t.catFeature;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-[#0D140F] border border-[#00FF66]/40 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        <div className="flex items-center justify-between pb-4 border-b border-[#00FF66]/20">
          <div className="flex items-center gap-2 text-white font-mono font-bold text-lg">
            <MessageSquare className="w-5 h-5 text-[#00FF66]" />
            <span>{t.reviewModalTitle}</span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl font-mono p-1"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-3 font-mono">
            <CheckCircle2 className="w-12 h-12 text-[#00FF66] mx-auto" />
            <h3 className="text-xl font-bold text-white">{t.reviewSubmittedTitle}</h3>
            <p className="text-xs text-gray-300">{t.reviewSubmittedDesc}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1">{t.yourNameLabel}</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Satoshi_X"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#00FF66]"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1">{t.communityRoleLabel}</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#00FF66]"
                >
                  <option value="Community Reviewer">{t.roleReviewer}</option>
                  <option value="Robinhood Chain Validator">{t.roleValidator}</option>
                  <option value="Web3 Developer">{t.roleDeveloper}</option>
                  <option value="Node Operator">{t.roleNodeOperator}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">{t.feedbackCategoryLabel}</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['Website UI', 'Protocol Logic', 'Indexer Performance', 'Feature Request'] as const).map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-mono transition-all ${
                      category === cat
                        ? 'bg-[#00FF66] text-[#070B08] font-bold'
                        : 'bg-[#070B08] text-gray-300 border border-[#00FF66]/20'
                    }`}
                  >
                    {categoryLabel(cat)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">{t.yourFeedbackLabel}</label>
              <textarea
                required
                rows={4}
                placeholder={t.feedbackPlaceholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl p-3 text-xs font-mono text-white focus:outline-none focus:border-[#00FF66]"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400 block mb-1">{t.ratingLabel}</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= rating ? 'text-[#00FF66] fill-current' : 'text-gray-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#00FF66] text-[#070B08] font-mono text-xs font-bold hover:bg-[#00CC52] transition-all shadow-[0_0_15px_rgba(0,255,102,0.3)] flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{t.submitReviewButton}</span>
            </button>
          </form>
        )}

        {/* Recent Community Feedbacks List */}
        <div className="mt-8 pt-6 border-t border-[#00FF66]/20">
          <h4 className="text-xs font-mono font-bold text-gray-300 uppercase mb-3">
            {t.recentReviewsTitle} ({feedbacks.length})
          </h4>

          <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
            {feedbacks.map((fb) => (
              <div key={fb.id} className="p-3 bg-[#070B08] rounded-xl border border-[#00FF66]/15 font-mono text-xs">
                <div className="flex items-center justify-between text-gray-400 text-[11px] mb-1">
                  <span className="text-white font-bold">{fb.author} ({fb.role})</span>
                  <span className="text-[#00FF66]">{fb.category}</span>
                </div>
                <p className="text-gray-300 text-xs font-sans">{fb.message}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
