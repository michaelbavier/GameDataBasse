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
    var $galerie = $('#galerie');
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

  document.addEventListener('DOMContentLoaded', function () {
    initPopup();

    if (window.jQuery) {
      window.jQuery(function ($) {
        initGalerie($);
      });
    }
  });
})();
