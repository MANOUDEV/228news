import './bootstrap';

//Importation des librairies js

import { createApp } from 'vue'

import VueSweetalert2 from 'vue-sweetalert2';

import 'sweetalert2/dist/sweetalert2.min.css';

import store from './store/index'; 
 
//Importation, déclaration et chargement des composants inclus dans le header

import PolitiqueHeader from './components/frontoffice/header/politique.vue'

import AfriqueHeader from './components/frontoffice/header/afrique.vue'

import SocieteHeader from './components/frontoffice/header/societe.vue'

import SportsHeader from './components/frontoffice/header/sports.vue'

import RubriquesHeader from './components/frontoffice/header/rubriques.vue'

import ChroniquesHeader from './components/frontoffice/header/chroniques.vue'

//Importation, déclaration et chargement des composants inclus dans le footer

import NewsletterFooter from './components/frontoffice/footer/newsletter.vue'
  
import ArticlesPopularsFooter from './components/frontoffice/footer/articlesPopulars.vue'

import CategoryPopularsFooter from './components/frontoffice/footer/categoryPopulars.vue'

import TagsPopularsFooter from './components/frontoffice/footer/tagsPopulars.vue'
 
const app = createApp({})

app.component('PolitiqueHeader', PolitiqueHeader)

app.component('AfriqueHeader', AfriqueHeader)

app.component('SocieteHeader', SocieteHeader)

app.component('SportsHeader', SportsHeader)
 
app.component('ChroniquesHeader', ChroniquesHeader)

app.component('Newsletter', NewsletterFooter) 
 
app.component('ArticlesPopulars', ArticlesPopularsFooter)

app.component('CategoryPopulars', CategoryPopularsFooter)

app.component('TagsPopulars', TagsPopularsFooter)
 
app.use(VueSweetalert2).use(store).mount('#app')
