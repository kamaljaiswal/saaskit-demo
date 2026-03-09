"use client";

import { useEffect, useState } from "react";
import { SAASKIT_API_URL, SAASKIT_CHAT_KEY, SAASKIT_WIDGET_URL } from "@/lib/constants";

export function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
    const consent = "granted"; // In a real app, this comes from a cookie consent manager

    useEffect(() => {
        // 1. Guard against lacking consent
        if (consent !== "granted") return;

        // 2. Prevent duplicate injection
        if (document.getElementById("saaskit-widget-script")) return;

        setStatus("loading");

        const script = document.createElement("script");
        script.id = "saaskit-widget-script";
        script.src = SAASKIT_WIDGET_URL;
        script.async = true;

        // 3. Initialize the widget after load
        script.onload = () => {
            if (window.SaaSKitWidget) {
                window.SaaSKitWidget.init({
                    apiUrl: SAASKIT_API_URL,
                    chatKey: SAASKIT_CHAT_KEY,
                    branding: { position: "bottom-right" },
                    theme: { primaryColor: "#C96342" },
                    showCloseButton: true,
                });
                setStatus("ready");
            }
        };

        document.body.appendChild(script);

        return () => {
            // Optional cleanup if needed during development
        };
    }, [consent]);

    // Apply class to body when widget is open for mobile styling targeting
    useEffect(() => {
        if (isOpen) {
            document.body.classList.add("widget-open");
        } else {
            document.body.classList.remove("widget-open");
        }
        return () => document.body.classList.remove("widget-open");
    }, [isOpen]);

    // Syncing State with External Events (Backup for out-of-sync triggers)
    useEffect(() => {
        if (status !== "ready") return;

        const interval = setInterval(() => {
            const container = document.getElementById("saaskit-widget-container") ||
                document.querySelector("iframe[src*='saaskit-widget']");

            if (container) {
                const isActuallyVisible = window.getComputedStyle(container).display !== "none" &&
                    window.getComputedStyle(container).visibility !== "hidden";

                if (isActuallyVisible !== isOpen) {
                    setIsOpen(isActuallyVisible);
                }
            }
        }, 500);

        return () => clearInterval(interval);
    }, [status, isOpen]);

    // Exposing Global Controls
    useEffect(() => {
        const handleOpenEvent = () => {
            window.SaaSKitWidget?.open();
            setIsOpen(true);
        };

        window.addEventListener("synergon:open_chat", handleOpenEvent);
        return () => window.removeEventListener("synergon:open_chat", handleOpenEvent);
    }, []);

    if (status === "idle") return null;

    return (
        <>
            <style jsx global>{`
        /* Hide default SaaSKit launcher bubble */
        #saaskit-widget-toggle {
          display: none !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }

        /* Shift widget up to avoid covering the custom FAB */
        iframe[src*="saaskit-widget"],
        #saaskit-widget-container,
        .saaskit-widget-container {
          bottom: 90px !important;
          transition: all 0.3s ease-in-out !important;
        }

        /* Mobile Overrides */
        @media (max-width: 767px) {
          iframe[src*="saaskit-widget"],
          #saaskit-widget-container,
          .saaskit-widget-container {
            width: 100vw !important;
            height: 100dvh !important;
            max-height: 100dvh !important;
            bottom: 0 !important;
            right: 0 !important;
            left: 0 !important;
            top: 0 !important;
            border-radius: 0 !important;
            margin: 0 !important;
            z-index: 2147483647 !important;
            padding-bottom: env(safe-area-inset-bottom) !important;
          }
          
          /* Hide FAB via CSS when widget container is present and we are on mobile */
          body.widget-open .custom-chat-fab {
            display: none !important;
          }
        }
      `}</style>

            {/* Custom launcher button */}
            <button
                onClick={() => {
                    if (isOpen) {
                        window.SaaSKitWidget?.close();
                        setIsOpen(false);
                    } else {
                        window.SaaSKitWidget?.open();
                        setIsOpen(true);
                    }
                }}
                className={`custom-chat-fab fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 ${isOpen ? "bg-gray-800 text-white" : "bg-[#C96342] text-white"
                    }`}
                aria-label="Toggle chat"
            >
                {isOpen ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                )}
            </button>
        </>
    );
}
