const express = require("express")
const bodyParser = require("body-parser")
const cors = require("cors")
const app = express()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors())


// Endpoint: desimal → biner, oktal, heksadesimal
app.post("/desimal", (req, res) => {
    let angka = Number(req.body.angka)

    let biner = angka.toString(2)
    let oktal = angka.toString(8)
    let heksadesimal = angka.toString(16)

    let response = {
        asal: "Desimal",
        angka: angka,
        biner: biner,
        oktal: oktal,
        heksadesimal: heksadesimal
    }

    res.json(response)
})

// Endpoint: biner → desimal, oktal, heksadesimal
app.post("/biner", (req, res) => {
    let angka = req.body.angka
    let desimal = parseInt(angka, 2)

    let oktal = desimal.toString(8)
    let heksadesimal = desimal.toString(16)

    let response = {
        asal: "Biner",
        angka: angka,
        desimal: desimal,
        oktal: oktal,
        heksadesimal: heksadesimal
    }

    res.json(response)
})

// Endpoint: oktal → desimal, biner, heksadesimal
app.post("/oktal", (req, res) => {
    let angka = req.body.angka
    let desimal = parseInt(angka, 8)

    let biner = desimal.toString(2)
    let heksadesimal = desimal.toString(16)

    let response = {
        asal: "Oktal",
        angka: angka,
        desimal: desimal,
        biner: biner,
        heksadesimal: heksadesimal
    }

    res.json(response)
})

// Endpoint: heksadesimal → desimal, biner, oktal
app.post("/heksadesimal", (req, res) => {
    let angka = req.body.angka
    let desimal = parseInt(angka, 16)

    let biner = desimal.toString(2)
    let oktal = desimal.toString(8)

    let response = {
        asal: "Heksadesimal",
        angka: angka,
        desimal: desimal,
        biner: biner,
        oktal: oktal
    }

    res.json(response)
})

// menjalankan server pada port 8000
app.listen(8000, () => {
    console.log("Server run on port 8000");
})