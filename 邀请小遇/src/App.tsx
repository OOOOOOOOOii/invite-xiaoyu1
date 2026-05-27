/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw } from 'lucide-react';

export default function App() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [submittingNote, setSubmittingNote] = useState('');
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  // Gentle, friendly activity tags representing weekend fun
  const presetTags = [
    { text: '喝咖啡 ☕', type: 'cafe' },
    { text: '看电影 🎬', type: 'film' },
    { text: '吃大餐 🥩', type: 'food' },
    { text: '户外散步 🌲', type: 'walk' },
    { text: '看展/逛街 🎨', type: 'art' },
    { text: '睡到自然醒 💤', type: 'sleep' }
  ];

  const handleSelectOption = (option: string) => {
    setSelectedOption(option);
  };

  const handleToggleTag = (tagText: string) => {
    if (selectedTags.includes(tagText)) {
      setSelectedTags(prev => prev.filter(t => t !== tagText));
    } else {
      setSelectedTags(prev => [...prev, tagText]);
    }
  };

  const handleSendNote = () => {
    if (submittingNote.trim()) {
      setSubmittedNote(submittingNote);
    }
  };

  const handleReset = () => {
    setSelectedOption(null);
    setSelectedTags([]);
    setSubmittingNote('');
    setSubmittedNote(null);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-center items-center bg-[#F7F7F6] p-4 text-[#2C2A29] font-sans selection:bg-[#E5E5E2]">
      {/* Structural Minimalist Grid Ornamentation */}
      <div className="absolute inset-0 bg-[radial-gradient(#E5E5E2_1.2px,transparent_1.2px)] [background-size:24px_24px] pointer-events-none" />

      <main className="relative z-10 w-full max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {!selectedOption ? (
            /* ================= FIRST SCREEN: CHOOSE OPTION ================= */
            <motion.div
              key="picking-view"
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="bg-white rounded-3xl p-7 sm:p-9 border border-[#E9E9E6] shadow-[0_8px_30px_rgba(40,40,35,0.02)]"
            >
              {/* Top tiny label */}
              <div className="flex items-center gap-1.5 justify-center mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8E8D8A]" />
                <span className="text-[11px] uppercase tracking-widest text-[#8E8D8A] font-semibold">
                  Weekend Invitation • 玩耍邀约
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#8E8D8A]" />
              </div>

              {/* Minimalist Heading */}
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-[#1C1B1A]">
                  小遇，这周末要一起出去玩吗？👋
                </h1>
                <p className="mt-2 text-sm text-[#888680]">
                  不知已经开始筹备啦，选个你觉得最舒服的时间吧
                </p>
              </div>

              {/* Modern Option Tiles - Clean & Ultra-focused */}
              <div className="space-y-3.5">
                
                {/* Saturday Option Card */}
                <button
                  id="choice-saturday"
                  onClick={() => handleSelectOption('周六')}
                  className="w-full p-4.5 rounded-2xl border-2 border-[#E9E9E6] hover:border-[#2C2A29] hover:bg-[#FAF9F6] transition-all cursor-pointer focus:outline-none flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">☕</span>
                    <span className="font-bold text-base text-[#1C1B1A]">周六</span>
                  </div>
                  <div className="text-[#8E8D8A] group-hover:text-[#1C1B1A] transition-colors">
                    <RightArrowIcon />
                  </div>
                </button>

                {/* Sunday Option Card */}
                <button
                  id="choice-sunday"
                  onClick={() => handleSelectOption('周日')}
                  className="w-full p-4.5 rounded-2xl border-2 border-[#E9E9E6] hover:border-[#2C2A29] hover:bg-[#FAF9F6] transition-all cursor-pointer focus:outline-none flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🎬</span>
                    <span className="font-bold text-base text-[#1C1B1A]">周日</span>
                  </div>
                  <div className="text-[#8E8D8A] group-hover:text-[#1C1B1A] transition-colors">
                    <RightArrowIcon />
                  </div>
                </button>

                {/* 'Both Days' Option Card */}
                <button
                  id="choice-both"
                  onClick={() => handleSelectOption('我都要')}
                  className="w-full p-4.5 rounded-2xl border-2 border-[#E5E5E2] hover:border-[#2C2A29] hover:bg-[#FAF9F6] transition-all cursor-pointer focus:outline-none flex items-center justify-between bg-[#FCFCFA] group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🥳</span>
                    <span className="font-bold text-base text-[#1C1B1A]">我都要</span>
                  </div>
                  <div className="text-[#8E8D8A] group-hover:text-[#1C1B1A] transition-colors">
                    <RightArrowIcon />
                  </div>
                </button>

              </div>

              {/* Direct, clean metadata */}
              <div className="mt-8 pt-5 border-t border-[#F2F2EF] text-center text-[11px] text-[#A6A4AF] flex items-center justify-center gap-1.5">
                <span>轻触按钮直接确认</span>
                <span>•</span>
                <span>不知已备好路线 🗺️</span>
              </div>
            </motion.div>
          ) : (
            /* ================= SECOND SCREEN: CONFIRMATION & PLAY TREATY ================= */
            <motion.div
              key="itinerary-view"
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="bg-white rounded-3xl p-7 sm:p-9 border border-[#E9E9E6] shadow-[0_8px_30px_rgba(40,40,35,0.02)]"
            >
              {/* Receipt / Status Title */}
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-full bg-[#FAF9F6] border border-[#E9E9E6] flex items-center justify-center mx-auto text-xl mb-4 shadow-sm animate-pulse">
                  {selectedOption === '周六' && '☕'}
                  {selectedOption === '周日' && '🎬'}
                  {selectedOption === '我都要' && '🥳'}
                </div>
                <span className="text-xs font-bold tracking-widest text-[#7E7E7A] bg-[#FAF9F6] border border-[#ECECE9] px-3.5 py-1.5 rounded-full inline-block">
                  SLOT RESERVED • 约定确认
                </span>
                <h2 className="mt-3.5 text-2xl font-bold text-[#1C1B1A]">
                  不知收到啦！👌
                </h2>
                <p className="mt-1 text-sm text-[#888680]">
                  时间锁定在：<span className="font-bold text-[#1C1B1A] bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#ECECE9]">{selectedOption}</span>
                </p>
              </div>

              {/* Play Treaty / Interactive Feedback Block */}
              <div className="p-5 rounded-2xl bg-[#FAFAF8] border border-[#ECECE9] relative overflow-hidden mb-6">
                <div className="absolute top-0 right-0 w-8 h-8 opacity-5 select-none pointer-events-none text-6xl text-[#2C2A29]">
                  ✍
                </div>

                <div className="text-sm font-semibold text-[#1C1B1A] mb-1.5 flex items-center gap-1">
                  <span>玩耍想法建议：</span>
                </div>

                <p className="text-sm leading-relaxed text-[#5A5954]">
                  {selectedOption === '周六' && '周六真是个理想的时间。不知这就去搜罗一些清幽的街角咖啡店或者微风露台，等小遇一起来吹风、聊天消磨一整个下午！🌤️'}
                  {selectedOption === '周日' && '周日见！让周日晚霞作伴。不管去看个刚上映的经典电影、逛半天美术馆，还是找条安静的绿道随便散散步，怎么舒服怎么来。🌲'}
                  {selectedOption === '我都要' && '周末两天都连上！这也太幸福了，不知立刻宣布这周末升级为双倍快乐模式。这有充分的时间能把想做的事一样样都做个遍！🎨🍕'}
                </p>
              </div>

              {/* Modular Activity Tags Picker */}
              <div className="border-t border-[#F2F2EF] pt-5 mb-6">
                <h3 className="text-xs font-bold text-[#888680] uppercase tracking-wider mb-3">
                  你对哪种玩耍方式更期待？(可选多项)：
                </h3>
                <div className="flex flex-wrap gap-2">
                  {presetTags.map((tag) => {
                    const isSelected = selectedTags.includes(tag.text);
                    return (
                      <button
                        key={tag.text}
                        onClick={() => handleToggleTag(tag.text)}
                        className={`text-xs px-3 py-2 rounded-xl font-medium transition-all duration-150 cursor-pointer border ${
                          isSelected
                            ? 'bg-[#2C2A29] text-white border-[#2C2A29] shadow-sm'
                            : 'bg-white text-[#5A5954] border-[#E9E9E6] hover:border-[#A3A3A3]'
                        }`}
                      >
                        {tag.text}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Short Note Input */}
              <div className="border-t border-[#F2F2EF] pt-5 mb-8">
                <h3 className="text-xs font-bold text-[#888680] uppercase tracking-wider mb-3">
                  想对不知说的其他要求/备注：
                </h3>
                <div className="space-y-3">
                  {!submittedNote ? (
                    <div className="flex gap-2">
                      <input
                        id="note-input"
                        type="text"
                        maxLength={60}
                        placeholder="例如'打算下午出发' / '不吃香菜'..."
                        value={submittingNote}
                        onChange={(e) => setSubmittingNote(e.target.value)}
                        className="flex-1 text-sm px-3.5 py-2.5 rounded-xl border border-[#E9E9E6] placeholder:text-[#BBB9B3] focus:outline-none focus:ring-1 focus:ring-[#2C2A29] focus:border-[#2C2A29] bg-[#FBFCFB] transition-all text-[#2C2A29]"
                      />
                      <button
                        id="submit-note-btn"
                        onClick={handleSendNote}
                        disabled={!submittingNote.trim()}
                        className="py-2.5 px-4 bg-[#2C2A29] hover:bg-[#44423E] disabled:bg-[#CCCCCC] text-white rounded-xl text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed flex items-center justify-center snap-center shrink-0"
                      >
                        确定
                      </button>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#ECECE9] text-xs flex items-center gap-2.5 text-[#5A5954]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4E8F6A] animate-ping shrink-0" />
                      <div className="flex-1">
                        <span className="font-bold text-[#2C2A29]">备忘录已更新：</span>
                        <span className="italic">“ {submittedNote} ”</span>
                      </div>
                      <button
                        onClick={() => setSubmittedNote(null)}
                        className="text-[10px] text-[#8E8D8A] hover:text-[#2C2A29] shrink-0 font-semibold"
                      >
                        重写
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Back & Change options action bar */}
              <div className="flex gap-3">
                <button
                  id="reset-selection-btn"
                  onClick={handleReset}
                  className="flex-1 py-3 px-4 rounded-xl border-2 border-[#E9E9E6] hover:border-[#2C2A29] hover:bg-[#FAF9F6] text-[#2C2A29] font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>修改时间</span>
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Tiny quiet credit block with NO hype labels */}
      <footer className="mt-12 text-center text-[10px] text-[#A6A4AF] tracking-wide select-none">
        BUZHI FOR XIAOYU • WEEKEND INVITATION
      </footer>
    </div>
  );
}

// Minimalist local Arrow SVG Component
function RightArrowIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
