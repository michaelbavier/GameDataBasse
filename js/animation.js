(function () {
  function initPopup() {
    var imgCorver = document.getElementById('imgCorver');
    var containerPopup = document.getElementById('containerPopup');

    if (!imgCorver || !containerPopup) {
      return;
    }

    imgCorver.addEventListener('click', function () {
      containerPopup.style.display = 'flex';
    });

    containerPopup.addEventListener('click', function (e) {
      if (e.target === containerPopup) {
        containerPopup.style.display = 'none';
      }
    });
  }

  function initGalerie($) {
    var isAnimating = false;
    var $galerie = $('.galerie');
    var $items = $galerie.find('img');

    if ($galerie.length === 0 || $items.length === 0) {
      return;
    }

    var $activeInit = $items.filter('.active').first();
    if ($activeInit.length === 0) {
      $activeInit = $items.first().addClass('active');
    }
    $items.not($activeInit).hide();
    $activeInit.show();

    function changerImage(direction) {
      if (isAnimating || $items.length <= 1) {
        return;
      }

      var $active = $items.filter('.active').first();
      if ($active.length === 0) {
        $active = $items.first().addClass('active');
      }

      var currentIndex = $items.index($active);
      var nextIndex =
        direction === 'prev'
          ? (currentIndex - 1 + $items.length) % $items.length
          : (currentIndex + 1) % $items.length;

      var $next = $items.eq(nextIndex);
      if ($next.is($active)) {
        return;
      }

      isAnimating = true;

      $active.stop(true, true).fadeOut(250, function () {
        $active.removeClass('active');
        $next.stop(true, true).fadeIn(250, function () {
          $next.addClass('active');
          isAnimating = false;
        });
      });
    }

    $('#flecheSuivante, .fleche-suivante').on('click', function () {
      changerImage('next');
    });

    $('#flechePrecedente, .fleche-precedente').on('click', function () {
      changerImage('prev');
    });
  }

  function initRecherche($) {
    var $form = $('.Search');
    var $input = $form.find('input[type="search"]');

    if ($form.length === 0 || $input.length === 0) {
      return;
    }

    var $sections = $('main section[id]').not('#galerie, #presentation');

    function filtrer(terme) {
      var q = terme.trim().toLowerCase();

      if (!q) {
        $sections.show();
        return;
      }

      $sections.each(function () {
        var $sec = $(this);
        var $cartes = $sec.find('[data-search]');

        if ($cartes.length > 0) {
          var visibles = 0;
          $cartes.each(function () {
            var $carte = $(this);
            var match = String($carte.attr('data-search')).toLowerCase().indexOf(q) !== -1;
            $carte.toggle(match);
            if (match) visibles++;
          });
          $sec.toggle(visibles > 0);
        } else {
          var texte = ($sec.attr('id') + ' ' + $sec.text()).toLowerCase();
          $sec.toggle(texte.indexOf(q) !== -1);
        }
      });
    }

    $form.on('submit', function (e) {
      e.preventDefault();
      filtrer($input.val());
    });

    $input.on('input', function () {
      filtrer($input.val());
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initPopup();

    if (window.jQuery) {
      window.jQuery(function ($) {
        initGalerie($);
        initRecherche($);
      });
    }
  });
})();
