const express = require("express")
const bodyParser = require("body-parser")
const cors = require("cors")
const app = express()
 
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors())

// convert dari celcius
app.get("/convert/celcius/:value", (req, res) => {
    let celcius = Number(req.params.value)

    let result = {
        reamur: (4/5) * celcius,
        fahrenheit: (9/5) * celcius + 32,
        kelvin: celcius + 273
    }
    res.json({
        celcius: req.params.value,
        result: result
    })
})

// convert dari reamur
app.get("/convert/reamur/:value", (req, res) => {
    let reamur = Number(req.params.value)
    let celcius = (5 / 4) * reamur

    let result = {
        celcius: celcius,
        fahrenheit: (9 / 5) * celcius + 32,
        kelvin: celcius + 273
    }
    res.json({
        reamur: req.params.value,
        result: result
    })
})

// convert dari kelvin
app.get("/convert/kelvin/:value", (req, res) => {
    let kelvin = Number(req.params.value)
    let celcius = kelvin - 273

    let result = {
        celcius: celcius,
        fahrenheit: (9 / 5) * celcius + 32,
        reamur: (4 / 5) * celcius
    }
    res.json({
        kelvin: req.params.value,
        result: result
    })
})

// convert dari fahrenheit
app.get("/convert/fahrenheit/:value", (req, res) => {
    let fahrenheit = Number(req.params.value)
    let celcius = (5/9) * (fahrenheit - 32)

    let result = {
        celcius: celcius,
        kelvin: celcius + 273,
        reamur: (4/5) * celcius
    }
    res.json({
        fahrenheit: fahrenheit,
        result: result
    })
})
// menjalankan server pada port 8000
app.listen(8000, () => {
    console.log("Server run on port 8000");
})