const http = require('http');

const server = http.createServer((req, res) =>{
    const {method, url, headers} = req;
    console.log("Method: ", req.method);
    console.log("Path: ", req.url);
    console.log("Headers: ", req.headers);
    res.end('Hi ho from my server');
});

/*server.listen(3000, () =>{
    console.log("Server running on http://localhost:3000");
});*/

const PORT = 8080;
server.listen(PORT, ()=>{
    console.log("Server runnin on http://localhost:" + PORT); // inside the 
});
