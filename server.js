// express-wrapper.js - 使用 Express 包裝 standalone
const express = require("express");
const compression = require("compression");
const { createProxyMiddleware } = require("http-proxy-middleware");
const { spawn } = require("child_process");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const NEXT_PORT = 3001; // standalone server 運行的端口

/* 添加壓縮中間件 */
app.use(
    compression({
        level: 6,
        threshold: 1000,
    })
);

/* 啟動 standalone server */
const standaloneServerPath = path.join(__dirname, "dist/standalone/server.js");
const nextProcess = spawn("node", [standaloneServerPath], {
    env: { ...process.env, PORT: NEXT_PORT },
    stdio: "inherit",
});

/* 代理所有請求到 standalone server */
app.use(
    "/",
    createProxyMiddleware({
        target: `http://localhost:${NEXT_PORT}`,
        changeOrigin: true,
        ws: true, // 支援 WebSocket
    })
);

app.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`> Compression proxy ready on http://localhost:${PORT}`);
    console.log(`> Proxying to Next.js standalone server on port ${NEXT_PORT}`);
});

/* 清理程序 */
// 當主程式結束時，終止 standalone server
process.on("SIGTERM", () => {
    nextProcess.kill();
    process.exit(0);
});

process.on("SIGINT", () => {
    nextProcess.kill();
    process.exit(0);
});
