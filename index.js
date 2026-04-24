const http = require("http")
const {readFile} = require("./fayl-system/fayl-system")

const app = http.createServer((req, res) => {
  ///// Cars Get API /////
  if(req.method === "GET" && req.url === "/cars"){
    const cars = readFile("car.json")
    
    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(cars))
  }

  ///// Books Get API /////
  else if(req.method === "GET" && req.url === "/books"){
    const books = readFile("book.json")

    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(books))
  }

/////   Animal Get API /////
  else if(req.method === "GET" && req.url === "/animal"){
    const animal = readFile("animal.json")

    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(animal))
  }


  /////  Fruits Get API /////
  else if(req.method === "GET" && req.url === "/fruits"){
    const fruits = readFile("fruit.json")

    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(fruits))
  }

})

app.listen(3000, () => {
  console.log("ishladi");
})