import { WebSocketServer } from "ws";
import type { NextApiRequest, NextApiResponse } from "next";
import type { Server } from "http";

let wss: WebSocketServer;

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!res.socket.server.wss) {
    console.log("Creating WebSocket server...");
    const server = res.socket.server as unknown as Server;
    wss = new WebSocketServer({ server });
    res.socket.server.wss = wss;

    const rooms: Record<string, Set<any>> = {};

    wss.on("connection", (ws: any) => {
      let currentRoom: string | null = null;

      ws.on("message", (msg: string) => {
        try {
          const data = JSON.parse(msg);
          if (data.type === "join") {
            currentRoom = data.room;
            if (!rooms[currentRoom]) rooms[currentRoom] = new Set();
            rooms[currentRoom].add(ws);
          } else if (data.type === "message" && currentRoom) {
            rooms[currentRoom].forEach((client) => {
              if (client !== ws) client.send(JSON.stringify({ text: data.text }));
            });
          }
        } catch (err) {
          console.error(err);
        }
      });

      ws.on("close", () => {
        if (currentRoom && rooms[currentRoom]) {
          rooms[currentRoom].delete(ws);
          if (rooms[currentRoom].size === 0) delete rooms[currentRoom];
        }
      });
    });
  }
  res.end();
}
