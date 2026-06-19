import dynamic from "next/dynamic";

const AiChatContent = dynamic(
  () => import("@/components/ai-chat/AiChatContent"),
  { ssr: false },
);

export default function AiChatPage() {
  return <AiChatContent />;
}
