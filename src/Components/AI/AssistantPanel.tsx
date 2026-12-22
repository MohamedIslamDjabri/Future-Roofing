"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  CheckCircle2,
  Headphones,
  Loader2,
  Mic,
  MicOff,
  Phone,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { aiAssistantConfig, companyInfo } from "@/Constants/data";
import type { ChatMessage } from "@/types";
import { ARCHITECTURAL_EASE, snappySpring } from "@/Components/Layout/motionVariants";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";
import { cn } from "@/lib/utils";

interface AssistantPanelProps {
  variant?: "hero" | "drawer";
  onClose?: () => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionResultEvent {
  results: ArrayLike<{
    0: { transcript: string };
    isFinal: boolean;
  }>;
}

interface SpeechWindow extends Window {
  SpeechRecognition?: new () => SpeechRecognitionInstance;
  webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
}

const subscribeNoop = () => () => {};
const getSpeechSupportedSnapshot = () => {
  const win = window as SpeechWindow;
  return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
};
const getSpeechSupportedServerSnapshot = () => null;

export function AssistantPanel({ variant = "hero", onClose }: AssistantPanelProps) {
  const [tab, setTab] = useState<"chat" | "voice">("chat");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: aiAssistantConfig.welcomeMessage },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Voice states
  const speechSupported = useSyncExternalStore(
    subscribeNoop,
    getSpeechSupportedSnapshot,
    getSpeechSupportedServerSnapshot
  );
  const [isListening, setIsListening] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [speakReplies, setSpeakReplies] = useState(true);
  const [voiceStatus, setVoiceStatus] = useState<string>("");
  const prefersReducedMotion = useSafeReducedMotion();

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  const speakText = (text: string) => {
    if (!speakReplies || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-GB";
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = async (
    text: string,
    channel: "ai_chat" | "ai_voice" = "ai_chat"
  ) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    if (channel === "ai_voice") {
      setVoiceStatus(aiAssistantConfig.voiceProcessingLabel);
    }

    try {
      const apiMessages = nextMessages
        .filter((m) => !m.error)
        .map(({ role, content }) => ({ role, content }));

      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages, channel }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
        leadSubmitted?: ChatMessage["leadSubmitted"];
      };

      if (!response.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.error || aiAssistantConfig.errorMessage,
            error: true,
          },
        ]);
        return;
      }

      const replyText = data.reply || aiAssistantConfig.errorMessage;
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: replyText,
          leadSubmitted: data.leadSubmitted,
        },
      ]);

      if (channel === "ai_voice") {
        speakText(replyText);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: aiAssistantConfig.errorMessage,
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
      setVoiceStatus("");
    }
  };

  const sendAudioBlob = async (blob: Blob) => {
    setLoading(true);
    setVoiceStatus(aiAssistantConfig.voiceProcessingLabel);

    try {
      const arrayBuffer = await blob.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      let binary = "";
      for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      const base64Audio = btoa(binary);

      const apiMessages = messages
        .filter((m) => !m.error)
        .map(({ role, content }) => ({ role, content }));

      setMessages((prev) => [
        ...prev,
        { role: "user", content: "[Voice message sent]" },
      ]);

      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: apiMessages,
          audio: {
            data: base64Audio,
            mimeType: blob.type || "audio/webm",
          },
          channel: "ai_voice",
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
        leadSubmitted?: ChatMessage["leadSubmitted"];
      };

      if (!response.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.error || aiAssistantConfig.errorMessage,
            error: true,
          },
        ]);
        return;
      }

      const replyText = data.reply || aiAssistantConfig.errorMessage;
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: replyText,
          leadSubmitted: data.leadSubmitted,
        },
      ]);
      speakText(replyText);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: aiAssistantConfig.errorMessage,
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
      setVoiceStatus("");
    }
  };

  const toggleSpeechRecognition = () => {
    const win = window as SpeechWindow;
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setTab("voice");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setVoiceStatus("");
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = "en-GB";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript?.trim();
        if (transcript) {
          void sendMessage(transcript, "ai_voice");
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setVoiceStatus(aiAssistantConfig.microphoneDeniedError);
        } else {
          setVoiceStatus("");
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
      setVoiceStatus(aiAssistantConfig.voiceListeningLabel);
    } catch {
      setVoiceStatus(aiAssistantConfig.microphoneDeniedError);
    }
  };

  const toggleMediaRecording = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setVoiceStatus(aiAssistantConfig.microphoneDeniedError);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredMime = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : MediaRecorder.isTypeSupported("audio/mp4")
        ? "audio/mp4"
        : "";
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        if (blob.size > 0) {
          void sendAudioBlob(blob);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setVoiceStatus(aiAssistantConfig.voiceListeningLabel);
    } catch {
      setVoiceStatus(aiAssistantConfig.microphoneDeniedError);
    }
  };

  const resetChat = () => {
    setMessages([{ role: "assistant", content: aiAssistantConfig.welcomeMessage }]);
    setInput("");
    setVoiceStatus("");
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const isDrawer = variant === "drawer";

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden bg-surface text-ink",
        isDrawer
          ? "h-full w-full"
          : "rounded-2xl border border-white/15 shadow-2xl w-full"
      )}
    >
      {/* Header */}
      <div className="bg-navy-surface text-on-navy px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-ink shrink-0">
            <Headphones className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display font-bold text-sm leading-tight truncate">
              {aiAssistantConfig.cardTitle}
            </h2>
            <p className="text-xs text-navy-muted truncate">
              {aiAssistantConfig.cardSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isDrawer ? (
            <span className="hidden sm:inline-flex items-center rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-on-navy">
              {aiAssistantConfig.badgeText}
            </span>
          ) : null}
          {messages.length > 1 ? (
            <button
              type="button"
              onClick={resetChat}
              title={aiAssistantConfig.resetChatLabel}
              aria-label={aiAssistantConfig.resetChatLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-navy-muted hover:bg-white/10 hover:text-on-navy transition-colors"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label={aiAssistantConfig.closeLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-navy-muted hover:bg-white/10 hover:text-on-navy transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Mode Switcher */}
      {isDrawer ? (
        <div className="grid grid-cols-2 border-b border-outline-soft bg-surface-low p-1 gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setTab("chat")}
            className={cn(
              "relative rounded-lg py-2 text-xs font-semibold transition-colors duration-200",
              tab === "chat" ? "text-ink" : "text-ink-muted hover:text-ink"
            )}
          >
            {tab === "chat" ? (
              <motion.span
                layoutId={prefersReducedMotion ? undefined : "assistant-active-tab"}
                transition={snappySpring}
                aria-hidden="true"
                className="absolute inset-0 rounded-lg bg-surface shadow-sm"
              />
            ) : null}
            <span className="relative z-10">{aiAssistantConfig.chatTabLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("voice")}
            className={cn(
              "relative rounded-lg py-2 text-xs font-semibold transition-colors duration-200",
              tab === "voice" ? "text-ink" : "text-ink-muted hover:text-ink"
            )}
          >
            {tab === "voice" ? (
              <motion.span
                layoutId={prefersReducedMotion ? undefined : "assistant-active-tab"}
                transition={snappySpring}
                aria-hidden="true"
                className="absolute inset-0 rounded-lg bg-surface shadow-sm"
              />
            ) : null}
            <span className="relative z-10">{aiAssistantConfig.voiceTabLabel}</span>
          </button>
        </div>
      ) : null}

      {/* Body */}
      {tab === "voice" && isDrawer ? (
        <motion.div
          key="voice-tab"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
          className="flex-1 overflow-y-auto p-5 flex flex-col justify-between gap-6"
        >
          <div className="text-center space-y-3 pt-4">
            <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
              {(isListening || isRecording) && !prefersReducedMotion ? (
                <>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.85, opacity: 0.55 }}
                    animate={{ scale: 1.38, opacity: 0 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="absolute inset-2 rounded-full border-2 border-accent"
                  />
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.85, opacity: 0.45 }}
                    animate={{ scale: 1.58, opacity: 0 }}
                    transition={{
                      duration: 1.5,
                      delay: 0.5,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="absolute inset-2 rounded-full border border-accent-bright"
                  />
                </>
              ) : null}
              <div
                className={cn(
                  "relative inline-flex h-20 w-20 items-center justify-center rounded-full transition-colors duration-200",
                  isListening || isRecording
                    ? "bg-danger-soft text-danger shadow-md"
                    : "bg-accent-soft text-accent-text"
                )}
              >
                <Mic
                  className={cn(
                    "h-9 w-9",
                    (isListening || isRecording) && !prefersReducedMotion && "animate-pulse"
                  )}
                  aria-hidden="true"
                />
              </div>
            </div>

            {isListening || isRecording ? (
              <div
                aria-hidden="true"
                className="flex items-end justify-center gap-1 h-4"
              >
                {[0, 1, 2].map((bar) => (
                  <motion.span
                    key={bar}
                    animate={
                      prefersReducedMotion
                        ? { scaleY: 0.7 }
                        : { scaleY: [0.35, 1, 0.45] }
                    }
                    transition={{
                      duration: 0.75,
                      repeat: Infinity,
                      delay: bar * 0.14,
                      ease: "easeInOut",
                    }}
                    className="h-4 w-1 origin-bottom rounded-full bg-accent"
                  />
                ))}
              </div>
            ) : null}

            <h4 className="font-display font-bold text-lg text-ink">
              {aiAssistantConfig.voiceHeading}
            </h4>
            <p className="text-sm text-ink-muted leading-relaxed">
              {aiAssistantConfig.voiceDescription}
            </p>
            {speechSupported === false ? (
              <p className="text-xs text-accent-text bg-accent-soft rounded-xl p-3">
                {aiAssistantConfig.voiceUnsupportedNote}
              </p>
            ) : null}
          </div>

          <div className="space-y-3">
            {speechSupported ? (
              <button
                type="button"
                disabled={loading}
                onClick={toggleSpeechRecognition}
                className={cn(
                  "w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] disabled:opacity-50 disabled:hover:translate-y-0",
                  isListening
                    ? "bg-danger text-white hover:bg-danger/90"
                    : "bg-accent text-accent-ink hover:bg-[#9c5d3b]"
                )}
              >
                {isListening ? (
                  <>
                    <MicOff className="h-4 w-4" aria-hidden="true" />
                    <span>{aiAssistantConfig.voiceStopLabel}</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" aria-hidden="true" />
                    <span>{aiAssistantConfig.voiceStartLabel}</span>
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                disabled={loading}
                onClick={() => void toggleMediaRecording()}
                className={cn(
                  "w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] disabled:opacity-50 disabled:hover:translate-y-0",
                  isRecording
                    ? "bg-danger text-white hover:bg-danger/90"
                    : "bg-accent text-accent-ink hover:bg-[#9c5d3b]"
                )}
              >
                {isRecording ? (
                  <>
                    <MicOff className="h-4 w-4" aria-hidden="true" />
                    <span>{aiAssistantConfig.voiceRecordStopLabel}</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" aria-hidden="true" />
                    <span>{aiAssistantConfig.voiceRecordStartLabel}</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setSpeakReplies((prev) => !prev)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-outline-soft px-4 py-2 text-xs font-semibold text-ink-muted hover:text-ink hover:bg-surface-low transition-colors"
            >
              {speakReplies ? (
                <Volume2 className="h-4 w-4 text-accent-text" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{aiAssistantConfig.voiceSpeakRepliesLabel}</span>
            </button>

            {voiceStatus ? (
              <p className="text-center text-xs font-medium text-accent-text">
                {voiceStatus}
              </p>
            ) : (
              <p className="text-center text-xs text-ink-muted">
                {aiAssistantConfig.voiceFallbackHint}
              </p>
            )}

            {messages.length > 1 ? (
              <div className="mt-4 rounded-xl bg-surface-low border border-outline-soft p-3 max-h-40 overflow-y-auto text-xs text-ink space-y-2">
                {messages.slice(-3).map((msg, idx) => (
                  <p key={`${msg.role}-${idx}`}>
                    <strong className="font-semibold">
                      {msg.role === "user" ? "You: " : "Assistant: "}
                    </strong>
                    {msg.content}
                  </p>
                ))}
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : (
        <>
          {/* Chat Messages */}
          <div
            className={cn(
              "overflow-y-auto p-4 space-y-3 bg-surface",
              isDrawer ? "flex-1" : "max-h-56 min-h-[140px]"
            )}
          >
            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => (
                <motion.div
                  key={`${msg.role}-${idx}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 10, scale: 0.985 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
                  className={cn(
                    "flex flex-col gap-1.5",
                    msg.role === "user" ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed max-w-[92%]",
                      msg.role === "user"
                        ? "bg-navy text-on-navy"
                        : msg.error
                        ? "bg-danger-soft text-danger-ink border border-danger/20"
                        : "bg-surface-low text-ink"
                    )}
                  >
                    {msg.content}
                  </div>

                  {msg.leadSubmitted ? (
                    <motion.div
                      initial={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                      className="w-full rounded-xl border border-accent/30 bg-accent-soft p-3 text-xs text-on-accent-soft space-y-1"
                    >
                      <div className="flex items-center gap-1.5 font-display font-bold">
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{aiAssistantConfig.leadSubmittedTitle}</span>
                      </div>
                      <p>
                        {msg.leadSubmitted.fullName} · {msg.leadSubmitted.postcode}
                        {msg.leadSubmitted.service ? ` · ${msg.leadSubmitted.service}` : ""}
                      </p>
                      {msg.leadSubmitted.referenceId ? (
                        <p className="font-mono text-[11px] tabular-nums">
                          Ref: {msg.leadSubmitted.referenceId}
                        </p>
                      ) : null}
                      <p className="text-[11px] leading-snug pt-0.5">
                        {aiAssistantConfig.leadDisclaimer}
                      </p>
                    </motion.div>
                  ) : null}
                </motion.div>
              ))}
            </AnimatePresence>

            {loading ? (
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2.5 rounded-xl bg-surface-low px-3.5 py-2.5 text-xs text-ink-muted"
              >
                {prefersReducedMotion ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-accent-text" aria-hidden="true" />
                ) : (
                  <span className="inline-flex items-center gap-1" aria-hidden="true">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ y: [0, -3.5, 0], opacity: [0.45, 1, 0.45] }}
                        transition={{
                          duration: 0.75,
                          repeat: Infinity,
                          delay: dot * 0.14,
                          ease: "easeInOut",
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                      />
                    ))}
                  </span>
                )}
                <span>{aiAssistantConfig.voiceProcessingLabel}</span>
              </motion.div>
            ) : null}

            <div ref={scrollEndRef} />
          </div>

          {/* Suggested Prompts */}
          {messages.length <= 2 ? (
            <div className="px-4 pb-3 grid grid-cols-2 gap-2 shrink-0 bg-surface">
              {aiAssistantConfig.suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendMessage(prompt, "ai_chat")}
                  className="rounded-lg border border-outline-soft bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent-soft/50 active:scale-[0.98] truncate disabled:opacity-50 disabled:hover:translate-y-0"
                >
                  {prompt}
                </button>
              ))}
            </div>
          ) : null}

          {/* Input Bar */}
          <div className="px-4 pb-3 pt-1 bg-surface shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input, "ai_chat");
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={aiAssistantConfig.inputPlaceholder}
                aria-label={aiAssistantConfig.inputPlaceholder}
                disabled={loading}
                className="flex-1 min-w-0 rounded-full border border-outline-soft bg-surface px-4 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-shadow duration-200"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label={aiAssistantConfig.sendLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-ink transition-[transform,background-color,box-shadow] duration-200 hover:scale-105 hover:bg-[#9c5d3b] hover:shadow-md active:scale-95 disabled:opacity-45 disabled:hover:scale-100 shrink-0"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={speechSupported ? toggleSpeechRecognition : () => setTab("voice")}
                aria-label={isListening ? aiAssistantConfig.voiceStopLabel : aiAssistantConfig.voiceStartLabel}
                className={cn(
                  "relative inline-flex h-10 w-10 items-center justify-center rounded-full transition-[transform,background-color,box-shadow] duration-200 hover:scale-105 active:scale-95 shrink-0",
                  isListening
                    ? "bg-danger text-white shadow-md"
                    : "bg-navy-surface text-on-navy hover:bg-navy"
                )}
              >
                {isListening && !prefersReducedMotion ? (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.95, opacity: 0.7 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full border-2 border-danger"
                  />
                ) : null}
                {isListening ? (
                  <MicOff className="relative z-10 h-4 w-4" aria-hidden="true" />
                ) : (
                  <Mic className="relative z-10 h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </form>
            {voiceStatus ? (
              <p className="mt-1.5 text-[11px] font-medium text-accent-text px-2">
                {voiceStatus}
              </p>
            ) : null}
          </div>
        </>
      )}

      {/* Footer Strip */}
      <div className="border-t border-outline-soft/70 bg-surface-low px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
        <span className="text-[11px] text-ink-muted truncate">
          {aiAssistantConfig.orCallLabel}
        </span>
        <a
          href={companyInfo.phoneHref}
          className="group inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-bold text-accent-ink transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#9c5d3b] hover:shadow-sm whitespace-nowrap shrink-0"
        >
          <Phone
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
            aria-hidden="true"
          />
          <span>{aiAssistantConfig.callButtonLabel}</span>
        </a>
      </div>
    </div>
  );
}
