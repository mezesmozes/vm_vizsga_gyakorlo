import { useNavigate } from 'react-router-dom';

function IndexPage() {
  const navigate = useNavigate();

  return (
    <main className="start">
      <div className="hero-banner">
        <h1 className="display-5 fw-normal m-0">A naprendszer bolygói</h1>
        <p className="mb-0 mt-2 text-light small">
          Fedezze fel a Naprendszer bolygóit, rögzítsen új égitesteket vagy töröljön az adatbázisból.
        </p>
      </div>

      <div className="container pb-5">
        <div className="row text-center g-4 justify-content-around">
          <div className="col-12 col-md-5">
            <button
              type="button"
              className="hero-btn"
              onClick={() => navigate('/bolygotorles')}
            >
              Égitest törlése
            </button>
          </div>
          <div className="col-12 col-md-5">
            <button
              type="button"
              className="hero-btn"
              onClick={() => navigate('/hozzaadas')}
            >
              Új égitest rögzítése
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default IndexPage;