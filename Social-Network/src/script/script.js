//FONCTIONS

// Création de la fonction pour appeler les données de l'api
async function fetchJSON(event){
    try{
        //Appelle de l'api via fetch
        const RESPONSE = await fetch('./src/script/profils.json');

        //Converti JSON en objet
        const DATA = await RESPONSE.json();

        //Retourne les données de l'api 
        return DATA
    }catch(error){
        console.error(error);
    };
};

function cardHuman(Membres){

    //Création de nouveaux éléments
    const ARTICLE = document.createElement('article');
    const TITRE = document.createElement('h2');

    //Titre affiche les name
    TITRE.innerText = Membres.name;

    //Création de l'élément img et récupération des données avatar pour les mettre dans img
    const IMAGE = document.createElement('img');
    IMAGE.src = Membres.avatar;
    IMAGE.alt = `Portrait de : ${Membres.name}`;

    //Création de l'élément p et insertion des données de l'âge et de l'email
    const PARAGRAPH = document.createElement('p');
    PARAGRAPH.innerText = `${Membres.age} - ${Membres.email}`;

    //Ajout du titre, image et du paragraphe dans l'article
    ARTICLE.append(TITRE, IMAGE, PARAGRAPH);

    //Ajout d'une classe à notre article
    ARTICLE.classList.add('card');

    return ARTICLE;
}

//Même fonction qu'au dessus avec des subtilités
function cardPet(Membres){

    //Création de nouveaux éléments
    const ARTICLE = document.createElement('article');
    const TITRE = document.createElement('h2');

    //Titre affiche les name
    TITRE.innerText = Membres.name;

    //Création de l'élément img et récupération des données avatar pour les mettre dans img
    const IMAGE = document.createElement('img');
    IMAGE.src = Membres.avatar;
    IMAGE.alt = `Portrait de : ${Membres.name}`;

    //Création de l'élément p et insertion des données de l'âge et de l'email
    const PARAGRAPH = document.createElement('p');
    PARAGRAPH.innerText = `${Membres.age} - ${Membres.espece} - ${Membres.propriétaire}`;

    //Ajout du titre, image et du paragraphe dans l'article
    ARTICLE.append(TITRE, IMAGE, PARAGRAPH);

    //Ajout d'une classe à notre article
    ARTICLE.classList.add('card');

    return ARTICLE;
}

//Même fonction qu'au dessus avec des subtilités
function cardXeno(Membres){

    //Création de nouveaux éléments
    const ARTICLE = document.createElement('article');
    const TITRE = document.createElement('h2');

    //Titre affiche les name
    TITRE.innerText = Membres.name;

    //Création de l'élément img et récupération des données avatar et name pour les mettre dans img
    const IMAGE = document.createElement('img');
    IMAGE.src = Membres.avatar;
    IMAGE.alt = `Portrait de : ${Membres.name}`;

    //Création de l'élément p et insertion des données de l'âge et de l'email
    const PARAGRAPH = document.createElement('p');
    PARAGRAPH.innerText = `${Membres.age} - ${Membres.espece} - ${Membres.menace}`;

    //Ajout du titre, image et du paragraphe dans l'article
    ARTICLE.append(TITRE, IMAGE, PARAGRAPH);

    //Ajout d'une classe à notre article
    ARTICLE.classList.add('card');

    return ARTICLE;
}

// fonction pour parcourir un tableau et le remplir des éléments que l'on veut
function profil(tab){
    const cardList = [];

    //Boucle pour parcourir le tableau
    for (let i = 0; i < tab.length; i++) {

        //S'il est de type humain il sera ajouté au tableau
        if (tab[i].type === 'humain') {
            cardList.push(cardHuman(tab[i]));
        }
        
        //Ainsi de suite avec des éléments différents
        else if (tab[i].type === 'animal de compagnie') {
            cardList.push(cardPet(tab[i]));
        }

        else if (tab[i].type === 'Xeno') {
            cardList.push(cardXeno(tab[i]));
        }

        //Ajout d'un message d'erreur si ce n'est pas le profil correspondant aux données demandées dans la fonction
        else {
            console.error('Type de Profil non Existant');
        }
    }

    return cardList;
}

//Fomction pour parcourir un tableau et 
function profilAll(Tab){

    //Récupération de l'élément HTML
    const PROFILS = document.querySelector('.profils');

    //Création du variable pour un tableau
    const cardList = profil(Tab);

    //Boucle pour parcourir le tableau et insérer les données du tableau dans la variable où l'on a récupérer l'élément HTML
    for (let i = 0; i < cardList.length; i++){
        PROFILS.append(cardList[i]);
    }
}

//FONCTION LAUNCH()

//Création d'une fonction pour mettre les données des autres fonctions sur la carte et les icons
async function launch(map){

    //Variable pour appeler la première fonction
    const tabDATA = await fetchJSON();

    //Appelle de la fonction précédente avec comme objet la variable que l'on vient de créer
    profilAll(tabDATA);
    
    //Parcours du tableau et création des icons et markers
    for (let i = 0; i < tabDATA.length; i++){
        const ICON = L.icon({
            iconUrl: tabDATA[i].icon,
            iconSize: [50,83],
            iconAnchor : [25,83]
        });

        const MARKER = L.marker(
            [tabDATA[i].latitude, tabDATA[i].longitude],
            {icon: ICON}
        );

        //Ajout des markers à la carte 
        MARKER.addTo(map);
    }
}

//LEAFLET

//Variable pour stocker la localisation de la map
const MAP = L.map('map').setView([43.604429, 1.443812], 14);

//Ajout des tuiles depuis le lien de Leaflet
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(MAP);

//Appelle de la fonction avec l'objet de la map pour l'afficher dessus
launch(MAP);