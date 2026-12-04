const http = require("node:http");
const path = require("node:path");
const { runInNewContext } = require("node:vm");
const fs = require("node:fs")

const PORT = 3130;

const server = http.createServer( (req,res) => {
    
    const method = req.method 
    const reqPath = req.url
    
    if (method === "GET" && reqPath === "/"){
        const filePath = path.join(__dirname,"index.html");
        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(500);
                res.end("Error loading index.html");
            }
            else{
                res.writeHead(200, {"content-type":"text/html"});
                res.end(content)
            }
        })
    }
    else {
        res.writeHead(302, {location: "/"});
        res.end();
    };
}); 

server.listen(PORT, () => {
    console.log("Server is runnig on port" + String(PORT));
});