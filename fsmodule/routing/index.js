import http from 'http'

const server=http.createServer((req,res) => {
    console.log(req.url)

})

server.listen(8000,()=>console.log("server up"))