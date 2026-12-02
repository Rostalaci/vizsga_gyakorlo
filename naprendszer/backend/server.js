const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Adatbázis kapcsolat
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "naprendszer",
    port:3307
});


db.connect((err) => {
    if (err) {
        console.log("Adatbázis kapcsolódási hiba: " + err);
    } else {
        console.log("Sikeres adatbázis kapcsolat!");
    }
});

app.get("/api/bolygok", (req, res) => {
    db.query("SELECT * FROM bolygok", (err, eredmeny) => {
        if (err) {
            res.status(500).send("Adatbázis hiba!");
        } else {
            res.status(200).json(eredmeny);
        }
    });
});


app.get("/api/tipusok", (req, res) => {
    db.query("SELECT tipus_neve FROM bolygo_tipusok", (err, eredmeny) => {
        if (err) {
            res.status(500).send("Adatbázis hiba!");
        } else {
            res.status(200).json(eredmeny);
        }
    });
});


app.listen(3000, () => {
    console.log("Szerver fut: http://localhost:3000");
});