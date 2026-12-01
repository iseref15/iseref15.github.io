const $ = (q, root = document) => root.querySelector(q);
const $$ = (q, root = document) => [...root.querySelectorAll(q)];
const portfolioLocale = window.portfolioI18n;
const { t: translatePortfolioText, localize: localizePortfolioContent } = portfolioLocale;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const animate = (targets, vars) => { if (window.gsap && !reduced) gsap.from(targets, vars); };
const menu = $('#work-menu'), dropdown = $('#work-dropdown');
const mobileToggle = $('#mobile-toggle'), mobileNav = $('#mobile-nav');
const desktopNav = $('.header .nav'), desktopContact = $('.header .nav-contact');
const mobileNavigation = matchMedia('(max-width: 700px)');
let wasMobileNavigation = mobileNavigation.matches;
let breakpointBlurredElement;
function closeMenu(){ menu.setAttribute('aria-expanded', 'false'); dropdown.hidden = true; }
function labelMobileToggle() {
  mobileToggle.setAttribute('aria-label', mobileNav.hidden
    ? translatePortfolioText('Menüyü aç', 'Open menu')
    : translatePortfolioText('Menüyü kapat', 'Close menu'));
}
function setMobileMenu(open) {
  mobileNav.hidden = !open;
  mobileToggle.setAttribute('aria-expanded', String(open));
  labelMobileToggle();
}
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); dropdown.hidden = !open; if(open) animate(dropdown, {opacity:0,y:-8,duration:.25}); });
document.addEventListener('click', e => { if (!e.target.closest('.drop-wrap')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if(menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();} if(!mobileNav.hidden){setMobileMenu(false);mobileToggle.focus();} } });
$('.drop-wrap').addEventListener('focusout', e => { if(!e.currentTarget.contains(e.relatedTarget)) closeMenu(); });
mobileToggle.addEventListener('click', () => setMobileMenu(mobileNav.hidden));
$$('a', mobileNav).forEach(link => link.addEventListener('click', () => setMobileMenu(false)));
$$('#work-dropdown a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('focusout', event => {
  // A browser can blur the outgoing menu before the media query fires its change event.
  if (wasMobileNavigation !== mobileNavigation.matches) breakpointBlurredElement = event.target;
});
mobileNavigation.addEventListener('change', ({ matches }) => {
  const focused = document.activeElement === document.body
    ? breakpointBlurredElement
    : document.activeElement;
  const focusDisappears = focused && (matches
    ? desktopNav.contains(focused) || desktopContact === focused
    : mobileNav.contains(focused) || mobileToggle === focused);
  wasMobileNavigation = matches;
  breakpointBlurredElement = undefined;
  closeMenu();
  setMobileMenu(false);
  if (focusDisappears) (matches ? mobileToggle : menu).focus({ preventScroll: true });
});
const categoryLabel = category => category === 'okul' ? translatePortfolioText('Okul', 'School') : 'Video';
const githubPages = 'https://iseref15.github.io/';
const githubSource = 'https://github.com/iseref15/iseref15.github.io/tree/main/';
const viewFormatters = Object.fromEntries(['tr', 'en'].map(language => [language, new Intl.NumberFormat(language, {
  notation: 'compact', compactDisplay: 'long', maximumFractionDigits: 1
})]));

function coverImage(filename) {
  const image = document.createElement('img');
  image.src = 'assets/projeler/' + filename;
  image.loading = 'lazy';
  image.alt = '';
  return image;
}

function updateVideoCard(card, content) {
  const video = localizePortfolioContent(content);
  const action = video.portrait ? translatePortfolioText('oynatıcıyı aç', 'open player') : video.action;
  card.setAttribute('aria-label', video.title + ' — ' + action);
  $('.video-platform', card).textContent = video.views
    ? video.type + ' · ' + viewFormatters[portfolioLocale.language].format(video.views) + translatePortfolioText(' izlenme', ' views')
    : video.type;
  $('.video-title', card).textContent = video.title;
}

function createVideoCard(video) {
  const card = document.createElement(video.portrait ? 'button' : 'a');
  card.className = 'video-card';
  card.dataset.videoCard = projects.indexOf(video);
  card.innerHTML = '<span class="video-cover"></span><span class="video-info"><span class="video-platform"></span><strong class="video-title"></strong><span class="video-arrow" aria-hidden="true"></span></span>';

  if (video.portrait) {
    card.type = 'button';
    card.dataset.shortVideo = video.url;
    card.setAttribute('aria-haspopup', 'dialog');
    $('.video-arrow', card).textContent = '▶';
  } else {
    card.href = video.url;
    card.target = '_blank';
    card.rel = 'noopener';
    $('.video-arrow', card).textContent = '↗';
  }

  const cover = coverImage(video.thumbnail);
  cover.width = video.portrait ? 360 : 1280;
  cover.height = video.portrait ? 640 : 720;
  $('.video-cover', card).append(cover);
  updateVideoCard(card, video);
  return card;
}

function updateProjectCard(button, content) {
  const project = localizePortfolioContent(content);
  button.setAttribute('aria-label', project.title + ' — ' + translatePortfolioText('proje detayını aç', 'open project details'));
  $('.project-label', button).textContent = project.coverLabel || translatePortfolioText('Okul projesi', 'School project');
  $('.project-meta h3', button).textContent = project.title;
  $('.project-meta span', button).textContent = categoryLabel(project.category) + ' · ' + project.type;
  $('.project-summary', button).textContent = project.summary || project.description;
  if (project.coverPreview) $('.live-cover-title', button).textContent = project.title;

  const visit = $('.project-visit', button.parentElement);
  if (visit) {
    const action = project.githubFolder ? translatePortfolioText('Projeyi aç', 'Open project') : project.action;
    visit.textContent = action + ' ↗';
    visit.setAttribute('aria-label', project.title + ' — ' + action);
  }
}

function createProjectCard(project, index) {
  const entry = document.createElement('article');
  entry.className = 'project';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'project-open';
  button.dataset.project = index;
  button.setAttribute('aria-haspopup', 'dialog');
  button.innerHTML = '<div class="project-art live-art"><span class="project-label"></span><span class="circle-arrow" aria-hidden="true">↗</span></div><div class="project-meta"><h3></h3><span></span></div><p class="project-summary"></p>';

  const art = $('.project-art', button);
  const covers = [project.cover, project.coverPreview].filter(Boolean);
  if (covers.length) {
    art.classList.add('live-art-image');
    const images = covers.map(cover => coverImage(cover + '.jpg'));
    if (project.coverPreview) {
      art.classList.add('live-art-prototype');
      const previews = document.createElement('div');
      previews.className = 'prototype-previews';
      previews.append(...images);
      art.prepend(previews);
    } else {
      art.prepend(images[0]);
    }
  }
  if (project.coverPreview) {
    const coverTitle = document.createElement('span');
    coverTitle.className = 'live-cover-title';
    coverTitle.setAttribute('aria-hidden', 'true');
    art.append(coverTitle);
  }

  const visit = document.createElement('a');
  visit.className = 'project-visit';
  visit.href = project.githubFolder ? githubPages + project.githubFolder + '/' : project.url;
  entry.append(button, visit);
  updateProjectCard(button, project);
  return entry;
}

const schoolGrid = $('#project-grid');
const vlogGrid = $('#vlog-grid');
const shortGrid = $('#short-grid');
const featuredCards = [];
const featuredProjects = [];
projects.forEach((project, index) => {
  if (project.featured) featuredProjects.push(project);
  if (project.category === 'video') {
    const card = createVideoCard(project);
    if (!project.featuredOnly) (project.portrait ? shortGrid : vlogGrid).append(card);
    if (project.featured) featuredCards.push(card);
  } else {
    const card = createProjectCard(project, index);
    schoolGrid.append(card);
    if (project.featured) featuredCards.push($('.project-open', card));
  }
});
function enableWheelSteps(surface, move, nativeHorizontal = false) {
  let lastEvent = -Infinity;
  let distance = 0;
  let moved = false;

  surface.addEventListener('wheel', event => {
    if (event.ctrlKey || (nativeHorizontal && (!event.shiftKey || event.deltaX))) return;

    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? surface.clientWidth : 1;
    const delta = event.shiftKey ? event.deltaX || event.deltaY : event.deltaX;
    if (!delta || (!event.shiftKey && Math.abs(delta) <= Math.abs(event.deltaY))) return;

    event.preventDefault();
    if (event.timeStamp - lastEvent > 180) {
      distance = 0;
      moved = false;
    }
    lastEvent = event.timeStamp;
    if (moved) return;

    distance += delta * unit;
    if (Math.abs(distance) >= 24) {
      move(Math.sign(distance));
      moved = true;
    }
  }, { passive: false });
}

for (const controls of $$('[data-rail-controls]')) {
  const rail = document.getElementById(controls.dataset.railControls);
  const previous = $('[data-slide="-1"]', controls);
  const next = $('[data-slide="1"]', controls);
  const updateButtons = () => {
    previous.disabled = rail.scrollLeft <= 1;
    next.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 1;
  };
  const move = direction => {
    const [first, second] = rail.children;
    if (!second) return;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    rail.scrollBy({ left: direction * step, behavior: reduced ? 'auto' : 'smooth' });
  };

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  rail.addEventListener('scroll', updateButtons, { passive: true });
  rail.addEventListener('keydown', event => {
    if (event.target !== rail || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  new ResizeObserver(updateButtons).observe(rail);
  enableWheelSteps(rail, move, true);
  updateButtons();
}

const featuredGallery = $('#featured-gallery');
let carousel;

function carouselLabels() {
  return {
    prev: translatePortfolioText('Önceki iş', 'Previous work'),
    next: translatePortfolioText('Sonraki iş', 'Next work'),
    first: translatePortfolioText('İlk iş', 'First work'),
    last: translatePortfolioText('Son iş', 'Last work'),
    carousel: translatePortfolioText('galeri', 'carousel'),
    slide: translatePortfolioText('iş', 'slide'),
    slideLabel: translatePortfolioText('%s / %s', '%s of %s')
  };
}

if (window.Splide && featuredCards.length > 1) {
  const slideList = $('.splide__list', featuredGallery);
  for (const card of featuredCards) {
    const slide = document.createElement('li');
    slide.className = 'splide__slide';
    slide.append(card.cloneNode(true));
    slideList.append(slide);
  }

  featuredGallery.hidden = false;
  carousel = new window.Splide(featuredGallery, {
    perPage: 2,
    perMove: 1,
    gap: '18px',
    padding: { right: '7%' },
    trimSpace: false,
    waitForTransition: false,
    pagination: false,
    keyboard: 'focused',
    breakpoints: {
      700: { perPage: 1, gap: '12px', padding: { right: '12%' } }
    },
    i18n: carouselLabels()
  }).mount();
  enableWheelSteps($('.splide__track', featuredGallery), direction => {
    carousel.go(direction > 0 ? '>' : '<');
  });
}

const introductionRoutes = {
  video: {
    section: '#vloglar',
    projectTitle: 'bu sabahların bir anlamı olmalı',
    firstReply: 'Çekim ve kurgu tarafımı görmek için antrenman vlogumla başla.',
    followUp: 'Okul işlerinden sonra çekim ve kurgu tarafımı da görmek için bu vlogla devam et.',
    linkText: 'Vloglara geç',
    en: {
      firstReply: 'Start with my training vlog to see how I shoot and edit.',
      followUp: 'After the school projects, watch this vlog to see how I shoot and edit.',
      linkText: 'Go to vlogs'
    }
  },
  school: {
    section: '#okul-projeleri',
    projectTitle: 'Kıyı Frekansı',
    firstReply: 'Oyun tasarımına nasıl yaklaştığımı görmek için Kıyı Frekansı ile başla.',
    followUp: 'Videoların ardından oyun tasarımı tarafımı Kıyı Frekansı ile keşfet.',
    linkText: 'Okul projelerine geç',
    en: {
      firstReply: 'Start with Kıyı Frekansı to see how I approach game design.',
      followUp: 'After the videos, explore my game design work with Kıyı Frekansı.',
      linkText: 'Go to school projects'
    }
  }
};

const routeButtons = $$('[data-route]');
const routeAnswer = $('#hero-route-answer');
const routeLink = $('#hero-route-link');
const routeLinkLabel = $('#hero-route-link-label') || routeLink.firstChild;
const featuredRecommendation = $('#featured-recommendation');
let activeRoute;
let routeWasFollowUp = false;

function recommendedSlideIndex() {
  const route = introductionRoutes[activeRoute];
  return featuredProjects.findIndex(project => project.title === route?.projectTitle);
}

function showRecommendedSlide() {
  const slide = recommendedSlideIndex();
  if (carousel && slide >= 0) carousel.go(slide);
}

function renderIntroduction() {
  if (!activeRoute) {
    routeLinkLabel.textContent = translatePortfolioText('Çalışmaları gör', 'Explore my work') + ' ';
    return;
  }

  const route = localizePortfolioContent(introductionRoutes[activeRoute]);
  routeAnswer.textContent = routeWasFollowUp ? route.followUp : route.firstReply;
  const slide = recommendedSlideIndex();
  const recommendation = slide >= 0 ? localizePortfolioContent(featuredProjects[slide]).title : route.projectTitle;
  featuredRecommendation.textContent = translatePortfolioText('Başlangıç önerim · ', 'Suggested starting point · ') + recommendation;
  featuredRecommendation.hidden = !carousel;
  const showFeatured = carousel && slide >= 0;
  routeLink.href = showFeatured ? '#one-cikanlar' : route.section;
  routeLinkLabel.textContent = (showFeatured
    ? translatePortfolioText('Önerilen çalışmayı gör', 'See the recommended work')
    : route.linkText) + ' ';
}

function chooseIntroduction(routeKey) {
  // Agency selects the starting work. Reciprocity uses the previous choice in the reply.
  if (routeKey !== activeRoute) {
    routeWasFollowUp = Boolean(activeRoute);
    activeRoute = routeKey;
    routeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.route === routeKey)));
    renderIntroduction();
  }
  showRecommendedSlide();
}

$('#hero-route').hidden = false;
for (const button of routeButtons) {
  button.addEventListener('click', () => chooseIntroduction(button.dataset.route));
}
routeLink.addEventListener('click', event => {
  if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) showRecommendedSlide();
});

const projectDialog = $('#project-dialog');
const dialogOpeners = new WeakMap();
let activeProject;
function showDialog(dialog, opener) {
  if (!dialog.open) {
    dialogOpeners.set(dialog, opener);
    dialog.showModal();
  }
  document.body.classList.add('modal-open');
}

for (const dialog of $$('dialog')) {
  $('.dialog-close', dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    const opener = dialogOpeners.get(dialog);
    dialogOpeners.delete(dialog);
    if (!$('dialog[open]')) {
      document.body.classList.remove('modal-open');
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}

function renderProjectDialog(content) {
  const project = localizePortfolioContent(content);
  $('#dialog-category').textContent = project.course || categoryLabel(project.category) + ' / ' + project.type;
  $('#dialog-title').textContent = project.title;
  $('#dialog-description').textContent = project.description;
  $('#dialog-detail').hidden = !project.process;
  $('#dialog-process').textContent = project.process || '';

  const link = $('#dialog-work');
  const source = $('#dialog-source');
  if (project.githubFolder) {
    link.href = githubPages + project.githubFolder + '/';
    link.textContent = translatePortfolioText('GitHub Pages’te aç', 'Open on GitHub Pages') + ' ↗';
    source.href = githubSource + project.githubFolder;
    source.hidden = false;
  } else {
    link.href = project.url;
    link.textContent = project.action + ' ↗';
    source.removeAttribute('href');
    source.hidden = true;
  }
}

$$('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    activeProject = projects[Number(button.dataset.project)];
    renderProjectDialog(activeProject);
    showDialog(projectDialog, button);
  });
});
const previewDialog = $('#preview-dialog');
const profilePreview = $('#profile-preview');
const videoPreview = $('#video-preview');
const backToProfile = $('#preview-back');
const player = $('#short-player');
const playerStatus = $('#player-status');
let profileVideoTrigger;
let activeVideo;

function showPreview(mode, opener) {
  const isProfile = mode === 'profile';
  previewDialog.dataset.mode = mode;
  previewDialog.setAttribute('aria-labelledby', isProfile ? 'profile-platform profile-title' : 'video-preview-title');
  profilePreview.hidden = !isProfile;
  videoPreview.hidden = isProfile;
  backToProfile.hidden = isProfile || !profileVideoTrigger;
  showDialog(previewDialog, opener);
  $('.dialog-close', previewDialog).focus();
}

function createSourceLink(project) {
  const link = document.createElement('a');
  link.href = githubSource + project.githubFolder;
  link.dataset.profileSource = projects.indexOf(project);
  link.textContent = localizePortfolioContent(project).title + ' ↗';
  return link;
}

function labelProfileLink(platform) {
  $('#profile-link').textContent = translatePortfolioText(platform + ' profilini aç', 'Open ' + platform + ' profile') + ' ↗';
}

const contactEmail = $('#contact-email');
const contactCopyButton = $('#contact-copy');
const contactStatus = $('#contact-status');
let contactFeedback;

function renderContactFeedback() {
  if (contactFeedback) contactStatus.textContent = translatePortfolioText(...contactFeedback);
}

async function copyContactEmail() {
  try {
    await navigator.clipboard.writeText(contactEmail.textContent.trim());
    contactFeedback = ['E-posta adresi kopyalandı.', 'Email address copied.'];
  } catch {
    const selection = window.getSelection();
    if (selection) {
      const range = document.createRange();
      range.selectNodeContents(contactEmail);
      selection.removeAllRanges();
      selection.addRange(range);
      contactFeedback = ['Adres seçildi. Kopyala komutunu kullanabilirsin.', 'Address selected. Use your device’s copy command.'];
    } else {
      contactFeedback = ['Adresi elle seçip kopyalayabilirsin.', 'Select the address to copy it manually.'];
    }
  }
  renderContactFeedback();
}

if (contactEmail && contactCopyButton && contactStatus) {
  contactCopyButton.hidden = false;
  contactCopyButton.addEventListener('click', copyContactEmail);
}

for (const link of $$('[data-profile]')) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const platform = link.dataset.profile;
    const isGitHub = platform === 'GitHub';
    const items = isGitHub
      ? projects.filter(project => project.githubFolder).slice(0, 3).map(createSourceLink)
      : projects.filter(project => project.category === 'video' && !project.featuredOnly &&
          project.type.startsWith(platform)).slice(0, 3).map(createVideoCard);
    $('#profile-avatar').src = $('img', link).src;
    $('#profile-platform').textContent = platform;
    $('#profile-handle').textContent = ($('.social-handle', link) ?? $('span', link)).textContent;
    const profileItems = $('#profile-items');
    profileItems.classList.toggle('profile-sources', isGitHub);
    profileItems.replaceChildren(...items);
    const outbound = $('#profile-link');
    outbound.href = link.href;
    labelProfileLink(platform);
    showPreview('profile', link);
  });
}

function shortEmbed(video) {
  if (video.embedUnavailable) return;
  if (video.youtubeShort) {
    return { platform: 'youtube', url: 'https://www.youtube.com/embed/' + video.youtubeShort + '?playsinline=1' };
  }
  const { hostname, pathname } = new URL(video.url);
  if (hostname === 'www.instagram.com') {
    const reel = pathname.match(/\/reel\/([\w-]+)\/?$/);
    if (reel) return { platform: 'instagram', url: 'https://www.instagram.com/reel/' + reel[1] + '/embed/' };
  }
  if (hostname === 'www.tiktok.com') {
    const post = pathname.match(/\/video\/(\d+)\/?$/);
    if (post) return { platform: 'tiktok', url: 'https://www.tiktok.com/player/v1/' + post[1] + '?rel=0' };
  }
}

function renderVideoPreview(content) {
  const video = localizePortfolioContent(content);
  $('#video-preview-title').textContent = video.title;
  $('#video-preview-platform').textContent = video.youtubeShort ? 'YouTube Shorts' : video.type;
  const outbound = $('#video-preview-link');
  outbound.href = video.url;
  outbound.textContent = video.action + ' ↗';
  playerStatus.textContent = video.embedUnavailable
    ? translatePortfolioText('Bu video Instagram’da izlenebiliyor.', 'You can watch this video on Instagram.')
    : translatePortfolioText('Oynatıcı yüklenemedi.', 'The player could not load.');
  const frame = $('iframe', player);
  if (frame) frame.title = video.title + ' — ' + translatePortfolioText('video oynatıcı', 'video player');
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-short-video]');
  if (!trigger) return;
  const video = projects.find(project => project.url === trigger.dataset.shortVideo);
  const embed = shortEmbed(video);
  activeVideo = video;
  profileVideoTrigger = profilePreview.contains(trigger) ? trigger : undefined;
  player.replaceChildren();
  player.dataset.platform = embed?.platform || '';
  playerStatus.hidden = Boolean(embed);
  if (embed) {
    const frame = document.createElement('iframe');
    frame.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
    frame.src = embed.url;
    player.append(frame);
  } else {
    player.append(coverImage(video.thumbnail));
  }
  renderVideoPreview(video);
  showPreview('video', trigger);
});

window.addEventListener('message', event => {
  if (event.origin !== 'https://www.tiktok.com' ||
      event.source !== $('iframe', player)?.contentWindow) return;
  if (event.data?.['x-tiktok-player'] && event.data.type === 'onPlayerError') {
    playerStatus.hidden = false;
  }
});

backToProfile.addEventListener('click', () => {
  player.replaceChildren();
  activeVideo = undefined;
  showPreview('profile');
  profileVideoTrigger?.focus({ preventScroll: true });
  profileVideoTrigger = undefined;
});

previewDialog.addEventListener('close', () => {
  if (previewDialog.open) return;
  player.replaceChildren();
  profileVideoTrigger = undefined;
  activeVideo = undefined;
});

labelMobileToggle();
renderIntroduction();
document.addEventListener('portfolio:languagechange', () => {
  labelMobileToggle();
  renderIntroduction();
  renderContactFeedback();
  $$('[data-video-card]').forEach(card => updateVideoCard(card, projects[Number(card.dataset.videoCard)]));
  $$('[data-project]').forEach(button => updateProjectCard(button, projects[Number(button.dataset.project)]));
  $$('[data-profile-source]').forEach(link => {
    link.textContent = localizePortfolioContent(projects[Number(link.dataset.profileSource)]).title + ' ↗';
  });
  const platform = $('#profile-platform').textContent;
  if (platform) labelProfileLink(platform);
  if (projectDialog.open) renderProjectDialog(activeProject);
  if (activeVideo) renderVideoPreview(activeVideo);
  if (carousel) {
    // Splide components retain the label object they received at mount.
    const labels = Object.assign(carousel.options.i18n, carouselLabels());
    carousel.Components.Arrows.update();
    featuredGallery.setAttribute('aria-roledescription', labels.carousel);
    const slides = $$('.splide__slide', featuredGallery);
    slides.forEach((slide, index) => {
      slide.setAttribute('aria-roledescription', labels.slide);
      slide.setAttribute('aria-label', labels.slideLabel.replace('%s', index + 1).replace('%s', slides.length));
    });
  }
});

const heroEntrance = { y: 22, stagger: .13, duration: 1, delay: .15 };
animate('.hero-intro, .hero h1, .hero-description, .hero-route, .hero-cta', {
  ...heroEntrance, opacity: 0, ease: 'power2.out'
});

function animateSectionHeadings() {
  if (reduced || !window.gsap || !window.IntersectionObserver) return;

  const observer = new IntersectionObserver(entries => {
    const anchor = window.location.hash === '#one-cikanlar'
      ? featuredGallery
      : document.getElementById(window.location.hash.slice(1));
    const anchorHeading = anchor?.matches('h2') ? anchor : anchor?.querySelector('h2');

    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (target === anchorHeading || target.closest('[hidden]')) continue;
      animate(target, { opacity: .65, y: 8, duration: .45, ease: 'power2.out' });
    }
  }, { threshold: .15 });

  for (const heading of $$('main h2')) {
    if (!heading.closest('[hidden]') && heading.getBoundingClientRect().top >= window.innerHeight) {
      observer.observe(heading);
    }
  }
}

animateSectionHeadings();
