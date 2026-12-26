window.GAME_DATABASE = [
  {
    id: 'elden-ring',
    titre: 'Elden Ring',
    genre: 'Action-RPG en monde ouvert',
    description:
      "Un RPG d'action en monde ouvert développé par FromSoftware, axé sur l'exploration libre, des combats exigeants et la personnalisation de builds.",
    image: 'public/assets/image/Elden Ring.jpg',
    lien: '#jeux',
    tags: ['elden ring', 'action-rpg', 'monde ouvert', 'fromsoftware', 'boss', 'equipement']
  },
  {
    id: 'cyberpunk-2077',
    titre: 'Cyberpunk 2077',
    genre: 'Action-RPG futuriste',
    description:
      "Un RPG d'action en monde ouvert dans Night City, mêlant fusillades, piratage rapide, implants cybernétiques et choix narratifs.",
    image: 'public/assets/image/Cyberpunk 2077.jpg',
    lien: '#jeux',
    tags: ['cyberpunk 2077', 'action-rpg', 'futuriste', 'night city', 'equipement', 'quetes']
  },
  {
    id: 'dragons-dogma-dark-arisen',
    titre: "Dragon's Dogma: Dark Arisen",
    genre: 'Action-RPG',
    description:
      "Un RPG d'action centré sur les combats contre des créatures géantes, le système de pions et l'exploration souterraine de l'île de Bitterblack.",
    image: 'public/assets/image/Dragon Dogma Dark Arisen.jpg',
    lien: '#jeux',
    tags: ['dragons dogma', 'dark arisen', 'action-rpg', 'pions', 'boss', 'equipement']
  }
];

(function () {
  function rendreJeuxDuMoment() {
    var container = document.querySelector('#jeux-du-moment .cartes-jeux');
    var data = window.GAME_DATABASE;

    if (!container || !Array.isArray(data) || data.length === 0) {
      return;
    }

    container.innerHTML = '';

    data.forEach(function (jeu) {
      var article = document.createElement('article');
      article.className = 'carte-jeu';
      article.setAttribute(
        'data-search',
        [jeu.titre, jeu.genre, jeu.description].concat(jeu.tags || []).join(' ').toLowerCase()
      );

      var img = document.createElement('img');
      img.className = 'image-jeu';
      img.src = jeu.image;
      img.alt = jeu.titre;
      img.loading = 'lazy';

      var titre = document.createElement('h3');
      titre.className = 'nom-jeu';
      titre.textContent = jeu.titre;

      var genre = document.createElement('p');
      genre.className = 'genre-jeu';
      genre.textContent = jeu.genre;

      var description = document.createElement('p');
      description.className = 'description-jeu';
      description.textContent = jeu.description;

      var lien = document.createElement('a');
      lien.className = 'lien-jeu';
      lien.href = jeu.lien || '#jeux';
      lien.textContent = 'Voir la fiche';

      article.appendChild(img);
      article.appendChild(titre);
      article.appendChild(genre);
      article.appendChild(description);
      article.appendChild(lien);

      container.appendChild(article);
    });
  }

  document.addEventListener('DOMContentLoaded', rendreJeuxDuMoment);
})();
