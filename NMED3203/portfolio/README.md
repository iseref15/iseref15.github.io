# Saha / Stüdyo — Şeref İşbilir

[Canlı portföy](https://iseref15.github.io/NMED3203/portfolio/) · [Proje notu](PROJECT-NOTE.md) · [Tasarım süreci](process/README.md)

Basketbol videolarımı, vloglarımı ve tasarladığım etkileşimli okul işlerini bir araya getiren kişisel portföy.

## Etkileşim vaadi

Açılışta iki başlangıç arasından seçim yapılır. Site seçime göre bir çalışma önerir, galeriyi o karta taşır ve yön değiştirildiğinde önceki seçime bağlanan yeni bir yanıt verir. Menü, doğrudan bölüm bağlantıları ve kaydırma okları her zaman kullanılabilir.

- **Agency.** Ziyaretçinin tercihi galeride öne çıkan çalışmayı değiştirir.
- **Reciprocity.** `chooseIntroduction` önceki tercihi kullanarak tek adımlık bir yanıt veya iki çalışma alanı arasında bir geçiş önerir. Seçim yalnızca sayfa açıkken bellekte tutulur.

## Kütüphaneler ve krediler

- [Interaction Atlas · Story & Interface](https://mertseven.com/ima/map.html#splide). [Splide](https://splidejs.com/) klavye ile kullanılabilen galeri ve seçilen karta geçiş için kullanıldı. [Swiper](https://swiperjs.com/) değerlendirildi. Basit galeriye gereken davranışları Splide’ın tek dosya halinde karşılaması tercih sebebiydi.
- [Interaction Atlas · Motion & Time](https://mertseven.com/ima/map.html). [GSAP](https://gsap.com/) açılış ve menü animasyonlarında kullanıldı. Her iki kütüphanenin dağıtımı sitede yerel dosya olarak bulunur.
- Instrument Serif ve DM Sans, Google Fonts üzerinden yüklenir. [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) · [DM Sans](https://fonts.google.com/specimen/DM+Sans)
- Gezinme referansı [Navbar Gallery · Giga AI](https://www.navbar.gallery/navbar/giga-ai). Açılış fotoğrafı portföy için ImageGen ile üretildi. Proje kapakları ilgili uygulamalardan, video kapakları Şeref İşbilir’in özgün paylaşımlarından alındı. Video oynatıcıları Instagram, TikTok ve YouTube’a aittir.

## NMED 3203 projeleri

| Çalışma | Canlı adres |
| --- | --- |
| Dodge the Blocks · Ödev 1 | [/NMED3203/dodge-the-blocks-revize/](https://iseref15.github.io/NMED3203/dodge-the-blocks-revize/) |
| Kıyı Frekansı | [/NMED3203/kiyi-frekansi-3d/](https://iseref15.github.io/NMED3203/kiyi-frekansi-3d/) |
| Give & Grow | [/NMED3203/give-and-grow/](https://iseref15.github.io/NMED3203/give-and-grow/) |
| Melting Point | [/NMED3203/melting_point_freeform/](https://iseref15.github.io/NMED3203/melting_point_freeform/) |
| Perfect Balance | [/NMED3203/perfect_balance/](https://iseref15.github.io/NMED3203/perfect_balance/) |
| The Inertial Valve | [/NMED3203/inertial-valve/](https://iseref15.github.io/NMED3203/inertial-valve/) |

[Inner Space](https://www.figma.com/proto/9zRfdgGY6vAuTcKY77rQ5p/Inner-Space?node-id=0-1) NMED 2201 kapsamında hazırlanan bir Figma prototipidir.

## Canlı değişiklik

`app.js` dosyasındaki `introductionRoutes` önerilen çalışmaları ve yanıtları, `chooseIntroduction` seçim kuralını belirler. `heroEntrance` açılış animasyonu sürelerini içerir. Yerel kontrol için depo kökünde `python3 -m http.server 8000` çalıştırıp `/NMED3203/portfolio/` açılabilir.

## Yapay zekâ kullanımı

Codex, yerleşim seçeneklerini uygulamak, kodu düzenlemek ve tarayıcı kontrolleri yapmak için kullanıldı. Açılış görseli ImageGen ile üretildi. İlk açılış taslağındaki ek keşif cümlesini fazla açıklayıcı bulup kaldırdım. Seçim düğmeleri ve verdikleri yanıt, etkileşimi doğrudan gösteriyor.
