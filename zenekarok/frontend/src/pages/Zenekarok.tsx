import React, { useEffect, useState } from 'react';
import { getZenekarok, getStilusok } from '../services/api';
import { Zenekar, Stilus } from '../types';

export default function Zenekarok(): React.JSX.Element {
  const [zenekarok, setZenekarok] = useState<Zenekar[]>([]);
  const [stilusok, setStilusok] = useState<Stilus[]>([]);
  const [hiba, setHiba] = useState<string>('');
  const [betoltes, setBetoltes] = useState<boolean>(true);

  useEffect(() => {
    async function adatokBetoltese() {
      try {
        const [zenekarAdatok, stilusAdatok] = await Promise.all([
          getZenekarok(),
          getStilusok(),
        ]);
        setZenekarok(zenekarAdatok);
        setStilusok(stilusAdatok);
      } catch (err) {
        if (err instanceof Error) {
          setHiba(err.message);
        } else {
          setHiba('Ismeretlen hiba történt az adatok betöltésekor.');
        }
      } finally {
        setBetoltes(false);
      }
    }

    adatokBetoltese();
  }, []);

  const getStilusNev = (stilusId: number): string => {
    const talalat = stilusok.find((s) => s.id === stilusId);
    return talalat ? talalat.stilus_neve : 'Ismeretlen';
  };

  const handleAktivEvek = (zenekar: Zenekar): void => {
    const reszek = zenekar.aktiv_evek.split(/[-–]/);
    const kezdoEv = parseInt(reszek[0].trim(), 10);
    const vegSzoveg = reszek[1] ? reszek[1].trim().toLowerCase() : '';

    let vegEv = 2025;
    if (vegSzoveg && !vegSzoveg.includes('napjaink')) {
      vegEv = parseInt(vegSzoveg, 10);
    }

    const evekSzama = vegEv - kezdoEv;
    alert(`A ${zenekar.nev} ${evekSzama} évig játszott együtt`);
  };

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4 fw-bold">A Rock and Roll nagyjai</h1>

      {hiba && (
        <div className="alert alert-danger text-center" role="alert">
          {hiba}
        </div>
      )}

      {betoltes ? (
        <p className="text-center text-light">Adatok betöltése...</p>
      ) : (
        <div className="row g-4">
          {zenekarok.map((zenekar) => (
            <div key={zenekar.id} className="col-12 col-md-6">
              <div className="band-card shadow-sm">
                <div className="band-card-header">
                  <span>{zenekar.nev}</span>
                  <span>{getStilusNev(zenekar.stilus_id)}</span>
                </div>

                <div className="band-card-body">
                  <p className="mb-2">
                    Származási helye: {zenekar.orszag}, {zenekar.varos}
                  </p>
                  <p className="mb-2">Aktív évek: {zenekar.aktiv_evek}</p>
                  <p className="mb-2">Tagok: {zenekar.tagok}</p>
                  <p className="mb-3">
                    Legsikeresebb album: {zenekar.legsikeresebb_album}
                  </p>

                  <img
                    src={zenekar.kep_url}
                    alt={zenekar.nev}
                    className="band-img img-fluid"
                  />
                </div>

                <div className="band-card-footer">
                  <button
                    className="btn btn-outline-secondary btn-sm px-4"
                    onClick={() => handleAktivEvek(zenekar)}
                  >
                    Aktív évek száma
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}