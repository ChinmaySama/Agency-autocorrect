/* ==========================================================================
   AutoCorrect Consultancy - Core Interactions (main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  console.log("AutoCorrect Consultancy - initializing interactions script.");

  // --- Scroll-driven Fade Reveal Mechanism ---
  const initScrollReveals = () => {
    const revealables = document.querySelectorAll('.reveal-on-scroll');

    const observerOptions = {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealables.forEach(el => {
      observer.observe(el);
    });
  };
  initScrollReveals();


  // --- Interactive Brief Builder State Machine ---
  let activeBriefKeywords = [];
  let userCustomText = "";

  const challengeInput = document.getElementById('challenge-input');

  // Grammatically compiles selected elements into a clean Swiss-style sentence structure
  const getPrefixText = () => {
    if (activeBriefKeywords.length === 0) {
      return "For my business, I want ";
    }
    
    let keywordSentence = "";
    if (activeBriefKeywords.length === 1) {
      keywordSentence = activeBriefKeywords[0];
    } else if (activeBriefKeywords.length === 2) {
      keywordSentence = `${activeBriefKeywords[0]} and ${activeBriefKeywords[1]}`;
    } else {
      const mainParts = activeBriefKeywords.slice(0, -1).join(", ");
      const lastPart = activeBriefKeywords[activeBriefKeywords.length - 1];
      keywordSentence = `${mainParts}, and ${lastPart}`;
    }
    
    return `For my business, I want ${keywordSentence}. `;
  };

  // Syncs sentence state to textarea
  const updateTextareaVal = () => {
    if (challengeInput) {
      const prefix = getPrefixText();
      challengeInput.value = prefix + userCustomText;
      challengeInput.dataset.lastPrefix = prefix;
    }
  };

  // Track manual edits by the user to prevent overwrites
  if (challengeInput) {
    challengeInput.addEventListener('input', () => {
      const val = challengeInput.value;
      const prefix = challengeInput.dataset.lastPrefix || getPrefixText();
      
      if (val.startsWith(prefix)) {
        userCustomText = val.substring(prefix.length);
      } else {
        // If they clear the compiled sentence structure, reset selection tags
        activeBriefKeywords = [];
        document.querySelectorAll('.brief-keyword').forEach(el => {
          el.classList.remove('selected');
        });
        userCustomText = val;
      }
    });
  }

  // --- Brief Builder Keyword Selector Event Listeners ---
  const keywords = document.querySelectorAll('.brief-keyword');
  keywords.forEach(btn => {
    btn.addEventListener('click', () => {
      const word = btn.getAttribute('data-keyword');
      console.log(`Brief keyword clicked: "${word}"`);

      const idx = activeBriefKeywords.indexOf(word);
      if (idx > -1) {
        activeBriefKeywords.splice(idx, 1);
        btn.classList.remove('selected');
      } else {
        activeBriefKeywords.push(word);
        btn.classList.add('selected');
      }

      updateTextareaVal();
    });
  });


  // --- Initial Startup Configuration ---
  updateTextareaVal();


  // --- Scroll Down Navigation Trigger ---
  const scrollBtn = document.getElementById('scroll-btn');
  const solutionsSection = document.getElementById('solutions');

  if (scrollBtn && solutionsSection) {
    scrollBtn.addEventListener('click', () => {
      solutionsSection.scrollIntoView({ behavior: 'smooth' });
    });
  }


  // --- Unique Challenge Form Submission (Mailto Action) ---
  const form = document.getElementById('challenge-form');
  const successMsg = document.getElementById('success-msg');

  if (form && successMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailVal = document.getElementById('user-email') ? document.getElementById('user-email').value.trim() : '';
      const phoneVal = document.getElementById('user-phone') ? document.getElementById('user-phone').value.trim() : '';
      const challengeVal = challengeInput ? challengeInput.value.trim() : '';

      if (challengeVal) {
        // Transition form out and success message in
        form.classList.add('hidden');
        successMsg.classList.add('active');
        successMsg.setAttribute('aria-hidden', 'false');

        // Compile clean email body containing user contact details and brief sentence
        const recipient = 'chinmaykrs@gmail.com';
        const subject = encodeURIComponent("Consulting Inquiry | AutoCorrect Consultancy");
        
        const mailBody = `Consulting Inquiry Briefing:\n\n` + 
                         `- Email Address: ${emailVal}\n` +
                         `- Direct Phone: ${phoneVal}\n\n` +
                         `Client Briefing Sentence:\n` +
                         `${challengeVal}`;

        const body = encodeURIComponent(mailBody);

        // Redirect to mail app
        window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
        
        console.log(`AutoCorrect Consultancy - Briefing submitted and routed to ${recipient}`);
      }
    });
  }


  // --- Overlay Drawers System (Contact & Credentials) ---
  const contactTrigger = document.getElementById('contact-trigger');
  const headerContactTrigger = document.getElementById('header-contact-trigger');
  const directContactBtn = document.getElementById('direct-contact-btn');
  const credentialsTrigger = document.getElementById('credentials-trigger');
  const contactOverlay = document.getElementById('contact-overlay');
  const credentialsOverlay = document.getElementById('credentials-overlay');
  const closeContact = document.getElementById('close-contact');
  const closeCredentials = document.getElementById('close-credentials');

  const openOverlay = (overlay) => {
    if (!overlay) return;
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeOverlay = (overlay) => {
    if (!overlay) return;
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // Open Event Listeners
  if (contactTrigger && contactOverlay) {
    contactTrigger.addEventListener('click', () => openOverlay(contactOverlay));
  }
  if (headerContactTrigger && contactOverlay) {
    headerContactTrigger.addEventListener('click', () => openOverlay(contactOverlay));
  }
  if (directContactBtn && contactOverlay) {
    directContactBtn.addEventListener('click', () => openOverlay(contactOverlay));
  }
  if (credentialsTrigger && credentialsOverlay) {
    credentialsTrigger.addEventListener('click', () => openOverlay(credentialsOverlay));
  }

  // Close Event Listeners
  if (closeContact && contactOverlay) {
    closeContact.addEventListener('click', () => closeOverlay(contactOverlay));
  }
  if (closeCredentials && credentialsOverlay) {
    closeCredentials.addEventListener('click', () => closeOverlay(credentialsOverlay));
  }

  [contactOverlay, credentialsOverlay].forEach(overlay => {
    if (!overlay) return;
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeOverlay(overlay);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeOverlay(contactOverlay);
      closeOverlay(credentialsOverlay);
    }
  });

});
