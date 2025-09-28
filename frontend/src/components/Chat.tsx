"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// ✅ Use NEXT_PUBLIC env var (safe for client-side)
const API_KEY = "AIzaSyCW5SRVExL051Lu23hRAhGkvGyXZYVFhDY";

const Chat = () => {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    { role: "assistant", content: "" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || !API_KEY) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              ...messages.map((m) => ({
                role: m.role === "user" ? "user" : "model",
                parts: [{ text: m.content }],
              })),
              { role: "user", parts: [{ text: input }] },
            ],
          }),
        }
      );

      const data = await response.json();
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "⚠️ Sorry, I couldn’t generate a response.";

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "❌ Something went wrong. Try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen p-4 bg-[#F5F2EC]">
      {/* Chat window */}
      <div className="flex-1 overflow-y-auto space-y-3 bg-[#F5F2EC] rounded-xl p-4 shadow-inner">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`px-3 py-2 max-w-xl rounded-xl prose prose-sm ${
              m.role === "user"
                ? "bg-[#B25F4C] text-white self-end ml-auto prose-invert"
                : "bg-[#EAE6DF] text-[#333333] self-start mr-auto"
            }`}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
          </div>
        ))}
        {loading && (
          <div className="bg-[#EAE6DF] text-[#5B3D2F] px-3 py-1 rounded-xl w-fit text-sm">
            Typing...
          </div>
        )}
      </div>

      {/* Input bar (sticky at bottom) */}
      <div className="flex items-center mt-3 sticky bottom-0 bg-[#F5F2EC] py-2">
        <input
          className="flex-1 border border-[#6B7F4F] rounded-full px-3 py-1.5 text-sm text-[#333333] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#4A5C39] bg-white"
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="ml-2 px-3 py-1.5 bg-[#B25F4C] text-white text-sm rounded-full shadow hover:bg-[#8F4C3D] disabled:bg-gray-400"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
