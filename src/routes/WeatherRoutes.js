const { Router } = require("express")
const {fetchWeatherByCity, fetchWeatherByCoords} = require("../controllers/WeatherController.js")

const router = Router()

router.get("/weather", fetchWeatherByCoords)
router.get("/weather/city", fetchWeatherByCity)

module.exports = router