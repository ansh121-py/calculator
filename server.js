const http = require("node:http")

const PORT = 3130;

const server = http.createServer( (req,res) => {
    res.writeHead(200, {
        "content-type" : "text/plain"
    });

    res.end("Server is running")
});

server.listen(PORT, () => {
    console.log("Server is runnig on port" + String(PORT));
});