import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Bot,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ImagePlus,
  Loader2,
  Mic,
  Pause,
  Play,
  Send,
  SkipForward,
  Sparkles,
  Square,
  SwitchCamera,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import { apiRequest } from '../lib/api';

interface ExecutedAction {
  tool: string;
  label: string;
  ok: boolean;
  summary: string;
}

interface PendingImageAttachment {
  base64: string;
  mimeType: string;
  previewDataUrl: string;
  name?: string;
}

interface QuranRecitationTrack {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  audioUrl: string;
  ayahText: string | null;
}

type RecitationPauseMode = 'none' | 'fixed' | 'auto_ayah';

interface QuranRecitationPayload {
  reciterId?: string;
  reciterName: string;
  surahNumber: number;
  surahName: string;
  fromAyah: number;
  toAyah: number;
  pauseMode?: RecitationPauseMode;
  pauseSeconds?: number | null;
  tracks: QuranRecitationTrack[];
}

interface ChatItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  viaVoice?: boolean;
  imageDataUrl?: string | null;
  failed?: boolean;
  actions?: ExecutedAction[];
  recitation?: QuranRecitationPayload | null;
  audioBase64?: string | null;
  createdAt: string;
}

interface AIVoiceAssistantProps {
  isSheikh: boolean;
  isTeam: boolean;
  aiEnabled: boolean;
  onActionsExecuted?: () => Promise<void> | void;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const idx = dataUrl.indexOf(',');
      resolve(idx >= 0 ? dataUrl.slice(idx + 1) : dataUrl);
    };
    reader.onerror = () => reject(new Error('تعذر قراءة التسجيل الصوتي.'));
    reader.readAsDataURL(blob);
  });
}

function compressImageDataUrl(dataUrl: string, name?: string): Promise<PendingImageAttachment> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1280;
      let width = img.naturalWidth || img.width;
      let height = img.naturalHeight || img.height;
      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, width);
      canvas.height = Math.max(1, height);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('تعذر تجهيز الصورة للمعالجة.'));
        return;
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const compressedUrl = canvas.toDataURL('image/jpeg', 0.82);
      const commaIdx = compressedUrl.indexOf(',');
      const base64 = commaIdx >= 0 ? compressedUrl.slice(commaIdx + 1) : compressedUrl;
      resolve({
        base64,
        mimeType: 'image/jpeg',
        previewDataUrl: compressedUrl,
        name,
      });
    };
    img.onerror = () => reject(new Error('تعذر قراءة الصورة المختارة.'));
    img.src = dataUrl;
  });
}

function readFileAsCompressedImage(file: File): Promise<PendingImageAttachment> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('يرجى اختيار ملف صورة صالح فقط.'));
      return;
    }
    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const rawUrl = typeof reader.result === 'string' ? reader.result : '';
        if (!rawUrl) throw new Error('تعذر قراءة الصورة.');
        const compressed = await compressImageDataUrl(rawUrl, file.name);
        resolve(compressed);
      } catch (err) {
        reject(err instanceof Error ? err : new Error('تعذر تجهيز الصورة.'));
      }
    };
    reader.onerror = () => reject(new Error('تعذر قراءة ملف الصورة.'));
    reader.readAsDataURL(file);
  });
}

export const AIVoiceAssistant: React.FC<AIVoiceAssistantProps> = ({
  isSheikh,
  isTeam,
  aiEnabled,
  onActionsExecuted,
}) => {
  const [messages, setMessages] = useState<ChatItem[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: isSheikh
        ? 'أهلاً بكم فضيلة الشيخ! أنا المساعد الصوتي التنفيذي للمنصة. يمكنك التحدث معي بالصوت أو الكتابة أو إرفاق صورة وسأنفذ أوامرك مباشرة على إعدادات المنصة والطلاب والمعلمين والحلقات والحضور والنقاط والأوراد.'
        : 'أهلاً بك! أنا المساعد الذكي للمنصة، يمكنك التحدث معي بالصوت أو الكتابة أو تصوير/إرفاق صورة للاستشارة والمتابعة.',
      createdAt: new Date().toISOString(),
    },
  ]);
  const [prompt, setPrompt] = useState('');
  const [pendingImage, setPendingImage] = useState<PendingImageAttachment | null>(null);
  const [zoomedImageUrl, setZoomedImageUrl] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  // Live Camera Modal State
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraFacingMode, setCameraFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameraStarting, setCameraStarting] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nativeCameraInputRef = useRef<HTMLInputElement | null>(null);
  const pendingImageRef = useRef<PendingImageAttachment | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const cancelRecordRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    pendingImageRef.current = pendingImage;
  }, [pendingImage]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const stopCameraStream = () => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((t) => t.stop());
      cameraStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const recitationAudioRef = useRef<HTMLAudioElement | null>(null);
  const preloadedAudiosRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const preloadedMsgIdRef = useRef<string | null>(null);
  const recitationPauseTimerRef = useRef<number | null>(null);
  const [activeRecitation, setActiveRecitation] = useState<{
    msgId: string;
    trackIndex: number;
    isPlaying: boolean;
  } | null>(null);
  const [recitationPause, setRecitationPause] = useState<{
    msgId: string;
    nextTrackIndex: number;
    remainingSeconds: number;
    totalSeconds: number;
    mode: 'fixed' | 'auto_ayah';
  } | null>(null);
  const [recitationGapOverrides, setRecitationGapOverrides] = useState<
    Record<string, { pauseMode: RecitationPauseMode; pauseSeconds: number }>
  >({});
  const recitationGapOverridesRef = useRef<
    Record<string, { pauseMode: RecitationPauseMode; pauseSeconds: number }>
  >({});

  const clearPreloadedAudios = () => {
    preloadedAudiosRef.current.forEach((el) => {
      el.onended = null;
      el.onerror = null;
      el.pause();
    });
    preloadedAudiosRef.current.clear();
    preloadedMsgIdRef.current = null;
  };

  const clearRecitationPauseTimer = () => {
    if (recitationPauseTimerRef.current !== null) {
      window.clearInterval(recitationPauseTimerRef.current);
      recitationPauseTimerRef.current = null;
    }
    setRecitationPause(null);
  };

  const getEffectiveGapSetting = (
    msgId: string,
    recitation: QuranRecitationPayload
  ): { pauseMode: RecitationPauseMode; pauseSeconds: number } => {
    const override = recitationGapOverridesRef.current[msgId];
    if (override) return override;
    const mode: RecitationPauseMode =
      recitation.pauseMode === 'fixed' || recitation.pauseMode === 'auto_ayah'
        ? recitation.pauseMode
        : 'none';
    const sec =
      typeof recitation.pauseSeconds === 'number' && Number.isFinite(recitation.pauseSeconds)
        ? Math.min(60, Math.max(1, Math.round(recitation.pauseSeconds)))
        : 5;
    return { pauseMode: mode, pauseSeconds: sec };
  };

  const preloadUpcomingTracks = (msgId: string, recitation: QuranRecitationPayload, fromIdx: number) => {
    if (preloadedMsgIdRef.current !== msgId) {
      clearPreloadedAudios();
      preloadedMsgIdRef.current = msgId;
    }
    for (let offset = 1; offset <= 2; offset++) {
      const nextTrack = recitation.tracks[fromIdx + offset];
      if (!nextTrack) continue;
      if (!preloadedAudiosRef.current.has(nextTrack.audioUrl)) {
        const pre = new Audio(nextTrack.audioUrl);
        pre.preload = 'auto';
        pre.load();
        preloadedAudiosRef.current.set(nextTrack.audioUrl, pre);
      }
    }
  };

  const computeAutoAyahPauseSeconds = (durationSec: number, ayahText: string | null): number => {
    const base =
      Number.isFinite(durationSec) && durationSec > 0
        ? durationSec
        : Math.max(3, (ayahText?.length || 45) / 11);
    return Math.min(60, Math.max(3, Math.round(base * 1.1 + 1.0)));
  };

  const stopRecitationPlayback = () => {
    clearRecitationPauseTimer();
    if (recitationAudioRef.current) {
      recitationAudioRef.current.onended = null;
      recitationAudioRef.current.onerror = null;
      recitationAudioRef.current.pause();
      recitationAudioRef.current.currentTime = 0;
      recitationAudioRef.current = null;
    }
    clearPreloadedAudios();
    setActiveRecitation(null);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (recitationPauseTimerRef.current !== null) {
        window.clearInterval(recitationPauseTimerRef.current);
      }
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
      stopCameraStream();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (recitationAudioRef.current) {
        recitationAudioRef.current.pause();
        recitationAudioRef.current = null;
      }
      clearPreloadedAudios();
    };
  }, []);

  const stopAudioPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPlayingId(null);
  };

  const playRecitationTrack = (msgId: string, recitation: QuranRecitationPayload, trackIdx = 0) => {
    const track = recitation.tracks[trackIdx];
    if (!track) {
      stopRecitationPlayback();
      return;
    }
    stopAudioPlayback();
    clearRecitationPauseTimer();
    if (recitationAudioRef.current) {
      recitationAudioRef.current.onended = null;
      recitationAudioRef.current.onerror = null;
      recitationAudioRef.current.pause();
      recitationAudioRef.current = null;
    }
    if (preloadedMsgIdRef.current !== msgId) {
      clearPreloadedAudios();
      preloadedMsgIdRef.current = msgId;
    }

    const cached = preloadedAudiosRef.current.get(track.audioUrl);
    const audio = cached || new Audio(track.audioUrl);
    if (!cached) {
      audio.preload = 'auto';
      preloadedAudiosRef.current.set(track.audioUrl, audio);
    } else {
      try {
        audio.currentTime = 0;
      } catch {
        // ignore if metadata not yet seekable
      }
    }

    recitationAudioRef.current = audio;
    setActiveRecitation({ msgId, trackIndex: trackIdx, isPlaying: true });
    preloadUpcomingTracks(msgId, recitation, trackIdx);

    audio.onended = () => {
      if (trackIdx + 1 >= recitation.tracks.length) {
        setActiveRecitation({ msgId, trackIndex: 0, isPlaying: false });
        return;
      }

      const gap = getEffectiveGapSetting(msgId, recitation);
      if (gap.pauseMode === 'none') {
        playRecitationTrack(msgId, recitation, trackIdx + 1);
        return;
      }

      const waitSeconds =
        gap.pauseMode === 'fixed'
          ? Math.min(60, Math.max(1, Math.round(gap.pauseSeconds || 5)))
          : computeAutoAyahPauseSeconds(audio.duration, track.ayahText);
      const pauseModeType: 'fixed' | 'auto_ayah' = gap.pauseMode;

      clearRecitationPauseTimer();
      preloadUpcomingTracks(msgId, recitation, trackIdx);
      setActiveRecitation({ msgId, trackIndex: trackIdx, isPlaying: false });
      setRecitationPause({
        msgId,
        nextTrackIndex: trackIdx + 1,
        remainingSeconds: waitSeconds,
        totalSeconds: waitSeconds,
        mode: pauseModeType,
      });

      let remaining = waitSeconds;
      recitationPauseTimerRef.current = window.setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          clearRecitationPauseTimer();
          playRecitationTrack(msgId, recitation, trackIdx + 1);
        } else {
          setRecitationPause((prev) =>
            prev && prev.msgId === msgId ? { ...prev, remainingSeconds: remaining } : prev
          );
        }
      }, 1000);
    };

    audio.onerror = () => {
      clearRecitationPauseTimer();
      setLocalError('تعذر تحميل ملف التلاوة الصوتية حالياً، تأكد من اتصال الإنترنت.');
      setActiveRecitation((prev) => (prev ? { ...prev, isPlaying: false } : null));
    };

    audio.play().catch(() => {
      setActiveRecitation({ msgId, trackIndex: trackIdx, isPlaying: false });
    });
  };

  const updateRecitationGapSetting = (
    msgId: string,
    recitation: QuranRecitationPayload,
    next: { pauseMode: RecitationPauseMode; pauseSeconds: number }
  ) => {
    const normalized = {
      pauseMode: next.pauseMode,
      pauseSeconds: Math.min(60, Math.max(1, Math.round(next.pauseSeconds || 5))),
    };
    const updatedMap = { ...recitationGapOverridesRef.current, [msgId]: normalized };
    recitationGapOverridesRef.current = updatedMap;
    setRecitationGapOverrides(updatedMap);

    // If user switches to gapless while a countdown pause is waiting, advance immediately
    if (normalized.pauseMode === 'none' && recitationPause?.msgId === msgId) {
      const nextIdx = recitationPause.nextTrackIndex;
      clearRecitationPauseTimer();
      playRecitationTrack(msgId, recitation, nextIdx);
    }
  };

  const toggleRecitationPlay = (msgId: string, recitation: QuranRecitationPayload) => {
    if (recitationPause?.msgId === msgId) {
      const nextIdx = recitationPause.nextTrackIndex;
      clearRecitationPauseTimer();
      playRecitationTrack(msgId, recitation, nextIdx);
      return;
    }
    if (activeRecitation?.msgId === msgId && recitationAudioRef.current) {
      if (activeRecitation.isPlaying) {
        recitationAudioRef.current.pause();
        setActiveRecitation({ ...activeRecitation, isPlaying: false });
      } else {
        stopAudioPlayback();
        recitationAudioRef.current.play().then(
          () => setActiveRecitation({ ...activeRecitation, isPlaying: true }),
          () => playRecitationTrack(msgId, recitation, activeRecitation.trackIndex)
        );
      }
      return;
    }
    playRecitationTrack(msgId, recitation, 0);
  };

  const playBase64Wav = (msgId: string, base64: string) => {
    stopRecitationPlayback();
    stopAudioPlayback();
    try {
      const audio = new Audio(`data:audio/wav;base64,${base64}`);
      audioRef.current = audio;
      setPlayingId(msgId);
      audio.onended = () => setPlayingId(null);
      audio.onerror = () => setPlayingId(null);
      audio.play().catch(() => setPlayingId(null));
    } catch {
      setPlayingId(null);
    }
  };

  const handlePlayOrFetchTts = async (item: ChatItem, silentOnFailure = false) => {
    if (playingId === item.id) {
      stopAudioPlayback();
      return;
    }
    if (item.audioBase64) {
      playBase64Wav(item.id, item.audioBase64);
      return;
    }
    try {
      const res = await apiRequest<{ audioBase64: string }>('/api/ai/tts', {
        method: 'POST',
        timeoutMs: silentOnFailure ? 20_000 : 30_000,
        body: JSON.stringify({ text: item.text, fast: silentOnFailure }),
      });
      if (res.audioBase64) {
        setMessages((prev) =>
          prev.map((m) => (m.id === item.id ? { ...m, audioBase64: res.audioBase64 } : m))
        );
        playBase64Wav(item.id, res.audioBase64);
      }
    } catch (err) {
      if (!silentOnFailure) {
        setLocalError(err instanceof Error ? err.message : 'تعذر تشغيل الصوت.');
      }
    }
  };

  const isDisabledForUser = !aiEnabled && !isSheikh;

  const buildHistoryPayload = () => {
    const valid = messages.filter((m) => m.id !== 'welcome' && !m.failed && m.text.trim().length > 0);
    const alternating: Array<{ role: 'user' | 'assistant'; text: string }> = [];
    for (const item of valid.slice(-8)) {
      if (alternating.length === 0 && item.role !== 'user') continue;
      const last = alternating[alternating.length - 1];
      if (last && last.role === item.role) {
        last.text = `${last.text}\n${item.text.trim()}`;
      } else {
        alternating.push({ role: item.role, text: item.text.trim() });
      }
    }
    return alternating;
  };

  const handleClearChat = () => {
    stopAudioPlayback();
    stopRecitationPlayback();
    setLocalError(null);
    setPendingImage(null);
    setMessages((prev) => prev.slice(0, 1));
  };

  const handleImageFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setLocalError(null);
    try {
      const attached = await readFileAsCompressedImage(file);
      setPendingImage(attached);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'تعذر إرفاق الصورة.');
    }
  };

  const startLiveCamera = async (facing: 'environment' | 'user' = cameraFacingMode) => {
    if (isDisabledForUser || sending) return;
    setLocalError(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      nativeCameraInputRef.current?.click();
      return;
    }

    stopCameraStream();
    setCameraOpen(true);
    setCameraStarting(true);

    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: facing } },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      }
      cameraStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => undefined);
      }
    } catch {
      stopCameraStream();
      setCameraOpen(false);
      // Fallback to native file/camera chooser when direct webcam access is blocked or unavailable
      nativeCameraInputRef.current?.click();
    } finally {
      setCameraStarting(false);
    }
  };

  const handleCaptureCameraFrame = async () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) {
      setLocalError('الكاميرا ليست جاهزة بعد، انتظر لحظة ثم حاول مجدداً.');
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const rawDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    try {
      const compressed = await compressImageDataUrl(rawDataUrl, 'camera_capture.jpg');
      setPendingImage(compressed);
      stopCameraStream();
      setCameraOpen(false);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'تعذر التقاط الصورة.');
    }
  };

  const handleCloseCamera = () => {
    stopCameraStream();
    setCameraOpen(false);
  };

  const sendTextPrompt = async (textToSend: string) => {
    const clean = textToSend.trim();
    const attached = pendingImage;
    if ((!clean && !attached) || sending || isDisabledForUser) return;

    const displayText = clean || 'اقرأ هذه الصورة وساعدني فيما فيها.';
    setLocalError(null);
    const historySnapshot = buildHistoryPayload();
    const userMsgId = `u_${Date.now()}`;
    const userMsg: ChatItem = {
      id: userMsgId,
      role: 'user',
      text: displayText,
      imageDataUrl: attached?.previewDataUrl || null,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setPrompt('');
    setPendingImage(null);
    setSending(true);

    try {
      const res = await apiRequest<{
        reply: string;
        actionsExecuted?: ExecutedAction[];
        recitation?: QuranRecitationPayload | null;
        audioBase64?: string | null;
      }>('/api/ai/ask', {
        method: 'POST',
        timeoutMs: 65_000,
        body: JSON.stringify({
          prompt: clean,
          imageBase64: attached?.base64 || undefined,
          imageMimeType: attached?.mimeType || undefined,
          history: historySnapshot,
          speakReply: autoSpeak,
        }),
      });

      const assistantMsg: ChatItem = {
        id: `a_${Date.now()}`,
        role: 'assistant',
        text: res.reply,
        actions: res.actionsExecuted || [],
        recitation: res.recitation || null,
        audioBase64: res.audioBase64 || null,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);

      if (res.recitation && res.recitation.tracks.length > 0) {
        playRecitationTrack(assistantMsg.id, res.recitation, 0);
      } else if (autoSpeak) {
        if (res.audioBase64) {
          playBase64Wav(assistantMsg.id, res.audioBase64);
        } else {
          void handlePlayOrFetchTts(assistantMsg, true);
        }
      }
      if ((res.actionsExecuted || []).some((a) => a.ok) && onActionsExecuted) {
        void Promise.resolve(onActionsExecuted()).catch(() => undefined);
      }
    } catch (err) {
      setMessages((prev) => prev.map((m) => (m.id === userMsgId ? { ...m, failed: true } : m)));
      setLocalError(err instanceof Error ? err.message : 'تعذر تنفيذ الطلب عبر المساعد الذكي.');
    } finally {
      setSending(false);
    }
  };

  const startVoiceRecording = async () => {
    if (isDisabledForUser) return;
    setLocalError(null);
    stopAudioPlayback();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setLocalError('المتصفح لا يدعم تسجيل الصوت أو لم يتم منح إذن الميكروفون.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const mimeType = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);

      chunksRef.current = [];
      cancelRecordRef.current = false;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        setRecording(false);
        setRecordSeconds(0);

        if (cancelRecordRef.current) return;

        const actualMime = (recorder.mimeType || mimeType || 'audio/webm').split(';')[0];
        const blob = new Blob(chunksRef.current, { type: actualMime });
        if (blob.size < 400) {
          setLocalError('التسجيل الصوتي قصير جداً، حاول التحدث بوضوح.');
          return;
        }

        const attached = pendingImageRef.current;
        setPendingImage(null);
        setSending(true);
        try {
          const base64 = await blobToBase64(blob);
          const res = await apiRequest<{
            transcript: string;
            reply: string;
            actionsExecuted?: ExecutedAction[];
            recitation?: QuranRecitationPayload | null;
            audioBase64?: string | null;
          }>('/api/ai/voice', {
            method: 'POST',
            timeoutMs: 65_000,
            body: JSON.stringify({
              audioBase64: base64,
              mimeType: actualMime,
              imageBase64: attached?.base64 || undefined,
              imageMimeType: attached?.mimeType || undefined,
              history: buildHistoryPayload(),
              speakReply: autoSpeak,
            }),
          });

          const userMsg: ChatItem = {
            id: `uv_${Date.now()}`,
            role: 'user',
            text: res.transcript,
            viaVoice: true,
            imageDataUrl: attached?.previewDataUrl || null,
            createdAt: new Date().toISOString(),
          };
          const assistantMsg: ChatItem = {
            id: `av_${Date.now() + 1}`,
            role: 'assistant',
            text: res.reply,
            actions: res.actionsExecuted || [],
            recitation: res.recitation || null,
            audioBase64: res.audioBase64 || null,
            createdAt: new Date().toISOString(),
          };

          setMessages((prev) => [...prev, userMsg, assistantMsg]);
          if (res.recitation && res.recitation.tracks.length > 0) {
            playRecitationTrack(assistantMsg.id, res.recitation, 0);
          } else if (autoSpeak) {
            if (res.audioBase64) {
              playBase64Wav(assistantMsg.id, res.audioBase64);
            } else {
              void handlePlayOrFetchTts(assistantMsg, true);
            }
          }
          if ((res.actionsExecuted || []).some((a) => a.ok) && onActionsExecuted) {
            void Promise.resolve(onActionsExecuted()).catch(() => undefined);
          }
        } catch (err) {
          setLocalError(err instanceof Error ? err.message : 'تعذر معالجة الرسالة الصوتية.');
        } finally {
          setSending(false);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      setRecordSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setLocalError('يرجى السماح بالوصول إلى الميكروفون من إعدادات المتصفح.');
    }
  };

  const stopVoiceRecording = (cancel = false) => {
    cancelRecordRef.current = cancel;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const quickCommands = isSheikh
    ? [
        'اقرأ لي آية الكرسي بصوت ناصر القطامي',
        'اقرأ لي آية الكرسي بصوت ياسر الدوسري',
        'اعرض لي ملخص المنصة والطلاب والحضور اليوم',
        'اعتمد جميع المعلمين المعلقين الآن',
      ]
    : [
        'اقرأ لي آية الكرسي بصوت ناصر القطامي',
        'اقرأ لي آية الكرسي بصوت ياسر الدوسري',
        'شغّل سورة الإخلاص بصوت مشاري العفاسي',
        'اقترح خطة مراجعة يومية لجزء عمّ',
      ];

  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 sm:p-6 shadow-[0_10px_34px_-12px_rgba(15,23,42,0.08)] space-y-4">
      {/* Hidden file inputs for image attach & native camera fallback */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageFileSelected}
        className="hidden"
      />
      <input
        ref={nativeCameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleImageFileSelected}
        className="hidden"
      />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E1F4FD] text-[#0096D6]">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                المساعد الصوتي الذكي {isSheikh ? '(تحت أمر الشيخ الكامل)' : ''}
              </h3>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  aiEnabled || isSheikh ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {aiEnabled || isSheikh ? 'مُفعّل وجاهز' : 'معطّل'}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {isSheikh
                ? 'تحدّث صوتياً أو اكتب أوامرك أو أرفق صورة لتعديل إعدادات المنصة والطلاب والمعلمين والحلقات والنقاط والأوراد فوراً.'
                : isTeam
                ? 'محادثة صوتية ونصية ومصوّرة مع المساعد الذكي.'
                : 'تحدث صوتياً أو اكتب استفسارك أو صوّر صفحة المصحف وأرفقها للمساعد القرآني الذكي.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {messages.length > 1 && (
            <button
              type="button"
              onClick={handleClearChat}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              مسح المحادثة
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (autoSpeak) stopAudioPlayback();
              setAutoSpeak((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
              autoSpeak ? 'bg-sky-50 text-[#0086BA] border border-sky-200' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {autoSpeak ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {autoSpeak ? 'الرد الصوتي التلقائي: مُفعّل' : 'الرد الصوتي التلقائي: صامت'}
          </button>
        </div>
      </div>

      {isDisabledForUser && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-900">
          المساعد الذكي معطّل حالياً من إعدادات المنصة. يمكن للشيخ المالك استخدامه دائماً أو إعادة تفعيله للطلاب والمعلمين.
        </div>
      )}

      {/* Quick Commands */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 ml-1">
          <Sparkles className="h-3.5 w-3.5 text-[#0096D6]" />
          أوامر سريعة:
        </span>
        {quickCommands.map((cmd) => (
          <button
            key={cmd}
            type="button"
            disabled={isDisabledForUser}
            onClick={() => setPrompt(cmd)}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#00A8E8] hover:bg-sky-50 disabled:opacity-50 cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {localError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800">
          {localError}
        </div>
      )}

      {/* Conversation Thread */}
      <div className="max-h-96 overflow-y-auto space-y-3 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.role === 'user' ? 'items-start' : 'items-end'}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                m.role === 'user'
                  ? m.failed
                    ? 'bg-rose-600 text-white'
                    : 'bg-[#00A8E8] text-white'
                  : 'bg-white border border-slate-200/80 text-slate-800'
              }`}
            >
              {m.viaVoice && (
                <div className="mb-1 inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold">
                  <Mic className="h-3 w-3" /> رسالة صوتية
                </div>
              )}
              {m.imageDataUrl && (
                <div className="mb-2">
                  <button
                    type="button"
                    onClick={() => setZoomedImageUrl(m.imageDataUrl || null)}
                    className="block overflow-hidden rounded-xl border border-white/30 bg-black/10 cursor-zoom-in"
                    title="اضغط لتكبير الصورة"
                  >
                    <img
                      src={m.imageDataUrl}
                      alt="صورة مرفقة"
                      className="max-h-48 max-w-full object-contain"
                    />
                  </button>
                </div>
              )}
              <div className="whitespace-pre-wrap">{m.text}</div>
              {m.failed && (
                <div className="mt-1 text-[10px] font-bold text-rose-100">تعذر إرسال هذه الرسالة</div>
              )}

              {m.actions && m.actions.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-2">
                  {m.actions.map((act, idx) => (
                    <span
                      key={`${m.id}_act_${idx}`}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                        act.ok
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {act.ok ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                      {act.label}: {act.summary}
                    </span>
                  ))}
                </div>
              )}

              {m.recitation && m.recitation.tracks.length > 0 && (() => {
                const rec = m.recitation;
                const isMsgActive = activeRecitation?.msgId === m.id;
                const currentIdx = isMsgActive ? activeRecitation.trackIndex : 0;
                const isPlaying = isMsgActive && activeRecitation.isPlaying;
                const currentTrack = rec.tracks[currentIdx] || rec.tracks[0];
                const effectiveGap = recitationGapOverrides[m.id] || {
                  pauseMode:
                    rec.pauseMode === 'fixed' || rec.pauseMode === 'auto_ayah' ? rec.pauseMode : 'none',
                  pauseSeconds:
                    typeof rec.pauseSeconds === 'number' && rec.pauseSeconds > 0
                      ? Math.min(60, Math.max(1, Math.round(rec.pauseSeconds)))
                      : 5,
                };
                const activePause = recitationPause?.msgId === m.id ? recitationPause : null;

                return (
                  <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-700 text-white">
                          <BookOpen className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="text-xs font-extrabold text-emerald-950">
                            {rec.reciterName} — سورة {rec.surahName}
                          </div>
                          <div className="text-[11px] font-semibold text-emerald-700 tabular-nums">
                            {rec.tracks.length === 1
                              ? `الآية ${rec.fromAyah}`
                              : `الآية ${currentTrack.ayahNumber} (من ${rec.fromAyah} إلى ${rec.toAyah})`}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {rec.tracks.length > 1 && (
                          <button
                            type="button"
                            disabled={currentIdx <= 0}
                            onClick={() => playRecitationTrack(m.id, rec, Math.max(0, currentIdx - 1))}
                            title="الآية السابقة"
                            className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-800 hover:bg-emerald-100 disabled:opacity-40 cursor-pointer"
                          >
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleRecitationPlay(m.id, rec)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-emerald-800 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {isPlaying ? (
                            <>
                              <Pause className="h-3.5 w-3.5 fill-current" /> إيقاف مؤقت
                            </>
                          ) : activePause ? (
                            <>
                              <SkipForward className="h-3.5 w-3.5" /> الآية التالية
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5 fill-current" /> تشغيل التلاوة
                            </>
                          )}
                        </button>
                        {rec.tracks.length > 1 && (
                          <button
                            type="button"
                            disabled={currentIdx >= rec.tracks.length - 1}
                            onClick={() =>
                              playRecitationTrack(m.id, rec, Math.min(rec.tracks.length - 1, currentIdx + 1))
                            }
                            title="الآية التالية"
                            className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-800 hover:bg-emerald-100 disabled:opacity-40 cursor-pointer"
                          >
                            <ChevronLeft className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {activePause && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900">
                        <div className="flex items-center gap-1.5 tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                          <span>
                            {activePause.mode === 'auto_ayah'
                              ? 'مهلة الترديد حسب طول الآية'
                              : 'فاصل الترديد بين الآيات'}
                            : متبقي {activePause.remainingSeconds} ثانية قبل الآية{' '}
                            {rec.tracks[activePause.nextTrackIndex]?.ayahNumber}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => playRecitationTrack(m.id, rec, activePause.nextTrackIndex)}
                          className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-amber-700 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <SkipForward className="h-3 w-3" /> الانتقال للآية التالية
                        </button>
                      </div>
                    )}

                    {currentTrack?.ayahText && (
                      <div className="rounded-xl border border-emerald-200/80 bg-white px-3.5 py-2.5 text-sm sm:text-base leading-loose font-serif text-slate-900">
                        ﴿ {currentTrack.ayahText} ﴾{' '}
                        <span className="text-xs font-sans font-bold text-emerald-700">
                          [{rec.surahName}: {currentTrack.ayahNumber}]
                        </span>
                      </div>
                    )}

                    {rec.tracks.length > 1 && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200/80 bg-white/80 px-2.5 py-1.5">
                        <span className="text-[11px] font-bold text-emerald-900">الفاصل بين الآيات:</span>
                        <div className="flex flex-wrap items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              updateRecitationGapSetting(m.id, rec, {
                                pauseMode: 'none',
                                pauseSeconds: effectiveGap.pauseSeconds,
                              })
                            }
                            className={`rounded-lg px-2 py-1 text-[11px] font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                              effectiveGap.pauseMode === 'none'
                                ? 'bg-emerald-700 text-white'
                                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            }`}
                          >
                            متصل بلا تقطيع
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateRecitationGapSetting(m.id, rec, {
                                pauseMode: 'fixed',
                                pauseSeconds: effectiveGap.pauseSeconds,
                              })
                            }
                            className={`rounded-lg px-2 py-1 text-[11px] font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                              effectiveGap.pauseMode === 'fixed'
                                ? 'bg-emerald-700 text-white'
                                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            }`}
                          >
                            فاصل محدد ({effectiveGap.pauseSeconds}ث)
                          </button>
                          {effectiveGap.pauseMode === 'fixed' && (
                            <div className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-white px-1 py-0.5 tabular-nums">
                              <button
                                type="button"
                                onClick={() =>
                                  updateRecitationGapSetting(m.id, rec, {
                                    pauseMode: 'fixed',
                                    pauseSeconds: Math.max(1, effectiveGap.pauseSeconds - 1),
                                  })
                                }
                                title="تقليل ثانية"
                                className="px-1.5 text-xs font-extrabold text-emerald-800 hover:bg-emerald-50 rounded cursor-pointer"
                              >
                                -
                              </button>
                              <span className="text-[11px] font-bold text-emerald-900 min-w-7 text-center">
                                {effectiveGap.pauseSeconds}ث
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateRecitationGapSetting(m.id, rec, {
                                    pauseMode: 'fixed',
                                    pauseSeconds: Math.min(60, effectiveGap.pauseSeconds + 1),
                                  })
                                }
                                title="زيادة ثانية"
                                className="px-1.5 text-xs font-extrabold text-emerald-800 hover:bg-emerald-50 rounded cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              updateRecitationGapSetting(m.id, rec, {
                                pauseMode: 'auto_ayah',
                                pauseSeconds: effectiveGap.pauseSeconds,
                              })
                            }
                            className={`rounded-lg px-2 py-1 text-[11px] font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                              effectiveGap.pauseMode === 'auto_ayah'
                                ? 'bg-emerald-700 text-white'
                                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            }`}
                          >
                            مهلة ترديد حسب الآية
                          </button>
                        </div>
                      </div>
                    )}

                    {rec.tracks.length > 1 && (
                      <div className="max-h-36 overflow-y-auto flex flex-wrap gap-1 pt-0.5 pr-0.5">
                        {rec.tracks.map((tr, idx) => {
                          const isCurrent = idx === currentIdx && isMsgActive;
                          return (
                            <button
                              key={`${m.id}_tr_${tr.ayahNumber}`}
                              type="button"
                              onClick={() => playRecitationTrack(m.id, rec, idx)}
                              className={`rounded-lg px-2 py-0.5 text-[11px] font-bold transition cursor-pointer ${
                                isCurrent
                                  ? 'bg-emerald-700 text-white'
                                  : 'bg-white border border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                              }`}
                            >
                              آية {tr.ayahNumber}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()}

              {m.role === 'assistant' && !m.recitation && (
                <div className="mt-2 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => handlePlayOrFetchTts(m)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-sky-50 hover:text-[#0086BA] cursor-pointer"
                  >
                    {playingId === m.id ? (
                      <>
                        <Square className="h-3 w-3 fill-current" /> إيقاف الصوت
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5" /> استماع للرد
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {sending && (
          <div className="flex items-center gap-2 text-xs font-bold text-[#0086BA] px-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            جاري المعالجة والتنفيذ...
          </div>
        )}
        <div ref={scrollEndRef} />
      </div>

      {/* Pending Image Attachment Preview */}
      {pendingImage && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 px-3 py-2">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={pendingImage.previewDataUrl}
              alt="معاينة الصورة المرفقة"
              className="h-14 w-14 rounded-xl border border-sky-200 object-cover bg-white shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 truncate">
                صورة جاهزة للإرسال مع الرسالة
              </div>
              <div className="text-[11px] text-slate-500">
                يمكنك كتابة سؤالك أو إرسال الصورة مباشرة أو التسجيل الصوتي معها.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPendingImage(null)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-100 hover:text-rose-700 cursor-pointer shrink-0"
            title="إزالة الصورة"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Input, Image, Camera & Voice Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {recording ? (
          <div className="flex flex-1 items-center justify-between gap-3 rounded-2xl border-2 border-rose-400 bg-rose-50 px-4 py-2.5">
            <div className="flex items-center gap-2.5 text-rose-700">
              <span className="h-3 w-3 rounded-full bg-rose-600 animate-ping" />
              <span className="text-xs sm:text-sm font-extrabold">
                جاري تسجيل صوتك... ({String(Math.floor(recordSeconds / 60)).padStart(2, '0')}:
                {String(recordSeconds % 60).padStart(2, '0')})
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stopVoiceRecording(true)}
                className="rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={() => stopVoiceRecording(false)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
                إرسال الصوت
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendTextPrompt(prompt);
            }}
            className="flex flex-1 flex-wrap items-center gap-2"
          >
            <button
              type="button"
              disabled={sending || isDisabledForUser}
              onClick={startVoiceRecording}
              title="اضغط للتحدث بالصوت"
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#00A8E8] px-3.5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#0094CD] disabled:opacity-50 cursor-pointer shrink-0"
            >
              <Mic className="h-4 w-4" />
              تحدث صوتياً
            </button>
            <button
              type="button"
              disabled={sending || isDisabledForUser}
              onClick={() => startLiveCamera(cameraFacingMode)}
              title="التقاط صورة بالكاميرا وإرسالها للمساعد الذكي"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs font-bold text-[#0086BA] hover:bg-sky-100 disabled:opacity-50 cursor-pointer shrink-0"
            >
              <Camera className="h-4 w-4" />
              <span className="hidden sm:inline">تصوير</span>
            </button>
            <button
              type="button"
              disabled={sending || isDisabledForUser}
              onClick={() => fileInputRef.current?.click()}
              title="إرفاق صورة من الجهاز"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50 cursor-pointer shrink-0"
            >
              <ImagePlus className="h-4 w-4" />
              <span className="hidden sm:inline">إرفاق صورة</span>
            </button>
            <input
              type="text"
              placeholder={
                isDisabledForUser
                  ? 'المساعد الذكي معطّل حالياً من إدارة المنصة'
                  : isSheikh
                  ? 'اكتب أمرك للمساعد الذكي (مثال: اعتمد المعلمين، عدّل نقاط طالب، غيّر إعدادات المنصة)...'
                  : pendingImage
                  ? 'اكتب سؤالك حول الصورة أو اضغط إرسال مباشرة...'
                  : 'اكتب سؤالك للمساعد الذكي...'
              }
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={sending || isDisabledForUser}
              className="flex-1 min-w-[180px] rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm focus:border-[#00A8E8] focus:bg-white focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={sending || isDisabledForUser || (!prompt.trim() && !pendingImage)}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" />
              إرسال
            </button>
          </form>
        )}
      </div>

      {/* Live Camera Capture Modal */}
      {cameraOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-4 text-white shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Camera className="h-4 w-4 text-sky-400" />
                تصوير صورة للمساعد الذكي
              </div>
              <button
                type="button"
                onClick={handleCloseCamera}
                className="rounded-lg p-1 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black flex items-center justify-center">
              {cameraStarting && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-10 text-xs font-bold gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  جاري تشغيل الكاميرا...
                </div>
              )}
              <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = cameraFacingMode === 'environment' ? 'user' : 'environment';
                  setCameraFacingMode(next);
                  void startLiveCamera(next);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-slate-700 cursor-pointer"
              >
                <SwitchCamera className="h-4 w-4" />
                تبديل الكاميرا
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleCloseCamera();
                    nativeCameraInputRef.current?.click();
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-slate-700 cursor-pointer"
                >
                  اختيار ملف
                </button>
                <button
                  type="button"
                  onClick={handleCaptureCameraFrame}
                  disabled={cameraStarting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#00A8E8] px-4 py-2 text-xs font-bold text-white hover:bg-[#0094CD] disabled:opacity-50 cursor-pointer"
                >
                  <Camera className="h-4 w-4" />
                  التقاط الصورة
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image Lightbox Modal */}
      {zoomedImageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setZoomedImageUrl(null)}
        >
          <div className="relative max-w-3xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setZoomedImageUrl(null)}
              className="absolute -top-3 -left-3 rounded-full bg-white p-1.5 text-slate-900 shadow-lg hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={zoomedImageUrl}
              alt="عرض الصورة بالحجم الكامل"
              className="max-h-[85vh] max-w-full rounded-2xl border border-white/20 bg-white object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};
