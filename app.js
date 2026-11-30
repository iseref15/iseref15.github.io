const $ = (q, root = document) => root.querySelector(q);
const $$ = (q, root = document) => [...root.querySelectorAll(q)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const animate = (targets, vars) => { if (window.gsap && !reduced) gsap.from(targets, vars); };
const menu = $('#work-menu'), dropdown = $('#work-dropdown');
function closeMenu(){ menu.setAttribute('aria-expanded', 'false'); dropdown.hidden = true; }
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); dropdown.hidden = !open; if(open) animate(dropdown, {opacity:0,y:-8,duration:.25}); });
document.addEventListener('click', e => { if (!e.target.closest('.drop-wrap')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if(menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();} if(!$('#mobile-nav').hidden){$('#mobile-nav').hidden=true;$('#mobile-toggle').setAttribute('aria-expanded','false');$('#mobile-toggle').focus();} } });
$('.drop-wrap').addEventListener('focusout', e => { if(!e.currentTarget.contains(e.relatedTarget)) closeMenu(); });
$('#mobile-toggle').addEventListener('click', () => { const open = $('#mobile-nav').hidden; $('#mobile-nav').hidden = !open; $('#mobile-toggle').setAttribute('aria-expanded',String(open)); $('#mobile-toggle').setAttribute('aria-label',open?'Menüyü kapat':'Menüyü aç'); });
$$('#mobile-nav a').forEach(a=>a.addEventListener('click',()=>{$('#mobile-nav').hidden=true;$('#mobile-toggle').setAttribute('aria-expanded','false');$('#mobile-toggle').setAttribute('aria-label','Menüyü aç');}));
$$('#work-dropdown a').forEach(link => link.addEventListener('click', closeMenu));
const categoryLabels = { okul: 'Okul', video: 'Video' };
const githubPages = 'https://iseref15.github.io/';
const githubSource = 'https://github.com/iseref15/iseref15.github.io/tree/main/';
const formatViews = new Intl.NumberFormat('tr-TR', {
  notation: 'compact',
  compactDisplay: 'long',
  maximumFractionDigits: 1
});

function coverImage(filename) {
  const image = document.createElement('img');
  image.src = 'assets/projeler/' + filename;
  image.loading = 'lazy';
  image.alt = '';
  return image;
}

function createVideoCard(video) {
  const card = document.createElement(video.portrait ? 'button' : 'a');
  card.className = 'video-card';
  card.innerHTML = '<span class="video-cover"></span><span class="video-info"><span class="video-platform"></span><strong class="video-title"></strong><span class="video-arrow" aria-hidden="true"></span></span>';

  if (video.portrait) {
    card.type = 'button';
    card.dataset.shortVideo = video.url;
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', video.title + ' — oynatıcıyı aç');
    $('.video-arrow', card).textContent = '▶';
  } else {
    card.href = video.url;
    card.target = '_blank';
    card.rel = 'noopener';
    card.setAttribute('aria-label', video.title + ' — ' + video.action);
    $('.video-arrow', card).textContent = '↗';
  }

  const cover = coverImage(video.thumbnail);
  cover.width = video.portrait ? 360 : 1280;
  cover.height = video.portrait ? 640 : 720;
  $('.video-cover', card).append(cover);
  $('.video-platform', card).textContent = video.views
    ? video.type + ' · ' + formatViews.format(video.views) + ' izlenme'
    : video.type;
  $('.video-title', card).textContent = video.title;
  return card;
}

function createProjectCard(project, index) {
  const entry = document.createElement('article');
  entry.className = 'project';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'project-open';
  button.dataset.project = index;
  button.setAttribute('aria-label', project.title + ' — proje detayını aç');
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
    coverTitle.textContent = project.title;
    art.append(coverTitle);
  }

  $('.project-label', button).textContent = project.coverLabel || 'Okul projesi';
  $('.project-meta h3', button).textContent = project.title;
  $('.project-meta span', button).textContent = categoryLabels[project.category] + ' · ' + project.type;
  $('.project-summary', button).textContent = project.summary || project.description;

  const visit = document.createElement('a');
  visit.className = 'project-visit';
  visit.href = project.githubFolder ? githubPages + project.githubFolder + '/' : project.url;
  visit.textContent = project.githubFolder ? 'Projeyi aç ↗' : project.action + ' ↗';
  visit.setAttribute('aria-label', project.title + ' — ' + visit.textContent.replace(' ↗', ''));
  entry.append(button, visit);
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
    i18n: {
      prev: 'Önceki iş',
      next: 'Sonraki iş',
      carousel: 'galeri',
      slide: 'iş'
    }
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
    linkText: 'Vloglara geç'
  },
  school: {
    section: '#okul-projeleri',
    projectTitle: 'Kıyı Frekansı',
    firstReply: 'Oyun tasarımına nasıl yaklaştığımı görmek için Kıyı Frekansı ile başla.',
    followUp: 'Videoların ardından oyun tasarımı tarafımı Kıyı Frekansı ile keşfet.',
    linkText: 'Okul projelerine geç'
  }
};

const routeButtons = $$('[data-route]');
const routeAnswer = $('#hero-route-answer');
const routeLink = $('#hero-route-link');
const featuredRecommendation = $('#featured-recommendation');
let activeRoute;

function chooseIntroduction(routeKey) {
  const route = introductionRoutes[routeKey];
  if (routeKey === activeRoute) return;

  // Agency selects the starting work. Reciprocity uses the previous choice in the reply.
  const reply = activeRoute ? route.followUp : route.firstReply;
  activeRoute = routeKey;
  routeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.route === routeKey)));
  routeAnswer.textContent = reply;
  featuredRecommendation.textContent = 'Başlangıç önerim · ' + route.projectTitle;
  featuredRecommendation.hidden = !carousel;
  const slide = featuredProjects.findIndex(project => project.title === route.projectTitle);
  if (carousel && slide >= 0) carousel.go(slide);
  routeLink.href = carousel && slide >= 0 ? '#one-cikanlar' : route.section;
  routeLink.firstChild.textContent = carousel && slide >= 0 ? 'Önerilen çalışmayı gör ' : route.linkText + ' ';
}

$('#hero-route').hidden = false;
for (const button of routeButtons) {
  button.addEventListener('click', () => chooseIntroduction(button.dataset.route));
}

const projectDialog = $('#project-dialog');
function showDialog(dialog) {
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('modal-open');
}

for (const dialog of $$('dialog')) {
  $('.dialog-close', dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (!$('dialog[open]')) document.body.classList.remove('modal-open');
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}

function openProject(project) {
  $('#dialog-category').textContent = project.course || categoryLabels[project.category] + ' / ' + project.type;
  $('#dialog-title').textContent = project.title;
  $('#dialog-description').textContent = project.description;
  $('#dialog-detail').hidden = !project.process;
  $('#dialog-process').textContent = project.process || '';

  const link = $('#dialog-work');
  const source = $('#dialog-source');
  if (project.githubFolder) {
    link.href = githubPages + project.githubFolder + '/';
    link.textContent = 'GitHub Pages’te aç ↗';
    source.href = githubSource + project.githubFolder;
    source.hidden = false;
  } else {
    link.href = project.url;
    link.textContent = project.action + ' ↗';
    source.removeAttribute('href');
    source.hidden = true;
  }
  showDialog(projectDialog);
}

document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => openProject(projects[Number(button.dataset.project)]));
});
const previewDialog = $('#preview-dialog');
const profilePreview = $('#profile-preview');
const videoPreview = $('#video-preview');
const backToProfile = $('#preview-back');
const player = $('#short-player');
const playerStatus = $('#player-status');
let profileVideoTrigger;

function showPreview(mode) {
  const isProfile = mode === 'profile';
  previewDialog.dataset.mode = mode;
  previewDialog.setAttribute('aria-labelledby', isProfile ? 'profile-title' : 'video-preview-title');
  profilePreview.hidden = !isProfile;
  videoPreview.hidden = isProfile;
  backToProfile.hidden = isProfile || !profileVideoTrigger;
  showDialog(previewDialog);
  $('.dialog-close', previewDialog).focus();
}

function createSourceLink(project) {
  const link = document.createElement('a');
  link.href = githubSource + project.githubFolder;
  link.textContent = project.title + ' ↗';
  return link;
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
    $('#profile-handle').textContent = $('span', link).textContent;
    const profileItems = $('#profile-items');
    profileItems.classList.toggle('profile-sources', isGitHub);
    profileItems.replaceChildren(...items);
    const outbound = $('#profile-link');
    outbound.href = link.href;
    outbound.textContent = platform + ' profilini aç ↗';
    showPreview('profile');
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

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-short-video]');
  if (!trigger) return;
  const video = projects.find(project => project.url === trigger.dataset.shortVideo);
  const embed = shortEmbed(video);
  profileVideoTrigger = profilePreview.contains(trigger) ? trigger : undefined;
  $('#video-preview-title').textContent = video.title;
  $('#video-preview-platform').textContent = video.youtubeShort ? 'YouTube Shorts' : video.type;
  const outbound = $('#video-preview-link');
  outbound.href = video.url;
  outbound.textContent = video.action + ' ↗';
  player.replaceChildren();
  player.dataset.platform = embed?.platform || '';
  playerStatus.textContent = video.embedUnavailable
    ? 'Bu video Instagram’da izlenebiliyor.'
    : 'Oynatıcı yüklenemedi.';
  playerStatus.hidden = Boolean(embed);
  if (embed) {
    const frame = document.createElement('iframe');
    frame.title = video.title + ' — video oynatıcı';
    frame.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
    frame.src = embed.url;
    player.append(frame);
  } else {
    player.append(coverImage(video.thumbnail));
  }
  showPreview('video');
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
  showPreview('profile');
  profileVideoTrigger?.focus();
  profileVideoTrigger = undefined;
});

previewDialog.addEventListener('close', () => {
  if (previewDialog.open) return;
  player.replaceChildren();
  profileVideoTrigger = undefined;
});

const heroEntrance = { y: 22, stagger: .13, duration: 1, delay: .15 };
animate('.hero-intro, .hero h1, .hero-description, .hero-route, .hero-cta', {
  ...heroEntrance, opacity: 0, ease: 'power2.out'
});
