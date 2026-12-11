import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStilusok, addZenekar } from '../services/api';
import type { Stilus, UjZenekar } from '../types';

export default function HozzaadasEgyuttes(): React.JSX.Element {
  const navigate = useNavigate();
  const [stilusok, setStilusok] = useState<Stilus[]>([]);
  const [hiba, setHiba] = useState<string>('');

  const [formData, setFormData] = useState<UjZenekar>({
    nev: '',
    stilus_id: 0,
    orszag: '',
    varos: '',
    aktiv_evek: '',
    tagok: '',
    legsikeresebb_album: '',
    kep_url: '',
  });

  useEffect(() => {
    async function stilusokBetoltese() {
      try {
        const adatok = await getStilusok();
        setStilusok(adatok);
        if (adatok.length > 0) {
          setFormData((prev) => ({ ...prev, stilus_id: adatok[0].id }));
        }
      } catch (err) {
        if (err instanceof Error) {
          setHiba(err.message);
        } else {
          setHiba('Nem sikerült betölteni a stílusokat.');
        }
      }
    }

    stilusokBetoltese();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'stilus_id' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setHiba('');

    try {
      await addZenekar(formData);
      navigate('/zenekarok');
    } catch (err) {
      if (err instanceof Error) {
        setHiba(err.message);
      } else {
        setHiba('Hiba történt az új zenekar rögzítésekor.');
      }
    }
  };

  return (
    <div className="form-container my-3">
      <h1 className="text-center mb-4 fw-bold">Egy új együttes rögzítése</h1>

      {hiba && (
        <div className="alert alert-danger" role="alert">
          {hiba}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="nev" className="form-label form-label-custom">
            Az együttes neve:
          </label>
          <input
            type="text"
            className="form-control"
            id="nev"
            name="nev"
            value={formData.nev}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="stilus_id" className="form-label form-label-custom">
            A zenekar stílusa:
          </label>
          <select
            className="form-select"
            id="stilus_id"
            name="stilus_id"
            value={formData.stilus_id}
            onChange={handleChange}
            required
          >
            {stilusok.map((stilus) => (
              <option key={stilus.id} value={stilus.id}>
                {stilus.stilus_neve}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="orszag" className="form-label form-label-custom">
            Az együttes országa:
          </label>
          <input
            type="text"
            className="form-control"
            id="orszag"
            name="orszag"
            value={formData.orszag}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="varos" className="form-label form-label-custom">
            Az együttes varosa:
          </label>
          <input
            type="text"
            className="form-control"
            id="varos"
            name="varos"
            value={formData.varos}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="aktiv_evek" className="form-label form-label-custom">
            Aktív évek
          </label>
          <input
            type="text"
            className="form-control"
            id="aktiv_evek"
            name="aktiv_evek"
            placeholder="pl. 1970-1991 vagy 1965-napjainkig"
            value={formData.aktiv_evek}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="tagok" className="form-label form-label-custom">
            Tagok
          </label>
          <textarea
            className="form-control"
            id="tagok"
            name="tagok"
            rows={2}
            value={formData.tagok}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="mb-3">
          <label
            htmlFor="legsikeresebb_album"
            className="form-label form-label-custom"
          >
            Legsikeresebb album:
          </label>
          <input
            type="text"
            className="form-control"
            id="legsikeresebb_album"
            name="legsikeresebb_album"
            value={formData.legsikeresebb_album}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="kep_url" className="form-label form-label-custom">
            Az együttesről készült fénykép linkje
          </label>
          <input
            type="url"
            className="form-control"
            id="kep_url"
            name="kep_url"
            value={formData.kep_url}
            onChange={handleChange}
            required
          />
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-secondary px-5 py-2">
            Feltöltés
          </button>
        </div>
      </form>
    </div>
  );
}