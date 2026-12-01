const projects = [
  {
    title: 'Kıyı Frekansı',
    category: 'okul',
    type: '3B keşif oyunu',
    cover: 'kiyi-frekansi',
    githubFolder: 'kiyi-frekansi',
    featured: true,
    description: 'Ferah Koy’un telsizi sustu. Box Bot’la adayı keşfet, bir rota kur ve sinyali fenere ulaştır.',
    process: 'Gelgit saatini değiştirdiğinde adanın geçişleri de değişir. Oyuncu rota seçimini suyun durumuna göre yeniden düşünür.',
    en: {
      type: '3D exploration game',
      description: 'The radio in Ferah Koy has gone silent. Explore the island with Box Bot, plan a route, and get the signal to the lighthouse.',
      process: 'Changing the tide clock opens and closes paths around the island. As the water level shifts, you have to rethink your route.'
    }
  },
  {
    title: "bu sabahların bir anlamı olmalı",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'vlog-sabahlar.jpg',
    views: 31000,
    featured: true,
    url: 'https://www.youtube.com/watch?v=lWNeyTJ2IWc&t=7s',
    action: 'YouTube’da izle',
    en: { title: 'these mornings have to mean something', action: 'Watch on YouTube' }
  },
  {
    title: "hediyeyi unuttuk",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-FWhi_5QV2Nk.jpg',
    views: 29000,
    url: 'https://www.youtube.com/watch?v=FWhi_5QV2Nk',
    action: 'YouTube’da izle',
    en: { title: 'we forgot the gift', action: 'Watch on YouTube' }
  },
  {
    title: "haftaya diyet",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-H9o47OLW8t4.jpg',
    views: 22000,
    url: 'https://www.youtube.com/watch?v=H9o47OLW8t4',
    action: 'YouTube’da izle',
    en: { title: 'the diet starts next week', action: 'Watch on YouTube' }
  },
  {
    title: "gta 6 çıkmadan son vlog",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-Jx_-_ysMsZc.jpg',
    views: 21000,
    url: 'https://www.youtube.com/watch?v=Jx_-_ysMsZc',
    action: 'YouTube’da izle',
    en: { title: 'last vlog before GTA 6 comes out', action: 'Watch on YouTube' }
  },
  {
    title: "9 yumurtalı menemen",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-r39CUkVmHGU.jpg',
    views: 18000,
    url: 'https://www.youtube.com/watch?v=r39CUkVmHGU',
    action: 'YouTube’da izle',
    en: { title: 'menemen with nine eggs', action: 'Watch on YouTube' }
  },
  {
    title: "amerika'dan aldıklarım ve kaan",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-CeE1of01pNI.jpg',
    views: 14000,
    url: 'https://www.youtube.com/watch?v=CeE1of01pNI',
    action: 'YouTube’da izle',
    en: { title: 'what I bought in America, and Kaan', action: 'Watch on YouTube' }
  },
  {
    title: "eski dosta veda",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'vlog-veda.jpg',
    views: 13000,
    url: 'https://www.youtube.com/watch?v=JbSny1eVDkk&t=236s',
    action: 'YouTube’da izle',
    en: { title: 'saying goodbye to an old friend', action: 'Watch on YouTube' }
  },
  {
    title: "spidermanli beslenme çantası",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-48fTv6AcMZk.jpg',
    views: 11000,
    url: 'https://www.youtube.com/watch?v=48fTv6AcMZk',
    action: 'YouTube’da izle',
    en: { title: 'Spider-Man lunchbox', action: 'Watch on YouTube' }
  },
  {
    title: "RAHAT OH BÖYLE RAHAT",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-n9IcBzqnzc4.jpg',
    views: 9300,
    url: 'https://www.youtube.com/watch?v=n9IcBzqnzc4',
    action: 'YouTube’da izle',
    en: { title: 'COMFY, OH SO COMFY', action: 'Watch on YouTube' }
  },
  {
    title: 'uzun zaman sonra kuşadası',
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'vlog-kusadasi.jpg',
    featured: true,
    featuredOnly: true,
    url: 'https://www.youtube.com/watch?v=X8X3HSl-Hes',
    action: 'YouTube’da izle',
    en: { title: 'back in Kuşadası after a long time', action: 'Watch on YouTube' }
  },
  {
    title: 'Hayat o kadar ciddileşti ki basketbolu unuttun',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DZurLkXyKLc.jpg',
    portrait: true,
    views: 2000000,
    url: 'https://www.instagram.com/iseref15/reel/DZurLkXyKLc/',
    action: 'Instagram’da izle',
    en: { title: 'Life got so serious you forgot about basketball', action: 'Watch on Instagram' }
  },
  {
    title: 'Mezun olmadan son smaç',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DJ_9T6vI-zS.jpg',
    portrait: true,
    views: 1400000,
    url: 'https://www.instagram.com/iseref15/reel/DJ_9T6vI-zS/',
    action: 'Instagram’da izle',
    en: { title: 'One last dunk before graduation', action: 'Watch on Instagram' }
  },
  {
    title: 'Noel Baba lütfen',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DSkVsWDCCXH.jpg',
    portrait: true,
    embedUnavailable: true,
    views: 1200000,
    url: 'https://www.instagram.com/iseref15/reel/DSkVsWDCCXH/',
    action: 'Instagram’da izle',
    en: { title: 'Santa, please', action: 'Watch on Instagram' }
  },
  {
    title: 'Tüm okulun izlediği turnuva maçı',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DcgSKYrti5B.jpg',
    portrait: true,
    views: 649000,
    url: 'https://www.instagram.com/iseref15/reel/DcgSKYrti5B/',
    action: 'Instagram’da izle',
    en: { title: 'The tournament game the whole school watched', action: 'Watch on Instagram' }
  },
  {
    title: 'Nether’a gidiyorum',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DWY5tEOiIKh.jpg',
    portrait: true,
    youtubeShort: 'xBK-2yF2ryg',
    views: 606000,
    url: 'https://www.instagram.com/iseref15/reel/DWY5tEOiIKh/',
    action: 'Instagram’da izle',
    en: { title: 'I’m going to the Nether', action: 'Watch on Instagram' }
  },
  {
    title: 'Basketçilere iki şey lazım',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DIbglXXIVuZ.jpg',
    portrait: true,
    views: 535000,
    url: 'https://www.instagram.com/iseref15/reel/DIbglXXIVuZ/',
    action: 'Instagram’da izle',
    en: { title: 'Basketball players need two things', action: 'Watch on Instagram' }
  },
  {
    title: 'Gece basketbolu',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DPCBmzhiCmY.jpg',
    portrait: true,
    views: 511000,
    url: 'https://www.instagram.com/iseref15/reel/DPCBmzhiCmY/',
    action: 'Instagram’da izle',
    en: { title: 'Late-night basketball', action: 'Watch on Instagram' }
  },
  {
    title: 'Basketbol işi',
    category: 'video',
    type: 'TikTok',
    thumbnail: 'tt-7539937736422198536.avif',
    portrait: true,
    views: 450300,
    url: 'https://www.tiktok.com/@iseref15/video/7539937736422198536',
    action: 'TikTok’ta izle',
    en: { title: 'The basketball business', action: 'Watch on TikTok' }
  },
  {
    title: 'Gerçek basketbolcular',
    category: 'video',
    type: 'TikTok',
    thumbnail: 'tt-7498726931181931794.avif',
    portrait: true,
    views: 156900,
    url: 'https://www.tiktok.com/@iseref15/video/7498726931181931794',
    action: 'TikTok’ta izle',
    en: { title: 'Real basketball players', action: 'Watch on TikTok' }
  },
  {
    title: 'Diz ağrısı yaşamayan sporcu var mı?',
    category: 'video',
    type: 'TikTok',
    thumbnail: 'tt-7567011025208282389.avif',
    portrait: true,
    views: 152100,
    url: 'https://www.tiktok.com/@iseref15/video/7567011025208282389',
    action: 'TikTok’ta izle',
    en: { title: 'Is there an athlete who’s never had knee pain?', action: 'Watch on TikTok' }
  },
  {
    title: 'Basketbolcular ve voleybolcuların imza hareketi',
    category: 'video',
    type: 'TikTok',
    thumbnail: 'tt-7535117488737111314.avif',
    portrait: true,
    views: 148200,
    url: 'https://www.tiktok.com/@iseref15/video/7535117488737111314',
    action: 'TikTok’ta izle',
    en: { title: 'Basketball and volleyball players’ signature move', action: 'Watch on TikTok' }
  },
  {
    title: 'Basketbolcular, tehdit altındayız',
    category: 'video',
    type: 'TikTok',
    thumbnail: 'tt-7495400891344768264.avif',
    portrait: true,
    views: 114900,
    url: 'https://www.tiktok.com/@iseref15/video/7495400891344768264',
    action: 'TikTok’ta izle',
    en: { title: 'Basketball players, we’re under threat', action: 'Watch on TikTok' }
  },
  {
    title: 'Inner Space',
    category: 'okul',
    type: 'Mobil UX prototipi',
    course: 'NMED 2201 · Kullanıcı Deneyimi Tasarımı',
    coverLabel: 'NMED 2201 · Figma',
    cover: 'inner-space',
    coverPreview: 'inner-space-result',
    featured: true,
    description: 'NMED 2201 Kullanıcı Deneyimi Tasarımı dersi için hazırladığım, uzay temalı etkileşimli bir mobil prototip.',
    process: 'Yıldızlı açılış ekranında Throw ve Burn düğmeleri yer alıyor. Diğer ekranda renkli gök cisimlerine kısa bir mesaj ve Home düğmesi eşlik ediyor.',
    url: 'https://www.figma.com/proto/9zRfdgGY6vAuTcKY77rQ5p/Inner-Space?node-id=0-1&t=ULQ5mQkfOH59NlFJ-1',
    action: 'Figma prototipini aç',
    en: {
      type: 'Mobile UX prototype',
      course: 'NMED 2201 · User Experience Design',
      description: 'An interactive, space-themed mobile prototype I made for my NMED 2201 User Experience Design course.',
      process: 'The starry opening screen has Throw and Burn buttons. The other screen pairs colorful celestial bodies with a short message and a Home button.',
      action: 'Open Figma prototype'
    }
  },
  {
    title: 'Dodge the Blocks',
    category: 'okul',
    type: 'Tarayıcı oyunu',
    cover: 'dodge-the-blocks',
    course: 'NMED 3203 · Ödev 1',
    coverLabel: 'NMED 3203 · ÖDEV 1',
    githubFolder: 'dodge-the-blocks',
    featured: true,
    description: 'Mavi kareyi hareket ettir, ödülleri topla ve düşen engellerden kaç. Hayatta kaldıkça tempo yükselir.',
    process: 'Normal ve hızlı modlar farklı başlangıç tempoları sunar. Revize sürümde kalkan, ekstra can ve yönü tersine çeviren etkiler gibi eşyalar vardır.',
    en: {
      type: 'Browser game',
      course: 'NMED 3203 · Assignment 1',
      coverLabel: 'NMED 3203 · ASSIGNMENT 1',
      description: 'Move the blue square, collect rewards, and dodge falling obstacles. The longer you survive, the faster it gets.',
      process: 'Normal and Fast modes start at different speeds. The updated version includes items such as shields, extra lives, and effects that reverse your controls.'
    }
  },
  {
    title: 'Give & Grow',
    category: 'okul',
    type: 'Etkileşim deneyi',
    cover: 'give-and-grow',
    githubFolder: 'give-and-grow',
    description: 'Su, ışık ve dinlenme seçimleriyle bir bitkiyi büyüt.',
    process: 'Bitki önceki seçimleri hatırlar. Bir bakım eylemini tekrarlamak bitkinin durumunu ve verdiği geri bildirimi değiştirir.',
    en: {
      type: 'Interaction experiment',
      description: 'Grow a plant by choosing when to water it, give it light, or let it rest.',
      process: 'The plant remembers your choices. Repeating a care action changes the plant’s condition and how it responds.'
    }
  },
  {
    title: 'Melting Point',
    category: 'okul',
    type: 'Zamansallık deneyi',
    cover: 'melting-point',
    githubFolder: 'melting-point',
    description: 'Buz parçalarını üst üste koyup serbest biçimli bir heykel kur. Destekler eridikçe şekli değişir.',
    process: 'Geçmiş yerleşimlerin görünürlüğünü değiştirerek zamanın ve belleğin aynı heykeli nasıl farklı gösterdiğini deneyebilirsin.',
    en: {
      type: 'Temporality experiment',
      description: 'Stack pieces of ice into a freeform sculpture. Its shape changes as the supports melt.',
      process: 'Show or hide traces of earlier placements to see how time and memory change the way you perceive the same sculpture.'
    }
  },
  {
    title: 'Perfect Balance',
    category: 'okul',
    type: 'Geri bildirim deneyi',
    cover: 'perfect-balance',
    githubFolder: 'perfect-balance',
    description: 'Platformu eğerek topu dengede tutmaya çalış.',
    process: 'Deney modları aynı denge görevini farklı geri bildirimlerle sunar. Topun hareketine ne zaman müdahale edeceğine sen karar verirsin.',
    en: {
      type: 'Feedback experiment',
      description: 'Tilt the platform to keep the ball balanced.',
      process: 'Each mode offers different feedback for the same balancing task. You decide when to intervene in the ball’s movement.'
    }
  },
  {
    title: 'The Inertial Valve',
    category: 'okul',
    type: 'Kontrol deneyi',
    cover: 'inertial-valve',
    githubFolder: 'inertial-valve',
    description: 'Düğmeyi basılı tutarak kabı doldur ve yeşil hedef çizgisinde durmaya çalış.',
    process: 'Dolumun zamanlaması, basit bir basma ve bırakma hareketini bir hassasiyet görevine dönüştürür.',
    en: {
      type: 'Control experiment',
      description: 'Hold the button to fill the container and try to stop at the green target line.',
      process: 'Timing the flow turns a simple press and release into a test of precision.'
    }
  }
];
