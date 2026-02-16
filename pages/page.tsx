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
  const [room, setRoom] = useState<string>(generateRoomCode());
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlRoom = params.get("room");
    if (urlRoom) setRoom(urlRoom);
  }, []);

  const joinRoom = () => {
    const ws = new WebSocket(`wss://${window.location.host}/api/socket`);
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

  return (
    <div style={styles.container}>
      <div style={styles.terminal}>
        <h2>p2pChat WebSocket</h2>

        {!connected && (
          <>
            <p>Room Code: <b>{room}</b></p>
            <button onClick={joinRoom}>Join Room</button>
            <p>Share this URL with your peer:</p>
            <code>{window.location.origin}?room={room}</code>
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
              style={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={sendMessage}>Send</button>
          </>
        )}
      </div>
    </div>
  );
}

const styles: any = {
  container: { backgroundColor: "black", height: "100vh", color: "#00ff00", fontFamily: "monospace", display: "flex", justifyContent: "center", alignItems: "center" },
  terminal: { width: 700 },
  input: { width: "80%", backgroundColor: "black", color: "#00ff00", border: "1px solid #00ff00", marginBottom: 10 },
};
