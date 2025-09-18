const WEATHER_ENDPOINT = "https://api.openweathermap.org/data/2.5/weather"
const GEO_ENDPOINT = "http://api.openweathermap.org/geo/1.0/direct"
const OPENWEATHER_KEY = "5a7876a58dcdee34f7cfd242e8126b33"

export const fetchWeatherByCity = async (req, response) => {
    try {
        console.log(req.body)
        const { city, countryCode, limit } = req.body

        // Obtener coordenadas
        const geoUrl = `${GEO_ENDPOINT}?q=${city},${countryCode}&limit=${limit}&appid=${OPENWEATHER_KEY}`
        const geoRequest = await fetch(geoUrl);
        const geoData = await geoRequest.json()

        const coords = geoData[0]

        // Obtener clima
        const weatherUrl = `${WEATHER_ENDPOINT}?lat=${coords.lat}&lon=${coords.lon}&units=metric&appid=${OPENWEATHER_KEY}`
        const weatherRequest = await fetch(weatherUrl);
        const weatherData = await weatherRequest.json()

        if (weatherData) {
            return response.json(weatherData);
        } else {
            response.status(400).json({ "error": "No se pudo obtener la información del clima." })
        }

    } catch (err) {
        console.log(err)
        response.status(400).json({ "error": "Fallo en la consulta del clima." })
    }
}

export const fetchWeatherByCoords = async ({ body }, response) => {
    try {
        const { latitude, longitude } = body

        const url = `${WEATHER_ENDPOINT}?lat=${latitude}&lon=${longitude}&units=metric&appid=${OPENWEATHER_KEY}`
        const request = await fetch(url);
        const data = await request.json()

        console.log(data)

        if (data) {
            return response.json(data);
        } else {
            response.status(400).json({ "error": "No se pudo obtener el clima con esas coordenadas." })
        }

    } catch (err) {
        console.error(err)
        response.status(400).json({ "error": "Error en la consulta del clima por coordenadas." })
    }
}
