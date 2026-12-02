require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    charset: 'utf8mb4'
});

// 3. Összes bolygó lekérdezése
app.get(['/bolygok', '/api/bolygok'], (req, res) => {
    const sql = 'SELECT * FROM bolygok';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Adatbázis hiba történt.' });
        }
        res.status(200).json(results);
    });
});

// 4. Bolygó törlése ID alapján
app.delete(['/torles', '/api/torles', '/torles/:id', '/api/torles/:id'], (req, res) => {
    const id = req.params.id || req.body.bolygo_id || req.body.id;

    if (!id) {
        return res.status(400).json({ message: 'Az azonosító megadása kötelező!' });
    }

    const sql = 'DELETE FROM bolygok WHERE bolygo_id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Adatbázis hiba történt.' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Nincs ilyen bolygó az adatbázisban.' });
        }
        res.status(200).json({
            message: 'Sikeres törlés!',
            result: result
        });
    });
});

// 6. Új bolygó rögzítése
app.post(['/ujbolygo', '/api/ujbolygo'], (req, res) => {
    const {
        bolygo_id,
        neve,
        tipus_id,
        tomeg,
        egyenlitori_sugar,
        holdak_szama,
        nap_tavolsag,
        fold_tavolsag,
        leiras
    } = req.body;

    if (!neve || String(neve).trim() === '') {
        return res.status(400).json({ error: 'A név megadása kötelező!' });
    }
    if (
        tipus_id === undefined || tipus_id === '' ||
        tomeg === undefined || tomeg === '' ||
        egyenlitori_sugar === undefined || egyenlitori_sugar === '' ||
        holdak_szama === undefined || holdak_szama === '' ||
        nap_tavolsag === undefined || nap_tavolsag === '' ||
        !leiras || String(leiras).trim() === ''
    ) {
        return res.status(400).json({ error: 'Minden kötelező mező megadása kötelező!' });
    }

    const szamoltFoldTav = (fold_tavolsag !== undefined && fold_tavolsag !== '')
        ? fold_tavolsag
        : Math.abs(parseFloat(nap_tavolsag) - 1).toFixed(2);

    const sql = bolygo_id
        ? `INSERT INTO bolygok (bolygo_id, neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
        : `INSERT INTO bolygok (neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    const values = bolygo_id
        ? [bolygo_id, neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, szamoltFoldTav, leiras]
        : [neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, szamoltFoldTav, leiras];

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Adatbázis hiba történt.' });
        }
        res.status(201).json({
            message: 'Sikeres beszúrás!',
            result: result
        });
    });
});

// 8. Bolygó típusok lekérdezése
app.get(['/tipusok', '/api/tipusok', '/api/tipus'], (req, res) => {
    const sql = 'SELECT * FROM bolygo_tipusok';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Adatbázis hiba történt.' });
        }
        res.status(200).json(results);
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`A szerver fut a http://localhost:${PORT} címen`);
});