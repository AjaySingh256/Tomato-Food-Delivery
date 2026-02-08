import { useState } from "react";
import axios from "axios";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false); // ✅ Chatbox toggle

  const sendMessage = async () => {
    if (!input) return;

    const userMessage = { sender: "user", text: input };
    setMessages([...messages, userMessage]);
    setInput("");

    try {
      const res = await axios.post("http://localhost:4000/api/chat", { message: input });
      const botMessage = { sender: "bot", text: res.data.reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error("Chatbot error:", err);
      const botMessage = { sender: "bot", text: "Oops! Something went wrong." };
      setMessages((prev) => [...prev, botMessage]);
    }
  };

  return (
    <div style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 1000 }}>
      
      {/* Floating button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          style={{
            borderRadius: "50%",
            width: "60px",
            height: "60px",
            border: "none",
            backgroundColor: "#4CAF50",
            color: "#fff",
            fontSize: "30px",
            cursor: "pointer",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
          }}
        >
          💬
        </button>
      )}

      {/* Chatbox */}
      {open && (
        <div style={{
          width: "350px",
          height: "400px",
          border: "2px solid #4CAF50",
          borderRadius: "10px",
          backgroundColor: "#f9f9f9",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
        }}>
          {/* Header */}
          <div style={{
            backgroundColor: "#4CAF50",
            color: "#fff",
            padding: "10px",
            borderTopLeftRadius: "10px",
            borderTopRightRadius: "10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <span>AI Chatbot</span>
            <button
              onClick={() => setOpen(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "20px",
                cursor: "pointer"
              }}
            >
              ✖
            </button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            padding: "10px",
            overflowY: "auto",
            backgroundColor: "#fff"
          }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                textAlign: m.sender === "user" ? "right" : "left",
                margin: "5px 0"
              }}>
                <b>{m.sender === "user" ? "You" : "Bot"}:</b> {m.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div style={{ display: "flex", padding: "10px", borderTop: "1px solid #ddd" }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              style={{
                flex: 1,
                padding: "5px",
                borderRadius: "5px",
                border: "1px solid #ccc"
              }}
            />
            <button
              onClick={sendMessage}
              style={{
                marginLeft: "5px",
                padding: "5px 10px",
                borderRadius: "5px",
                border: "none",
                backgroundColor: "#4CAF50",
                color: "#fff",
                cursor: "pointer"
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
