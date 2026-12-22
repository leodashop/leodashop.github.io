// Leoda Nails : réglages partagés par la page clientes (index.html) et l'agenda (agenda.html).
/* ====== À PERSONNALISER ====== */
const SALON={
  nom:'Leoda Nails',
  whatsapp:'237655848718',            // numéro avec indicatif, chiffres seulement, ex. '237690123456'
  devise:'FCFA',
  prixIndicatifs:false,   // affiche « Prix indicatifs, à confirmer au salon » ; passe à false quand les vrais prix sont saisis
  // jours : 0 = dimanche … 6 = samedi ; [ouverture, fermeture]
  horaires:{1:['09:00','18:00'],2:['09:00','18:00'],3:['09:00','18:00'],4:['09:00','18:00'],5:['09:00','18:00'],6:['09:00','18:00']},
  fermetures:[],          // jours fermés chaque année, au format mois-jour, ex. ['12-25','01-01']
  pas:30,                 // minutes entre deux créneaux
  joursAffiches:30        // nombre de jours visibles à partir d'aujourd'hui
  // durée maximale d'une prestation : 3 h (limite des règles de sécurité)
};
// [code, nom, minutes (durée estimée), prix]
const FORFAITS=[
  ['semi','Vernis semi-permanent (sans capsules)',45,1000],
  ['capsart','Pose capsules + semi-permanent avec nail art',120,2500],
  ['poly','Construction au polygel sans nail art',90,5000],
  ['polyart','Construction au polygel avec nail art',120,6000],
  ['gel','Construction au gel sans nail art',90,5000],
  ['gelart','Construction au gel avec nail art',120,6000],
  ['resine','Construction à la résine sans nail art',120,6000],
  ['resineart','Construction à la résine avec nail art',150,7000],
  ['gainage','Gainage sans nail art',60,2500],
  ['gainmain','Gainage mains avec nail art',90,3500],
  ['gainpied','Gainage pieds avec nail art',90,3500]];
const OPTIONS=[];       // suppléments éventuels, même format ; vide = section masquée
// Agenda en ligne (Firebase). null = pas d'agenda : la demande part seulement par WhatsApp.
// Coller ici la configuration « firebaseConfig » de la console Firebase.
const FIREBASE={
  apiKey:'AIzaSyBPbbqf2xh7fgAM5uJfLleWUkDnL3Dc5L4',
  authDomain:'eoda-nails.firebaseapp.com',
  projectId:'eoda-nails',
  storageBucket:'eoda-nails.firebasestorage.app',
  messagingSenderId:'501063205346',
  appId:'1:501063205346:web:edb106a0b75020629539bb'
};
/* ============================= */
