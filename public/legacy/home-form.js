/* VelloreTech home page contact form -> Supabase + popup
   Needs enquiry-form.js loaded first (it provides window.VTEnquiry).
   Works without touching script.js: it runs before any other submit handler
   on #projectEnquiryForm and stops the old one. */
(function () {
  'use strict';

  function val(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || '').trim() : '';
  }

  function setError(id, msg) {
    var el = document.getElementById(id);
    if (!el) return;
    var err = el.parentElement.querySelector('.field-error-msg');
    if (msg) {
      el.classList.add('error');
      if (err) { err.textContent = msg; err.classList.add('visible'); }
    } else {
      el.classList.remove('error');
      if (err) { err.textContent = ''; err.classList.remove('visible'); }
    }
  }

  function validate() {
    var ok = true;
    var rules = [
      ['fullName', function (v) { return v.length > 1; }, 'Please provide your full name.'],
      ['businessName', function (v) { return v.length > 1; }, 'Please provide your business name.'],
      ['emailAddress', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, 'Please enter a valid email address.'],
      ['phoneNumber', function (v) { return /^[0-9+\-\s]{8,15}$/.test(v); }, 'Please enter a valid phone number.'],
      ['serviceInterested', function (v) { return v.length > 0; }, 'Please select a service.'],
      ['projectDescription', function (v) { return v.length >= 8; }, 'Please describe your project (at least 8 characters).']
    ];
    rules.forEach(function (r) {
      var good = r[1](val(r[0]));
      setError(r[0], good ? '' : r[2]);
      if (!good) ok = false;
    });
    return ok;
  }

  function resetForm(form) {
    form.reset();
    var tl = document.getElementById('homeTimeline');
    if (tl) tl.selectedIndex = 1;   // back to "This Month"
    ['fullName', 'businessName', 'emailAddress', 'phoneNumber', 'serviceInterested', 'projectDescription']
      .forEach(function (id) { setError(id, ''); });
    ['formSuccessBanner', 'formFailureBanner'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) { b.classList.remove('is-visible', 'success', 'failure'); b.textContent = ''; }
    });
  }

  // Links like <a href="#contact" data-service="Billing%20Software"> pre-select the service,
  // then the browser scrolls to #contact
  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[data-service]') : null;
    if (!link) return;
    var select = document.getElementById('serviceInterested');
    if (!select) return;
    var wanted;
    try { wanted = decodeURIComponent(link.getAttribute('data-service')); }
    catch (err) { wanted = link.getAttribute('data-service'); }
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].value === wanted) { select.selectedIndex = i; break; }
    }
    setError('serviceInterested', '');
  });

  // Capture phase on document: runs before any handler attached to the form itself
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.id !== 'projectEnquiryForm') return;

    e.preventDefault();
    e.stopImmediatePropagation();

    if (!validate()) return;

    if (!window.VTEnquiry) {
      alert('The submission script could not load. Please refresh the page and try again.');
      return;
    }

    var ticketId = 'VT-ENQ-' + Math.floor(100000 + Math.random() * 900000);
    var nameVal = val('fullName');
    var businessVal = val('businessName');
    var serviceVal = val('serviceInterested');
    var waMsg = encodeURIComponent(
      'Hello VelloreTech, I registered Enquiry ' + ticketId +
      ' for ' + serviceVal + ' (' + businessVal + '). Please contact me.'
    );
    var waUrl = 'https://wa.me/919443210987?text=' + waMsg;

    window.VTEnquiry.submit(
      {
        ticket: ticketId,
        name: nameVal,
        business: businessVal,
        phone: val('phoneNumber'),
        email: val('emailAddress'),
        city: val('homeCity') || '-',
        product: serviceVal,
        connect: val('homeConnect') || 'Home page form',
        timeline: val('homeTimeline') || 'This Month (Within 30 Days)',
        requirements: val('projectDescription'),
        source: 'home'
      },
      {
        ticketId: ticketId,
        whatsappUrl: waUrl,
        onClose: function () { resetForm(form); }
      }
    );
  }, true);
})();