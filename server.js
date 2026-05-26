const express = require("express")
const app = express()
const productRoutes = require("./routes/productRoutes")
require("dotenv").config()
const PORT = process.env.PORT
const connection = require("./db/connection")

app.use(express.json())

app.use("/api/product", productRoutes)
app.get("/", (req, res) => {
    res.send("Running on localhost:3000")
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})