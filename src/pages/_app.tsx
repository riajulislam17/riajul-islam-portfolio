import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ThemeProvider } from "@/context/ThemeContext";
import ScrollProgress from "@/components/ScrollProgress";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";

// Lazy load heavy components
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});

function AppContent({ Component, pageProps }: AppProps) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Only show custom cursor on desktop with hover capability
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsDesktop(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <>
      <ScrollProgress />
      {isDesktop && <CustomCursor />}
      <Component {...pageProps} />
    </>
  );
}

export default function App(props: AppProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <ThemeProvider>
      {/* Show minimal loading state until mounted */}
      {!mounted ? (
        <div className="fixed inset-0 bg-[#0a0a0a] flex items-center justify-center">
          <div className="text-4xl font-bold gradient-text">RI</div>
        </div>
      ) : (
        <>
          {/* Skip to main content for accessibility */}
          <a href="#home" className="skip-link">
            Skip to main content
          </a>
          <AppContent {...props} />
        </>
      )}
    </ThemeProvider>
  );
}
