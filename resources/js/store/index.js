import { createStore } from "vuex";

// Importation des modules gérant les données contenues dans l'entête de page

import politiqueModule from "./modules/frontoffice/header/politique";
import afriqueModule from "./modules/frontoffice/header/afrique"; 
import societeModule from "./modules/frontoffice/header/societe";
import sportsModule from "./modules/frontoffice/header/sports";
import chroniquesModule from "./modules/frontoffice/header/chroniques"; 

// Importation des modules gérant les données contenues dans le pied de page

import newsletterModule from "./modules/frontoffice/footer/newsletter";
import articlesPopularsModule from "./modules/frontoffice/footer/articlesPopulars";
import categoryPopularsModule from "./modules/frontoffice/footer/categoryPopulars";
import tagsPopularsModule from "./modules/frontoffice/footer/tagsPopulars";

const store = createStore({
    modules: {
        // Déclaration des modules gérant les données contenues dans l'entête de page

        politique: politiqueModule,
        afrique: afriqueModule,  
        societe: societeModule,
        sports: sportsModule,
        chroniques: chroniquesModule,  

        // Déclaration des modules gérant les données contenues dans le pied de page

        newsletter: newsletterModule,
        articlesPopulars: articlesPopularsModule,
        categoryPopulars: categoryPopularsModule,
        tagsPopulars: tagsPopularsModule,
    },
});

export default store;
