const dateCible = new Date("2026-12-01T12:00:00").getTime()
let dateNow = new Date().getTime()
let ecartMs // l'écart en milliseconde (màj à chaque secondes) avant le prochain Chapitre
let ecartEnJours // l'écart en jour, pour limiter les Chapitres

let chemin = ["0"] // sauvegarde les choix du joueur. Variable save et chargé
let cheminNb    // stock le nombre de Chapitre du chemin
let story   // variable où seront copiées les const text, en fonction de l'Intro et des Univers
let choixChapitre   // variable sauvegardée dans chemin, relative au choix du joueur à la fin des Chapitres
let choixValeur // Variable du choix pour le prochain Chapitre, possiblement Save et Chargé

// tableau de choix du joueur utile + tard que le chapitre suivant. Variable save et chargé
let ressources = new Map([
	["pense", 0],
	["papillons", 0],
	["cheval", 0],
	["boisson", 0],
	["poisson", 0],		// si poulet: 0; si poisson: 2
	["gobelinsElfes", 0],
	["bateau", 0],		// leger: 0; robuste: 2
	["jour", 0],		// jour: 0; nuit: 1
	["statue", 0],		// mêmes portes: 0; portes différentes: 2
]) 

// variable pour la sauvegarde en JSON
let k = 0
let ressourcesSave = []
let choixUlterieursStory = 0
