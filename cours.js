/* ==========================================================================
   FICHIER À MODIFIER : c'est ici que vous gérez le contenu du site.
   Pour ajouter un cours, copiez une ligne de la liste COURS plus bas,
   collez-la à la suite, puis changez les textes entre guillemets.
   Attention : gardez les guillemets "..." et la virgule à la fin de chaque ligne.
   ========================================================================== */
 
var CONFIG = {
  titre: "Cours de Maths – Sciences",
  sousTitre: "Éric Jourdain · Lycée Paul Mathou",
  motDePasse: "mplpm"
};
 
/* Les classes affichées sur la page d'accueil (dans cet ordre). */
var CLASSES = [
  { nom: "3e PM",         couleur: "#1F9D75" },
  { nom: "CAP",         couleur: "#ff689d" },
  { nom: "Seconde Pro",   couleur: "#5B8DEF" },
  { nom: "Première Pro",  couleur: "#E0A030" },
  { nom: "Terminale Pro", couleur: "#D96C5B" },
  { nom: "Cahiers d'automatismes", couleur: "#00E1E1" },
  { nom: "Applications", couleur: "#4DA53D" },
  { nom: "Divers", couleur: "#A78DB8" }
];
 
/* Les matières (dans cet ordre). */
var MATIERES = ["Maths", "Sciences physiques"];
 
/* La liste des cours.
   classe   : exactement l'un des noms de CLASSES ci-dessus
   matiere  : exactement l'une des MATIERES ci-dessus
   chapitre : le nom du chapitre (les lignes qui ont le même nom sont regroupées)
   titre    : ce que l'élève voit pour cette ressource
   type     : "pdf", "video" ou "lien" (lien = adresse web, par exemple YouTube)
   fichier  : le chemin du fichier, par exemple "pdf/mon-cours.pdf" ou "videos/ma-video.mp4"
              (pour un "lien", l'adresse web complète en https://...)  */
var COURS = [
   { classe: "CAP", matiere: "Maths", chapitre: "Les Statistiques", titre: "Plan de formation sur les Statistiques", type: "pdf", fichier: "pdf/statistiquesCAP.pdf" },
   { classe: "CAP", matiere: "Maths", chapitre: "Les Probabilités", titre: "Plan de formation sur les probabilités", type: "pdf", fichier: "pdf/probabilitesCAP.pdf" },
   { classe: "CAP", matiere: "Maths", chapitre: "La Proportionnalité", titre: "Plan de formation sur la Proportionnalité", type: "pdf", fichier: "pdf/proportionaliteCAP.pdf" },
   { classe: "CAP", matiere: "Maths", chapitre: "Les Statistiques", titre: "Vidéo du cours sur les statistiques", type: "video", fichier: "videos/statistiquesCAP.mp4" },
   { classe: "CAP", matiere: "Maths", chapitre: "Les Probabilités", titre: "Vidéo du cours sur les probabilités", type: "video", fichier: "videos/probabilitesCAP.mp4" },
   { classe: "CAP", matiere: "Maths", chapitre: "La Proportionnalité", titre: "Vidéo sur la Proportionnalité", type: "video", fichier: "videos/proportionaliteCAP.mp4" },
   { classe: "CAP", matiere: "Sciences physiques", chapitre: "Mouvements et Vitesse", titre: "Cours Mouvements et vitesse", type: "pdf", fichier: "pdf/mouvementCAP.pdf" },
   { classe: "CAP", matiere: "Sciences physiques", chapitre: "Thermique", titre: "Cours sur la Thermique", type: "pdf", fichier: "pdf/thermiqueCAP.pdf" },
   { classe: "CAP", matiere: "Sciences physiques", chapitre: "Mouvements et Vitesse", titre: "Vidéo Mouvement et Vitesse", type: "video", fichier: "videos/mouvementCAP.mp4" },
   { classe: "CAP", matiere: "Sciences physiques", chapitre: "Thermique", titre: "Vidéo sur la Thermique", type: "video", fichier: "videos/thermiqueCAP.mp4" },
   { classe: "3e PM", matiere: "Sciences physiques", chapitre: "Les Etats de la matière", titre: "Cours vidéo sur les Etats de la matière", type: "video", fichier: "videos/etats.mp4" },
   { classe: "3e PM", matiere: "Sciences physiques", chapitre: "L'Univers", titre: "Cours vidéo sur l'Univers", type: "video", fichier: "videos/univers.mp4" },
   { classe: "3e PM", matiere: "Sciences physiques", chapitre: "Les Mélanges", titre: "Cours vidéo sur les Mélanges", type: "video", fichier: "videos/melanges.mp4" },
   { classe: "3e PM", matiere: "Sciences physiques", chapitre: "Les Atomes et Molécules", titre: "Cours vidéo sur les Atomes et Molécules", type: "video", fichier: "videos/atomes.mp4" },
   { classe: "3e PM", matiere: "Sciences physiques", chapitre: "Mouvement et vitesse", titre: "Cours vidéo sur Mouvement et Vitesse", type: "video", fichier: "videos/mouvement3PM.mp4" },
   { classe: "Seconde Pro", matiere: "Maths", chapitre: "Les Statistiques", titre: "Plan de formation sur les Statistiques", type: "pdf", fichier: "pdf/statistiques.pdf" },
   { classe: "Seconde Pro", matiere: "Maths", chapitre: "Les Statistiques", titre: "Corrigé du Plan de formation sur les Statistiques", type: "pdf", fichier: "pdf/corrigePFstat.pdf" },
   { classe: "Seconde Pro", matiere: "Maths", chapitre: "Les Statistiques", titre: "Cours vidéo sur les Statistiques", type: "video", fichier: "videos/statistiques.mp4" },
   { classe: "Seconde Pro", matiere: "Maths", chapitre: "Les Equations et Inéquations", titre: "Plan de formation sur Les Equations et Inéquations", type: "pdf", fichier: "pdf/equationinequation.pdf" },
   { classe: "Seconde Pro", matiere: "Maths", chapitre: "Les Equations et Inéquations", titre: "Cours vidéo sur les Les Equations et Inéquations", type: "video", fichier: "videos/equation.mp4" },
   { classe: "Première Pro", matiere: "Maths", chapitre: "Les Suites Arithmétiques", titre: "Cours vidéo sur les Suites Arithmétiques", type: "video", fichier: "videos/suitesarithmetiques.mp4" },
   { classe: "Première Pro", matiere: "Maths", chapitre: "Les Suites Arithmétiques", titre: "Plan de formation sur les Suites Arithmétiques", type: "pdf", fichier: "pdf/suitesA.pdf" },
   { classe: "Première Pro", matiere: "Maths", chapitre: "Les Probabilités", titre: "Cours vidéo sur les Probabilités", type: "video", fichier: "videos/probabilites.mp4" },
   { classe: "Première Pro", matiere: "Maths", chapitre: "Les Probabilités", titre: "Plan de formation sur les Probabilités", type: "pdf", fichier: "pdf/probapremiere.pdf" },
   { classe: "Première Pro", matiere: "Sciences physiques", chapitre: "Les solutions aqueuses", titre: "Cours vidéo sur la dissolution et la dilution", type: "video", fichier: "videos/dissolutiondilution.mp4" },
   { classe: "Première Pro", matiere: "Sciences physiques", chapitre: "Les solutions aqueuses", titre: "Cours vidéo sur les concentrations massique et molaire", type: "video", fichier: "videos/concentration.mp4" },
   { classe: "Première Pro", matiere: "Sciences physiques", chapitre: "Les solutions aqueuses", titre: "Cours vidéo sur la mole", type: "video", fichier: "videos/mole.mp4" },
   { classe: "Première Pro", matiere: "Sciences physiques", chapitre: "Les solutions aqueuses", titre: "Cours vidéo sur le titrage", type: "video", fichier: "videos/titrage.mp4" },
   { classe: "Terminale Pro", matiere: "Maths", chapitre: "Les Suites Géométriques", titre: "Cours vidéo sur les Suites Géométriques", type: "video", fichier: "videos/suites_geometriques.mp4" },
   { classe: "Terminale Pro", matiere: "Maths", chapitre: "Les Suites Géométriques", titre: "Plan de formation sur les Suites Géométriques", type: "pdf", fichier: "pdf/courssuitegeo.pdf" },
   { classe: "Terminale Pro", matiere: "Maths", chapitre: "Les Statistiques à 2 variables", titre: "Cours vidéo sur les Statistiques à 2 variables", type: "video", fichier: "videos/statistiques2variablesterm.mp4" },
   { classe: "Terminale Pro", matiere: "Maths", chapitre: "Les Statistiques à 2 variables", titre: "Plan de formation sur les Statistiques à 2 variables", type: "pdf", fichier: "pdf/coursstatistiques2varterm.pdf" },
   { classe: "Applications", matiere: "Sciences physiques", chapitre: "La couleur des objets", titre: "Application couleur des objets", type: "lien", fichier: "https://web-labosims.org/animations/couleur_objet2/couleur_objet.html" }
];
