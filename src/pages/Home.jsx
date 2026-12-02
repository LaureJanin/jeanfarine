import "./styles/home.scss";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import useApparition from "../hooks/useApparition";
import dramas from "../assets/images/data/dramas.json";
import agenda from "../assets/images/data/agenda.json";
import Lightbox from "../components/Lightbox/Lightbox";

const CREATION = 1997;
const EMAIL = "jean.farine@free.fr";
const TELEPHONE = { affiche: "06 52 18 45 40", lien: "+33652184540" };

// Photos de la mosaïque. Les légendes viennent de la pièce qui les contient.
const photosMosaique = [
  "photos/fenwick/Palmes_Schutz_c.jpg",
  "photos/jaouiBacri/Pieces_Un_air_famille2.jpg",
  "photos/ionesco/DSC_9227.jpg",
  "photos/moliere/IMG_1639.jpg",
  "photos/girerd/DSC_3662.jpg",
  "photos/brecht/JAC_3512_2.jpg",
  "photos/marivaux/JAC_2288.jpg",
  "photos/durvinPrevost/JAC_2970.jpg",
  "photos/mercadie/carre-de-femme2.jpg",
  "photos/kacimi/IMG_1861.jpeg"
];

const mosaique = photosMosaique.map((photo) => {
  const piece = dramas.find((d) => d.image === photo || d.pictures.includes(photo));
  return {
    src: `/${photo}`,
    // La grille affiche des recadrages allégés (public/photos/galerie/…),
    // la lightbox recharge la photo d'origine.
    vignette: `/${photo.replace(/^photos\//, "photos/galerie/")}`,
    alt: piece ? `${piece.title} — photo de scène` : "Photo de scène"
  };
});

// Les créations les plus récentes en premier.
const spectacles = [...dramas].reverse();

const chiffres = [
  { valeur: new Date().getFullYear() - CREATION, libelle: "ans de théâtre" },
  { valeur: dramas.length, libelle: "pièces montées" },
  { valeur: dramas[dramas.length - 1].year, libelle: "dernière création" }
];

// Prochain événement, ou à défaut le plus récent déjà passé.
const aujourdhui = new Date().toISOString().slice(0, 10);
const evenement = agenda.find((e) => e.fin >= aujourdhui) ?? agenda[agenda.length - 1];
const aVenir = evenement.fin >= aujourdhui;

// La vidéo d'ouverture est une décoration : on l'évite si l'on peut craindre
// qu'elle gêne (mouvement réduit, écran étroit, économie de données).
function videoAutorisee() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 1001px)").matches) return false;
  return !navigator.connection?.saveData;
}

function Home() {
  const [avecVideo] = useState(videoAutorisee);
  const [videoPrete, setVideoPrete] = useState(false);
  const [agrandie, setAgrandie] = useState(null);
  const declencheur = useRef(null);
  const rail = useRef(null);

  useApparition();

  const defiler = (sens) => {
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.current?.scrollBy({
      left: sens * rail.current.clientWidth * 0.8,
      behavior: reduit ? "auto" : "smooth"
    });
  };

  const ouvrir = (index, event) => {
    declencheur.current = event.currentTarget;
    setAgrandie(index);
  };

  const fermer = () => {
    setAgrandie(null);
    declencheur.current?.focus();
  };

  return (
    <section id="home">
      {/* La photo ne sert qu'en l'absence de vidéo : sinon elle s'affichait
          un instant avant que la vidéo ne prenne sa place. */}
      <div
        className="hero"
        style={
          avecVideo ? undefined : { backgroundImage: 'url("/photos/kacimi/Austerlitz1_DxO.jpg")' }
        }
      >
        {avecVideo && (
          <video
            className={`hero-video${videoPrete ? " prete" : ""}`}
            src="/videos/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            onLoadedData={() => setVideoPrete(true)}
          />
        )}
        <div className="hero-texte">
          <p className="surtitre">Théâtre amateur · Saint Germain Nuelles · depuis {CREATION}</p>
          <h1>Les Jean Farine</h1>
          <a href="#actualite" className="hero-lien">Les actualités</a>
        </div>
      </div>

      <div className="intro apparition">
        <div className="qui-sommes-nous">
          <h2>Qui sommes-nous ?</h2>
          <p>
            La troupe Les Jean Farine a été créée en {CREATION} à Saint Germain Nuelles par un groupe
            de parents d'élèves. Amateurs passionnés de théâtre, nous jouons différentes pièces tout
            public dans lesquelles l'humour tient souvent le premier rôle.
          </p>
        </div>

        <div className="jeanfarine">
          <h2>Jean Farine ?</h2>
          <p>
            Ce terme populaire vient du théâtre de la farce, où l'acteur joue un imbécile dont la
            figure enfarinée lui a valu le nom de « Jean-Farine ». On le nomme aussi Pierrot.
          </p>
        </div>

        <ul className="chiffres">
          {chiffres.map((chiffre) => (
            <li key={chiffre.libelle}>
              <strong>{chiffre.valeur}</strong>
              <span>{chiffre.libelle}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="actualite apparition" id="actualite">
        <h2>Actualités</h2>

        {!aVenir && (
          <p className="sans-date">
            Aucune nouvelle date annoncée pour le moment. Pour être prévenu,{" "}
            <a href={`mailto:${EMAIL}`}>écrivez-nous</a>.
          </p>
        )}

        <div className="box two-columns">
          <div className="photo">
            <img src={`/${evenement.affiche}`} alt={evenement.altAffiche} />
          </div>
          <div className="infos">
            <h3>
              {aVenir ? "Prochainement : " : "Retour sur : "}
              {evenement.titre}
            </h3>

            {evenement.presente && (
              <div className="auteurs">
                <p>
                  Présenté par :{" "}
                  {evenement.presente.map((nom, index) => (
                    <span key={nom}>
                      {index > 0 && " et "}
                      <span className="nom">{nom}</span>
                    </span>
                  ))}
                </p>
              </div>
            )}

            <div className="dates">
              <p>{evenement.dates}</p>
            </div>

            <div className="lieu">
              <p className="nom">{evenement.lieu}</p>
              {evenement.adresse.map((ligne) => (
                <p key={ligne}>{ligne}</p>
              ))}
            </div>

            {aVenir && evenement.tarifs && (
              <div className="duree-tarif">
                <p>Tarifs :</p>
                <ul>
                  {evenement.tarifs.map((tarif) => (
                    <li key={tarif.prix}>
                      <span className="nom">{tarif.prix}</span> {tarif.texte}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="resume">
              {(aVenir ? evenement.avant : evenement.apres).map((paragraphe) => (
                <p key={paragraphe}>{paragraphe}</p>
              ))}
            </div>

            <div className="button">
              {aVenir && evenement.billetterie && (
                <a
                  href={evenement.billetterie}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-reservation"
                  aria-label="Ouvrir la billetterie dans un nouvel onglet"
                >
                  Réservez vos places
                </a>
              )}

              {evenement.depliant && (
                <a
                  href={evenement.depliant.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-depliant"
                  aria-label="Ouvrir le dépliant au format PDF dans un nouvel onglet"
                >
                  Le dépliant complet <span className="poids">{evenement.depliant.poids}</span>
                </a>
              )}
            </div>

            <p className="renseignements">
              Renseignements : <a href={`mailto:${EMAIL}`}>{EMAIL}</a> —{" "}
              <a href={`tel:${TELEPHONE.lien}`}>{TELEPHONE.affiche}</a>
            </p>
          </div>
        </div>
      </div>

      <div className="spectacles apparition">
        <div className="entete">
          <h2>Nos spectacles</h2>
          <Link to="/dramas" className="lien-tout">Toutes nos réalisations →</Link>
        </div>

        <div className="rail-conteneur">
          <ul className="rail" ref={rail}>
            {spectacles.map((drama) => (
              <li key={drama.id}>
                <Link
                  to={`/picture?drama=${encodeURIComponent(drama.title)}`}
                  className="carte"
                >
                  <img
                    src={`/${drama.thumbnail ?? drama.image}`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="legende">
                    <span className="annee">{drama.year}</span>
                    <span className="titre">{drama.title}</span>
                    <span className="auteur">{drama.author}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="fleches">
            <button type="button" aria-label="Spectacles précédents" onClick={() => defiler(-1)}>
              ‹
            </button>
            <button type="button" aria-label="Spectacles suivants" onClick={() => defiler(1)}>
              ›
            </button>
          </div>
        </div>
      </div>

      <div className="mosaique apparition">
        <h2>En scène</h2>
        <div className="photos">
          {mosaique.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className="tuile"
              aria-label={`Agrandir : ${photo.alt}`}
              onClick={(event) => ouvrir(index, event)}
            >
              <img src={photo.vignette} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>

      <div className="contact apparition">
        <h2>Envie de nous rejoindre ?</h2>
        <p>
          Une question, une envie de monter sur scène ou de nous donner un coup de main en
          coulisses ? Écrivez-nous ou appelez-nous.
        </p>
        <div className="actions">
          <a href={`mailto:${EMAIL}`} className="bouton-plein">Nous écrire</a>
          <a href={`tel:${TELEPHONE.lien}`} className="bouton-contour">{TELEPHONE.affiche}</a>
        </div>
      </div>

      {agrandie !== null && (
        <Lightbox
          images={mosaique}
          depart={agrandie}
          titre="Les Jean Farine en scène"
          onFermer={fermer}
        />
      )}
    </section>
  );
}

export default Home;
