// JavaScript Document

/*

Tooplate 2156 Graphite Creative

https://www.tooplate.com/view/2156-graphite-creative

*/

let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const navLinks = document.querySelectorAll('nav a');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
let slideInterval;

function setMobileMenuOpen(isOpen) {
   menuToggle.classList.toggle('active', isOpen);
   nav.classList.toggle('active', isOpen);
   document.querySelector('header').classList.toggle('menu-open', isOpen);
   menuToggle.setAttribute('aria-expanded', String(isOpen));
   menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

// Initialize slider
function initSlider() {
   // Ensure slides and dots exist
   if (slides.length === 0) {
      console.error('No slides found');
      return;
   }

   // Force display of first slide
   slides[0].classList.add('active');
   if (dots.length > 0) {
      dots[0].classList.add('active');
   }

   showSlide(0);
   startAutoSlide();
}

// Start auto-slide with 3 seconds per image
function startAutoSlide() {
   // Clear any existing interval
   if (slideInterval) {
      clearInterval(slideInterval);
   }

   slideInterval = setInterval(() => {
      currentSlideIndex = (currentSlideIndex + 1) % slides.length;
      showSlide(currentSlideIndex);
   }, 3000);
}

// Stop auto-slide
function stopAutoSlide() {
   clearInterval(slideInterval);
}

// Show specific slide
function showSlide(index) {
   slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
      slide.setAttribute('aria-hidden', String(i !== index));
   });
   dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
      dot.setAttribute('aria-pressed', String(i === index));
   });
   const slideIndex = document.querySelector('.hero-image-index');
   if (slideIndex) {
      slideIndex.firstChild.textContent = `${String(index + 1).padStart(2, '0')} `;
   }
}

// Manual slide selection
function currentSlide(n) {
   if (n < 0 || n >= slides.length) return;
   stopAutoSlide();
   currentSlideIndex = n;
   showSlide(currentSlideIndex);
   startAutoSlide();
}

// Mobile Menu Toggle
menuToggle.addEventListener('click', (e) => {
   e.stopPropagation();
   setMobileMenuOpen(!nav.classList.contains('active'));
});

// Scroll to top function
function scrollToTop() {
   window.scrollTo({
      top: 0,
      behavior: 'smooth'
   });
   setMobileMenuOpen(false);
}

// Highlight active nav on scroll
function highlightActiveNav() {
   let current = '';
   const sections = document.querySelectorAll('section');

   sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 300) {
         current = section.getAttribute('id');
      }
   });

   navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
         link.classList.add('active');
      }
   });
}

// Handle nav link clicks
navLinks.forEach(link => {
   link.addEventListener('click', (e) => {
      e.preventDefault();

      const targetId = link.getAttribute('href').slice(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
         // Close mobile menu
         setMobileMenuOpen(false);
         document.querySelector('header').classList.remove('header-hidden');

         // Calculate scroll position accounting for header
         const headerHeight = document.querySelector('header').offsetHeight;
         const targetPosition = targetSection.offsetTop - headerHeight;

         // Smooth scroll
         window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
         });

         // Update active class
         navLinks.forEach(l => l.classList.remove('active'));
         link.classList.add('active');
      }
   });
});

// Update nav on scroll
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
   highlightActiveNav();
   const header = document.querySelector('header');
   const currentScrollY = window.scrollY;
   const scrollingDown = currentScrollY > lastScrollY;

   if (nav.classList.contains('active') || currentScrollY < 120 || !scrollingDown) {
      header.classList.remove('header-hidden');
   } else if (currentScrollY - lastScrollY > 2) {
      header.classList.add('header-hidden');
   }
   lastScrollY = currentScrollY;
}, { passive: true });

// Close menu when clicking outside
document.addEventListener('click', (e) => {
   if (e.target instanceof Element && !e.target.closest('header')) {
      setMobileMenuOpen(false);
   }
});

document.addEventListener('keydown', (e) => {
   if (e.key === 'Escape' && nav.classList.contains('active')) {
      setMobileMenuOpen(false);
      menuToggle.focus();
   }
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
   const revealItems = document.querySelectorAll(
      '.section-services .geography-eyebrow, .service-card, .geography-header, .geo-stats, .section-portfolio .geography-eyebrow, .portfolio-item, .section-about > .section-title, .about-content, .about-block, .contact-info, .contact-form'
   );
   const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
         if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
         }
      });
   }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

   revealItems.forEach((item, index) => {
      item.classList.add('reveal');
      item.style.transitionDelay = `${(index % 4) * 70}ms`;
      revealObserver.observe(item);
   });
   document.body.classList.add('reveal-ready');
}

const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const destinationSelect = document.getElementById('destination');
const customDestinationGroup = document.getElementById('customDestinationGroup');
const customDestinationInput = document.getElementById('customDestination');

function updateCustomDestinationField() {
    const isOtherDestination = destinationSelect.value === 'Other';
    customDestinationGroup.hidden = !isOtherDestination;
    customDestinationInput.disabled = !isOtherDestination;
    customDestinationInput.required = isOtherDestination;
    if (!isOtherDestination) customDestinationInput.value = '';
}

destinationSelect.addEventListener('change', updateCustomDestinationField);
contactForm.addEventListener('reset', () => window.setTimeout(updateCustomDestinationField, 0));

contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const btn = contactForm.querySelector('.submit-btn');
    const btnText = btn.textContent;

    // Button loading state
    btn.textContent = 'Sending...';
    btn.disabled = true;

    const data = new FormData(contactForm);

    try {
        const response = await fetch('https://formspree.io/f/mbdzjkvd', {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            // Hide form, show success
            contactForm.style.transition = 'opacity 0.4s ease';
            contactForm.style.opacity = '0';
            setTimeout(() => {
                contactForm.style.display = 'none';
                formSuccess.classList.add('active');
            }, 400);

            // Reset form silently in background
            contactForm.reset();

            // Bring form back after 5 seconds
            setTimeout(() => {
                formSuccess.classList.remove('active');
                contactForm.style.display = 'flex';
                setTimeout(() => {
                    contactForm.style.opacity = '1';
                }, 50);
                btn.textContent = btnText;
                btn.disabled = false;
            }, 5000);

        } else {
            btn.textContent = 'Something went wrong. Try again.';
            btn.disabled = false;
            setTimeout(() => {
                btn.textContent = btnText;
            }, 3000);
        }

    } catch (error) {
        btn.textContent = 'Something went wrong. Try again.';
        btn.disabled = false;
        setTimeout(() => {
            btn.textContent = btnText;
        }, 3000);
    }
});

// Portfolio Modal Functions
let activePortfolioItem = null;
let modalCloseTimeout;

function openPortfolioModal(item) {
   const modal = document.getElementById('portfolioModal');
   const label = item.querySelector('.portfolio-label');
   const data = item.querySelector('.portfolio-data');
   const image = item.querySelector('img');

   if (!modal || !label || !data || !image) return;

   const titleElement = label.querySelector('h3');
   const categoryElement = label.querySelector('.portfolio-location, p');
   const descriptionElement = data.querySelector('.description');
   if (!titleElement || !categoryElement || !descriptionElement) return;

   document.getElementById('modalTitle').textContent = titleElement.textContent;
   document.getElementById('modalCategory').textContent = categoryElement.textContent;
   document.getElementById('modalImage').src = image.currentSrc || image.src;
   document.getElementById('modalImage').alt = image.alt;
   document.getElementById('modalDescription').textContent = descriptionElement.textContent.trim();
   const polaroidCaption = modal.querySelector('.modal-polaroid-caption');
   const isSakshiReview = item.classList.contains('portfolio-item-sakshi');
   const isGopalReview = item.classList.contains('portfolio-item-gopal');
   const isReenaReview = item.classList.contains('portfolio-item-reena');
   const isSaidappaReview = item.classList.contains('portfolio-item-saidappa');
   const isAlpanaReview = item.classList.contains('portfolio-item-alpana');
   const isSanyamReview = item.classList.contains('portfolio-item-sanyam');
   const reviewCaption = isSakshiReview ? 'Bali June 2026' : isGopalReview ? 'Thailand Feb 2026' : isReenaReview ? 'Goa October 2025' : isSaidappaReview ? 'Hampi February 2026' : isAlpanaReview ? 'Japan November 2026' : isSanyamReview ? 'Thailand November 2025' : '';
   const hasReviewPolaroid = Boolean(reviewCaption);
   polaroidCaption.textContent = reviewCaption;
   polaroidCaption.hidden = !hasReviewPolaroid;
   modal.querySelector('.modal-content').classList.toggle('has-review-polaroid', hasReviewPolaroid);

   const featuresList = document.getElementById('modalFeatures');
   featuresList.replaceChildren();
   activePortfolioItem = item;
   window.clearTimeout(modalCloseTimeout);
   modal.classList.remove('active', 'closing');
   void modal.offsetWidth;
   modal.setAttribute('aria-hidden', 'false');
   modal.classList.add('active');
   document.body.style.overflow = 'hidden';
   modal.querySelector('.modal-close').focus();
}

function closePortfolioModal() {
   const modal = document.getElementById('portfolioModal');
   if (!modal || !modal.classList.contains('active') || modal.classList.contains('closing')) return;
   modal.classList.add('closing');
   modal.setAttribute('aria-hidden', 'true');
   document.body.style.overflow = 'auto';
   modalCloseTimeout = window.setTimeout(() => {
      modal.classList.remove('active', 'closing');
      if (activePortfolioItem) {
         activePortfolioItem.focus();
         activePortfolioItem = null;
      }
   }, 320);
}

// Add click listeners to portfolio items
document.querySelectorAll('.portfolio-item').forEach(item => {
   item.addEventListener('click', () => openPortfolioModal(item));
   item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
         e.preventDefault();
         openPortfolioModal(item);
      }
   });
});

// Close modal when clicking outside the content
document.getElementById('portfolioModal').addEventListener('click', (e) => {
   if (e.target.id === 'portfolioModal') {
      closePortfolioModal();
   }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
   if (e.key === 'Escape' && document.getElementById('portfolioModal').classList.contains('active')) {
      closePortfolioModal();
   }
});

const itineraryViewer = document.getElementById('itineraryViewer');
const itineraryViewerTitle = document.getElementById('itineraryViewerTitle');
const itineraryNewTab = itineraryViewer.querySelector('.itinerary-new-tab');
const itineraryViewport = itineraryViewer.querySelector('.itinerary-pdf-viewport');
const itineraryPages = itineraryViewer.querySelector('.itinerary-pdf-pages');
const itineraryCanvas = itineraryViewer.querySelector('.itinerary-pdf-canvas');
const itineraryStatus = itineraryViewer.querySelector('.itinerary-pdf-status');
const itineraryCurrentPage = itineraryViewer.querySelector('.itinerary-current-page');
const itineraryTotalPages = itineraryViewer.querySelector('.itinerary-total-pages');
const itineraryPageButtons = itineraryViewer.querySelectorAll('[data-page-step]');
const itineraryZoomButtons = itineraryViewer.querySelectorAll('[data-zoom-step]');
const itineraryZoomLevel = itineraryViewer.querySelector('.itinerary-zoom-level');

let pdfjsModulePromise;
let currentPdfDocument = null;
let currentPdfLoadingTask = null;
let activePdfRenderTask = null;
let pdfRenderQueue = Promise.resolve();
let pdfViewerGeneration = 0;
let pdfPageRenderGeneration = 0;
let pdfZoomFactor = 1;
let pdfActivePage = 1;
let pdfFitScale = 1;
let pdfResizeTimeout;

function setItineraryStatus(message, isError = false) {
   itineraryStatus.textContent = message;
   itineraryStatus.hidden = !message;
   itineraryStatus.dataset.error = String(isError);
}

function updateItineraryControls() {
   itineraryCurrentPage.textContent = currentPdfDocument ? String(pdfActivePage) : '—';
   itineraryTotalPages.textContent = currentPdfDocument ? String(currentPdfDocument.numPages) : '—';
   itineraryPageButtons.forEach(button => {
      const step = Number(button.dataset.pageStep);
      button.disabled = !currentPdfDocument || (step < 0 && pdfActivePage <= 1) ||
         (step > 0 && pdfActivePage >= currentPdfDocument.numPages);
   });
   itineraryZoomButtons.forEach(button => {
      const step = Number(button.dataset.zoomStep);
      button.disabled = !currentPdfDocument || (step < 0 && pdfZoomFactor <= 0.7) ||
         (step > 0 && pdfZoomFactor >= 2.5);
   });
   itineraryZoomLevel.textContent = `${Math.round(pdfZoomFactor * 100)}%`;
   itineraryCanvas.setAttribute(
      'aria-label',
      currentPdfDocument ? `Page ${pdfActivePage} of ${currentPdfDocument.numPages}` : 'Itinerary page'
   );
}

function stopItineraryPdf() {
   pdfViewerGeneration += 1;
   activePdfRenderTask?.cancel();
   activePdfRenderTask = null;
   if (currentPdfLoadingTask) {
      currentPdfLoadingTask.destroy().catch(error => {
         console.error('Unable to stop itinerary PDF loading.', error);
      });
   }
   currentPdfLoadingTask = null;
   currentPdfDocument = null;
   itineraryCanvas.width = 0;
   itineraryCanvas.height = 0;
   pdfActivePage = 1;
   pdfZoomFactor = 1;
   updateItineraryControls();
}

function renderItineraryPage(generation = pdfViewerGeneration) {
   const renderGeneration = ++pdfPageRenderGeneration;
   activePdfRenderTask?.cancel();
   const renderPromise = pdfRenderQueue.then(() => {
      if (renderGeneration !== pdfPageRenderGeneration) return;
      return renderItineraryPageNow(generation, renderGeneration);
   });
   pdfRenderQueue = renderPromise.catch(() => undefined);
   return renderPromise;
}

async function renderItineraryPageNow(generation, renderGeneration) {
   if (!currentPdfDocument) return;
   if (generation !== pdfViewerGeneration || renderGeneration !== pdfPageRenderGeneration || !itineraryViewer.open) return;
   setItineraryStatus(`Rendering page ${pdfActivePage} of ${currentPdfDocument.numPages}…`);
   let renderTask;

   try {
      const pdfPage = await currentPdfDocument.getPage(pdfActivePage);
      if (generation !== pdfViewerGeneration || renderGeneration !== pdfPageRenderGeneration || !itineraryViewer.open) return;

      const baseViewport = pdfPage.getViewport({ scale: 1 });
      const availableWidth = Math.max(240, itineraryViewport.clientWidth - 40);
      pdfFitScale = Math.min(1.75, availableWidth / baseViewport.width);
      const viewport = pdfPage.getViewport({ scale: pdfFitScale * pdfZoomFactor });
      const outputScale = Math.min(window.devicePixelRatio || 1, 2);
      const context = itineraryCanvas.getContext('2d', { alpha: false });

      if (!context) throw new Error('Canvas rendering is unavailable in this browser.');

      itineraryCanvas.width = Math.ceil(viewport.width * outputScale);
      itineraryCanvas.height = Math.ceil(viewport.height * outputScale);
      itineraryCanvas.style.width = `${viewport.width}px`;
      itineraryCanvas.style.height = `${viewport.height}px`;
      itineraryViewport.scrollTop = 0;
      itineraryViewport.scrollLeft = 0;

      renderTask = pdfPage.render({
         canvasContext: context,
         viewport,
         transform: outputScale === 1 ? null : [outputScale, 0, 0, outputScale, 0, 0],
         background: '#ffffff'
      });
      activePdfRenderTask = renderTask;
      await renderTask.promise;
      if (generation === pdfViewerGeneration) setItineraryStatus('');
   } catch (error) {
      if (generation !== pdfViewerGeneration || renderGeneration !== pdfPageRenderGeneration ||
          error?.name === 'RenderingCancelledException') return;
      console.error('Unable to render itinerary PDF page.', error);
      setItineraryStatus('This page could not be displayed. Try again or use “Open in new tab”.', true);
   } finally {
      if (activePdfRenderTask === renderTask) activePdfRenderTask = null;
   }
}

async function openItineraryPdf(pdfUrl) {
   stopItineraryPdf();
   const generation = pdfViewerGeneration;
   setItineraryStatus('Loading itinerary…');

   try {
      pdfjsModulePromise ||= import('./vendor/pdfjs/pdf.mjs');
      const pdfjsLib = await pdfjsModulePromise;
      if (generation !== pdfViewerGeneration || !itineraryViewer.open) return;

      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('vendor/pdfjs/pdf.worker.mjs', document.baseURI).href;
      const loadingTask = pdfjsLib.getDocument({
         url: pdfUrl,
         cMapUrl: new URL('vendor/pdfjs/cmaps/', document.baseURI).href,
         cMapPacked: true,
         standardFontDataUrl: new URL('vendor/pdfjs/standard_fonts/', document.baseURI).href,
         wasmUrl: new URL('vendor/pdfjs/wasm/', document.baseURI).href
      });
      currentPdfLoadingTask = loadingTask;
      loadingTask.onProgress = ({ loaded, total }) => {
         if (generation !== pdfViewerGeneration || !total) return;
         setItineraryStatus(`Loading itinerary… ${Math.round((loaded / total) * 100)}%`);
      };

      const pdfDocument = await loadingTask.promise;
      if (generation !== pdfViewerGeneration || currentPdfLoadingTask !== loadingTask || !itineraryViewer.open) {
         await loadingTask.destroy();
         return;
      }

      currentPdfDocument = pdfDocument;
      pdfActivePage = 1;
      updateItineraryControls();
      await renderItineraryPage(generation);
   } catch (error) {
      if (generation !== pdfViewerGeneration || !itineraryViewer.open) return;
      console.error('Unable to load itinerary PDF.', error);
      setItineraryStatus('This itinerary could not be loaded. Please try again or open it in a new tab.', true);
   }
}

document.querySelectorAll('.itinerary-open').forEach(button => {
   button.addEventListener('click', () => {
      const pdfPath = button.dataset.pdf;
      if (!pdfPath) {
         console.error('Itinerary is missing its PDF path.');
         return;
      }

      const pdfUrl = new URL(pdfPath, window.location.href).href;
      itineraryViewerTitle.textContent = button.dataset.title || 'Travel itinerary';
      itineraryNewTab.href = pdfUrl;

      if (typeof itineraryViewer.showModal === 'function') {
         itineraryViewer.showModal();
         openItineraryPdf(pdfUrl);
      } else {
         window.open(pdfUrl, '_blank', 'noopener');
      }
   });
});

itineraryViewer.querySelector('.itinerary-viewer-close').addEventListener('click', () => {
   itineraryViewer.close();
});

itineraryViewer.addEventListener('click', event => {
   if (event.target === itineraryViewer) {
      itineraryViewer.close();
   }
});

itineraryPageButtons.forEach(button => {
   button.addEventListener('click', () => {
      if (!currentPdfDocument) return;
      pdfActivePage = Math.max(1, Math.min(
         currentPdfDocument.numPages,
         pdfActivePage + Number(button.dataset.pageStep)
      ));
      updateItineraryControls();
      renderItineraryPage();
   });
});

itineraryZoomButtons.forEach(button => {
   button.addEventListener('click', () => {
      if (!currentPdfDocument) return;
      pdfZoomFactor = Math.max(0.7, Math.min(
         2.5,
         pdfZoomFactor + Number(button.dataset.zoomStep) * 0.15
      ));
      updateItineraryControls();
      renderItineraryPage();
   });
});

window.addEventListener('resize', () => {
   if (!itineraryViewer.open || !currentPdfDocument) return;
   window.clearTimeout(pdfResizeTimeout);
   pdfResizeTimeout = window.setTimeout(() => renderItineraryPage(), 120);
});

itineraryViewer.addEventListener('close', () => {
   stopItineraryPdf();
   setItineraryStatus('Choose an itinerary to begin.');
});

// Initialize on page load
initSlider();

let loaderDismissed = false;
let loaderTimeout;
function dismissLoader() {
   if (loaderDismissed) return;
   loaderDismissed = true;
   window.clearTimeout(loaderTimeout);
   document.documentElement.classList.add('is-ready');
}

loaderTimeout = window.setTimeout(dismissLoader, 800);
const heroImage = document.querySelector('.slide.active img');
Promise.all([
   document.fonts.ready,
   heroImage ? heroImage.decode().catch(() => undefined) : Promise.resolve()
]).then(() => window.setTimeout(dismissLoader, 120));