import { useEffect, useState } from 'react';
import { getBolygok, getTipusok } from '../services/api';

function BolygokPage() {
  const [bolygok, setBolygok] = useState([]);
  const [tipusMap, setTipusMap] = useState({});
  const [hiba, setHiba] = useState('');

  useEffect(() => {
    async function adatBetoltes() {
      try {
        const [bolygokAdat, tipusokAdat] = await Promise.all([
          getBolygok(),
          getTipusok().catch(() => []),
        ]);

        const map = {};
        tipusokAdat.forEach((t) => {
          map[t.tipus_id] = t.tipus_neve;
        });

        setTipusMap(map);
        setBolygok(bolygokAdat);
      } catch (err) {
        setHiba(err.message);
      }
    }

    adatBetoltes();
  }, []);

  const utazasiIdoSzamitas = (foldTavolsag) => {
    const tav = parseFloat(foldTavolsag);
    if (isNaN(tav) || tav < 1) {
      alert('Kevesebb mint 1 nap');
    } else {
      alert(`Több, mint ${Math.floor(tav)} nap kellene`);
    }
  };

  const kepFajlNev = (bolygoNev) => {
    const tisztaNev = bolygoNev
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
    return `/img/${tisztaNev}.jpg`;
  };

  const mentettKepek = JSON.parse(localStorage.getItem('bolygo_kepek') || '{}');

  return (
    <main className="container-fluid px-4 py-4">
      <h1 className="text-center mb-2">Égitestek listája</h1>
      <p className="text-center text-muted mb-4">
        Az adatok a Föld értékeihez viszonyítva jelennek meg. Kattintson a gombra a fénysebességgel történő utazási idő kiszámításához!
      </p>

      {hiba && (
        <div className="alert alert-danger text-center" role="alert">
          Hiba történt az adatok betöltésekor: {hiba}
        </div>
      )}

      {/* 1 hasáb sm, 2 hasáb md, 4 hasáb lg esetén */}
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
        {bolygok.map((bolygo) => {
          const tipusSzoveg =
            bolygo.tipus_neve || tipusMap[bolygo.tipus_id] || `Típus: ${bolygo.tipus_id}`;
          const kepForras =
            bolygo.kep_url || mentettKepek[bolygo.neve] || kepFajlNev(bolygo.neve);

          return (
            <div className="col" key={bolygo.bolygo_id}>
              <div className="card h-100 shadow-sm">
                <div className="card-header card-header-custom d-flex justify-content-between align-items-center">
                  <span>{bolygo.neve}</span>
                  <small>{tipusSzoveg}</small>
                </div>
                <div className="card-body d-flex flex-column justify-content-between">
                  <div className="small mb-3">
                    <p className="mb-2">Tömege: {bolygo.tomeg}</p>
                    <p className="mb-2">Egyenlítőnél sugara: {bolygo.egyenlitori_sugar}</p>
                    <p className="mb-2">Átlagtávolsága a naptól: {bolygo.nap_tavolsag}</p>
                    <p className="mb-2">Holdak száma: {bolygo.holdak_szama}</p>
                    <p className="mb-2">Távolsága a Földtől: {bolygo.fold_tavolsag}</p>
                    <p className="mb-2">Legfontosabbak róla: {bolygo.leiras}</p>
                  </div>
                  <div>
                    <img
                      src={kepForras}
                      alt={bolygo.neve}
                      className="img-fluid planet-img mb-3"
                      onError={(e) => {
                        e.currentTarget.src = '/img/solar-system.jpg';
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary w-100"
                      onClick={() => utazasiIdoSzamitas(bolygo.fold_tavolsag)}
                    >
                      Az odautazáshoz szükséges idő
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}

export default BolygokPage;