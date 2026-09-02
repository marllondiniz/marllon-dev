"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

export const CHATBASE_IFRAME_SRC =
  "https://www.chatbase.co/chatbot-iframe/ykmRooPYPk0OsjNwb2OeU";

export const OPEN_CHAT_EVENT = "zinid:open-chat";

export function openChatbase() {
  window.dispatchEvent(new Event(OPEN_CHAT_EVENT));
}

export default function ChatbaseWidget() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setLoaded(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);

    const hash = window.location.hash;
    if (hash === "#chat" || hash === "#assistente") {
      onOpen();
    }

    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  const toggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) setLoaded(true);
      return next;
    });
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="flex h-[min(700px,calc(100dvh-7.5rem))] w-[min(400px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113] shadow-[0_16px_48px_rgba(0,0,0,0.55)]"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
              <p className="font-[family-name:var(--font-space)] text-sm font-semibold text-white">
                Assistente zinid.tech
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-white"
                aria-label="Fechar chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              {loaded && (
                <iframe
                  src={CHATBASE_IFRAME_SRC}
                  width="100%"
                  height="100%"
                  className="h-full min-h-full border-0"
                  style={{ height: "100%" }}
                  frameBorder={0}
                  allow="microphone"
                  title="Assistente zinid.tech"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? "Fechar assistente" : "Abrir assistente"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#22c55e] text-black shadow-[0_0_24px_rgba(34,197,94,0.4)] transition hover:bg-[#16a34a]"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
