
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Headset, ChevronLeft, ChevronRight, Play, Pause, RefreshCcw, Volume2, Volume1, VolumeX, Zap, Maximize2, FileText, Sparkles, Activity, AlertCircle, Wand2, Box } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ContentItem } from '../types';
import { generateNarration, decodeAudio } from '../geminiService';
import Interactive3DBook from './Interactive3DBook';

interface ContentReaderProps {
  item: ContentItem;
  language?: 'ar' | 'en' | 'fr';
}

const ContentReader: React.FC<ContentReaderProps> = ({ item, language = 'ar' }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [viewMode, setViewMode] = useState<'standard' | '3d'>('standard');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isContinuous, setIsContinuous] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [selectedVoice, setSelectedVoice] = useState<'Kore' | 'Puck'>('Kore');
  
  // Audio state
  const [volume, setVolume] = useState(0.8);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const currentBufferRef = useRef<AudioBuffer | null>(null);
  const startTimeRef = useRef<number>(0);
  const offsetRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  const pages = useMemo(() => {
    const useEn = language !== 'ar';
    if (item.fullContent && item.fullContent.trim().length > 0) {
      const chunks = item.fullContent.match(/[^.!?\n]+[.!?\n]+/g) || [item.fullContent];
      return chunks.map(c => c.trim()).filter(c => c.length > 10);
    }
    if (useEn && item.pagesEn && item.pagesEn.length > 0) return item.pagesEn;
    if (item.pages && item.pages.length > 0) return item.pages;
    const desc = useEn && item.descriptionEn ? item.descriptionEn : item.description;
    return [desc, useEn ? "The full content of this work is being digitally prepared..." : "نعتذر، المحتوى الكامل لهذا العمل قيد التجهيز الرقمي...", useEn ? "End of available sample." : "نهاية العينة المتاحة."];
  }, [item, language]);

  const initAudio = () => {
    if (!audioContextRef.current) {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const gain = ctx.createGain();
      gain.connect(ctx.destination);
      gain.gain.value = volume;
      audioContextRef.current = ctx;
      gainNodeRef.current = gain;
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
  };

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      setFlipDirection('next');
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
        setFlipDirection(null);
      }, 400);
    } else {
      setIsContinuous(false);
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setFlipDirection('prev');
      setTimeout(() => {
        setCurrentPage(prev => prev - 1);
        setFlipDirection(null);
      }, 400);
    }
  };

  const stopAudio = () => {
    if (sourceRef.current) {
      try { sourceRef.current.stop(); } catch (e) {}
      sourceRef.current = null;
    }
    if (timerRef.current) {
      cancelAnimationFrame(timerRef.current);
    }
    setIsPlaying(false);
  };

  const updateProgress = () => {
    if (audioContextRef.current && isPlaying) {
      const elapsed = audioContextRef.current.currentTime - startTimeRef.current + offsetRef.current;
      setCurrentTime(elapsed);
      if (elapsed < duration) {
        timerRef.current = requestAnimationFrame(updateProgress);
      }
    }
  };

  const playFromOffset = (offset: number) => {
    if (!audioContextRef.current || !currentBufferRef.current || !gainNodeRef.current) return;
    
    stopAudio();
    const source = audioContextRef.current.createBufferSource();
    source.buffer = currentBufferRef.current;
    source.connect(gainNodeRef.current);
    
    source.onended = () => {
      if (!audioContextRef.current) return;
      const currentElapsed = audioContextRef.current.currentTime - startTimeRef.current + offsetRef.current;
      if (currentElapsed >= duration - 0.3) {
        if (isContinuous && currentPage < pages.length - 1) {
          handleNext();
        } else {
          setIsPlaying(false);
          setCurrentTime(0);
          offsetRef.current = 0;
        }
      }
    };

    startTimeRef.current = audioContextRef.current.currentTime;
    offsetRef.current = offset;
    source.start(0, offset);
    sourceRef.current = source;
    setIsPlaying(true);
    timerRef.current = requestAnimationFrame(updateProgress);
  };

  const loadAndPlay = async (index: number) => {
    setAudioError(null);
    initAudio();
    stopAudio();
    setIsLoadingAudio(true);
    setCurrentTime(0);
    offsetRef.current = 0;

    try {
      const base64 = await generateNarration(pages[index], selectedVoice);
      if (base64 && audioContextRef.current) {
        const buffer = await decodeAudio(base64, audioContextRef.current);
        currentBufferRef.current = buffer;
        setDuration(buffer.duration);
        playFromOffset(0);
      } else {
        throw new Error("Empty audio data received");
      }
    } catch (error) {
      console.error("Narrator failed to load:", error);
      setAudioError("عذراً، تعذر إنشاء السرد الصوتي حالياً. يرجى المحاولة مرة أخرى.");
      setIsPlaying(false);
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);
    if (currentBufferRef.current) {
      playFromOffset(val);
    }
  };

  const toggleContinuous = () => {
    const nextState = !isContinuous;
    setIsContinuous(nextState);
    if (nextState && !isPlaying) {
      loadAndPlay(currentPage);
    }
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopAudio();
      offsetRef.current = currentTime;
    } else {
      if (currentBufferRef.current) {
        playFromOffset(currentTime);
      } else {
        loadAndPlay(currentPage);
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = isMuted ? 0 : val;
    }
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = nextMute ? 0 : volume;
    }
  };

  useEffect(() => {
    currentBufferRef.current = null;
    if (isPlaying || isContinuous) {
      loadAndPlay(currentPage);
    }
  }, [currentPage]);

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="relative bg-white dark:bg-[#0a0a0a]/80 rounded-[3rem] p-10 shadow-2xl dark:shadow-[0_30px_100px_rgba(212,175,55,0.12)] overflow-hidden min-h-[650px] flex flex-col justify-between border border-slate-200 dark:border-white/10 group backdrop-blur-3xl">
        
        <div className={`absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[150px] -z-10 transition-all duration-1000 ${isContinuous ? 'bg-amber-500/10' : 'bg-amber-500/5'}`}></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-900/10 blur-[120px] -z-10"></div>

        <div className="flex justify-between items-start mb-8 z-10">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-3">
               <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-slate-300 dark:bg-gray-600'} transition-all duration-500`}></div>
               <span className="text-[10px] text-amber-600 dark:text-amber-500/80 uppercase tracking-[0.4em] font-black">Audio Sanctuary Experience</span>
            </div>
            {viewMode === 'standard' && (
              <div className="flex items-center space-x-4 space-x-reverse">
                <span className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">{currentPage + 1}</span>
                <span className="text-slate-400 dark:text-gray-700 text-xl font-light">/</span>
                <span className="text-slate-500 dark:text-gray-500 text-xl font-bold">{pages.length}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col items-end gap-4">
             <div className="flex items-center gap-3">
               {/* 3D Mode Toggle */}
               <button 
                onClick={() => setViewMode(prev => prev === 'standard' ? '3d' : 'standard')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === '3d' ? 'bg-amber-600 dark:bg-amber-500 text-white dark:text-black border-amber-600 dark:border-amber-400' : 'bg-slate-50 dark:bg-white/5 text-amber-600 dark:text-amber-500 border-amber-200 dark:border-amber-500/20 hover:bg-slate-100 dark:hover:bg-white/10'}`}
               >
                 <Box size={14} className={viewMode === '3d' ? 'animate-spin-slow' : ''} />
                 {viewMode === '3d' ? 'العرض المسطح' : 'تجربة 3D غامرة'}
               </button>

               <button 
                onClick={() => loadAndPlay(currentPage)}
                disabled={isLoadingAudio}
                className="flex items-center gap-2 px-5 py-2.5 bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-100 dark:hover:bg-amber-500/20 text-amber-600 dark:text-amber-500 rounded-xl border border-amber-200 dark:border-amber-500/20 text-[10px] font-black uppercase tracking-widest transition-all group"
               >
                 {isLoadingAudio ? <RefreshCcw className="animate-spin" size={14} /> : <Wand2 size={14} className="group-hover:rotate-12 transition-transform" />}
                 توليد السرد الذكي
               </button>

               <div className="flex items-center gap-4 bg-slate-50 dark:bg-white/5 p-1.5 rounded-2xl border border-slate-200 dark:border-white/10 backdrop-blur-xl">
                 <span className={`text-[9px] font-black uppercase tracking-widest px-3 ${isContinuous ? 'text-amber-600 dark:text-amber-500' : 'text-slate-500 dark:text-gray-500'} transition-colors`}>
                   {isContinuous ? 'AI Flow Active' : 'Manual Flip'}
                 </span>
                 <button 
                    onClick={toggleContinuous}
                    className={`relative w-16 h-8 rounded-xl transition-all duration-500 ${isContinuous ? 'bg-amber-600 shadow-[0_0_20px_rgba(180,130,0,0.4)]' : 'bg-slate-200 dark:bg-white/10'}`}
                  >
                    <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-lg transition-transform duration-500 flex items-center justify-center shadow-lg ${isContinuous ? 'translate-x-8 rotate-180' : 'translate-x-0'}`}>
                      {isContinuous ? <Zap size={12} className="text-amber-600 fill-amber-600" /> : <Activity size={12} className="text-slate-400 dark:text-gray-400" />}
                    </div>
                  </button>
               </div>
             </div>
          </div>
        </div>

        {/* Dynamic Display Logic */}
        {viewMode === '3d' ? (
          <Interactive3DBook item={item} onPageChange={setCurrentPage} />
        ) : (
          <div className="flex-grow flex items-center justify-center relative py-8 px-6 overflow-hidden">
            <div className={`w-full max-w-2xl max-h-[60vh] overflow-y-auto transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] transform-gpu ${
              flipDirection === 'next' ? '-translate-x-24 opacity-0 -rotate-y-15 scale-90' :
              flipDirection === 'prev' ? 'translate-x-24 opacity-0 rotate-y-15 scale-90' :
              'translate-x-0 opacity-100 rotate-y-0 scale-100'
            }`}>
              <div className="relative">
                  <p className="text-base md:text-lg leading-[2] text-slate-800 dark:text-gray-200 text-center font-normal selection:bg-amber-500/30 transition-all">
                    {pages[currentPage]}
                  </p>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-20 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
              </div>
            </div>
          </div>
        )}

        {audioError && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-6 mb-6 p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-2xl flex items-center gap-3 text-red-600 dark:text-red-400 text-xs"
          >
            <AlertCircle size={18} />
            <p>{audioError}</p>
          </motion.div>
        )}

        {/* Global Controls (Hidden in 3D to prioritize book controls, but persistent for audio) */}
        <div className="space-y-8 z-10 pt-10 border-t border-slate-200 dark:border-white/5">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] font-black text-slate-500 dark:text-gray-500 uppercase tracking-widest px-2">
              <span className="flex items-center gap-1.5"><Activity size={10} className="text-amber-600 dark:text-amber-500" /> {formatTime(currentTime)}</span>
              <span className="flex items-center gap-1.5">{formatTime(duration)} <Sparkles size={10} className="text-amber-600/50 dark:text-amber-500/50" /></span>
            </div>
            <div className="relative group/seeker">
              <input 
                type="range" 
                min="0" 
                max={duration || 0} 
                step="0.01"
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1 bg-slate-200 dark:bg-white/5 rounded-full appearance-none cursor-pointer accent-amber-600 dark:accent-amber-500 hover:accent-amber-500 dark:hover:accent-amber-400 transition-all z-10 relative"
                style={{
                  background: `linear-gradient(to left, #d4af37 ${ (currentTime / (duration || 1)) * 100 }%, rgba(150,150,150,0.1) 0%)`
                }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5 group/vol w-40">
              <button onClick={toggleMute} className="text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-all transform active:scale-75">
                {isMuted || volume === 0 ? <VolumeX size={20} /> : volume < 0.5 ? <Volume1 size={20} /> : <Volume2 size={20} />}
              </button>
              <div className="flex-grow relative h-1 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.01" 
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                />
                <div 
                  className="h-full bg-amber-600/60 dark:bg-amber-500/60 group-hover/vol:bg-amber-600 dark:group-hover/vol:bg-amber-500 transition-all" 
                  style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className={`flex items-center gap-10 transition-opacity duration-500 ${viewMode === '3d' ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
              <button 
                onClick={handlePrev}
                disabled={currentPage === 0}
                className="p-5 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-slate-600 dark:text-gray-600 hover:text-amber-600 dark:hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-white/10 transition-all disabled:opacity-50"
              >
                <ChevronRight size={28} />
              </button>

              <button 
                onClick={togglePlayback}
                disabled={isLoadingAudio}
                className={`w-24 h-24 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl transition-all duration-700 hover:scale-105 active:scale-90 ${
                  isPlaying 
                    ? 'bg-gradient-to-br from-amber-500 to-amber-700 dark:from-amber-600 dark:to-amber-800 shadow-amber-900/40' 
                    : 'bg-gradient-to-br from-slate-700 to-slate-900 dark:from-gray-800 dark:to-gray-900 shadow-black/40'
                }`}
              >
                {isLoadingAudio ? <RefreshCcw className="animate-spin" size={40} /> : 
                 isPlaying ? <Pause size={40} className="fill-white" /> : <Play size={40} className="fill-white translate-x-1" />}
              </button>

              <button 
                onClick={handleNext}
                disabled={currentPage === pages.length - 1}
                className="p-5 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-slate-600 dark:text-gray-600 hover:text-amber-600 dark:hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-white/10 transition-all disabled:opacity-50"
              >
                <ChevronLeft size={28} />
              </button>
            </div>

            <div className="w-40 flex justify-end gap-3">
              <div className="flex p-1 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10">
                <button 
                  onClick={() => setSelectedVoice('Kore')}
                  className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-tighter transition-all ${selectedVoice === 'Kore' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-500 dark:text-gray-500 hover:text-slate-700 dark:hover:text-gray-300'}`}
                >
                  صوت 1
                </button>
                <button 
                  onClick={() => setSelectedVoice('Puck')}
                  className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-tighter transition-all ${selectedVoice === 'Puck' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-500 dark:text-gray-500 hover:text-slate-700 dark:hover:text-gray-300'}`}
                >
                  صوت 2
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex items-center gap-5 bg-white dark:bg-white/5 p-8 rounded-[2.5rem] border border-slate-200 dark:border-white/5 group hover:border-amber-500/30 transition-all shadow-xl dark:shadow-none">
          <div className="w-14 h-14 bg-amber-50 dark:bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-500 group-hover:scale-110 transition-transform">
            <FileText size={28} />
          </div>
          <div>
            <div className="text-[10px] font-black text-amber-600 dark:text-amber-500 uppercase tracking-[0.3em] mb-1">Content Mode</div>
            <div className="text-sm text-slate-900 dark:text-white font-bold">{item.fullContent ? 'Immersion: Full Text' : 'Curation: Highlights'}</div>
          </div>
        </div>

        <div className="md:col-span-2 flex items-center gap-8 bg-white dark:bg-white/5 p-8 rounded-[2.5rem] border border-slate-200 dark:border-white/5 justify-between shadow-xl dark:shadow-none">
          <div className="flex items-center gap-6">
            <div className="flex -space-x-4 space-x-reverse">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="w-12 h-12 rounded-2xl border-4 border-white dark:border-[#050505] overflow-hidden bg-slate-200 dark:bg-gray-800">
                  <img src={`https://i.pravatar.cc/150?u=rdr${i}${item.id}`} className="w-full h-full object-cover opacity-80" alt="reader" />
                </div>
              ))}
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-500 dark:text-gray-500 uppercase tracking-[0.3em] mb-1">Active Listeners</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">1,248 currently in the Sanctuary</div>
            </div>
          </div>
          <div className="hidden lg:flex flex-col items-end">
             <div className="text-[10px] font-black text-green-600 dark:text-green-500 uppercase tracking-widest flex items-center gap-2">
               <div className="w-1.5 h-1.5 bg-green-600 dark:bg-green-500 rounded-full animate-pulse"></div> Digital Stream Sync
             </div>
             <div className="text-[9px] text-slate-500 dark:text-gray-600 font-bold mt-1">LATENCY: 14MS</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContentReader;
