"use client";

import { useState, useEffect, useRef } from "react";

function generateRoomCode(length = 6) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export default function Home() {
  const [room, setRoom] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [url, setUrl] = useState("");
  const wsRef = useRef<WebSocket | null>(null);

  // Generate room code and URL only on client
  useEffect(() => {
    const code = generateRoomCode();
    setRoom(code);

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const urlRoom = params.get("room");
      if (urlRoom) setRoom(urlRoom);

      setUrl(`${window.location.origin}?room=${urlRoom || code}`);
    }
  }, []);

  const joinRoom = () => {
    if (!room) return;
    const ws = new WebSocket(`ws://${window.location.hostname}:3000/api/socket`);
    wsRef.current = ws;

    ws.onopen = () => {
      ws.send(JSON.stringify({ type: "join", room }));
      setConnected(true);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [...prev, "Peer: " + data.text]);
    };

    ws.onclose = () => setConnected(false);
  };

  const sendMessage = () => {
    if (wsRef.current && input) {
      wsRef.current.send(JSON.stringify({ type: "message", text: input, room }));
      setMessages((prev) => [...prev, "You: " + input]);
      setInput("");
    }
  };

  if (!room) return <div>Loading...</div>; // Prevent render mismatch

  return (
    <div
      style={{
        fontFamily: "monospace",
        backgroundColor: "black",
        color: "#0f0",
        height: "100vh",
        padding: 20
      }}
    >
      {!connected && (
        <>
          <p>Room Code: {room}</p>
          <button onClick={joinRoom}>Join Room</button>
          <p>
            Share this URL with your peer: <code>{url}</code>
          </p>
        </>
      )}

      <div style={{ marginTop: 20 }}>
        {messages.map((m, i) => (
          <div key={i}>{m}</div>
        ))}
      </div>

      {connected && (
        <>
          <input
            style={{
              backgroundColor: "black",
              color: "#0f0",
              border: "1px solid #0f0",
              width: "70%",
              marginRight: 10
            }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={sendMessage}>Send</button>
        </>
      )}
    </div>
  );
}
