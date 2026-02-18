import express from "express"
import { AuthModel } from "./models.js"

const app = express()
app.use(express.json())

app.post("/signup", (req, res) => {
  const body = req.body as AuthModel.SignupSchema

  

  res.status(200).json({
    token: "jwt_token_here",
  } satisfies AuthModel.SignupResponseSchema)
})

app.listen(3000, () => {
  console.log("Server is running on port 3000")
})
