// Q2. Product Management (CRUD App) using React and Json-Server.
// ❖ Each product must have:
// ● id
// ● name (text)
// ● category (text)
// ● price (number)
// ● stock (number)
// ● image (URL string, optional)
// Users must be able to:
// ✔ Add Product
// ✔ View Product List
// ✔ Update Product
// ✔ Delete Product

require("dotenv").config()
const cors = require("cors")
const express = require("express")
const routes = require('./routes/routes')
require('./config/db')

const server = express()

server.use(cors())
server.use(express.json())
server.use(routes)

const PORT = 5000

server.listen(PORT, ()=>{
console.log("Server Started");
})

server.get("/",(req,res)=>{
res.status(200).send(`<h1>Server Started</h1>`)
})