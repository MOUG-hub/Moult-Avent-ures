
init()


function chapitres() {
    NbChapitreCree = 0

    let ecartDate = dateNow - dateCible
    // console.log("ecartDate: ",ecartDate)
    ecartEnJours = ecartDate / (1000 * 60 * 60 * 24)
    // console.log("ecartEnJours: ",ecartEnJours)

    // Faire Variable NbChapitreCree
    // Calcul avec les Dates du nombre de Chapitre autorisée (utile aussi pour la validation)
    // Mettre un if dans la boucle for (sécurité au chargement)


    let divGlobale = document.querySelector(`.colonne`)
    divGlobale.innerHTML = ``

    cheminNb = chemin.length

    for (let i = 0; i < cheminNb; i++) {
        if (NbChapitreCree < ecartEnJours) { // ne peut charger que le nombre de Chapitres autorisés par la Date

            if (i < 2) {
                story = textIntro   // les 2 premiers chapitres sont dans l'intro
            } else { // puis les autres se trouvent dans des fichiers distincs
                switch (chemin[2]) {
                    case "0":
                        // story = textU1        
                        break;
                    case "1":
                        // story = textU2
                        break;
                    case "2":
                        // story = textU3
                        break;
                    case "3":
                        story = textU4        
                        // p-ê mettre des style différents (titre Chapitre, boutons)
                        break;
                    case "4":
                        // story = textU5
                        break;
                    case "5":
                        // story = textU6
                        break;
                }
            }

            // console.log("story: ",story)
            // console.log("chemin: ",chemin)

            choixChapitre = chemin[i]

            let chapitreStory = story[i][choixChapitre][0]
            // console.log(chapitreStory)

            let NbChapitreStory = chapitreStory.length
            // console.log(NbChapitreStory)

            let divText = document.createElement("div")
            divText.classList.add("text")
            divGlobale.appendChild(divText)

            if (i != 0) { // Ajout d'un trait de séparation entre les Chapitres
                let trait = document.createElement("hr")
                trait.classList.add('traitHorizontal')
                divText.appendChild(trait)
            }

            // Ajout du titre "Chapitre X"
            let divTitreChapitre = document.createElement("h2")
            divText.appendChild(divTitreChapitre)
            divTitreChapitre.classList.add("titreChapitre")
            divTitreChapitre.textContent = `Chapitre ${i + 1}`
            

            // Création des paragraphes du Chapitre
            for (let j = 0; j < NbChapitreStory; j++) {

                let divParagraphe = document.createElement("p")
                divText.appendChild(divParagraphe)

                divParagraphe.textContent = chapitreStory[j]

                // console.log("paragraphe créé : ",j)
            }

            
            // Création des Choix à cocher
            let formChoix = document.createElement("form")
            divGlobale.appendChild(formChoix)

            if (i > 22) {
                formChoix.style.display = "none"
            }

            let choixChapitreSuivant = story[i][choixChapitre][1]
            // console.log("choixChapitreSuivant: ",choixChapitreSuivant)

            let NbChoixChapitreSuivant = choixChapitreSuivant.length
            // console.log("NbChoixChapitreSuivant: ",NbChoixChapitreSuivant)

            for (let j = 0; j < NbChoixChapitreSuivant; j++) {

                let label = document.createElement("label") 
                label.id = `label${i}${j}`
                // console.log("label.id: ",label.id)
                
                let input = document.createElement("input")            

                input.type = "radio"
                input.name = `choix${i}`

                // index du Chapitre suivant 
                if (story[i][choixChapitre][2][j].length > 1) { // Si on doit prendre en compte un choix enregistré dans Ressources
                    input.value = Number(story[i][choixChapitre][2][j][0])
                    for (let l=1; l<story[i][choixChapitre][2][j].length; l++){
                        let valeurRessources = Number(ressources.get(story[i][choixChapitre][2][j][l]))
                        // console.log("valeurRessources: ",valeurRessources)
                        input.value = Number(input.value) + Number(valeurRessources)
                        // console.log("input.value ",j,": ",input.value)
                    }
                } else {
                    input.value = story[i][choixChapitre][2][j]    // la plupart du temps
                }


                // Si ce n'est pas le dernier Chapitre à charger
                if ((i+1) != cheminNb) { // Entoure les choix faits des Chapitres précédents
                    if (input.value == chemin[i+1]) {
                        input.checked = true    // ne semble pas fonctionner, mais osef
                        label.classList.add("choixCheck")
                    } else {
                        label.style.opacity = "0.6"
                    }
                        input.disabled = true

                    // console.log("input préc: ",input)
                    console.log("i+1 = ", i+1)
                    console.log("cheminNb = ", cheminNb)

                } else { // Si c'est le dernier chapitre à charger
                    console.log("i+1 = ", i+1)
                    console.log("cheminNb = ", cheminNb)
                    divTitreChapitre.id = "chapitre" // pour que la page "glisse" au dernier Chapitre
                }
                

                if (i == 0) {   // pour le moment, seulement "Grenier"
                    if ((j == 0) || (j == 2)) {
                        input.disabled = true; // Désactive le bouton
                        label.style.opacity = "0.5"
                    }
                } else if (i == 1) {    // pour le moment, seulement "Épée"
                    if ((j == 0)) {
                        input.disabled = true; // Désactive le bouton
                        label.style.opacity = "0.5"
                    }
                }

                label.appendChild(input)
                let txt = choixChapitreSuivant[j]

                label.innerHTML += `<span>${txt}</span>`
                formChoix.appendChild(label)

                // console.log("choix créé : ",j)

            }


            // Sauvegarde de la valeur de choix pour + tard
            if (((i+1) == cheminNb) && (story[i][choixChapitre][3] != null)) {
                // console.log("Choix ultérieurs: oui")
                choixUlterieursStory = story[i][choixChapitre][3]
                chapitreEnCours = story[i][choixChapitre]
                // console.log("choixUlterieursStory: ",choixUlterieursStory)
            } else {
                // console.log("Choix ultérieurs: non")
            }


            NbChapitreCree += 1

        }
    }

    
    // On crée un bloc pour le bouton "Valider" et "Save"
    let divButtonFin = document.createElement("div")
    divButtonFin.classList.add("blocButton")


    
    // On crée un seul bouton "Valider", après tous les Chapitres
    let buttonValider = document.createElement("button")
    buttonValider.id = "valider"
    buttonValider.classList.add("button")
    buttonValider.disabled = true

    divButtonFin.appendChild(buttonValider)
    divGlobale.appendChild(divButtonFin)

    // On regarde si la Date est ok pour Valider
    if (NbChapitreCree < ecartEnJours){
        buttonValider.innerText = "Valider"
        buttonValider.style.backgroundColor = "#008a39"
    } else {
        const targetTime = dateCible + (NbChapitreCree * 86400000)

        timerFunc(targetTime,buttonValider)
        const timer = setInterval(() => {
            timerFunc(targetTime,buttonValider)       

            }, 1000);
    }

    if (cheminNb < 24) {    

    } else {
        buttonValider.style.display = "none"

        // Après le Chapitre 24
        let divTextFin = document.createElement("div")
        // divTextFin.classList.add("blocButton")

        let motFin = document.createElement("p")
        motFin.classList.add("motFin")
        motFin.textContent = "FIN"
        divTextFin.appendChild(motFin)

        let codeFin = document.createElement("p")
        codeFin.classList.add("center")
        codeFin.textContent = story[24]
        divTextFin.appendChild(codeFin)

        trait = document.createElement("hr")
        trait.classList.add('traitHorizontal')
        divTextFin.appendChild(trait)

        let textFin = document.createElement("p")
        textFin.classList.add("italique")
        
        textFin.textContent = `Cette Aventure est maintenant terminée (pour l'instant..), et nous espérons qu'elle vous aura plu.
N'hésitez pas à la sauvegarder et/ou à l'imprimer en .pdf si vous le souhaitez, que ce soit pour garder un souvenir ou pour la partager avec vos amis.
Pensez également à retenter une nouvelle Aventure, pour voir dans quelles nouvelles histoires vous mèneront de nouveaux choix.`

        divTextFin.appendChild(textFin)
        divGlobale.appendChild(divTextFin)
    }


    if (NbChapitreCree > 1) {   // On affiche le bouton "Savegarder" qu'à partir du chapitre 2
        let buttonSave = document.createElement("button")
        buttonSave.id = "save"
        buttonSave.innerText = "Sauvegarder Aventure"
        buttonSave.classList.add("button")

        divButtonFin.appendChild(buttonSave)
        divGlobale.appendChild(divButtonFin)

        buttonSave.addEventListener("click", (event) => {       
            // console.log("Click Sauvegarder Aventure")

            k = 0
            ressources.forEach(saveRessources)
            // console.log("ressourcesSave= ",ressourcesSave)
            
            const donneesJson = { 
                "chemin": chemin,
                "ressources": ressourcesSave,
            }

            const jsonTexte = JSON.stringify(donneesJson, null, 2);
            const blob = new Blob([jsonTexte], { type: "application/json" });
            const url = URL.createObjectURL(blob);

            const lien = document.createElement("a");
            lien.href = url;
            lien.download = "MoultAventUres.json";
            lien.click();

            URL.revokeObjectURL(url);

        }, { once: true })  
    }
    

    // Scroll auto jusqu'au chapitre en cours
    document.querySelector('#chapitre')?.scrollIntoView({ behavior: 'smooth' })

} 





function timerFunc(targetTime,buttonValider) {
    dateNow = Date.now()
    ecartMs = targetTime - dateNow

    if (ecartMs <= 0) {
        clearInterval(timer);
        buttonValider.innerText = "Valider"
        return;
    }

    const totalSec = Math.floor(ecartMs / 1000);
    const heures = Math.floor(totalSec / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const secondes = totalSec % 60;

    // console.log("heures: ",heures)
    // console.log("minutes: ",minutes)
    // console.log("secondes: ",secondes)

    const heuresVisible = heures.toString().padStart(2, "0") // padStart permet ici de mettre un "0" devant le chiffre si il fait moins de 2 caractères
    const minutesVisible = minutes.toString().padStart(2, "0")
    const secondesVisible = secondes.toString().padStart(2, "0")

    const compteArebours = `${heuresVisible}:${minutesVisible}:${secondesVisible}`

    // console.log(compteArebours)

    buttonValider.innerText = compteArebours
}





function init() {
    let divGlobale = document.querySelector(`.colonne`)

    // Titre

    // Texte Préambule, Explications (notamment le fait que les Univers seront dispo 1 par an) 
    // + indiquer que c'est un projet en construction (donc remonter bugs et autres)

    let divPreambule = document.createElement("div")
    divPreambule.classList.add("text")
    divGlobale.appendChild(divPreambule)


    // Création des paragraphes de préambule
    for (let j = 0; j < preambule.length; j++) {

        let divParagraphe = document.createElement("p")
        divPreambule.appendChild(divParagraphe)

        divParagraphe.textContent = preambule[j]

        // console.log("paragraphe créé : ",j)
    }


    let divButtonDebut = document.createElement("div")
    divButtonDebut.classList.add("blocButton")

    let buttonNewPartie = document.createElement("div")
    buttonNewPartie.id = "newPartie"
    buttonNewPartie.innerText = "Nouvelle Aventure"
    // buttonNewPartie.classList.add("button")

    divButtonDebut.appendChild(buttonNewPartie)
    divGlobale.appendChild(divButtonDebut)

    buttonNewPartie.addEventListener("click", (event) => {       
        
        chapitres()
        initClicks()

    }, { once: true })


    // let divCharger = document.createElement("div")  // p-ê mettre ds la mm div pour row en PC
    let buttonCharger = document.createElement("label")
    let inputCharger = document.createElement("input")
    inputCharger.type = "file"    
    inputCharger.id = "charger"
    inputCharger.accept = ".json"
    
    buttonCharger.htmlFor = "charger"
    buttonCharger.classList.add("custom-btn")    

    buttonCharger.innerText = "Charger votre Aventure"

    divButtonDebut.appendChild(buttonCharger)
    divButtonDebut.appendChild(inputCharger)
    divGlobale.appendChild(divButtonDebut)

    inputCharger.addEventListener("change", (event) => {       
        // console.log("Click Charger Aventure")
        
        // On récupère le premier fichier sélectionné
        const file = event.target.files[0];

        // Si l'utilisateur a annulé la sélection, on arrête tout
        if (!file) return;

        // 3. On utilise FileReader pour lire le contenu du fichier
        const reader = new FileReader();

        // Cette fonction s'exécute une fois la lecture terminée
        reader.onload = function(e) {
            const contenuTexte = e.target.result;

            try {
            // 4. On convertit le texte brut en véritable objet JavaScript
            const donneesJson = JSON.parse(contenuTexte);
            
            // SUCCÈS : Vous pouvez maintenant manipuler "donneesJson"

            // console.log("Objet JSON chargé :", donneesJson);
            chemin = donneesJson["chemin"]
            ressourcesSave = donneesJson["ressources"]
            // console.log("ressourcesSave= ",ressourcesSave)

            k = 0            
            ressources.forEach(chargeRessources)
            
            chapitres()
            initClicks()

            } catch (erreur) {
            // Gestion d'erreur si le fichier JSON est mal formé
            alert("Erreur : Ce fichier n'est pas un JSON valide.");
            console.error(erreur);
            }



            
        };

        // 5. On lance la lecture du fichier au format texte
        reader.readAsText(file);


    }, { once: true })

    // console.log("buttonCharger: ",buttonCharger)
    // console.log("inputCharger: ",inputCharger)

}





function initClicks() {
    let controller = new AbortController()
    let valider = document.getElementById("valider")
    let choixFait

    let allRadioButton = document.querySelectorAll(`input[name=choix${cheminNb - 1}]`)    
    let NbAllRadioButton = allRadioButton.length

    document.addEventListener("click", (event) => {
        // console.log("click")

        // for (let i in allRadioButton) {
        for (let i = 0; i < NbAllRadioButton; i++) {
            if (allRadioButton[i].checked == true) {
                choixValeur = allRadioButton[i].value
                // console.log("choixValeur : ",choixValeur)
                let choixLabel = document.getElementById(`label${cheminNb - 1}${i}`)
                // console.log("choixLabel: ",choixLabel)
                choixLabel.classList.add("choixCheck")
                choixFait = true
                valider.style.border = "none"
            } else {
                let choixLabel = document.getElementById(`label${cheminNb - 1}${i}`)
                // console.log("choixLabel: ",choixLabel)
                choixLabel.classList.remove("choixCheck")
            }
       
        }       

        
        if ((choixFait == true) && (NbChapitreCree < ecartEnJours)) {
            valider.disabled = false
            // console.log("valider.disabled: ",false)
        }

    }, {signal: controller.signal})


    

    
    valider.addEventListener("click", (event) => {       
        
        chemin.push(choixValeur)
        // console.log("chemin MàJ: ",chemin)

        if (choixUlterieursStory != 0) {    // si il y a un "Choix pour + tard"
            let value = choixValeur - chapitreEnCours[2][0]
            let key = choixUlterieursStory[0][0]
            ressources.set(key, choixUlterieursStory[value+1][0])
            // console.log("choixUlterieursStory[0]: ",choixUlterieursStory[0])
            // console.log("ressources MàJ: ",ressources)

            // console.log("Chapitre 7, choix: ",story[6][0][2])            

            choixUlterieursStory = 0
        }

        controller.abort()
        chapitres()
        initClicks()

    }, { once: true })
    

}


// Transformer les données de la map en liste pour JSON
function saveRessources(value, key, map) {
    // console.log("value: ",value)
    ressourcesSave[k] = value
    // console.log("ressourceSave[k]: ",ressourcesSave[k])
    k++
}

// MàJ des données de la map en fonction de celles de la liste du JSON
function chargeRessources(value, key, map) {
    // console.log("value: ",value)
    if (typeof ressourcesSave[k] != "number") {
        ressourcesSave[k] = 0
        // console.log("ressourceSave[k]: ","null")
    }

    map.set(key, ressourcesSave[k])
    // console.log("ressourceSave[k]: ",ressourcesSave[k])
    k++
}



function shuffle(array) {
  let currentIndex = array.length;

  // While there remain elements to shuffle...
  while (currentIndex != 0) {

    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
}


function wizz(element) {  
    element.classList.add('wizz')

    // Retire la classe après la durée de l'animation (0.3s = 300ms)
    setTimeout(() => {
        element.classList.remove('wizz');
    }, 300);
}

