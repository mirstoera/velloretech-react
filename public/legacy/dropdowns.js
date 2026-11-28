/**
 * VELLORETECH — Apple-Grade Custom Animated Dropdown System
 * Replaces plain HTML <select> with a luxurious, interactive, animated dropdown
 * while keeping original <select> perfectly synced for form submissions.
 */

(function () {
  'use strict';
  let nextMenuId = 0;

  // Option rich metadata registry (Lucide Outline Standards)
  const OPTION_METADATA = {
    // Services / Products
    'nammacrm': { icon: 'users', sub: 'Pipeline tracking, lead conversion & team monitoring' },
    'billing software': { icon: 'receipt', sub: '3-second barcode POS checkout with 100% GST readiness' },
    'payroll software': { icon: 'file-text', sub: 'Biometric sync & 1-click automated payslips' },
    'school management system': { icon: 'graduation-cap', sub: 'Campus admin, student records & parent notifications' },
    'website development': { icon: 'globe', sub: 'Apple-grade modern website & high-converting portal' },
    'complete enterprise suite': { icon: 'layers', sub: 'All 4 products integrated into a unified ecosystem' },
    'other': { icon: 'lightbulb', sub: 'Custom business software consultation' },

    // Locations
    'vellore city / katpadi': { icon: 'map-pin', sub: 'Same-day direct on-site setup in Vellore & Katpadi' },
    'ranipet / walajah / arcot': { icon: 'map-pin', sub: 'On-site installation & staff training included' },
    'tirupattur / vaniyambadi / ambur': { icon: 'map-pin', sub: 'Express dispatch for hardware & billing setup' },
    'chennai / kanchipuram': { icon: 'building-2', sub: 'Regional enterprise implementation team' },
    'other district in tamil nadu': { icon: 'compass', sub: 'Full on-site consultation anywhere in Tamil Nadu' },
    'outside tamil nadu (remote setup)': { icon: 'cloud-download', sub: 'Remote deployment with WhatsApp live support' },

    // Store scale
    'single counter / single store': { icon: 'store', sub: 'Single billing PC or laptop checkout terminal' },
    '2 to 3 billing counters': { icon: 'network', sub: 'Multi-counter LAN sync with central inventory' },
    'multi-branch chain (4+ stores)': { icon: 'sitemap', sub: 'Real-time cloud sync with multi-outlet analytics' },

    // Hardware
    'i have my own printer & scanner': { icon: 'laptop', sub: 'We install and configure on your existing PC/laptop' },
    'include thermal printer & barcode scanner': { icon: 'printer', sub: 'High-speed 80mm thermal receipt printer + 2D scanner' },
    'include complete pos terminal kit (touch pc + scale + printer)': { icon: 'receipt', sub: 'All-in-one touch terminal, weighing scale & cash drawer' },

    // Timelines
    'urgent (within 7 days)': { icon: 'zap', sub: 'Priority rapid onboarding & fast-track deployment' },
    'this month (within 30 days)': { icon: 'calendar-day', sub: 'Standard milestone architecture & deployment' },
    'next quarter (1-3 months)': { icon: 'calendar-check', sub: 'Long-term enterprise planning & roadmap' },
    'exploring feasibility': { icon: 'lightbulb', sub: 'Technical discovery & budget proposal' }
  };

  function renderIconSvg(name, extraClass = '') {
    if (window.lucide && typeof window.lucide.createSvgIcon === 'function') {
      const svg = window.lucide.createSvgIcon(name, { class: extraClass, 'aria-hidden': 'true' });
      return svg.outerHTML;
    }
    return `<i data-lucide="${name}" class="${extraClass}"></i>`;
  }

  function getMetadataForText(text) {
    const key = (text || '').toLowerCase().trim();
    if (OPTION_METADATA[key]) return OPTION_METADATA[key];
    for (const [k, v] of Object.entries(OPTION_METADATA)) {
      if (key.includes(k) || k.includes(key)) return v;
    }
    return { icon: 'check-circle-2', sub: '' };
  }

  function enhanceSelect(nativeSelect) {
    if (!nativeSelect || nativeSelect.dataset.customEnhanced === 'true') return;
    nativeSelect.dataset.customEnhanced = 'true';

    // Hide native select visually but keep accessible for form validation
    nativeSelect.style.cssText = 'position:absolute !important; opacity:0 !important; pointer-events:none !important; width:1px !important; height:1px !important; z-index:-1 !important;';

    // Create wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select-wrapper';
    nativeSelect.parentNode.insertBefore(wrapper, nativeSelect.nextSibling);

    // Initial selected option
    let selectedOption = nativeSelect.options[nativeSelect.selectedIndex] || nativeSelect.options[0];
    const isPlaceholder = !selectedOption.value;

    const initialMeta = getMetadataForText(selectedOption.text);

    // Create trigger
    const trigger = document.createElement('div');
    trigger.className = 'custom-select-trigger';
    trigger.setAttribute('tabindex', '0');
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `
      <div class="custom-select-current ${isPlaceholder ? 'is-placeholder' : ''}">
        <div class="current-icon">
          ${renderIconSvg(initialMeta.icon, 'lucide-sm')}
        </div>
        <span class="current-label">${selectedOption.text}</span>
      </div>
      ${renderIconSvg('chevron-down', 'select-chevron lucide-xs')}
    `;
    wrapper.appendChild(trigger);

    // Create dropdown menu
    const menu = document.createElement('div');
    menu.className = 'custom-select-menu';
    menu.id = `custom-select-menu-${nextMenuId++}`;
    menu.setAttribute('role', 'listbox');
    trigger.setAttribute('aria-controls', menu.id);
    trigger.setAttribute('aria-haspopup', 'listbox');
    const associatedLabel = nativeSelect.labels?.[0];
    if (associatedLabel) {
      if (!associatedLabel.id) associatedLabel.id = `custom-select-label-${nextMenuId++}`;
      trigger.setAttribute('aria-labelledby', associatedLabel.id);
    }

    Array.from(nativeSelect.options).forEach((opt, idx) => {
      if (!opt.value && idx === 0) return; // skip generic empty placeholder in options list

      const meta = getMetadataForText(opt.text);
      const isSelected = nativeSelect.selectedIndex === idx;

      const item = document.createElement('div');
      item.className = `custom-select-item ${isSelected ? 'selected' : ''}`;
      item.setAttribute('role', 'option');
      item.setAttribute('tabindex', '-1');
      item.setAttribute('data-value', opt.value);
      item.setAttribute('data-option-index', String(idx));
      item.setAttribute('aria-selected', String(isSelected));
      item.innerHTML = `
        <div class="item-icon-box">
          ${renderIconSvg(meta.icon, 'lucide-sm')}
        </div>
        <div class="item-content">
          <div class="item-title">${opt.text}</div>
          ${meta.sub ? `<div class="item-desc">${meta.sub}</div>` : ''}
        </div>
        ${renderIconSvg('check', 'item-check lucide-xs')}
      `;

      item.addEventListener('click', (e) => {
        e.stopPropagation();
        selectOption(idx);
        closeDropdown();
      });

      item.addEventListener('keydown', (e) => {
        const items = Array.from(menu.querySelectorAll('.custom-select-item'));
        const itemIndex = items.indexOf(item);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const direction = e.key === 'ArrowDown' ? 1 : -1;
          items[(itemIndex + direction + items.length) % items.length]?.focus();
        } else if (e.key === 'Home' || e.key === 'End') {
          e.preventDefault();
          items[e.key === 'Home' ? 0 : items.length - 1]?.focus();
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectOption(idx);
          closeDropdown();
          trigger.focus();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closeDropdown();
          trigger.focus();
        } else if (e.key === 'Tab') {
          closeDropdown();
        }
      });

      menu.appendChild(item);
    });

    wrapper.appendChild(menu);

    function selectOption(index) {
      nativeSelect.selectedIndex = index;
      nativeSelect.dispatchEvent(new Event('change', { bubbles: true }));

      // Clear any field error state
      nativeSelect.classList.remove('error');
      const err = nativeSelect.parentElement?.querySelector('.field-error-msg');
      if (err) err.classList.remove('visible');
    }

    function toggleDropdown() {
      const isOpen = wrapper.classList.contains('open');
      document.querySelectorAll('.custom-select-wrapper.open').forEach(w => {
        if (w !== wrapper) {
          w.classList.remove('open');
          w.querySelector('.custom-select-trigger')?.setAttribute('aria-expanded', 'false');
        }
      });
      wrapper.classList.toggle('open', !isOpen);
      trigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    }

    function closeDropdown() {
      wrapper.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    }

    function focusOption(index) {
      const items = Array.from(menu.querySelectorAll('.custom-select-item'));
      if (!items.length) return;
      items[Math.max(0, Math.min(index, items.length - 1))].focus();
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleDropdown();
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!wrapper.classList.contains('open')) {
          toggleDropdown();
        }
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const wasOpen = wrapper.classList.contains('open');
        if (!wasOpen) toggleDropdown();
        const items = Array.from(menu.querySelectorAll('.custom-select-item'));
        const selectedIndex = items.findIndex(item =>
          Number(item.getAttribute('data-option-index')) === nativeSelect.selectedIndex
        );
        const focusIndex = selectedIndex >= 0 ? selectedIndex : (e.key === 'ArrowDown' ? 0 : items.length - 1);
        const focusSelectedOption = () => {
          if (wrapper.classList.contains('open')) focusOption(focusIndex);
        };
        if (wasOpen) focusSelectedOption();
        else requestAnimationFrame(() => requestAnimationFrame(focusSelectedOption));
      } else if (e.key === 'Escape') {
        closeDropdown();
      } else if (e.key === 'Tab') {
        closeDropdown();
      }
    });

    // Listen to external programmatic changes to the native select
    nativeSelect.addEventListener('change', () => {
      const opt = nativeSelect.options[nativeSelect.selectedIndex];
      if (opt) {
        const meta = getMetadataForText(opt.text);
        const currentBox = trigger.querySelector('.custom-select-current');
        if (!opt.value) {
          currentBox.classList.add('is-placeholder');
        } else {
          currentBox.classList.remove('is-placeholder');
        }
        currentBox.querySelector('.current-icon').innerHTML = renderIconSvg(meta.icon, 'lucide-sm');
        currentBox.querySelector('.current-label').textContent = opt.text;

        menu.querySelectorAll('.custom-select-item').forEach(el => {
          const isSelected = Number(el.getAttribute('data-option-index')) === nativeSelect.selectedIndex;
          el.classList.toggle('selected', isSelected);
          el.setAttribute('aria-selected', String(isSelected));
        });
      }
    });

    nativeSelect.form?.addEventListener('reset', () => {
      window.setTimeout(() => {
        nativeSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }, 0);
    });
  }

  // Global click outside to close any open dropdown
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select-wrapper')) {
      document.querySelectorAll('.custom-select-wrapper.open').forEach(w => {
        w.classList.remove('open');
        w.querySelector('.custom-select-trigger')?.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Global ESC key to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.custom-select-wrapper.open').forEach(w => {
        w.classList.remove('open');
      });
    }
  });

  function initAll() {
    document.querySelectorAll('select.select-control, select').forEach(sel => {
      // Don't enhance if explicitly opted out
      if (!sel.classList.contains('no-custom-dropdown')) {
        enhanceSelect(sel);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  window.VelloretechDropdowns = { initAll, enhanceSelect };
})();
