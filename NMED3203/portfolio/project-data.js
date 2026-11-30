const projects = [
  {
    title: 'Kıyı Frekansı',
    category: 'okul',
    type: '3B keşif oyunu',
    cover: 'kiyi-frekansi',
    githubFolder: 'NMED3203/kiyi-frekansi-3d',
    featured: true,
    description: 'Ferah Koy’un telsizi sustu. Box Bot’la adayı keşfet, bir rota kur ve sinyali fenere ulaştır.',
    process: 'Gelgit saatini değiştirdiğinde adanın geçişleri de değişir. Oyuncu rota seçimini suyun durumuna göre yeniden düşünür.'
  },
  {
    title: "bu sabahların bir anlamı olmalı",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'vlog-sabahlar.jpg',
    views: 31000,
    featured: true,
    url: 'https://www.youtube.com/watch?v=lWNeyTJ2IWc&t=7s',
    action: 'YouTube’da izle'
  },
  {
    title: "hediyeyi unuttuk",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-FWhi_5QV2Nk.jpg',
    views: 29000,
    url: 'https://www.youtube.com/watch?v=FWhi_5QV2Nk',
    action: 'YouTube’da izle'
  },
  {
    title: "haftaya diyet",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-H9o47OLW8t4.jpg',
    views: 22000,
    url: 'https://www.youtube.com/watch?v=H9o47OLW8t4',
    action: 'YouTube’da izle'
  },
  {
    title: "gta 6 çıkmadan son vlog",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-Jx_-_ysMsZc.jpg',
    views: 21000,
    url: 'https://www.youtube.com/watch?v=Jx_-_ysMsZc',
    action: 'YouTube’da izle'
  },
  {
    title: "9 yumurtalı menemen",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-r39CUkVmHGU.jpg',
    views: 18000,
    url: 'https://www.youtube.com/watch?v=r39CUkVmHGU',
    action: 'YouTube’da izle'
  },
  {
    title: "amerika'dan aldıklarım ve kaan",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-CeE1of01pNI.jpg',
    views: 14000,
    url: 'https://www.youtube.com/watch?v=CeE1of01pNI',
    action: 'YouTube’da izle'
  },
  {
    title: "eski dosta veda",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'vlog-veda.jpg',
    views: 13000,
    url: 'https://www.youtube.com/watch?v=JbSny1eVDkk&t=236s',
    action: 'YouTube’da izle'
  },
  {
    title: "spidermanli beslenme çantası",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-48fTv6AcMZk.jpg',
    views: 11000,
    url: 'https://www.youtube.com/watch?v=48fTv6AcMZk',
    action: 'YouTube’da izle'
  },
  {
    title: "RAHAT OH BÖYLE RAHAT",
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'yt-n9IcBzqnzc4.jpg',
    views: 9300,
    url: 'https://www.youtube.com/watch?v=n9IcBzqnzc4',
    action: 'YouTube’da izle'
  },
  {
    title: 'uzun zaman sonra kuşadası',
    category: 'video',
    type: 'YouTube · Vlog',
    thumbnail: 'vlog-kusadasi.jpg',
    featured: true,
    featuredOnly: true,
    url: 'https://www.youtube.com/watch?v=X8X3HSl-Hes',
    action: 'YouTube’da izle'
  },
  {
    title: 'Hayat o kadar ciddileşti ki basketbolu unuttun',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DZurLkXyKLc.jpg',
    portrait: true,
    views: 2000000,
    url: 'https://www.instagram.com/iseref15/reel/DZurLkXyKLc/',
    action: 'Instagram’da izle'
  },
  {
    title: 'Mezun olmadan son smaç',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DJ_9T6vI-zS.jpg',
    portrait: true,
    views: 1400000,
    url: 'https://www.instagram.com/iseref15/reel/DJ_9T6vI-zS/',
    action: 'Instagram’da izle'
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
    action: 'Instagram’da izle'
  },
  {
    title: 'Tüm okulun izlediği turnuva maçı',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DcgSKYrti5B.jpg',
    portrait: true,
    views: 649000,
    url: 'https://www.instagram.com/iseref15/reel/DcgSKYrti5B/',
    action: 'Instagram’da izle'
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
    action: 'Instagram’da izle'
  },
  {
    title: 'Basketçilere iki şey lazım',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DIbglXXIVuZ.jpg',
    portrait: true,
    views: 535000,
    url: 'https://www.instagram.com/iseref15/reel/DIbglXXIVuZ/',
    action: 'Instagram’da izle'
  },
  {
    title: 'Gece basketbolu',
    category: 'video',
    type: 'Instagram Reels',
    thumbnail: 'ig-DPCBmzhiCmY.jpg',
    portrait: true,
    views: 511000,
    url: 'https://www.instagram.com/iseref15/reel/DPCBmzhiCmY/',
    action: 'Instagram’da izle'
  },
  {
    title: 'Basketbol işi',
    category: 'video',
    type: 'TikTok',
    thumbnail: 'tt-7539937736422198536.avif',
    portrait: true,
    views: 450300,
    url: 'https://www.tiktok.com/@iseref15/video/7539937736422198536',
    action: 'TikTok’ta izle'
  },
  {
    title: 'Gerçek basketbolcular',
    category: 'video',
    type: 'TikTok',
    thumbnail: 'tt-7498726931181931794.avif',
    portrait: true,
    views: 156900,
    url: 'https://www.tiktok.com/@iseref15/video/7498726931181931794',
    action: 'TikTok’ta izle'
  },
  {
    title: 'Diz ağrısı yaşamayan sporcu var mı?',
    category: 'video',
    type: 'TikTok',
    thumbnail: 'tt-7567011025208282389.avif',
    portrait: true,
    views: 152100,
    url: 'https://www.tiktok.com/@iseref15/video/7567011025208282389',
    action: 'TikTok’ta izle'
  },
  {
    title: 'Basketbolcular ve voleybolcuların imza hareketi',
    category: 'video',
    type: 'TikTok',
    thumbnail: 'tt-7535117488737111314.avif',
    portrait: true,
    views: 148200,
    url: 'https://www.tiktok.com/@iseref15/video/7535117488737111314',
    action: 'TikTok’ta izle'
  },
  {
    title: 'Basketbolcular, tehdit altındayız',
    category: 'video',
    type: 'TikTok',
    thumbnail: 'tt-7495400891344768264.avif',
    portrait: true,
    views: 114900,
    url: 'https://www.tiktok.com/@iseref15/video/7495400891344768264',
    action: 'TikTok’ta izle'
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
    action: 'Figma prototipini aç'
  },
  {
    title: 'Dodge the Blocks',
    category: 'okul',
    type: 'Tarayıcı oyunu',
    cover: 'dodge-the-blocks',
    course: 'NMED 3203 · Ödev 1',
    coverLabel: 'NMED 3203 · ÖDEV 1',
    githubFolder: 'NMED3203/dodge-the-blocks-revize',
    featured: true,
    description: 'Mavi kareyi hareket ettir, ödülleri topla ve düşen engellerden kaç. Hayatta kaldıkça tempo yükselir.',
    process: 'Normal ve hızlı modlar farklı başlangıç tempoları sunar. Revize sürümde kalkan, ekstra can ve yönü tersine çeviren etkiler gibi eşyalar vardır.'
  },
  {
    title: 'Give & Grow',
    category: 'okul',
    type: 'Etkileşim deneyi',
    cover: 'give-and-grow',
    githubFolder: 'NMED3203/give-and-grow',
    description: 'Su, ışık ve dinlenme seçimleriyle bir bitkiyi büyüt.',
    process: 'Bitki önceki seçimleri hatırlar. Bir bakım eylemini tekrarlamak bitkinin durumunu ve verdiği geri bildirimi değiştirir.'
  },
  {
    title: 'Melting Point',
    category: 'okul',
    type: 'Zamansallık deneyi',
    cover: 'melting-point',
    githubFolder: 'NMED3203/melting_point_freeform',
    description: 'Buz parçalarını üst üste koyup serbest biçimli bir heykel kur. Destekler eridikçe şekli değişir.',
    process: 'Geçmiş yerleşimlerin görünürlüğünü değiştirerek zamanın ve belleğin aynı heykeli nasıl farklı gösterdiğini deneyebilirsin.'
  },
  {
    title: 'Perfect Balance',
    category: 'okul',
    type: 'Geri bildirim deneyi',
    cover: 'perfect-balance',
    githubFolder: 'NMED3203/perfect_balance',
    description: 'Platformu eğerek topu dengede tutmaya çalış.',
    process: 'Deney modları aynı denge görevini farklı geri bildirimlerle sunar. Topun hareketine ne zaman müdahale edeceğine sen karar verirsin.'
  },
  {
    title: 'The Inertial Valve',
    category: 'okul',
    type: 'Kontrol deneyi',
    cover: 'inertial-valve',
    githubFolder: 'NMED3203/inertial-valve',
    description: 'Düğmeyi basılı tutarak kabı doldur ve yeşil hedef çizgisinde durmaya çalış.',
    process: 'Dolumun zamanlaması, basit bir basma ve bırakma hareketini bir hassasiyet görevine dönüştürür.'
  }
];
