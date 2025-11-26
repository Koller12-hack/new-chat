const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static(__dirname));

io.on("connection", (socket) => {
    console.log("Ein Nutzer hat sich verbunden.");

    socket.on("chatMessage", (msg) => {
        io.emit("chatMessage", msg);
    });

    socket.on("disconnect", () => {
        console.log("Ein Nutzer hat den Chat verlassen.");
    });
});

http.listen(3000, () => {
    console.log("Server läuft auf http://localhost:3000");
});
