const express = require("express")
const userproController = require("../controller/userproController")

const routes = new express.Router()


// add product
routes.post("/product-add",userproController.addProduct)
//view product
routes.get("/product-view",userproController.viewProduct)
// update product
routes.put("/product-update/:proId",userproController.updateProduct)
// delete product
routes.delete("/product-delete/:proId",userproController.deleteProduct)

module.exports = routes