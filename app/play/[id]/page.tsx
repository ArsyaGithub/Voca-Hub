"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useRef, useCallback, useEffect } from "react";
import { ArrowLeft, Maximize, Minimize, Loader2 } from "lucide-react";

export default function PlayPage() {
  const { id } = useParams();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [barVisible, setBarVisible] = useState(true);

  // Auto-hide top bar after 3s of inactivity
  const resetHideTimer = useCallback(() => {
    setBarVisible(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setBarVisible(false), 3000);
  }, []);

  useEffect(() => {
    resetHideTimer();
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [resetHideTimer]);

  // Listen for fullscreen changes (e.g. user presses Esc)
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await containerRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen not supported or denied
    }
  };

  const gameTitle = `Game #${id}`;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-0 flex flex-col bg-black"
      onMouseMove={resetHideTimer}
      onTouchStart={resetHideTimer}
    >
      {/* ── Thin Top Bar ── */}
      <div
        className={`
          absolute top-0 left-0 right-0 z-50
          flex items-center justify-between
          h-11 px-3
          bg-gradient-to-b from-black/80 to-transparent
          backdrop-blur-sm
          transition-all duration-300 ease-in-out
          ${barVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"}
        `}
      >
        {/* Left: Back button + Title */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={() => router.back()}
            className="
              flex items-center justify-center
              w-8 h-8 rounded-lg
              bg-white/10 hover:bg-white/20
              text-white transition-colors
              shrink-0
            "
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <span className="text-sm font-medium text-white/90 truncate">
            {gameTitle}
          </span>
        </div>

        {/* Right: Fullscreen toggle */}
        <button
          onClick={toggleFullscreen}
          className="
            flex items-center justify-center
            w-8 h-8 rounded-lg
            bg-white/10 hover:bg-white/20
            text-white transition-colors
            shrink-0
          "
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        >
          {isFullscreen ? (
            <Minimize className="w-4 h-4" />
          ) : (
            <Maximize className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* ── Loading Overlay ── */}
      {isLoading && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 text-lime-400 animate-spin" />
            <span className="text-sm text-zinc-400">Loading game…</span>
          </div>
        </div>
      )}

      {/* ── Iframe ── */}
      <iframe
        ref={iframeRef}
        src={`http://172.16.17.208:8080/play/${id}`}
        className="w-full flex-1 min-h-0 border-none"
        style={{ touchAction: "manipulation" }}
        onLoad={() => setIsLoading(false)}
        allow="fullscreen; autoplay; gamepad"
        allowFullScreen
      />
    </div>
  );
}
