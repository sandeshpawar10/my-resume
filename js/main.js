$(function () {
  var toastTimer = null;

  function showToast(msg) {
    clearTimeout(toastTimer);
    $('#toast').text(msg).addClass('is-visible');
    toastTimer = setTimeout(function () {
      $('#toast').removeClass('is-visible');
    }, 2000);
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      $('html').attr('data-theme', 'dark');
      $('#themeLabel').text('Light');
    } else {
      $('html').removeAttr('data-theme');
      $('#themeLabel').text('Dark');
    }
  }

  var saved = 'light';
  try { saved = localStorage.getItem('sandesh-theme') || 'light'; } catch (e) {}
  applyTheme(saved);

  $('#themeBtn').on('click', function () {
    var next = $('html').attr('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('sandesh-theme', next); } catch (e) {}
  });

  $('#printBtn').on('click', function () {
    window.print();
  });

  function filterSkills() {
    var $input = $('#skillSearch');
    if (!$input.length) return;
    var q = $.trim($input.val()).toLowerCase();
    $('#searchClear').toggle(q.length > 0);
    var visibleGroups = 0;

    $('#skillGrid .bento-card').each(function () {
      var $card = $(this);
      var match = !q || $card.text().toLowerCase().indexOf(q) !== -1;
      $card.toggleClass('is-hidden', !match);
      if (match) visibleGroups++;
      $card.find('.tag').each(function () {
        $(this).toggleClass('is-match', q.length > 0 && $(this).text().toLowerCase().indexOf(q) !== -1);
      });
    });

    $('#skillEmpty').toggle(visibleGroups === 0);
    $('#skillSummary').text(visibleGroups + (visibleGroups === 1 ? ' group' : ' groups'));
  }

  $('#skillSearch').on('input', filterSkills);
  $('#searchClear').on('click', function () {
    $('#skillSearch').val('').focus();
    filterSkills();
  });

  $('.tab-btn').on('click', function () {
    var f = $(this).data('pfilter');
    $('.tab-btn').removeClass('is-active');
    $(this).addClass('is-active');
    $('.project-card').each(function () {
      var tags = String($(this).data('tags') || '');
      $(this).toggleClass('is-hidden', f !== 'all' && tags.indexOf(f) === -1);
    });
  });

  $('.accordion-btn').on('click', function () {
    var $btn = $(this);
    var $body = $btn.closest('.project-card').find('.project-body');
    var expanded = $btn.attr('aria-expanded') === 'true';
    if (expanded) {
      $body.slideUp(180);
      $btn.attr('aria-expanded', 'false').text('Expand');
    } else {
      $body.slideDown(180);
      $btn.attr('aria-expanded', 'true').text('Collapse');
    }
  });

  function fallbackCopy(text) {
    var $t = $('<textarea>').val(text).css({ position: 'fixed', top: '-9999px' }).appendTo('body');
    $t[0].select();
    try { document.execCommand('copy'); showToast('Copied ' + text); } catch (e) {}
    $t.remove();
  }

  $('.copy-btn').on('click', function () {
    var text = String($(this).data('copy'));
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast('Copied ' + text); }).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  });
});
