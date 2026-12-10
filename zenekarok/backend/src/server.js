const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// 1. GET /api/zenekar - Összes zenekar lekérdezése
app.get('/api/zenekar', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM zenekarok');
        res.status(200).json(rows);
    } catch (error) {
        console.error('Hiba a zenekarok lekérdezésekor:', error);
        res.status(500).json({ error: 'Szerverhiba történt a lekérdezés során.' });
    }
});

// 2. POST /api/ujzenekar - Új zenekar rögzítése
app.post('/api/ujzenekar', async (req, res) => {
    const {
        id,
        nev,
        stilus_id,
        orszag,
        varos,
        aktiv_evek,
        tagok,
        legsikeresebb_album,
        kep_url
    } = req.body;

    // Kötelező mezők ellenőrzése (az id opcionális, ha az adatbázis AUTO_INCREMENT)
    if (!nev || !stilus_id || !orszag || !varos || !aktiv_evek || !tagok || !legsikeresebb_album || !kep_url) {
        return res.status(400).send('Hiányos adatok.');
    }

    try {
        let query;
        let params;

        if (id !== undefined && id !== null && id !== '') {
            query = `
                INSERT INTO zenekarok 
                (id, nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;
            params = [id, nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url];
        } else {
            query = `
                INSERT INTO zenekarok 
                (nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `;
            params = [nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url];
        }

        const [result] = await db.query(query, params);
        res.status(201).json({ id: result.insertId });
    } catch (error) {
        console.error('Hiba az új zenekar rögzítésekor:', error);
        res.status(500).json({ error: 'Szerverhiba történt a mentés során.' });
    }
});

// 3. GET /api/stilus - Zenei stílusok lekérdezése
app.get('/api/stilus', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM stilusok');
        res.status(200).json(rows);
    } catch (error) {
        console.error('Hiba a stílusok lekérdezésekor:', error);
        res.status(500).json({ error: 'Szerverhiba történt a lekérdezés során.' });
    }
});

app.listen(PORT, () => {
    console.log(`A szerver fut a http://localhost:${PORT} címen`);
});