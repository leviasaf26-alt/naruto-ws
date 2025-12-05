const WebSocket = require("ws");

const server = new WebSocket.Server({ port: 8080 });
console.log("Servidor WebSocket rodando na porta 8080...");

// Função para enviar para TODOS os jogadores
function broadcast(msg, sender) {
    server.clients.forEach(client => {
        if (client !== sender && client.readyState === WebSocket.OPEN) {
            client.send(msg);
        }
    });
}

server.on("connection", (ws) => {
    console.log("Um cliente conectou.");
    ws.send("conectado");

    ws.on("message", (msg) => {
        const texto = msg.toString();
        console.log("Cliente enviou:", texto);

        // envia a mensagem para TODOS OS OUTROS
        broadcast(texto, ws);
    });

    ws.on("close", () => {
        console.log("Cliente desconectou.");
    });
});
