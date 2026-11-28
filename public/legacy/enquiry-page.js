/* Inline <script> from the original enquiry.html, unchanged except the wrapper (see first line). */
    (() => { // was DOMContentLoaded; React has already mounted the DOM when this runs
      // 1. Initialize Velly Mascot in the Stage Box
      const mascotCanvas = document.getElementById('enquiryMascotCanvas');
      let mascotInstance = null;
      if (mascotCanvas && typeof VellyMascot !== 'undefined') {
        mascotInstance = new VellyMascot(mascotCanvas, { enableScroll: false });
      }

      const speechBubble = document.getElementById('mascotBubble');
      const servicePills = document.querySelectorAll('.enquiry-pill-opt');
      const selectedServiceInput = document.getElementById('selectedServiceInput');
      const modeCards = document.querySelectorAll('.consultation-mode-card');

      const serviceQuotes = {
        'Billing Software': '"Our billing POS supports GST workflows and barcode scanning for day-to-day operations."',
        'NammaCRM': '"NammaCRM is engineered to track leads, automate sales follow-ups, and elevate your customer retention!"',
        'Payroll Software': '"Automated biometric attendance sync with one-click payslip generation."',
        'School Management System': '"Comprehensive campus administration: digital fee collections, parent SMS alerts, and exam marks portals!"',
        'Website Development': '"High-converting, ultra-fast modern web applications built with Apple-grade aesthetics and SEO optimization!"',
        'Complete Enterprise Suite': '"An integrated set of CRM, billing, payroll, and web portal solutions for your business."'
      };

      // 2. Pre-select service from URL query params (e.g. ?service=NammaCRM)
      const urlParams = new URLSearchParams(window.location.search);
      const requestedService = urlParams.get('service');
      const isDemoRequest = urlParams.get('demo') === 'onsite';

      if (requestedService) {
        servicePills.forEach(pill => {
          if (pill.dataset.service.toLowerCase().includes(requestedService.toLowerCase()) || 
              requestedService.toLowerCase().includes(pill.dataset.service.toLowerCase())) {
            servicePills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            selectedServiceInput.value = pill.dataset.service;
            if (speechBubble && serviceQuotes[pill.dataset.service]) {
              speechBubble.textContent = serviceQuotes[pill.dataset.service];
            }
          }
        });
      }

      if (isDemoRequest) {
        modeCards.forEach(card => {
          const radio = card.querySelector('input[type="radio"]');
          if (radio && radio.value === 'Free On-Site Store Demo') {
            modeCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            radio.checked = true;
          }
        });
        if (speechBubble) {
          speechBubble.textContent = '"Welcome! Booking a Free On-Site Demo is the fastest way to test our software on your own counter!"';
        }
      }

      // Pill clicks
      servicePills.forEach(pill => {
        pill.addEventListener('click', () => {
          servicePills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          const svc = pill.dataset.service;
          selectedServiceInput.value = svc;
          if (speechBubble && serviceQuotes[svc]) {
            speechBubble.textContent = serviceQuotes[svc];
          }
          if (mascotInstance && mascotInstance.triggerCelebration) {
            mascotInstance.triggerCelebration();
          }
        });
      });

      // Consultation mode selection
      modeCards.forEach(card => {
        card.addEventListener('click', () => {
          modeCards.forEach(c => c.classList.remove('active'));
          card.classList.add('active');
          const radio = card.querySelector('input[type="radio"]');
          if (radio) radio.checked = true;
        });
      });

      // 3. Form Validation & Submission
      const form = document.getElementById('dedicatedEnquiryForm');
      const submissionNotice = document.getElementById('enquirySubmissionNotice');

      function validateEnquiry() {
        let valid = true;
        const fields = [
          { id: 'enqFullName', test: v => v.trim().length > 1, msg: 'Please provide your full name.' },
          { id: 'enqBusinessName', test: v => v.trim().length > 1, msg: 'Please provide your business or company name.' },
          { id: 'enqPhone', test: v => /^[0-9+\-\s]{8,15}$/.test(v.trim()), msg: 'Please enter a valid phone/WhatsApp number.' },
          { id: 'enqEmail', test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Please enter a valid email address.' },
          { id: 'enqLocation', test: v => v.trim().length > 1, msg: 'Please enter your city/town in Tamil Nadu.' },
          { id: 'enqMessage', test: v => v.trim().length >= 8, msg: 'Please provide at least 8 characters about your requirements.' }
        ];

        fields.forEach(f => {
          const el = document.getElementById(f.id);
          const val = el ? el.value : '';
          const errEl = el.parentElement.querySelector('.field-error-msg');
          if (!f.test(val)) {
            el.classList.add('error');
            if (errEl) { errEl.textContent = f.msg; errEl.classList.add('visible'); }
            valid = false;
          } else {
            el.classList.remove('error');
            if (errEl) errEl.classList.remove('visible');
          }
        });

        return valid;
      }

      // Reset the whole form back to its defaults (runs after the popup is closed)
      function resetEnquiryForm() {
        form.reset();

        servicePills.forEach(pill => pill.classList.remove('active'));
        const defaultServicePill = document.querySelector('.enquiry-pill-opt[data-service="Billing Software"]');
        if (defaultServicePill) defaultServicePill.classList.add('active');
        selectedServiceInput.value = 'Billing Software';

        modeCards.forEach(card => {
          card.classList.remove('active');
          const radio = card.querySelector('input[type="radio"]');
          if (radio) radio.checked = radio.value === 'Free On-Site Store Demo';
        });
        const defaultModeCard = document.querySelector('.consultation-mode-card input[value="Free On-Site Store Demo"]');
        if (defaultModeCard) defaultModeCard.closest('.consultation-mode-card').classList.add('active');

        form.querySelectorAll('.error').forEach(field => field.classList.remove('error'));
        form.querySelectorAll('.field-error-msg').forEach(error => {
          error.textContent = '';
          error.classList.remove('visible');
        });

        submissionNotice.classList.remove('is-visible', 'success', 'failure');
        submissionNotice.textContent = '';
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        submissionNotice.classList.remove('is-visible', 'success', 'failure');
        if (!validateEnquiry()) {
          submissionNotice.className = 'form-notification-banner failure is-visible';
          submissionNotice.textContent = 'Please correct the highlighted fields before submitting.';
          submissionNotice.focus();
          return;
        }

        if (!window.VTEnquiry) {
          submissionNotice.className = 'form-notification-banner failure is-visible';
          submissionNotice.textContent = 'The submission script could not load. Please refresh the page and try again.';
          return;
        }

        const fullName = document.getElementById('enqFullName').value.trim();
        const businessName = document.getElementById('enqBusinessName').value.trim();
        const phone = document.getElementById('enqPhone').value.trim();
        const email = document.getElementById('enqEmail').value.trim();
        const locationVal = document.getElementById('enqLocation').value.trim();
        const timelineVal = document.getElementById('enqTimeline').value;
        const serviceVal = selectedServiceInput.value || 'General Consultation';
        const messageVal = document.getElementById('enqMessage').value.trim();
        const selectedModeRadio = document.querySelector('input[name="consultationMode"]:checked');
        const modeVal = selectedModeRadio ? selectedModeRadio.value : 'Free On-Site Store Demo';

        const ticketId = 'VT-ENQ-' + Math.floor(100000 + Math.random() * 900000);

        // Optional WhatsApp chat button shown in the success popup
        const waMsg = encodeURIComponent(`Hello VelloreTech, I registered Enquiry ${ticketId} for ${serviceVal} (${businessName}, ${locationVal}). Please contact me.`);
        const waUrl = `https://wa.me/919443210987?text=${waMsg}`;

        // Field names below map to the Supabase enquiries table columns
        window.VTEnquiry.submit(
          {
            ticket: ticketId,
            name: fullName,
            business: businessName,
            phone: phone,
            email: email,
            city: locationVal,
            product: serviceVal,
            connect: modeVal,
            timeline: timelineVal,
            requirements: messageVal,
            source: 'enquiry-page'
          },
          {
            ticketId: ticketId,
            whatsappUrl: waUrl,
            onSuccess: () => {
              if (mascotInstance) {
                if (typeof mascotInstance.triggerCelebration === 'function') mascotInstance.triggerCelebration();
                else if (typeof mascotInstance.celebrate === 'function') mascotInstance.celebrate();
              }
            },
            onClose: resetEnquiryForm   // runs only after a successful submit, when the popup is closed
          }
        );
      });
    })();
