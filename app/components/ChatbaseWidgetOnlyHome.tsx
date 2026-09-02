"use client";

import { usePathname } from "next/navigation";
import ChatbaseWidget from "./ChatbaseWidget";

/** Chat flutuante só na tela inicial. */
export default function ChatbaseWidgetOnlyHome() {
  const pathname = usePathname();
  if (pathname !== "/") return null;
  return <ChatbaseWidget />;
}
