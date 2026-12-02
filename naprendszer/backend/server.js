const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'naprendszer',
    charset: 'utf8mb4'
});

// 3. Összes bolygó lekérdezése (GET /bolygok vagy /api/bolygok)
app.get(['/bolygok', '/api/bolygok'], (req, res) => {
    const sql = `
        SELECT b.*, t.tipus_neve 
        FROM bolygok b
        LEFT JOIN bolygo_tipusok t ON b.tipus_id = t.tipus_id
        ORDER BY b.bolygo_id ASC
    `;
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Adatbázis hiba történt.' });
        }
        res.status(200).json(results);
    });
});

// 4. Bolygó törlése ID alapján (DELETE /torles vagy /api/torles)
app.delete(['/torles', '/api/torles'], (req, res) => {
    const id = req.body.bolygo_id || req.body.id || req.query.id;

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

// 6. Új bolygó rögzítése (POST /ujbolygo vagy /api/ujbolygo)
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
        leiras,
        kep_url
    } = req.body;

    // Kötelező mezők ellenőrzése
    if (!neve || neve.trim() === '') {
        return res.status(400).json({ error: 'A név megadása kötelező!' });
    }
    if (
        tipus_id === undefined || tipus_id === '' ||
        tomeg === undefined || tomeg === '' ||
        egyenlitori_sugar === undefined || egyenlitori_sugar === '' ||
        holdak_szama === undefined || holdak_szama === '' ||
        nap_tavolsag === undefined || nap_tavolsag === '' ||
        fold_tavolsag === undefined || fold_tavolsag === '' ||
        !leiras || leiras.trim() === ''
    ) {
        return res.status(400).json({ error: 'Minden kötelező mező megadása szükséges!' });
    }

    const sql = `
        INSERT INTO bolygok 
        (bolygo_id, neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras, kep_url) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [
        bolygo_id || null,
        neve,
        tipus_id,
        tomeg,
        egyenlitori_sugar,
        holdak_szama,
        nap_tavolsag,
        fold_tavolsag,
        leiras,
        kep_url || null
    ];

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

// 8. Bolygó típusok lekérdezése (GET /tipusok vagy /api/tipusok vagy /api/tipus)
app.get(['/tipusok', '/api/tipusok', '/api/tipus'], (req, res) => {
    const sql = 'SELECT * FROM bolygo_tipusok';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Adatbázis hiba történt.' });
        }
        res.status(200).json(results);
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`A szerver fut a http://localhost:${PORT} címen`);
});