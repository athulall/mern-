
import http from 'http';

const server = http.createServer((req, res) => {
    if(req.url==="/"){
        res.writeHead(200,"ok",{"content-type":"text/html"})
        res.end("<h1>Home</h1>")
    }else if(req.url ==="/about"){
        res.writeHead(200,"ok",{"content-type":"text/html"})
        res.end('<h2> about section</h2>')

    }else if(req.url=="/contact"){
        res.writeHead(200,"ok",{"content-type":"text/html"})
        res.end("<h2>hoii</h2>")
    }else{
        res.writeHead(404,"not found",{"content-type":"text/html"})
        res.end("<h1> 404 page not found</h2>")
    }
    
});

server.listen(8000, () => console.log("Server up!"));
