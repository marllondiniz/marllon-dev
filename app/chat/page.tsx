import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Assistente",
  description:
    "Converse com o assistente da zinid.tech e tire dúvidas sobre serviços, briefings e próximos passos.",
};

const CHATBASE_IFRAME_SRC =
  "https://www.chatbase.co/chatbot-iframe/ykmRooPYPk0OsjNwb2OeU";

export default function ChatPage() {
  return (
    <main className="min-h-[calc(100dvh-4.5rem)] bg-[#0a0a0b]">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22c55e]/30 bg-[#22c55e]/10 text-[#22c55e]">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-[family-name:var(--font-space)] text-2xl font-bold tracking-tight text-white md:text-3xl">
              Assistente zinid.tech
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Pergunte sobre serviços, prazos e o que precisa para começar.
            </p>
          </div>
        </div>

        <div className="h-[min(80dvh,860px)] min-h-[700px] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113]">
          <iframe
            src={CHATBASE_IFRAME_SRC}
            width="100%"
            style={{ height: "100%", minHeight: "700px" }}
            frameBorder={0}
            allow="microphone"
            title="Assistente zinid.tech"
          />
        </div>
      </div>
    </main>
  );
}
