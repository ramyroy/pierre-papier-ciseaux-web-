// 1. Sélection des éléments du DOM
const boutonsChoix = document.querySelectorAll(".btn-choix");
const recapChoix = document.querySelector("#recap-choix");
const messageResultat = document.querySelector("#message-resultat");
const affichageScoreJoueur = document.querySelector("#score-joueur");
const affichageScoreOrdi = document.querySelector("#score-ordi");
const btnRejouer = document.querySelector("#btn-rejouer");

// 2. Variables d'état du jeu
const CHOIX_POSSIBLES = ["pierre", "papier", "ciseaux"];
let scoreJoueur = 0;
let scoreOrdi = 0;

// 3. Fonction : Choix aléatoire de l'ordinateur
function obtenirChoixOrdinateur() {
  const indexAleatoire = Math.floor(Math.random() * CHOIX_POSSIBLES.length);
  return CHOIX_POSSIBLES[indexAleatoire];
}

// 4. Fonction : Déterminer le vainqueur de la manche
function jouerManche(choixJoueur) {
  const choixOrdi = obtenirChoixOrdinateur();

  // Afficher les deux choix
  recapChoix.innerHTML = `Vous : <strong>${choixJoueur.toUpperCase()}</strong> &nbsp;|&nbsp; Ordinateur : <strong>${choixOrdi.toUpperCase()}</strong>`;

  // Réinitialiser les classes de couleur
  messageResultat.className = "";

  // Logique de comparaison
  if (choixJoueur === choixOrdi) {
    messageResultat.textContent = "🤝 Égalité !";
    messageResultat.classList.add("egalite");
  } else if (
    (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
    (choixJoueur === "papier" && choixOrdi === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdi === "papier")
  ) {
    scoreJoueur++;
    messageResultat.textContent = "🎉 Vous avez gagné cette manche !";
    messageResultat.classList.add("gagne");
  } else {
    scoreOrdi++;
    messageResultat.textContent = "💻 L'ordinateur gagne cette manche !";
    messageResultat.classList.add("perdu");
  }

  // Mettre à jour l'affichage des scores
  affichageScoreJoueur.textContent = scoreJoueur;
  affichageScoreOrdi.textContent = scoreOrdi;
}

// 5. Écouteurs d'événements sur les 3 boutons
boutonsChoix.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const choix = bouton.dataset.choix;
    jouerManche(choix);
  });
});

// 6. Réinitialiser la partie (Rejouer)
btnRejouer.addEventListener("click", () => {
  scoreJoueur = 0;
  scoreOrdi = 0;
  affichageScoreJoueur.textContent = "0";
  affichageScoreOrdi.textContent = "0";
  recapChoix.textContent = "Nouvelle partie ! Faites votre choix...";
  messageResultat.textContent = "";
  messageResultat.className = "";
});