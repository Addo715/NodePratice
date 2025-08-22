const http = require("http")
const PORT = 3000

const server = http.createServer((req,res)=>{
    if(req.method=== 'GET' && req.url==='/'){
       res.writeHead(200,{'content-type':'text/plain'}) 
       res.end("Welcome")

    }else{
        res.writeHead(404,{'content-type': 'text/plain'})
        res.end("Page not found")

    }

})

server.listen(PORT,()=>{
    console.log(`Server running on http://localhost${PORT}`)
})