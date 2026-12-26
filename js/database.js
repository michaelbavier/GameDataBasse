(function () {
  function creerCarteJeu(jeu) {
    var titreTexte = jeu.name || jeu.titre || 'Jeu sans titre';
    var genreTexte = jeu.genre || '';
    var descriptionTexte = jeu.description || '';
    var imageSrc = jeu.image || 'public/assets/image/Paysage.jpg';
    var lienHref = jeu.lien || '#jeux';
    var tags = Array.isArray(jeu.tags) ? jeu.tags : [];

    var article = document.createElement('article');
    article.className = 'carte-jeu';
    article.setAttribute(
      'data-search',
      [titreTexte, genreTexte, descriptionTexte].concat(tags).join(' ').toLowerCase()
    );

    var img = document.createElement('img');
    img.className = 'image-jeu';
    img.src = imageSrc;
    img.alt = titreTexte;
    img.loading = 'lazy';

    var titre = document.createElement('h3');
    titre.className = 'nom-jeu';
    titre.textContent = titreTexte;

    article.appendChild(img);
    article.appendChild(titre);

    if (genreTexte) {
      var genre = document.createElement('p');
      genre.className = 'genre-jeu';
      genre.textContent = genreTexte;
      article.appendChild(genre);
    }

    if (descriptionTexte) {
      var description = document.createElement('p');
      description.className = 'description-jeu';
      description.textContent = descriptionTexte;
      article.appendChild(description);
    }

    var lien = document.createElement('a');
    lien.className = 'lien-jeu';
    lien.href = lienHref;
    lien.textContent = 'Voir la fiche';
    article.appendChild(lien);

    return article;
  }

  function chargerBaseDeDonnees() {
    var container = document.querySelector('#jeux-du-moment .cartes-jeux');
    if (!container) {
      return;
    }

    fetch('data/donnees_game.json')
      .then(function (response) {
        if (!response.ok) {
          throw new Error('Erreur HTTP ' + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        var jeux = Array.isArray(data) ? data : data.games || data.jeux;
        if (!Array.isArray(jeux) || jeux.length === 0) {
          return;
        }

        window.GAME_DATABASE = jeux;
        container.innerHTML = '';

        jeux.forEach(function (jeu) {
          container.appendChild(creerCarteJeu(jeu));
        });
      })
      .catch(function () {
        container.textContent = 'Impossible de charger data/donnees_game.json.';
      });
  }

  document.addEventListener('DOMContentLoaded', chargerBaseDeDonnees);
})();
