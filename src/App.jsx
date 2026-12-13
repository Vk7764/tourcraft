import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Sparkles,
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  Plus,
  Trash2,
  Eye,
  Sliders,
  Code2,
  Copy,
  Check,
  Volume2,
  VolumeX,
  MousePointer,
  Layers,
  RotateCcw,
  SplitSquareHorizontal,
  Search,
  CheckCircle2,
  MapPin
} from 'lucide-react';

// ============================================================================
// STORAGE KEYS, STUDIO THEMES, ACCENTS & DEFAULT HOTSPOTS
// ============================================================================

const STORAGE_KEYS = {
  HOTSPOTS: 'tourcraft_hotspots_v1',
  THEME: 'tourcraft_theme_v1',
  TUNER: 'tourcraft_tuner_v1',
  COMPARISON_PRESET: 'tourcraft_comp_preset_v1',
  SOUND: 'tourcraft_sound_v1'
};

const STUDIO_THEMES = {
  obsidian: {
    id: 'obsidian',
    label: 'Obsidian Product Dark',
    shortLabel: 'Obsidian Dark',
    isLight: false,
    shellBg: 'bg-[#07090F] text-slate-100',
    headerBg: 'bg-[#0C101B]/95 border-slate-800/80',
    panelBg: 'bg-[#0F1422] border-slate-800/90',
    subPanelBg: 'bg-[#161D30] border-slate-700/75',
    stageBg: 'bg-[#090D16] border-slate-800',
    mutedText: 'text-slate-400',
    mutedBtn: 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border-slate-700/80',
    inputBg: 'bg-[#0A0E18] border-slate-700/80 text-slate-100 placeholder-slate-500'
  },
  daylight: {
    id: 'daylight',
    label: 'Crisp SaaS Daylight',
    shortLabel: 'SaaS Daylight',
    isLight: true,
    shellBg: 'bg-[#F4F7FB] text-slate-900',
    headerBg: 'bg-white/95 border-slate-200/90',
    panelBg: 'bg-white border-slate-200/90 shadow-xs',
    subPanelBg: 'bg-slate-100/90 border-slate-200',
    stageBg: 'bg-slate-100 border-slate-200',
    mutedText: 'text-slate-500',
    mutedBtn: 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border-slate-300/80',
    inputBg: 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
  },
  editorial: {
    id: 'editorial',
    label: 'Warm Editorial Paper',
    shortLabel: 'Editorial Paper',
    isLight: true,
    shellBg: 'bg-[#FAF7F2] text-stone-900',
    headerBg: 'bg-[#FFFDF9]/95 border-stone-200/90',
    panelBg: 'bg-[#FFFDF9] border-stone-200/90 shadow-xs',
    subPanelBg: 'bg-[#F2ECE1]/80 border-stone-300/70',
    stageBg: 'bg-[#F3EDE2] border-stone-300/80',
    mutedText: 'text-stone-500',
    mutedBtn: 'bg-stone-100 hover:bg-stone-200/80 text-stone-700 border-stone-300/80',
    inputBg: 'bg-white border-stone-300 text-stone-900 placeholder-stone-400'
  }
};

const ACCENT_SWATCHES = [
  { id: 'indigo', label: 'Indigo Pulse', hex: '#6366F1' },
  { id: 'emerald', label: 'Emerald Mint', hex: '#10B981' },
  { id: 'violet', label: 'Electric Violet', hex: '#8B5CF6' },
  { id: 'amber', label: 'Solar Amber', hex: '#F59E0B' },
  { id: 'rose', label: 'Coral Rose', hex: '#F43F5E' }
];

const DEFAULT_TUNER_CONFIG = {
  beaconStyle: 'radar', // 'radar' | 'pill' | 'dot'
  coachmarkTheme: 'frostedDark', // 'frostedDark' | 'crispWhite' | 'brandFill'
  progressStyle: 'counter', // 'counter' | 'bar' | 'dots'
  accentId: 'indigo'
};

const DEFAULT_HOTSPOTS = [
  {
    id: 'hs-1',
    x: 11,
    y: 26,
    zoneId: 'sidebar',
    title: 'Unified Workspace Switcher',
    description:
      'Jump instantaneously between Production, Staging, and AI Agent sandboxes without losing active query context.',
    ctaLabel: 'Explore Workspaces'
  },
  {
    id: 'hs-2',
    x: 44,
    y: 23,
    zoneId: 'metrics',
    title: 'Real-Time Revenue & Activation Telemetry',
    description:
      'Streaming cohort metrics update every 500ms with automatic anomaly alerts when conversion velocity spikes.',
    ctaLabel: 'Inspect Live Metrics'
  },
  {
    id: 'hs-3',
    x: 56,
    y: 52,
    zoneId: 'aiBar',
    title: 'Autonomous AI Copilot Action Bar',
    description:
      'Describe any workflow or SQL segmentation in plain English—our agent drafts, validates, and previews the pipeline.',
    ctaLabel: 'Try AI Copilot'
  },
  {
    id: 'hs-4',
    x: 84,
    y: 55,
    zoneId: 'deploy',
    title: 'Zero-Downtime Edge Rollout Guard',
    description:
      'Canary traffic shifting automatically verifies p99 latency under 25ms before promoting releases globally.',
    ctaLabel: 'View Edge Regions'
  },
  {
    id: 'hs-5',
    x: 42,
    y: 80,
    zoneId: 'activity',
    title: 'Verified Audit & Conversion Stream',
    description:
      'Every customer milestone, webhook delivery, and team approval is cryptographically logged for instant replay.',
    ctaLabel: 'Finish Walkthrough'
  }
];

const COMPARISON_SCENARIOS = [
  {
    id: 'dashboard',
    label: 'SaaS Dashboard Redesign (Legacy v1 vs. Modern AI v2)',
    shortLabel: 'SaaS Dashboard v1 → v2',
    beforeBadge: 'Legacy v1 • Cluttered',
    afterBadge: 'Modern AI v2 • +48% Clarity'
  },
  {
    id: 'hero',
    label: 'Landing Page Conversion Hero (Cluttered vs. High-Converting)',
    shortLabel: 'Conversion Hero',
    beforeBadge: 'Generic Wall of Text',
    afterBadge: 'High-Converting • 3.4x CTR'
  },
  {
    id: 'logs',
    label: 'Developer API Logs (Raw Text vs. Structured Telemetry)',
    shortLabel: 'Developer API Logs',
    beforeBadge: 'Unparsed Raw Stdout',
    afterBadge: 'Structured JSON & Latency Traces'
  }
];

// ============================================================================
// NATIVE WEB AUDIO API TACTILE POP & CHIME SYNTHESIZER
// ============================================================================

class TactileTourAudio {
  constructor() {
    this.ctx = null;
  }

  _getCtx() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // Crisp bubble pop when stepping through hotspots or dropping pins
  playPop(enabled, stepIndex = 0) {
    if (!enabled) return;
    const ctx = this._getCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const baseFreq = 520 + (stepIndex % 6) * 65;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.48, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  // Warm two-note chime when dropping a new pin, toggling mode, or exporting
  playChime(enabled) {
    if (!enabled) return;
    const ctx = this._getCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    [660, 990].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
      gain.gain.linearRampToValueAtTime(0.065, now + idx * 0.045 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.095);
    });
  }
}

const tourAudio = new TactileTourAudio();

// ============================================================================
// SAFE LOCALSTORAGE LOADER
// ============================================================================

function loadStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Persisted Studio State
  const [activeTab, setActiveTab] = useState('walkthrough'); // 'walkthrough' | 'compare' | 'tuner'
  const [hotspots, setHotspots] = useState(() =>
    loadStorage(STORAGE_KEYS.HOTSPOTS, DEFAULT_HOTSPOTS)
  );
  const [themeId, setThemeId] = useState(() =>
    loadStorage(STORAGE_KEYS.THEME, 'obsidian')
  );
  const [tunerConfig, setTunerConfig] = useState(() =>
    loadStorage(STORAGE_KEYS.TUNER, DEFAULT_TUNER_CONFIG)
  );
  const [comparisonPresetId, setComparisonPresetId] = useState(() =>
    loadStorage(STORAGE_KEYS.COMPARISON_PRESET, 'dashboard')
  );
  const [soundEnabled, setSoundEnabled] = useState(() =>
    loadStorage(STORAGE_KEYS.SOUND, true)
  );

  // Tab 1: Guided Hotspot Walkthrough State
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [autoPlayTour, setAutoPlayTour] = useState(false);
  const [authoringMode, setAuthoringMode] = useState(false);

  // Tab 2: Before / After Split & X-Ray Loupe State
  const [inspectMode, setInspectMode] = useState('split'); // 'split' | 'loupe'
  const [splitPercent, setSplitPercent] = useState(52);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);
  const [loupePos, setLoupePos] = useState({ x: 340, y: 210, active: false });

  // Export JSX Modal State
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [copiedJsx, setCopiedJsx] = useState(false);

  const stageRef = useRef(null);
  const compareBoxRef = useRef(null);

  // Sync changes to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.HOTSPOTS, JSON.stringify(hotspots));
    } catch {}
  }, [hotspots]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(themeId));
    } catch {}
  }, [themeId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.TUNER, JSON.stringify(tunerConfig));
    } catch {}
  }, [tunerConfig]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.COMPARISON_PRESET,
        JSON.stringify(comparisonPresetId)
      );
    } catch {}
  }, [comparisonPresetId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.SOUND, JSON.stringify(soundEnabled));
    } catch {}
  }, [soundEnabled]);

  // Clamp activeStepIdx safely if hotspots are removed
  useEffect(() => {
    if (hotspots.length === 0) {
      setActiveStepIdx(0);
      setAutoPlayTour(false);
    } else if (activeStepIdx >= hotspots.length) {
      setActiveStepIdx(hotspots.length - 1);
    }
  }, [hotspots.length, activeStepIdx]);

  // Auto-Play Tour Interval
  useEffect(() => {
    if (!autoPlayTour || activeTab !== 'walkthrough' || hotspots.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => {
        const next = (prev + 1) % hotspots.length;
        tourAudio.playPop(soundEnabled, next);
        return next;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoPlayTour, activeTab, hotspots.length, soundEnabled]);

  const theme = STUDIO_THEMES[themeId] || STUDIO_THEMES.obsidian;
  const accent =
    ACCENT_SWATCHES.find((a) => a.id === tunerConfig.accentId) || ACCENT_SWATCHES[0];

  const activeHotspot = hotspots[activeStepIdx] || null;

  // ============================================================================
  // TAB 1: AUTHORING MODE PIN DROP & STEP MANAGEMENT
  // ============================================================================

  const handleStageClick = (e) => {
    if (!authoringMode || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const rawX = ((e.clientX - rect.left) / rect.width) * 100;
    const rawY = ((e.clientY - rect.top) / rect.height) * 100;
    const clampedX = Math.round(Math.min(93, Math.max(7, rawX)));
    const clampedY = Math.round(Math.min(90, Math.max(10, rawY)));

    // Infer closest UI zone for subtle highlight ring
    let inferredZone = 'aiBar';
    if (clampedX < 23) inferredZone = 'sidebar';
    else if (clampedY < 36) inferredZone = 'metrics';
    else if (clampedX > 72) inferredZone = 'deploy';
    else if (clampedY > 68) inferredZone = 'activity';

    const nextNum = hotspots.length + 1;
    const created = {
      id: `hs-${Date.now()}`,
      x: clampedX,
      y: clampedY,
      zoneId: inferredZone,
      title: `Feature Highlight #${nextNum}`,
      description:
        'Describe the user value of this capability and how it accelerates team workflows.',
      ctaLabel: 'Next Feature'
    };

    const updated = [...hotspots, created];
    setHotspots(updated);
    setActiveStepIdx(updated.length - 1);
    setAutoPlayTour(false);
    tourAudio.playChime(soundEnabled);
  };

  const updateActiveHotspotField = (field, value) => {
    if (!activeHotspot) return;
    setHotspots((prev) =>
      prev.map((item, idx) =>
        idx === activeStepIdx ? { ...item, [field]: value } : item
      )
    );
  };

  const moveHotspotStep = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= hotspots.length) return;
    const copy = [...hotspots];
    const [removed] = copy.splice(idx, 1);
    copy.splice(targetIdx, 0, removed);
    setHotspots(copy);
    setActiveStepIdx(targetIdx);
    tourAudio.playPop(soundEnabled, targetIdx);
  };

  const deleteHotspotStep = (idx) => {
    setHotspots((prev) => prev.filter((_, i) => i !== idx));
    tourAudio.playPop(soundEnabled, 0);
  };

  // ============================================================================
  // TAB 2: DRAGGABLE SPLIT CURTAIN & X-RAY LOUPE POINTER HANDLERS
  // ============================================================================

  const updateSplitFromClientX = useCallback((clientX) => {
    if (!compareBoxRef.current) return;
    const rect = compareBoxRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.min(98, Math.max(2, Number(pct.toFixed(1)))));
  }, []);

  useEffect(() => {
    if (!isDraggingSplit) return;

    const onPointerMove = (e) => {
      updateSplitFromClientX(e.clientX);
    };
    const onPointerUp = () => {
      setIsDraggingSplit(false);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [isDraggingSplit, updateSplitFromClientX]);

  const handleLoupeMove = (e) => {
    if (inspectMode !== 'loupe' || !compareBoxRef.current) return;
    const rect = compareBoxRef.current.getBoundingClientRect();
    setLoupePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    });
  };

  // ============================================================================
  // REUSABLE HOTSPOT BEACON & COACHMARK RENDERERS (USED IN TAB 1 & TAB 3)
  // ============================================================================

  const renderHotspotBeacon = (spot, index, isActive, onClickHandler) => {
    const stepNum = index + 1;

    if (tunerConfig.beaconStyle === 'pill') {
      return (
        <button
          key={spot.id}
          type="button"
          onClick={onClickHandler}
          style={{
            left: `${spot.x}%`,
            top: `${spot.y}%`,
            backgroundColor: isActive ? accent.hex : '#0F172A',
            borderColor: accent.hex
          }}
          className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-lg transition-transform duration-200 ${
            isActive ? 'scale-115 ring-4 ring-white/25' : 'hover:scale-105 opacity-90'
          }`}
        >
          <span
            style={{ backgroundColor: isActive ? '#FFFFFF' : accent.hex }}
            className="h-2 w-2 rounded-full"
          />
          <span>Step {stepNum}</span>
        </button>
      );
    }

    if (tunerConfig.beaconStyle === 'dot') {
      return (
        <button
          key={spot.id}
          type="button"
          onClick={onClickHandler}
          style={{
            left: `${spot.x}%`,
            top: `${spot.y}%`,
            backgroundColor: accent.hex,
            boxShadow: isActive
              ? `0 0 0 6px ${accent.hex}45, 0 0 22px ${accent.hex}`
              : `0 0 12px ${accent.hex}90`
          }}
          title={`Step ${stepNum}: ${spot.title}`}
          className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-[9px] font-black text-white transition-transform duration-200 ${
            isActive ? 'scale-125' : 'hover:scale-110 opacity-85'
          }`}
        >
          {stepNum}
        </button>
      );
    }

    // Default: "Radar Pulse Ring"
    return (
      <button
        key={spot.id}
        type="button"
        onClick={onClickHandler}
        style={{
          left: `${spot.x}%`,
          top: `${spot.y}%`
        }}
        className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 ${
          isActive ? 'scale-115' : 'hover:scale-105'
        }`}
      >
        <span
          style={{ backgroundColor: accent.hex }}
          className={`absolute inset-0 rounded-full ${
            isActive ? 'animate-ping opacity-55' : 'opacity-25'
          }`}
        />
        <span
          style={{
            backgroundColor: accent.hex,
            boxShadow: isActive ? `0 0 0 3px #FFFFFF, 0 8px 20px ${accent.hex}80` : undefined
          }}
          className="relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-xs font-extrabold text-white shadow-md"
        >
          {stepNum}
        </span>
      </button>
    );
  };

  const renderCoachmarkCard = (spot, stepIdx, totalSteps, isStandalonePreview = false) => {
    if (!spot) return null;

    // Coachmark Theme Styles
    const isBrandFill = tunerConfig.coachmarkTheme === 'brandFill';
    const isCrispWhite = tunerConfig.coachmarkTheme === 'crispWhite';

    const cardSurfaceClass = isBrandFill
      ? 'text-white border-white/25 shadow-2xl'
      : isCrispWhite
      ? 'bg-white/98 text-slate-900 border-slate-200 shadow-[0_22px_50px_-12px_rgba(15,23,42,0.3)]'
      : 'bg-[#101626]/95 text-slate-100 border-slate-700/85 backdrop-blur-xl shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)]';

    const subTextClass = isBrandFill
      ? 'text-white/85'
      : isCrispWhite
      ? 'text-slate-600'
      : 'text-slate-300';

    // Smart anchor positioning inside stage so tooltip never overflows container bounds
    let positionStyle = {};
    if (!isStandalonePreview) {
      const placeLeft = spot.x > 62;
      const placeAbove = spot.y > 62;
      const safeLeft = placeLeft
        ? Math.max(4, spot.x - 42)
        : Math.min(54, Math.max(4, spot.x - 4));
      const safeTop = placeAbove
        ? Math.max(6, spot.y - 40)
        : Math.min(54, spot.y + 6);

      positionStyle = {
        left: `${safeLeft}%`,
        top: `${safeTop}%`
      };
    }

    return (
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          ...positionStyle,
          ...(isBrandFill ? { backgroundColor: accent.hex } : {})
        }}
        className={`${
          isStandalonePreview ? 'relative w-full max-w-sm' : 'absolute z-30 w-[290px] sm:w-[330px]'
        } rounded-2xl border p-4 transition-all duration-300 ${cardSurfaceClass}`}
      >
        {/* Top Header: Progress Indicator + Close/Auto indicator */}
        <div className="mb-2.5 flex items-center justify-between gap-2">
          {tunerConfig.progressStyle === 'dots' && (
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setActiveStepIdx(i);
                    tourAudio.playPop(soundEnabled, i);
                  }}
                  style={{
                    backgroundColor:
                      i === stepIdx
                        ? isBrandFill
                          ? '#FFFFFF'
                          : accent.hex
                        : isBrandFill
                        ? 'rgba(255,255,255,0.35)'
                        : 'rgba(148,163,184,0.35)'
                  }}
                  className={`h-2 rounded-full transition-all ${
                    i === stepIdx ? 'w-5' : 'w-2'
                  }`}
                />
              ))}
            </div>
          )}

          {tunerConfig.progressStyle === 'bar' && (
            <div className="flex flex-1 items-center gap-2">
              <div
                className={`h-1.5 flex-1 overflow-hidden rounded-full ${
                  isBrandFill ? 'bg-white/25' : 'bg-slate-500/25'
                }`}
              >
                <div
                  style={{
                    width: `${((stepIdx + 1) / Math.max(1, totalSteps)) * 100}%`,
                    backgroundColor: isBrandFill ? '#FFFFFF' : accent.hex
                  }}
                  className="h-full rounded-full transition-all duration-300"
                />
              </div>
              <span className="font-mono text-[10px] font-bold opacity-80">
                {stepIdx + 1}/{totalSteps}
              </span>
            </div>
          )}

          {tunerConfig.progressStyle === 'counter' && (
            <span
              style={
                !isBrandFill
                  ? {
                      backgroundColor: `${accent.hex}20`,
                      color: isCrispWhite ? accent.hex : '#E2E8F0'
                    }
                  : { backgroundColor: 'rgba(255,255,255,0.2)', color: '#FFFFFF' }
              }
              className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold"
            >
              Step {stepIdx + 1} of {totalSteps}
            </span>
          )}

          <span
            style={
              !isBrandFill
                ? { borderColor: `${accent.hex}45`, color: isCrispWhite ? accent.hex : '#CBD5E1' }
                : { borderColor: 'rgba(255,255,255,0.35)', color: '#FFFFFF' }
            }
            className="rounded-md border px-2 py-0.5 text-[10px] font-bold"
          >
            {spot.ctaLabel || 'Feature'}
          </span>
        </div>

        {/* Title & Benefit Description */}
        <h4 className="text-sm font-extrabold tracking-tight">{spot.title}</h4>
        <p className={`mt-1 text-xs leading-relaxed ${subTextClass}`}>
          {spot.description}
        </p>

        {/* Bottom Step Controls */}
        <div className="mt-3.5 flex items-center justify-between gap-2 pt-2 border-t border-current/10">
          <button
            type="button"
            disabled={totalSteps <= 1}
            onClick={() => {
              setAutoPlayTour(false);
              const prev = (stepIdx - 1 + totalSteps) % totalSteps;
              setActiveStepIdx(prev);
              tourAudio.playPop(soundEnabled, prev);
            }}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition disabled:opacity-40 ${
              isBrandFill
                ? 'bg-white/15 hover:bg-white/25 text-white'
                : isCrispWhite
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={totalSteps <= 1}
            onClick={() => {
              setAutoPlayTour(false);
              const next = (stepIdx + 1) % totalSteps;
              setActiveStepIdx(next);
              tourAudio.playPop(soundEnabled, next);
            }}
            style={
              isBrandFill
                ? { backgroundColor: '#FFFFFF', color: accent.hex }
                : { backgroundColor: accent.hex, color: '#FFFFFF' }
            }
            className="inline-flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-extrabold shadow-xs transition hover:opacity-95 disabled:opacity-40"
          >
            <span>{stepIdx === totalSteps - 1 ? 'Restart Tour' : 'Next Step'}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  };

  // ============================================================================
  // TAB 2: RENDER BEFORE & AFTER UI SCENARIOS (1:1 ALIGNED FOR SPLIT & LOUPE)
  // ============================================================================

  const renderScenarioVisual = (variant) => {
    const isAfter = variant === 'after';

    if (comparisonPresetId === 'hero') {
      // Scenario 2: Landing Page Conversion Hero
      if (!isAfter) {
        return (
          <div className="flex h-full w-full flex-col justify-between bg-[#1B1D24] p-6 text-slate-300 select-none">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3 text-xs">
              <span className="font-mono font-bold text-slate-400">CORP_SOFT_V1</span>
              <div className="flex gap-3 text-[11px] text-slate-500">
                <span>Products</span>
                <span>Solutions</span>
                <span>Enterprise</span>
                <span>Whitepapers</span>
                <span>Legacy Docs</span>
              </div>
            </div>

            <div className="my-auto max-w-xl space-y-3">
              <div className="inline-block bg-slate-700 px-2 py-0.5 font-mono text-[10px] uppercase text-slate-300">
                Q3 Synergistic Enterprise Cloud Platform Release 4.02
              </div>
              <h3 className="font-serif text-2xl font-normal leading-snug text-slate-200 sm:text-3xl">
                Leveraging Multi-Tenant Paradigms for Next-Generation Business Synergies
              </h3>
              <p className="text-xs leading-relaxed text-slate-400">
                Our comprehensive suite of modular tools enables stakeholders across disparate
                verticals to align cross-functional deliverables through configurable
                workflows, customizable dashboards, and legacy ERP connectors.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="border border-slate-500 bg-slate-700 px-3 py-1.5 text-xs text-slate-200">
                  Request Whitepaper PDF
                </span>
                <span className="border border-slate-600 px-3 py-1.5 text-xs text-slate-400">
                  Contact Regional Sales Rep
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-slate-700 pt-3 font-mono text-[10px] text-slate-500">
              <div>Bounce Rate: 68.4%</div>
              <div>Avg Time on Hero: 4.1s</div>
              <div>Demo Conversion: 1.1%</div>
            </div>
          </div>
        );
      }

      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0B1020] via-[#111936] to-[#0B132B] p-6 text-white select-none">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
            <span className="flex items-center gap-1.5 font-extrabold tracking-tight">
              <Sparkles className="h-4 w-4" style={{ color: accent.hex }} />
              <span>PulseFlow AI</span>
            </span>
            <span
              style={{ backgroundColor: accent.hex }}
              className="rounded-full px-3 py-1 text-[11px] font-bold text-white"
            >
              Start Free →
            </span>
          </div>

          <div className="my-auto max-w-xl space-y-3.5">
            <div
              style={{ borderColor: `${accent.hex}65`, backgroundColor: `${accent.hex}22` }}
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold text-slate-100"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Ship interactive product tours in 3 minutes</span>
            </div>
            <h3 className="text-2xl font-black tracking-tight sm:text-3xl">
              Turn Trial Signups Into Power Users on Day One.
            </h3>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              Guide every customer to their &ldquo;Aha!&rdquo; moment with self-guided
              interactive walkthroughs—zero engineering sprints required.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span
                style={{ backgroundColor: accent.hex }}
                className="rounded-xl px-4 py-2 text-xs font-extrabold text-white shadow-lg"
              >
                Launch Interactive Demo
              </span>
              <span className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200">
                No credit card required
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-emerald-300">
            <div>Bounce Rate: 24.1% (-44%)</div>
            <div>Activation: 64.8%</div>
            <div>Demo Conversion: 4.9%</div>
          </div>
        </div>
      );
    }

    if (comparisonPresetId === 'logs') {
      // Scenario 3: Developer API Logs
      if (!isAfter) {
        return (
          <div className="flex h-full w-full flex-col justify-between bg-[#141414] p-5 font-mono text-[11px] text-neutral-400 select-none">
            <div className="border-b border-neutral-800 pb-2 text-neutral-500">
              /var/log/api-gateway/stdout.log (unstructured stream)
            </div>
            <div className="my-auto space-y-2 leading-relaxed">
              <div>2026-12-13T07:04:11Z INFO req_8912a POST /v1/tours/publish 200 184ms</div>
              <div className="text-neutral-300">
                2026-12-13T07:04:12Z WARN req_8913b POST /v1/webhooks/dispatch retry=1 timeout=500ms
              </div>
              <div>2026-12-13T07:04:13Z INFO req_8914c GET /v1/analytics/funnel 200 41ms</div>
              <div className="text-neutral-500">
                2026-12-13T07:04:14Z DEBUG worker_04 cache_miss key=org_992_steps
              </div>
              <div className="text-neutral-300">
                2026-12-13T07:04:15Z ERR req_8915d POST /v1/crm/sync 429 rate_limit_exceeded
              </div>
              <div>2026-12-13T07:04:16Z INFO req_8916e GET /v1/healthz 200 3ms</div>
            </div>
            <div className="border-t border-neutral-800 pt-2 text-[10px] text-neutral-500">
              grep required • No trace correlation • Manual latency calculation
            </div>
          </div>
        );
      }

      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#090D18] p-5 text-xs text-slate-100 select-none">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="font-mono text-[11px] font-bold text-emerald-400">
              LIVE TELEMETRY STREAM • p95: 38ms
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
              99.98% Healthy
            </span>
          </div>

          <div className="my-auto space-y-2">
            {[
              {
                method: 'POST',
                path: '/v1/tours/publish',
                code: '200 OK',
                ms: '18ms',
                ok: true
              },
              {
                method: 'POST',
                path: '/v1/webhooks/dispatch',
                code: '202 RETRY',
                ms: '64ms',
                ok: true
              },
              {
                method: 'GET',
                path: '/v1/analytics/funnel',
                code: '200 OK',
                ms: '21ms',
                ok: true
              },
              {
                method: 'POST',
                path: '/v1/crm/sync',
                code: '429 LIMIT',
                ms: '12ms',
                ok: false
              }
            ].map((row) => (
              <div
                key={row.path}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#10172A] px-3 py-2 font-mono text-[11px]"
              >
                <div className="flex items-center gap-2">
                  <span
                    style={{ backgroundColor: `${accent.hex}25`, color: '#E2E8F0' }}
                    className="rounded px-1.5 py-0.5 font-bold"
                  >
                    {row.method}
                  </span>
                  <span className="font-semibold">{row.path}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      row.ok
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : 'bg-rose-500/20 text-rose-400'
                    }`}
                  >
                    {row.code}
                  </span>
                  <span className="text-slate-400">{row.ms}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-slate-800 pt-2.5 font-mono text-[10px] text-slate-400">
            <span>Auto-parsed JSON • Instant trace waterfall</span>
            <span className="text-emerald-400">Zero blind spots</span>
          </div>
        </div>
      );
    }

    // Default Scenario 1: SaaS Dashboard Redesign (Legacy v1 vs. Modern AI v2)
    if (!isAfter) {
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#1F2229] p-5 text-slate-300 select-none">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2.5 text-xs">
            <span className="font-mono font-bold text-slate-400">Analytics Portal v1.4</span>
            <span className="border border-slate-600 bg-slate-800 px-2 py-0.5 text-[10px]">
              Last Synced: 4 hrs ago
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 my-3">
            <div className="border border-slate-700 bg-[#272B33] p-2.5">
              <div className="text-[10px] uppercase text-slate-400">Total Users</div>
              <div className="mt-1 font-mono text-base font-bold text-slate-200">14,209</div>
              <div className="text-[10px] text-slate-500">No trend data</div>
            </div>
            <div className="border border-slate-700 bg-[#272B33] p-2.5">
              <div className="text-[10px] uppercase text-slate-400">MRR ($)</div>
              <div className="mt-1 font-mono text-base font-bold text-slate-200">$42,800</div>
              <div className="text-[10px] text-slate-500">Manual CSV export</div>
            </div>
            <div className="border border-slate-700 bg-[#272B33] p-2.5">
              <div className="text-[10px] uppercase text-slate-400">Churn</div>
              <div className="mt-1 font-mono text-base font-bold text-rose-300">4.8%</div>
              <div className="text-[10px] text-slate-500">Alert threshold off</div>
            </div>
          </div>

          <div className="flex-1 border border-slate-700 bg-[#252830] p-3">
            <div className="mb-2 text-[11px] font-bold text-slate-400">
              Raw Monthly Table (Click row to download .xls)
            </div>
            <div className="space-y-1.5 font-mono text-[10px] text-slate-400">
              <div className="flex justify-between border-b border-slate-700/70 pb-1">
                <span>2026-10 • North America</span>
                <span>$38,100.00</span>
              </div>
              <div className="flex justify-between border-b border-slate-700/70 pb-1">
                <span>2026-11 • North America</span>
                <span>$40,420.00</span>
              </div>
              <div className="flex justify-between">
                <span>2026-12 • North America</span>
                <span>$42,800.00</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0A0F1E] via-[#0E152B] to-[#090D1A] p-5 text-slate-100 select-none">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 text-xs">
          <div className="flex items-center gap-2">
            <span
              style={{ backgroundColor: accent.hex }}
              className="h-2.5 w-2.5 rounded-full"
            />
            <span className="font-extrabold tracking-tight">Revenue Intelligence v2 AI</span>
          </div>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
            ● Live Streaming
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 my-3">
          <div className="rounded-xl border border-slate-800 bg-[#11182D] p-3">
            <div className="text-[10px] font-semibold text-slate-400">Active Workspaces</div>
            <div className="mt-1 font-mono text-lg font-black text-white">28,940</div>
            <div className="text-[10px] font-bold text-emerald-400">+34.2% MoM</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#11182D] p-3">
            <div className="text-[10px] font-semibold text-slate-400">Net ARR Run-Rate</div>
            <div className="mt-1 font-mono text-lg font-black text-white">$1.42M</div>
            <div className="text-[10px] font-bold text-emerald-400">+18.6% NRR</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#11182D] p-3">
            <div className="text-[10px] font-semibold text-slate-400">Net Churn</div>
            <div className="mt-1 font-mono text-lg font-black text-emerald-400">0.9%</div>
            <div className="text-[10px] font-bold text-slate-400">AI Retention Active</div>
          </div>
        </div>

        <div className="flex-1 rounded-xl border border-slate-800 bg-[#101629] p-3.5">
          <div className="mb-2.5 flex items-center justify-between text-xs">
            <span className="font-bold">AI Cohort Velocity Forecast</span>
            <span
              style={{ color: accent.hex }}
              className="font-mono text-[11px] font-extrabold"
            >
              +48% Faster Activation
            </span>
          </div>
          <div className="flex h-20 items-end gap-2 pt-2">
            {[38, 46, 54, 63, 75, 86, 98].map((val, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                <div
                  style={{
                    height: `${val}%`,
                    backgroundColor: idx >= 5 ? accent.hex : `${accent.hex}66`
                  }}
                  className="w-full rounded-t-md transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // EXPORT SELF-CONTAINED <ProductTour /> JSX GENERATOR
  // ============================================================================

  const exportedProductTourJsx = useMemo(() => {
    const cleanSteps = hotspots.map((h, i) => ({
      step: i + 1,
      x: h.x,
      y: h.y,
      title: h.title,
      description: h.description,
      ctaLabel: h.ctaLabel || 'Next'
    }));

    return `import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

/**
 * Generated by TourCraft Studio — Interactive Product Demo & Lens Lab
 * Beacon Style: ${tunerConfig.beaconStyle} | Coachmark Theme: ${tunerConfig.coachmarkTheme}
 * Accent Color: ${accent.label} (${accent.hex})
 */
const TOUR_STEPS = ${JSON.stringify(cleanSteps, null, 2)};

export function ProductTour({ children }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(true);

  const current = TOUR_STEPS[activeIndex];
  if (!open || !current) return <div className="relative">{children}</div>;

  const placeLeft = current.x > 62;
  const placeAbove = current.y > 62;

  return (
    <div className="relative w-full overflow-hidden rounded-2xl">
      {/* Your Product UI Stage */}
      {children}

      {/* Interactive Hotspot Beacons */}
      {TOUR_STEPS.map((spot, idx) => {
        const isCurrent = idx === activeIndex;
        return (
          <button
            key={spot.step}
            type="button"
            onClick={() => setActiveIndex(idx)}
            style={{ left: \`\${spot.x}%\`, top: \`\${spot.y}%\`, backgroundColor: '${accent.hex}' }}
            className={\`absolute z-20 -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-xs font-extrabold text-white shadow-lg transition-transform \${
              isCurrent ? 'scale-115 ring-4 ring-white/30' : 'opacity-85 hover:scale-105'
            }\`}
          >
            {spot.step}
          </button>
        );
      })}

      {/* Floating Coachmark Tooltip Card */}
      <div
        style={{
          left: \`\${placeLeft ? Math.max(4, current.x - 42) : Math.min(55, Math.max(4, current.x - 4))}%\`,
          top: \`\${placeAbove ? Math.max(6, current.y - 38) : Math.min(56, current.y + 6)}%\`
        }}
        className="absolute z-30 w-80 rounded-2xl border border-slate-700/80 bg-[#101626]/95 p-4 text-slate-100 shadow-2xl backdrop-blur-xl"
      >
        <div className="mb-2 flex items-center justify-between">
          <span
            style={{ backgroundColor: '${accent.hex}25', color: '#E2E8F0' }}
            className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold"
          >
            Step {activeIndex + 1} of {TOUR_STEPS.length}
          </span>
          <button
            onClick={() => setOpen(false)}
            className="text-xs text-slate-400 hover:text-white"
          >
            Skip
          </button>
        </div>

        <h4 className="flex items-center gap-1.5 text-sm font-extrabold">
          <Sparkles className="h-3.5 w-3.5" style={{ color: '${accent.hex}' }} />
          <span>{current.title}</span>
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">
          {current.description}
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2.5">
          <button
            onClick={() =>
              setActiveIndex((i) => (i - 1 + TOUR_STEPS.length) % TOUR_STEPS.length)
            }
            className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-bold text-slate-200 hover:bg-slate-700"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Previous</span>
          </button>

          <button
            onClick={() => setActiveIndex((i) => (i + 1) % TOUR_STEPS.length)}
            style={{ backgroundColor: '${accent.hex}' }}
            className="inline-flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-extrabold text-white"
          >
            <span>{activeIndex === TOUR_STEPS.length - 1 ? 'Done' : 'Next Step'}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}`;
  }, [hotspots, tunerConfig.beaconStyle, tunerConfig.coachmarkTheme, accent]);

  const handleCopyJsx = async () => {
    try {
      await navigator.clipboard.writeText(exportedProductTourJsx);
      setCopiedJsx(true);
      tourAudio.playChime(soundEnabled);
      setTimeout(() => setCopiedJsx(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = exportedProductTourJsx;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedJsx(true);
      tourAudio.playChime(soundEnabled);
      setTimeout(() => setCopiedJsx(false), 2200);
    }
  };

  // ============================================================================
  // RENDER APPLICATION
  // ============================================================================

  return (
    <div
      className={`min-h-screen w-full overflow-x-hidden transition-colors duration-200 ${theme.shellBg}`}
    >
      {/* ==================================================================== */}
      {/* 1. TOP STUDIO HEADER                                                 */}
      {/* ==================================================================== */}
      <header
        className={`sticky top-0 z-40 border-b px-3 py-2.5 backdrop-blur-md lg:px-6 ${theme.headerBg}`}
      >
        <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-3">
          {/* Custom SVG Beacon-Target Logo + Title & Badge */}
          <div className="flex items-center gap-3">
            <div
              style={{
                background: `linear-gradient(135deg, ${accent.hex}, #38BDF8)`
              }}
              className="flex h-9 w-9 items-center justify-center rounded-xl p-0.5 shadow-md"
            >
              <div
                className={`flex h-full w-full items-center justify-center rounded-[10px] ${
                  theme.isLight ? 'bg-white' : 'bg-[#080C15]'
                }`}
              >
                <svg
                  viewBox="0 0 28 28"
                  className="h-5 w-5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="14"
                    cy="14"
                    r="10"
                    stroke={accent.hex}
                    strokeWidth="1.8"
                    strokeDasharray="3 2.5"
                  />
                  <circle
                    cx="14"
                    cy="14"
                    r="5.5"
                    stroke={accent.hex}
                    strokeWidth="1.8"
                  />
                  <circle cx="14" cy="14" r="2.3" fill={accent.hex} />
                </svg>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <h1 className="text-sm font-extrabold tracking-tight sm:text-base">
                TourCraft Studio
              </h1>
              <span
                style={{
                  borderColor: `${accent.hex}55`,
                  backgroundColor: `${accent.hex}18`,
                  color: theme.isLight ? accent.hex : '#E2E8F0'
                }}
                className="hidden items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex"
              >
                <Sparkles className="h-3 w-3" style={{ color: accent.hex }} />
                <span>Interactive Product Demo &amp; Lens Lab</span>
              </span>
            </div>
          </div>

          {/* 3 Studio Workspace Tabs */}
          <nav
            className={`flex flex-wrap items-center rounded-xl border p-0.5 ${theme.subPanelBg}`}
          >
            {[
              {
                id: 'walkthrough',
                label: 'Guided Hotspot Walkthrough',
                shortLabel: 'Hotspot Tour',
                Icon: MapPin
              },
              {
                id: 'compare',
                label: 'Before / After Split & X-Ray Loupe',
                shortLabel: 'Split & X-Ray Loupe',
                Icon: SplitSquareHorizontal
              },
              {
                id: 'tuner',
                label: 'Hotspot & Coachmark Tuner',
                shortLabel: 'Coachmark Tuner',
                Icon: Sliders
              }
            ].map(({ id, label, shortLabel, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => {
                    setActiveTab(id);
                    tourAudio.playPop(soundEnabled, 1);
                  }}
                  style={
                    active
                      ? { backgroundColor: accent.hex, color: '#FFFFFF' }
                      : undefined
                  }
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    active ? 'shadow-xs' : `${theme.mutedText} hover:opacity-100`
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden 2xl:inline">{label}</span>
                  <span className="2xl:hidden">{shortLabel}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: 3 Studio Backdrop Themes, Sound Toggle, Export JSX */}
          <div className="flex items-center gap-2">
            <div
              className={`hidden md:flex items-center rounded-xl border p-0.5 ${theme.subPanelBg}`}
            >
              {Object.values(STUDIO_THEMES).map((th) => {
                const active = themeId === th.id;
                return (
                  <button
                    key={th.id}
                    onClick={() => {
                      setThemeId(th.id);
                      tourAudio.playPop(soundEnabled, 2);
                    }}
                    style={
                      active
                        ? { backgroundColor: accent.hex, color: '#FFFFFF' }
                        : undefined
                    }
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                      active ? 'font-bold' : `${theme.mutedText} hover:opacity-100`
                    }`}
                  >
                    <span className="hidden xl:inline">{th.label}</span>
                    <span className="xl:hidden">{th.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) tourAudio.playChime(true);
              }}
              title={soundEnabled ? 'Tactile Pops: ON' : 'Tactile Pops: OFF'}
              className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${theme.mutedBtn}`}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-emerald-400" />
              ) : (
                <VolumeX className="h-4 w-4 opacity-50" />
              )}
              <span className="hidden sm:inline">{soundEnabled ? 'Sound' : 'Muted'}</span>
            </button>

            {/* Primary Export ProductTour JSX Button */}
            <button
              onClick={() => {
                setCopiedJsx(false);
                setExportModalOpen(true);
                tourAudio.playChime(soundEnabled);
              }}
              style={{ backgroundColor: accent.hex }}
              className="flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white shadow-md transition hover:opacity-95"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Export ProductTour JSX</span>
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* TAB 1: GUIDED HOTSPOT WALKTHROUGH (DEFAULT VIEW)                     */}
      {/* ==================================================================== */}
      {activeTab === 'walkthrough' && (
        <main className="mx-auto grid max-w-[1480px] grid-cols-1 gap-5 px-3 py-5 lg:grid-cols-12 lg:px-6">
          {/* Left / Center: Interactive SaaS Product Stage + Hotspot Beacons */}
          <section className="space-y-3 lg:col-span-8">
            {/* Stage Controls Toolbar */}
            <div
              className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 ${theme.panelBg}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                {/* Auto-Play Tour Toggle */}
                <button
                  onClick={() => {
                    const next = !autoPlayTour;
                    setAutoPlayTour(next);
                    if (next) setAuthoringMode(false);
                    tourAudio.playPop(soundEnabled, activeStepIdx);
                  }}
                  style={
                    autoPlayTour
                      ? { backgroundColor: accent.hex, color: '#FFFFFF' }
                      : undefined
                  }
                  className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                    autoPlayTour ? 'border-transparent shadow-xs' : theme.mutedBtn
                  }`}
                >
                  {autoPlayTour ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause Auto-Play</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Auto-Play Tour</span>
                    </>
                  )}
                </button>

                {/* Authoring Mode Toggle ("Add / Edit Hotspots") */}
                <button
                  onClick={() => {
                    const next = !authoringMode;
                    setAuthoringMode(next);
                    if (next) setAutoPlayTour(false);
                    tourAudio.playChime(soundEnabled);
                  }}
                  style={
                    authoringMode
                      ? {
                          borderColor: accent.hex,
                          backgroundColor: `${accent.hex}22`,
                          color: theme.isLight ? accent.hex : '#FFFFFF'
                        }
                      : undefined
                  }
                  className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                    authoringMode ? '' : theme.mutedBtn
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" style={{ color: accent.hex }} />
                  <span>
                    {authoringMode
                      ? 'Authoring Mode ON (Click Stage to Drop Pin)'
                      : 'Add / Edit Hotspots'}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className={`font-mono text-[11px] ${theme.mutedText}`}>
                  {hotspots.length} hotspots active
                </span>
                <button
                  onClick={() => {
                    setHotspots(DEFAULT_HOTSPOTS);
                    setActiveStepIdx(0);
                    tourAudio.playPop(soundEnabled, 0);
                  }}
                  title="Reset Default Tour"
                  className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold ${theme.mutedBtn}`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              </div>
            </div>

            {/* Interactive SaaS Product Stage Canvas */}
            <div
              ref={stageRef}
              onClick={handleStageClick}
              className={`relative min-h-[540px] w-full overflow-hidden rounded-2xl border select-none ${
                authoringMode ? 'cursor-crosshair' : ''
              } ${theme.stageBg}`}
            >
              {/* Authoring Mode Banner Hint */}
              {authoringMode && (
                <div
                  style={{ backgroundColor: accent.hex }}
                  className="absolute top-3 left-1/2 z-30 -translate-x-1/2 flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-extrabold text-white shadow-lg"
                >
                  <MousePointer className="h-3 w-3" />
                  <span>Click anywhere on the product UI to drop a new numbered hotspot</span>
                </div>
              )}

              {/* Miniature SaaS / AI Workspace Interface (Always Crisp Dark Product Canvas) */}
              <div className="grid min-h-[540px] grid-cols-12 bg-[#0A0E19] text-slate-100">
                {/* Miniature Left Sidebar */}
                <div
                  style={
                    activeHotspot?.zoneId === 'sidebar'
                      ? { boxShadow: `inset 0 0 0 2px ${accent.hex}` }
                      : undefined
                  }
                  className="col-span-3 border-r border-slate-800/90 bg-[#0D1322] p-3.5 transition-shadow"
                >
                  <div className="mb-4 flex items-center gap-2">
                    <div
                      style={{ backgroundColor: accent.hex }}
                      className="flex h-6 w-6 items-center justify-center rounded-lg text-[11px] font-black text-white"
                    >
                      N
                    </div>
                    <div>
                      <div className="text-xs font-extrabold">NovaOps AI</div>
                      <div className="text-[10px] text-slate-400">Production • EU-1</div>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-[11px]">
                    {[
                      { label: 'Command Center', active: true },
                      { label: 'AI Agent Flows', active: false },
                      { label: 'Cohort Funnels', active: false },
                      { label: 'Edge Deployments', active: false },
                      { label: 'Audit & Security', active: false }
                    ].map((nav) => (
                      <div
                        key={nav.label}
                        style={
                          nav.active
                            ? { backgroundColor: `${accent.hex}25`, color: '#FFFFFF' }
                            : undefined
                        }
                        className={`rounded-lg px-2.5 py-1.5 font-semibold ${
                          nav.active ? '' : 'text-slate-400'
                        }`}
                      >
                        {nav.label}
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 rounded-xl border border-slate-800 bg-[#121A2F] p-2.5 text-[10px]">
                    <div className="font-bold text-slate-300">Workspace Quota</div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        style={{ width: '74%', backgroundColor: accent.hex }}
                        className="h-full rounded-full"
                      />
                    </div>
                    <div className="mt-1 font-mono text-slate-400">740k / 1M events</div>
                  </div>
                </div>

                {/* Miniature Right Product Workspace */}
                <div className="col-span-9 flex flex-col justify-between gap-4 p-4 sm:p-5">
                  {/* Top Live Metrics Strip */}
                  <div
                    style={
                      activeHotspot?.zoneId === 'metrics'
                        ? { boxShadow: `0 0 0 2px ${accent.hex}` }
                        : undefined
                    }
                    className="grid grid-cols-3 gap-3 rounded-xl p-1 transition-shadow"
                  >
                    <div className="rounded-xl border border-slate-800 bg-[#101729] p-3">
                      <div className="text-[10px] font-semibold text-slate-400">
                        Live Activation Rate
                      </div>
                      <div className="mt-1 font-mono text-lg font-black text-white">
                        68.4%
                      </div>
                      <div className="text-[10px] font-bold text-emerald-400">
                        +14.2% vs last wk
                      </div>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-[#101729] p-3">
                      <div className="text-[10px] font-semibold text-slate-400">
                        Net Expansion MRR
                      </div>
                      <div className="mt-1 font-mono text-lg font-black text-white">
                        $94,250
                      </div>
                      <div className="text-[10px] font-bold text-emerald-400">
                        +22.8% MoM
                      </div>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-[#101729] p-3">
                      <div className="text-[10px] font-semibold text-slate-400">
                        Global Edge Latency
                      </div>
                      <div className="mt-1 font-mono text-lg font-black text-white">
                        19 ms
                      </div>
                      <div className="text-[10px] font-bold text-slate-400">
                        28 POPs Online
                      </div>
                    </div>
                  </div>

                  {/* Middle Row: AI Copilot Action Bar + Edge Deployment Status Panel */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div
                      style={
                        activeHotspot?.zoneId === 'aiBar'
                          ? { boxShadow: `0 0 0 2px ${accent.hex}` }
                          : undefined
                      }
                      className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#101729] p-3.5 sm:col-span-7 transition-shadow"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-extrabold">
                          <Sparkles className="h-3.5 w-3.5" style={{ color: accent.hex }} />
                          <span>AI Copilot Workflow Prompt</span>
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          Model: Nova-2.5
                        </span>
                      </div>

                      <div className="my-2.5 rounded-lg border border-slate-700/80 bg-[#0A0F1D] px-3 py-2 font-mono text-[11px] text-slate-300">
                        &gt; Segment trial users who completed 3+ API calls and trigger onboarding
                        tour...
                      </div>

                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-emerald-400 font-semibold">
                          ✓ 1,420 matching accounts
                        </span>
                        <span
                          style={{ backgroundColor: accent.hex }}
                          className="rounded-lg px-2.5 py-1 font-bold text-white"
                        >
                          Run Agent
                        </span>
                      </div>
                    </div>

                    <div
                      style={
                        activeHotspot?.zoneId === 'deploy'
                          ? { boxShadow: `0 0 0 2px ${accent.hex}` }
                          : undefined
                      }
                      className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#101729] p-3.5 sm:col-span-5 transition-shadow"
                    >
                      <div className="text-xs font-extrabold">Edge Canary Guard</div>
                      <div className="my-2 space-y-1.5 font-mono text-[10px]">
                        <div className="flex justify-between text-slate-300">
                          <span>us-east-1</span>
                          <span className="text-emerald-400">100% • 14ms</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>eu-central-1</span>
                          <span className="text-emerald-400">100% • 19ms</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>ap-south-1</span>
                          <span className="text-emerald-400">100% • 22ms</span>
                        </div>
                      </div>
                      <div className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-center font-mono text-[10px] font-bold text-emerald-400">
                        Zero-Downtime Verified
                      </div>
                    </div>
                  </div>

                  {/* Bottom Activity & Audit Stream */}
                  <div
                    style={
                      activeHotspot?.zoneId === 'activity'
                        ? { boxShadow: `0 0 0 2px ${accent.hex}` }
                        : undefined
                    }
                    className="rounded-xl border border-slate-800 bg-[#101729] p-3.5 transition-shadow"
                  >
                    <div className="mb-2 flex items-center justify-between text-xs font-extrabold">
                      <span>Verified Milestone &amp; Audit Stream</span>
                      <span className="font-mono text-[10px] text-slate-400">
                        SHA-256 Signed
                      </span>
                    </div>
                    <div className="space-y-1.5 font-mono text-[11px] text-slate-300">
                      <div className="flex items-center justify-between rounded-lg bg-[#0B101E] px-2.5 py-1.5">
                        <span>✓ Acme Corp upgraded to Enterprise Tier</span>
                        <span className="text-slate-500">12s ago</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-[#0B101E] px-2.5 py-1.5">
                        <span>✓ Guided Walkthrough v3.1 promoted to 100% traffic</span>
                        <span className="text-slate-500">2m ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlaid Pulsing Hotspot Beacons */}
              {hotspots.map((spot, idx) =>
                renderHotspotBeacon(spot, idx, idx === activeStepIdx, (e) => {
                  e.stopPropagation();
                  setAutoPlayTour(false);
                  setActiveStepIdx(idx);
                  tourAudio.playPop(soundEnabled, idx);
                })
              )}

              {/* Floating Coachmark Tooltip Card */}
              {activeHotspot &&
                renderCoachmarkCard(activeHotspot, activeStepIdx, hotspots.length, false)}
            </div>
          </section>

          {/* Right Sidebar: Step Sequence & Hotspot Content Editor */}
          <aside className={`space-y-4 rounded-2xl border p-4 lg:col-span-4 ${theme.panelBg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4" style={{ color: accent.hex }} />
                <h2 className="text-sm font-extrabold">Walkthrough Steps &amp; Editor</h2>
              </div>
              <span className={`font-mono text-[11px] ${theme.mutedText}`}>
                {hotspots.length} steps
              </span>
            </div>

            {/* Ordered List of Tour Steps */}
            <div className="max-h-[250px] space-y-1.5 overflow-y-auto pr-1">
              {hotspots.length === 0 ? (
                <div
                  className={`rounded-xl border border-dashed p-5 text-center text-xs ${theme.subPanelBg}`}
                >
                  <p className="font-bold">No hotspots on canvas</p>
                  <p className={`mt-1 ${theme.mutedText}`}>
                    Enable &ldquo;Add / Edit Hotspots&rdquo; and click the canvas to drop a pin.
                  </p>
                </div>
              ) : (
                hotspots.map((spot, idx) => {
                  const selected = idx === activeStepIdx;
                  return (
                    <div
                      key={spot.id}
                      onClick={() => {
                        setActiveStepIdx(idx);
                        setAutoPlayTour(false);
                        tourAudio.playPop(soundEnabled, idx);
                      }}
                      style={
                        selected
                          ? {
                              borderColor: accent.hex,
                              backgroundColor: `${accent.hex}18`
                            }
                          : undefined
                      }
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition ${
                        selected ? '' : theme.subPanelBg
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{ backgroundColor: accent.hex }}
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white"
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-bold">{spot.title}</div>
                          <div className={`font-mono text-[10px] ${theme.mutedText}`}>
                            X: {spot.x}% • Y: {spot.y}%
                          </div>
                        </div>
                      </div>

                      {/* Reorder & Delete Controls */}
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex shrink-0 items-center gap-1"
                      >
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveHotspotStep(idx, -1)}
                          title="Move Step Up"
                          className={`rounded-lg border px-1.5 py-0.5 text-[10px] font-bold disabled:opacity-30 ${theme.mutedBtn}`}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          disabled={idx === hotspots.length - 1}
                          onClick={() => moveHotspotStep(idx, 1)}
                          title="Move Step Down"
                          className={`rounded-lg border px-1.5 py-0.5 text-[10px] font-bold disabled:opacity-30 ${theme.mutedBtn}`}
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteHotspotStep(idx)}
                          title="Delete Hotspot"
                          className="rounded-lg p-1 text-rose-400 transition hover:bg-rose-500/15"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Active Hotspot Property Inspector */}
            {activeHotspot && (
              <div className={`space-y-3 rounded-xl border p-3.5 text-xs ${theme.subPanelBg}`}>
                <div className="flex items-center justify-between">
                  <span className="font-extrabold">
                    Edit Step #{activeStepIdx + 1} Details
                  </span>
                  <span className="font-mono text-[10px] opacity-70">
                    ({activeHotspot.x}%, {activeHotspot.y}%)
                  </span>
                </div>

                <div>
                  <label className="mb-1 block font-bold opacity-80">Step Title</label>
                  <input
                    type="text"
                    value={activeHotspot.title}
                    onChange={(e) => updateActiveHotspotField('title', e.target.value)}
                    className={`w-full rounded-xl border px-3 py-1.5 font-semibold outline-none ${theme.inputBg}`}
                  />
                </div>

                <div>
                  <label className="mb-1 block font-bold opacity-80">
                    Benefit Description
                  </label>
                  <textarea
                    rows={3}
                    value={activeHotspot.description}
                    onChange={(e) =>
                      updateActiveHotspotField('description', e.target.value)
                    }
                    className={`w-full rounded-xl border px-3 py-1.5 font-medium outline-none ${theme.inputBg}`}
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="mb-1 block font-bold opacity-80">CTA Badge</label>
                    <input
                      type="text"
                      value={activeHotspot.ctaLabel || ''}
                      onChange={(e) =>
                        updateActiveHotspotField('ctaLabel', e.target.value)
                      }
                      className={`w-full rounded-xl border px-2.5 py-1.5 font-semibold outline-none ${theme.inputBg}`}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold opacity-80">X Pos (%)</label>
                    <input
                      type="number"
                      min={5}
                      max={95}
                      value={activeHotspot.x}
                      onChange={(e) =>
                        updateActiveHotspotField(
                          'x',
                          Math.min(95, Math.max(5, Number(e.target.value) || 5))
                        )
                      }
                      className={`w-full rounded-xl border px-2.5 py-1.5 font-mono font-bold outline-none ${theme.inputBg}`}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-bold opacity-80">Y Pos (%)</label>
                    <input
                      type="number"
                      min={8}
                      max={92}
                      value={activeHotspot.y}
                      onChange={(e) =>
                        updateActiveHotspotField(
                          'y',
                          Math.min(92, Math.max(8, Number(e.target.value) || 8))
                        )
                      }
                      className={`w-full rounded-xl border px-2.5 py-1.5 font-mono font-bold outline-none ${theme.inputBg}`}
                    />
                  </div>
                </div>
              </div>
            )}
          </aside>
        </main>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: BEFORE / AFTER SPLIT & X-RAY LOUPE                            */}
      {/* ==================================================================== */}
      {activeTab === 'compare' && (
        <main className="mx-auto max-w-[1480px] space-y-4 px-3 py-5 lg:px-6">
          {/* Scenario Selector & Inspection Mode Toolbar */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5 ${theme.panelBg}`}
          >
            {/* 3 Switchable Comparison Scenarios */}
            <div className="flex flex-wrap items-center gap-1.5">
              {COMPARISON_SCENARIOS.map((sc) => {
                const active = comparisonPresetId === sc.id;
                return (
                  <button
                    key={sc.id}
                    onClick={() => {
                      setComparisonPresetId(sc.id);
                      tourAudio.playPop(soundEnabled, 2);
                    }}
                    style={
                      active
                        ? { backgroundColor: accent.hex, color: '#FFFFFF' }
                        : undefined
                    }
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      active ? 'border-transparent shadow-xs' : theme.mutedBtn
                    }`}
                  >
                    <span className="hidden xl:inline">{sc.label}</span>
                    <span className="xl:hidden">{sc.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* 2 Interactive Inspection Modes */}
            <div
              className={`flex items-center rounded-xl border p-0.5 ${theme.subPanelBg}`}
            >
              <button
                onClick={() => {
                  setInspectMode('split');
                  tourAudio.playChime(soundEnabled);
                }}
                style={
                  inspectMode === 'split'
                    ? { backgroundColor: accent.hex, color: '#FFFFFF' }
                    : undefined
                }
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  inspectMode === 'split' ? 'shadow-xs' : theme.mutedText
                }`}
              >
                <SplitSquareHorizontal className="h-3.5 w-3.5" />
                <span>Draggable Split Curtain</span>
              </button>

              <button
                onClick={() => {
                  setInspectMode('loupe');
                  tourAudio.playChime(soundEnabled);
                }}
                style={
                  inspectMode === 'loupe'
                    ? { backgroundColor: accent.hex, color: '#FFFFFF' }
                    : undefined
                }
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  inspectMode === 'loupe' ? 'shadow-xs' : theme.mutedText
                }`}
              >
                <Search className="h-3.5 w-3.5" />
                <span>Circular X-Ray Hover Loupe</span>
              </button>
            </div>
          </div>

          {/* Interactive Comparison Stage */}
          <div className={`rounded-2xl border p-4 ${theme.panelBg}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-slate-500/20 px-2.5 py-1 font-mono font-bold">
                  BEFORE:{' '}
                  {
                    (
                      COMPARISON_SCENARIOS.find((c) => c.id === comparisonPresetId) ||
                      COMPARISON_SCENARIOS[0]
                    ).beforeBadge
                  }
                </span>
                <span
                  style={{ backgroundColor: `${accent.hex}25`, color: theme.isLight ? accent.hex : '#E2E8F0' }}
                  className="rounded-lg px-2.5 py-1 font-mono font-bold"
                >
                  AFTER:{' '}
                  {
                    (
                      COMPARISON_SCENARIOS.find((c) => c.id === comparisonPresetId) ||
                      COMPARISON_SCENARIOS[0]
                    ).afterBadge
                  }
                </span>
              </div>

              {inspectMode === 'split' ? (
                <div className="flex items-center gap-1.5">
                  <span className={`font-mono text-[11px] ${theme.mutedText}`}>
                    Split: {Math.round(splitPercent)}%
                  </span>
                  {[25, 50, 75].map((snap) => (
                    <button
                      key={snap}
                      onClick={() => setSplitPercent(snap)}
                      className={`rounded-lg border px-2 py-0.5 font-mono text-[11px] font-bold ${theme.mutedBtn}`}
                    >
                      {snap}%
                    </button>
                  ))}
                </div>
              ) : (
                <span className={`font-mono text-[11px] ${theme.mutedText}`}>
                  Move cursor across the Before interface to inspect the After upgrade via X-Ray Lens
                </span>
              )}
            </div>

            {/* Aligned Dual-Layer Stage */}
            <div
              ref={compareBoxRef}
              onPointerDown={(e) => {
                if (inspectMode === 'split') {
                  setIsDraggingSplit(true);
                  updateSplitFromClientX(e.clientX);
                }
              }}
              onPointerMove={handleLoupeMove}
              onPointerLeave={() => setLoupePos((p) => ({ ...p, active: false }))}
              className={`relative h-[440px] w-full overflow-hidden rounded-2xl border border-slate-700/80 ${
                inspectMode === 'split' ? 'cursor-ew-resize' : 'cursor-none'
              }`}
            >
              {/* Base Layer: BEFORE UI */}
              <div className="absolute inset-0 h-full w-full">
                {renderScenarioVisual('before')}
              </div>

              {/* Top Layer: AFTER UI (Clipped by Split Curtain OR Circular X-Ray Loupe) */}
              <div
                style={
                  inspectMode === 'split'
                    ? {
                        clipPath: `inset(0 0 0 ${splitPercent}%)`
                      }
                    : {
                        clipPath: `circle(${loupePos.active ? 125 : 95}px at ${loupePos.x}px ${loupePos.y}px)`
                      }
                }
                className="pointer-events-none absolute inset-0 h-full w-full transition-[clip-path] duration-75 ease-out"
              >
                {renderScenarioVisual('after')}
              </div>

              {/* Mode 1 Visual Handle: Draggable Vertical Split Curtain Line */}
              {inspectMode === 'split' && (
                <div
                  style={{ left: `${splitPercent}%`, backgroundColor: accent.hex }}
                  className="pointer-events-none absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 shadow-[0_0_20px_rgba(0,0,0,0.9)]"
                >
                  <div
                    style={{ backgroundColor: accent.hex }}
                    className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-white shadow-xl"
                  >
                    <SplitSquareHorizontal className="h-4 w-4" />
                  </div>
                  <div
                    style={{ backgroundColor: accent.hex }}
                    className="absolute top-3 left-1/2 -translate-x-1/2 rounded-full border border-white/40 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-white shadow-md"
                  >
                    {Math.round(splitPercent)}%
                  </div>
                </div>
              )}

              {/* Mode 2 Visual Ring: Circular X-Ray Hover Loupe Border */}
              {inspectMode === 'loupe' && (
                <div
                  style={{
                    left: `${loupePos.x}px`,
                    top: `${loupePos.y}px`,
                    width: `${loupePos.active ? 250 : 190}px`,
                    height: `${loupePos.active ? 250 : 190}px`,
                    borderColor: accent.hex,
                    boxShadow: `0 0 0 3px rgba(255,255,255,0.85), 0 18px 45px rgba(0,0,0,0.75)`
                  }}
                  className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-[width,height] duration-150"
                >
                  <span
                    style={{ backgroundColor: accent.hex }}
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-white shadow"
                  >
                    X-RAY AFTER
                  </span>
                </div>
              )}
            </div>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: HOTSPOT & COACHMARK TUNER                                     */}
      {/* ==================================================================== */}
      {activeTab === 'tuner' && (
        <main className="mx-auto grid max-w-[1480px] grid-cols-1 gap-5 px-3 py-5 lg:grid-cols-12 lg:px-6">
          {/* Left Controls: Beacon Animation, Coachmark Card Theme, Progress Style, Accents */}
          <section className={`space-y-5 rounded-2xl border p-5 lg:col-span-5 ${theme.panelBg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="h-4 w-4" style={{ color: accent.hex }} />
                <h2 className="text-sm font-extrabold">Hotspot &amp; Coachmark Tuner</h2>
              </div>
              <button
                onClick={() => {
                  setTunerConfig(DEFAULT_TUNER_CONFIG);
                  tourAudio.playPop(soundEnabled, 0);
                }}
                className={`flex items-center gap-1 rounded-xl border px-2.5 py-1 text-xs font-bold ${theme.mutedBtn}`}
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Beacon Animation Style */}
            <div>
              <label className="mb-1.5 block text-xs font-bold opacity-80">
                Beacon Animation Style
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'radar', label: 'Radar Pulse Ring' },
                  { id: 'pill', label: 'Solid Pill Badge' },
                  { id: 'dot', label: 'Minimal Glowing Dot' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setTunerConfig((p) => ({ ...p, beaconStyle: opt.id }));
                      tourAudio.playPop(soundEnabled, 1);
                    }}
                    style={
                      tunerConfig.beaconStyle === opt.id
                        ? { backgroundColor: accent.hex, color: '#FFFFFF' }
                        : undefined
                    }
                    className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition ${
                      tunerConfig.beaconStyle === opt.id
                        ? 'border-transparent'
                        : theme.mutedBtn
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Coachmark Card Theme */}
            <div>
              <label className="mb-1.5 block text-xs font-bold opacity-80">
                Coachmark Card Theme
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'frostedDark', label: 'Frosted Dark Glass' },
                  { id: 'crispWhite', label: 'Pure Crisp White' },
                  { id: 'brandFill', label: 'Brand Accent Fill' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setTunerConfig((p) => ({ ...p, coachmarkTheme: opt.id }));
                      tourAudio.playPop(soundEnabled, 2);
                    }}
                    style={
                      tunerConfig.coachmarkTheme === opt.id
                        ? { backgroundColor: accent.hex, color: '#FFFFFF' }
                        : undefined
                    }
                    className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition ${
                      tunerConfig.coachmarkTheme === opt.id
                        ? 'border-transparent'
                        : theme.mutedBtn
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Progress Indicator Style */}
            <div>
              <label className="mb-1.5 block text-xs font-bold opacity-80">
                Progress Indicator Style
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'counter', label: 'Step Counter' },
                  { id: 'bar', label: 'Segmented Progress Bar' },
                  { id: 'dots', label: 'Dots' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setTunerConfig((p) => ({ ...p, progressStyle: opt.id }));
                      tourAudio.playPop(soundEnabled, 3);
                    }}
                    style={
                      tunerConfig.progressStyle === opt.id
                        ? { backgroundColor: accent.hex, color: '#FFFFFF' }
                        : undefined
                    }
                    className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition ${
                      tunerConfig.progressStyle === opt.id
                        ? 'border-transparent'
                        : theme.mutedBtn
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 5 Brand Accent Swatches */}
            <div>
              <label className="mb-2 block text-xs font-bold opacity-80">
                Brand Accent Color
              </label>
              <div className="flex flex-wrap gap-2">
                {ACCENT_SWATCHES.map((sw) => {
                  const selected = tunerConfig.accentId === sw.id;
                  return (
                    <button
                      key={sw.id}
                      onClick={() => {
                        setTunerConfig((p) => ({ ...p, accentId: sw.id }));
                        tourAudio.playChime(soundEnabled);
                      }}
                      style={selected ? { borderColor: sw.hex } : undefined}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        selected ? 'ring-2 ring-offset-1 ring-offset-transparent' : theme.mutedBtn
                      }`}
                    >
                      <span
                        style={{ backgroundColor: sw.hex }}
                        className="h-3.5 w-3.5 rounded-full"
                      />
                      <span>{sw.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Right Split Preview Stage */}
          <section
            className={`flex flex-col items-center justify-center gap-8 rounded-2xl border p-6 lg:col-span-7 ${theme.stageBg}`}
          >
            <div className="flex items-center gap-2 text-xs font-bold opacity-75">
              <Eye className="h-4 w-4" style={{ color: accent.hex }} />
              <span>Live Beacon &amp; Coachmark Component Preview</span>
            </div>

            {/* Live Beacon Strip */}
            <div className="relative flex h-16 w-full max-w-md items-center justify-around rounded-2xl border border-slate-700/60 bg-[#0C111E]">
              {[0, 1, 2].map((idx) =>
                renderHotspotBeacon(
                  { id: `preview-${idx}`, x: 22 + idx * 28, y: 50, title: `Step ${idx + 1}` },
                  idx,
                  idx === activeStepIdx % 3,
                  () => {
                    setActiveStepIdx(idx % Math.max(1, hotspots.length));
                    tourAudio.playPop(soundEnabled, idx);
                  }
                )
              )}
            </div>

            {/* Live Coachmark Card Preview */}
            {renderCoachmarkCard(
              activeHotspot || DEFAULT_HOTSPOTS[0],
              activeStepIdx,
              Math.max(1, hotspots.length),
              true
            )}
          </section>
        </main>
      )}

      {/* ==================================================================== */}
      {/* 5. "EXPORT PRODUCTTOUR JSX" MODAL                                    */}
      {/* ==================================================================== */}
      {exportModalOpen && (
        <div
          onClick={() => setExportModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${theme.panelBg}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-500/20 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div
                  style={{ backgroundColor: `${accent.hex}25`, color: accent.hex }}
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                >
                  <Code2 className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold">
                    Export &lt;ProductTour /&gt; JSX Component
                  </h3>
                  <p className={`text-xs ${theme.mutedText}`}>
                    Zero external dependencies • Embeds {hotspots.length} hotspot coordinates &amp;{' '}
                    {accent.label} styling
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyJsx}
                  style={!copiedJsx ? { backgroundColor: accent.hex } : undefined}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white transition ${
                    copiedJsx ? 'bg-emerald-600' : 'hover:opacity-95'
                  }`}
                >
                  {copiedJsx ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy JSX Code</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setExportModalOpen(false)}
                  className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold ${theme.mutedBtn}`}
                >
                  Close
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-5">
              <pre
                className={`overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed ${
                  theme.isLight
                    ? 'border-stone-200 bg-stone-950 text-stone-100'
                    : 'border-slate-800 bg-[#05070D] text-slate-200'
                }`}
              >
                <code>{exportedProductTourJsx}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}