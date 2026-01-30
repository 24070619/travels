import React, { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

const TravelAIAgent = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "👋 Hi! I’m your Travel Assistant. Ask me about destinations, best time to visit, or packages.",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text:
            "✈️ I can help you choose destinations, weather, best season, and packages.",
        },
      ]);
    }, 600);

    setInput("");
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="
            fixed bottom-6 right-6 z-[999]
            w-14 h-14 rounded-full
            bg-black text-white
            flex items-center justify-center
            shadow-2xl
            hover:scale-110 transition
          "
          aria-label="Open Travel Assistant"
        >
          <MessageCircle size={26} />
        </button>
      )}

      {open && (
        <div
          className="
            fixed bottom-6 right-6 z-[999]
            w-[320px] h-[420px]
            bg-white rounded-3xl
            shadow-2xl
            flex flex-col overflow-hidden
          "
        >
          <div className="bg-black text-white px-4 py-3 flex items-center justify-between">
            <span className="font-semibold">Travel Assistant ✈️</span>
            <button
              onClick={() => setOpen(false)}
              className="hover:rotate-90 transition"
              aria-label="Close Assistant"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 p-4 space-y-3 overflow-y-auto text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`
                  max-w-[85%] px-3 py-2 rounded-xl
                  ${
                    msg.role === "user"
                      ? "bg-yellow-100 ml-auto text-right"
                      : "bg-gray-100"
                  }
                `}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="p-3 border-t flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about travel..."
              className="
                flex-1 border rounded-full px-4 py-2
                text-sm outline-none
              "
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="
                bg-black text-white
                w-10 h-10 rounded-full
                flex items-center justify-center
              "
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default TravelAIAgent;
