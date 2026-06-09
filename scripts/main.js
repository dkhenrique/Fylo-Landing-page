const heroImage = document.querySelector('.hero__illustration');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (heroImage) {
  const heroSection = document.querySelector('.hero');
  let ticking = false;

  const updateHeroImage = () => {
    if (!heroSection) {
      return;
    }

    if (reducedMotion.matches) {
      heroImage.style.opacity = '1';
      heroImage.style.transform = 'none';
      return;
    }

    const start = 0;
    const end = heroSection.offsetHeight * 0.7;
    const progress = Math.min(Math.max((window.scrollY - start) / end, 0), 1);
    const opacity = 1 - progress;
    const translateY = progress * -32;

    heroImage.style.opacity = opacity.toString();
    heroImage.style.transform = `translateY(${translateY}px)`;
  };

  const requestUpdate = () => {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(() => {
      updateHeroImage();
      ticking = false;
    });
  };

  updateHeroImage();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);

  reducedMotion.addEventListener('change', updateHeroImage);
}

const revealGroups = [
  { selector: '.feature-card', className: 'reveal', delay: 120 },
  {
    selector: '.productive__image',
    className: 'reveal reveal--from-left',
  },
  {
    selector: '.productive__content',
    className: 'reveal reveal--from-right',
  },
  { selector: '.testimonial-card', className: 'reveal', delay: 140 },
  { selector: '.signup__card', className: 'reveal reveal--scale' },
  { selector: '.footer__inner', className: 'reveal' },
];

const revealItems = [];

for (const group of revealGroups) {
  const elements = document.querySelectorAll(group.selector);

  elements.forEach((element, index) => {
    group.className.split(' ').forEach((className) => {
      if (className) {
        element.classList.add(className);
      }
    });

    if (group.delay) {
      element.style.transitionDelay = `${index * group.delay}ms`;
    }

    revealItems.push(element);
  });
}

if (revealItems.length > 0) {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            instance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px',
      },
    );

    revealItems.forEach((item) => observer.observe(item));
  }
}

const signupForm = document.querySelector('.signup__form');
const signupInput = document.querySelector('#email');
const signupError = document.querySelector('.signup__error');

if (signupForm && signupInput && signupError) {
  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const updateSignupError = () => {
    const value = signupInput.value.trim();
    const shouldShowError = value !== '' && !isValidEmail(value);

    signupError.hidden = !shouldShowError;
    signupInput.setAttribute('aria-invalid', shouldShowError ? 'true' : 'false');
  };

  signupInput.addEventListener('input', updateSignupError);
  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    updateSignupError();
  });
}
