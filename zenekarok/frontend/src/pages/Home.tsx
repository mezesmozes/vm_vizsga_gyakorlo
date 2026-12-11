import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home(): React.JSX.Element {
  const navigate = useNavigate();

  return (
    <div>
      <div className="hero-banner">
        <h1 className="display-5 fw-normal m-0">A rock zene nagy csapatai</h1>
      </div>

      <div className="container">
        <div className="start"></div>

        <div className="row justify-content-center text-center my-5 g-4">
          <div className="col-12 col-md-6 d-flex justify-content-center">
            <button
              className="btn-rock"
              onClick={() => navigate('/zenekarok')}
            >
              Együttesek adatai
            </button>
          </div>
          <div className="col-12 col-md-6 d-flex justify-content-center">
            <button
              className="btn-rock"
              onClick={() => navigate('/hozzaadasEgyuttes')}
            >
              Együttesek adatainak feltöltése
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}