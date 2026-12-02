import { Link } from "react-router-dom";
import dramas from "../assets/images/data/dramas.json";
import useApparition from "../hooks/useApparition";
import "./styles/history.scss"

// Les vignettes de la galerie reprennent l'arborescence de photos/ : la photo
// s'affiche dans moins de 700px de large, la version pleine taille pèse quatre
// fois plus lourd pour rien.
const vignette = (image) => "/photos/galerie/" + image.replace(/^photos\//, "");

function History() {
	useApparition();

	return (
		<section id="history">
			<header className="entete-page">
				<p className="surtitre">Depuis 1997</p>
				<h1>Notre histoire</h1>
			</header>

			<div className="intro apparition">
				<p className="chapeau">
					En 1997, un groupe de parents d'élèves de l'école de Saint Germain Nuelles se
					réunit avec l'envie de monter une pièce de théâtre et de la jouer.
				</p>
				<p>
					La pièce choisie, <span className="italique">Les Palmes de Monsieur Schutz</span>,
					se révèle difficile à mettre en oeuvre pour les amateurs que nous sommes. Les
					difficultés de la mise en scène rendent notre travail laborieux. Nous réalisons
					que le métier de metteur en scène ne s'invente pas !
				</p>
				<p>
					En 1999, avec l'aide de Michel Bernier, metteur en scène professionnel, la pièce
					aboutit enfin et se joue pour la première fois à Nuelles. Michel nous fait
					partager son talent et l'envie de poursuivre l'aventure s'impose à nous
					naturellement.
				</p>
				<p>
					Ainsi de nouvelles pièces sont montées avec le renouvellement d'une partie des
					membres de la troupe.
				</p>
			</div>

			<ol className="frise">
				{dramas.map((item) => (
					<li key={item.id} className="etape apparition">
						<p className="annee">{item.year}</p>
						<div className="contenu">
							<img
								src={vignette(item.image)}
								alt={item.title}
								loading="lazy"
								decoding="async"
							/>
							<div className="texte">
								<h2>{item.title}</h2>
								<p className="auteur">de {item.author}</p>
								<dl className="generique">
									{item.director && (
										<div>
											<dt>Mise en scène</dt>
											<dd>{item.director}</dd>
										</div>
									)}
									{item.soundAndLight && (
										<div>
											<dt>Son et lumière</dt>
											<dd>{item.soundAndLight}</dd>
										</div>
									)}
								</dl>
								<Link to={`/picture?drama=${encodeURIComponent(item.title)}`}>
									Voir les photos →
								</Link>
							</div>
						</div>
					</li>
				))}
			</ol>
		</section>
	)
}
export default History
