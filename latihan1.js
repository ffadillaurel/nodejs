const express = require("express")
const bodyParser = require("body-parser")
const cors = require("cors")
const app = express()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors())

app.post("/kubus", (req, res) => {
    let rusuk = Number(req.body.rusuk)

    let luasKubus = 8 * rusuk * rusuk
    let volumeKubus = rusuk * rusuk * rusuk
    
    let response = {
        rusuk: rusuk,
        titikSudut: 12,
        luasPermukaan: luasKubus,
        volume: volumeKubus
    }

    res.json(response)
})

app.post("/balok", (req, res) => {
    let panjang = Number(req.body.panjang)
    let lebar = Number(req.body.lebar)
    let tinggi = Number(req.body.tinggi)

    let volume = panjang * lebar * tinggi
    let luasPermukaan = 2 * (panjang * lebar + panjang * tinggi + lebar * tinggi)

    let response = {
        bangun: "Balok",
        panjang: panjang,
        lebar: lebar,
        tinggi: tinggi,
        volume: volume,
        luasPermukaan: luasPermukaan
    }
    res.json(response)
})

app.post("/tabung", (req, res) => {
     let jariJari = Number(req.body.jariJari)
    let tinggi = Number(req.body.tinggi)

    let volume = Math.PI * jariJari ** 2 * tinggi
    let luasPermukaan = 2 * Math.PI * jariJari * (jariJari + tinggi)

    let response = {
        bangun: "Tabung",
        jariJari: jariJari,
        tinggi: tinggi,
        volume: volume,
        luasPermukaan: luasPermukaan
    }

    res.json(response)
})

app.post("/bola", (req, res) => {
    let jariJari = Number(req.body.jariJari)

    let volume = (4 / 3) * Math.PI * (jariJari ** 3)
    let luasPermukaan = 4 * Math.PI * (jariJari ** 2)

    let response = {
        bangun: "Bola",
        jariJari: jariJari,
        volume: volume,
        luasPermukaan: luasPermukaan
    }

    res.json(response)
})

// menjalankan server pada port 8000
app.listen(8000, () => {
    console.log("Server run on port 8000");
})

