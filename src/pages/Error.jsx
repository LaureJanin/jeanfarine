import { Link } from "react-router-dom";
import Lottie from "react-lottie-player";
import error from "../assets/images/lottie/error.json";
import "./styles/error.scss";

export default function Error() {
    return (
      <section id="notFound">
        <header className="entete-page">
          <p className="surtitre">Erreur 404</p>
          <h1>Oups… tu t’es perdu(e)</h1>
          <p className="chapeau">
            La page que tu cherches n’existe pas ou a été déplacée.
          </p>
        </header>

        <Link to="/" className="retour">Retour à l’accueil</Link>

        <div className="notFoundContainer">
            <Lottie
                loop
                animationData={error}
                play
            />
        </div>
      </section>
    );
}
