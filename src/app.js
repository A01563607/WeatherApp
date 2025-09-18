const express = require ("express")
const WeatherRoutes = require ("./routes/WeatherRoutes.js")
const PORT = 3000
const app = express()


app.use(express.json())

app.use(WeatherRoutes)

app.listen(PORT, () => console.log("Listening on port 3000"))