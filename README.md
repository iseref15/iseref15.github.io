# Saha / Stüdyo — Şeref İşbilir

[Canlı portfolyo](https://iseref15.github.io/) · [Proje notu](PROJECT-NOTE.md) · [Tasarım süreci](process/README.md)

Basketbol videolarımı, vloglarımı ve tasarladığım etkileşimli okul işlerini bir araya getiren kişisel portfolyo.

## Etkileşim vaadi

Açılışta iki başlangıç arasından seçim yapılır. Site seçime göre bir çalışma önerir, galeriyi o karta taşır ve yön değiştirildiğinde önceki seçime bağlanan yeni bir yanıt verir. Menü, doğrudan bölüm bağlantıları ve kaydırma okları her zaman kullanılabilir.

- **Agency.** Ziyaretçinin tercihi galeride öne çıkan çalışmayı değiştirir.
- **Reciprocity.** `chooseIntroduction` önceki tercihi kullanarak tek adımlık bir yanıt veya iki çalışma alanı arasında bir geçiş önerir. Seçim yalnızca sayfa açıkken bellekte tutulur.

## Kütüphaneler ve krediler

- [Interaction Atlas · Story & Interface](https://mertseven.com/ima/map.html#splide). [Splide](https://splidejs.com/) klavye ile kullanılabilen galeri ve seçilen karta geçiş için kullanıldı. [Swiper](https://swiperjs.com/) değerlendirildi. Basit galeriye gereken davranışları Splide’ın tek dosya halinde karşılaması tercih sebebiydi.
- [Interaction Atlas · Motion & Time](https://mertseven.com/ima/map.html). [GSAP](https://gsap.com/) açılış, menü ve kaydırırken görünen bölüm başlıklarının geçişlerinde kullanıldı. Her iki kütüphanenin dağıtımı sitede yerel dosya olarak bulunur.
- Mini basketbol etkileşimi portfolyo için CSS ve JavaScript ile geliştirildi. Şut düğmesine basılı tutulduğunda güç göstergesi ileri geri hareket eder. İşaretli aralıkta bırakılan şutlar potaya girer. İsabet ettikçe sonraki şut için hedef aralığı daralır. 10 isabet sonunda iş birliği için %10 indirim kodu açılır.
- Instrument Serif ve DM Sans, Google Fonts üzerinden yüklenir. [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) · [DM Sans](https://fonts.google.com/specimen/DM+Sans)
- Gezinme referansı [Navbar Gallery · Giga AI](https://www.navbar.gallery/navbar/giga-ai). Açılış fotoğrafı portfolyo için ImageGen ile üretildi. Proje kapakları ilgili uygulamalardan, video kapakları Şeref İşbilir’in özgün paylaşımlarından alındı. Video oynatıcıları Instagram, TikTok ve YouTube’a aittir.

## NMED 3203 projeleri

| Çalışma | Canlı adres |
| --- | --- |
| Dodge the Blocks · Ödev 1 | [/dodge-the-blocks/](https://iseref15.github.io/dodge-the-blocks/) |
| Kıyı Frekansı | [/kiyi-frekansi/](https://iseref15.github.io/kiyi-frekansi/) |
| Give & Grow | [/give-and-grow/](https://iseref15.github.io/give-and-grow/) |
| Melting Point | [/melting-point/](https://iseref15.github.io/melting-point/) |
| Perfect Balance | [/perfect-balance/](https://iseref15.github.io/perfect-balance/) |
| The Inertial Valve | [/inertial-valve/](https://iseref15.github.io/inertial-valve/) |

[Inner Space](https://www.figma.com/proto/9zRfdgGY6vAuTcKY77rQ5p/Inner-Space?node-id=0-1) NMED 2201 kapsamında hazırlanan bir Figma prototipidir.

## Canlı değişiklik

`assets/app.js` dosyasındaki `introductionRoutes` önerilen çalışmaları ve yanıtları, `chooseIntroduction` seçim kuralını belirler. `heroEntrance` açılış animasyonu sürelerini içerir. Yerel kontrol için depo kökünde `python3 -m http.server 8000` çalıştırılabilir.

## Yapay zekâ kullanımı

Codex, yerleşim seçeneklerini uygulamak, kodu düzenlemek ve tarayıcı kontrolleri yapmak için kullanıldı. Açılış görseli ImageGen ile üretildi. İlk açılış taslağındaki ek keşif cümlesini fazla açıklayıcı bulup kaldırdım. Seçim düğmeleri ve verdikleri yanıt, etkileşimi doğrudan gösteriyor.
