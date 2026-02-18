import express from 'express'
const app = express()

app.post("/signup", (req, res) => {
    res.json({
        message: "User is signed up"
    })
})
app.listen(3000, () => {
    console.log("Server is runing on PORT 3000")
}) 