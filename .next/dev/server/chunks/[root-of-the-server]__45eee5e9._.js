module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/p2pChat/pages/api/socket.ts [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$ws__$5b$external$5d$__$28$ws$2c$__esm_import$2c$__$5b$project$5d2f$p2pChat$2f$node_modules$2f$ws$29$__ = __turbopack_context__.i("[externals]/ws [external] (ws, esm_import, [project]/p2pChat/node_modules/ws)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$ws__$5b$external$5d$__$28$ws$2c$__esm_import$2c$__$5b$project$5d2f$p2pChat$2f$node_modules$2f$ws$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$ws__$5b$external$5d$__$28$ws$2c$__esm_import$2c$__$5b$project$5d2f$p2pChat$2f$node_modules$2f$ws$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
let wss;
function handler(req, res) {
    if (!res.socket.server.wss) {
        console.log("Creating WebSocket server...");
        const server = res.socket.server;
        wss = new __TURBOPACK__imported__module__$5b$externals$5d2f$ws__$5b$external$5d$__$28$ws$2c$__esm_import$2c$__$5b$project$5d2f$p2pChat$2f$node_modules$2f$ws$29$__["WebSocketServer"]({
            server
        });
        res.socket.server.wss = wss;
        const rooms = {};
        wss.on("connection", (ws)=>{
            let currentRoom = null;
            ws.on("message", (msg)=>{
                try {
                    const data = JSON.parse(msg);
                    if (data.type === "join") {
                        currentRoom = data.room;
                        if (!rooms[currentRoom]) rooms[currentRoom] = new Set();
                        rooms[currentRoom].add(ws);
                    } else if (data.type === "message" && currentRoom) {
                        rooms[currentRoom].forEach((client)=>{
                            if (client !== ws) client.send(JSON.stringify({
                                text: data.text
                            }));
                        });
                    }
                } catch (err) {
                    console.error(err);
                }
            });
            ws.on("close", ()=>{
                if (currentRoom && rooms[currentRoom]) {
                    rooms[currentRoom].delete(ws);
                    if (rooms[currentRoom].size === 0) delete rooms[currentRoom];
                }
            });
        });
    }
    res.end();
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__45eee5e9._.js.map