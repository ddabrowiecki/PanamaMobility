import pMLogo from "./assets/panamamobility.jpeg";
import "./App.css";

function App() {
  return (
    <>
      <nav className="top-nav" aria-label="Main navigation">
        <a className="nav-tab" href="#center" aria-current="page">
          <strong>Home</strong>
        </a>
      </nav>
      <section id="center">
        <div className="hero">
          <img
            src={pMLogo}
            className="w-200 mt-20"
            alt="Panama Mobility Logo"
          />
        </div>
        <div>
          <p 
          className="text-lg"
          >
            <i>
              <strong>Contact Us:  </strong>
            </i>
            <strong>+507 6310-6006</strong>
          </p>
        </div>
      </section>
    </>
  );
}

export default App;
