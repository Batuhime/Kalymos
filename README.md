<div align="center">

# Kalymos

**Oyuna girmeden önce Windows'u hazırlar, oyundan çıkınca ayarlarını geri alır.**

<a href="https://github.com/Batuhime/Kalymos/releases/latest/download/Kalymos.exe"><img src="gorseller/indir.png" width="206" alt="Kalymos'u indir"></a>

Windows 10 ve 11 (64 bit) · Kurulum zorunlu değil · [Tüm sürümler](https://github.com/Batuhime/Kalymos/releases)

<img src="gorseller/kalymos.webp" width="900" alt="Kalymos oyun modunu açıyor, ardından ayarları geri alıyor">

</div>

## Nasıl kullanılır?

1. `Kalymos.exe` dosyasını indirip aç ve yönetici iznini onayla.
2. Bir mod seç, kapanmasını istediğin uygulamaları işaretle.
3. Oyununu seçip **Optimize et ve oyna**'ya bas.

Kalymos, mod ve uygulama seçimini her oyun için ayrı hatırlar. Oyunu kapattığında değişen ayarlar kendiliğinden eski haline döner. Oyun seçmeden başlattıysan **Bitir ve geri al**'a basman yeterli.

Steam ve Epic oyunları, Lunar Client ve Riot Client listeye kendiliğinden gelir. Diğerlerini **Oyun ekle** ile eklersin.

Kalymos'u Başlat menüsünde görmek istersen uygulamadaki **Sisteme kur**'a bas.

## Modlar

| Ne yapar? | Dengeli | Performans | Maksimum |
|:--|:-:|:-:|:-:|
| Yüksek performans güç planına geçer | ✓ | ✓ | ✓ |
| Xbox arka plan kaydını kapatır | ✓ | ✓ | ✓ |
| Bilinen arka plan uygulamalarının önceliğini düşürür | ✓ | ✓ | ✓ |
| Windows animasyonlarını ve saydamlığı kapatır | | ✓ | ✓ |
| Seçtiğin uygulamaları kapatır | | ✓ | ✓ |
| Arama, SysMain ve telemetri hizmetlerini durdurur | | ✓ | ✓ |
| Yazdırma, harita ve hata raporlama hizmetlerini durdurur | | | ✓ |
| RAM boşaltır (açık bir oyun varsa atlar) | | | ✓ |

## FPS'ini ne sınırlıyor?

Oyundan sonra Kalymos, FPS'i ekran kartının mı, işlemcinin mi yoksa ısınmanın mı sınırladığını söyler ve ne yapabileceğini yazar. Bu rapor NVIDIA ekran kartlarında çalışır.

<img src="gorseller/rapor.png" alt="Oyun sonu raporu: FPS'i ekran kartı sınırlıyor">

## Uygulamalar

14 kategoride 175 uygulamadan istediklerini işaretle, tek tuşla kur. Yeni kurulan bir bilgisayar için temel uygulamaları **Sıfır bilgisayar paketi** ile tek seferde seçersin. Batuhime'ın önerdiği tarayıcı ve eklentiler de burada.

Uygulamalar Microsoft'un winget aracıyla, üreticilerinin kendi adreslerinden indirilir. Kurduğunda lisans sözleşmelerini kabul etmiş olursun.

<img src="gorseller/uygulamalar.png" alt="Uygulamalar sayfası">

## Araçlar

<img src="gorseller/araclar.png" alt="Araçlar sayfası">

| Araç | Ne yapar? |
|:--|:--|
| **FPS göstergesi ve testi** | Oyunda FPS'i, en düşük %1'i ve sıcaklığı köşede gösterir. İki ölçüm yapıp Oyun Modu'nun sende ne değiştirdiğini karşılaştırır. |
| **Yedek al** | Klasörlerini USB'ye ya da başka diske kopyalar. Sonraki yedekte yalnızca değişenler gider. |
| **Klasör düzenle** | Masaüstünü ya da seçtiğin klasörü dosya türüne göre toplar. Son düzenleme geri alınabilir. |
| **Uygulama listesi** | Formattan önce uygulamalarını listeler, sonra seçtiklerini winget ile geri kurar. |
| **Disk ve Windows onarma** | Disk hatalarını tarar, bozulan Windows dosyalarını onarır. |
| **İnternet testi** | İndirme ve yükleme hızını, ping'i, paket kaybını ve DNS süresini ölçer. |
| **Büyük dosyalar** | Diski neyin doldurduğunu klasör ağacı ve renkli haritayla gösterir. Hiçbir şeyi silmez. |
| **Sıkıştır ve aç** | 7z ve ZIP oluşturur, RAR, ZIP ve 7z açar. 7z arşivine parola koyabilirsin. |
| **Sürücüler** | Sürücüleri listeler, yedekler ve geri yükler. Ekran kartı sürücüsünü temizleme özelliği **deneyseldir**. |
| **Son işlemler** | Son açılan uygulamaları ve Kalymos'un yaptıklarını gösterir. |
| **Pano geçmişi** | Açarsan kopyaladığın son 100 metni tutar. Diske yazmaz, Kalymos kapanınca silinir. |

> **Dikkat:** FPS göstergesi oyuna müdahale etmez, ayrı bir penceredir. Yine de VALORANT ve FACEIT'te kapalı tut.

### Büyük dosyalar

Her kutu bir dosya. Kutu ne kadar büyükse dosya o kadar yer kaplar.

<img src="gorseller/buyuk-dosyalar.png" alt="Klasör ağacı ve renkli disk haritası">

### İnternet hız testi

<img src="gorseller/hiz-testi.png" alt="Canlı göstergeli hız testi">

> **Gizlilik:** Hız testi M-Lab sunucularını kullanır. M-Lab, **IP adresini, tarihi ve sonucu herkese açık ve süresiz yayınlar**. Sen onay kutusunu işaretlemeden test başlamaz. 100 Mbps hatta 250 MB'a kadar veri harcayabilir.

## Bakım

### Temizlik

Geçici dosyaları, çökme kayıtlarını ve tarayıcı önbelleğini temizler. Silmeden önce sorar. Arka plan hizmetlerini ve Windows ile açılan uygulamaları da buradan yönetirsin.

<img src="gorseller/temizlik.png" alt="Gereksiz dosyalar listesi">

### İnce ayar

Animasyonlar, Başlat menüsü önerileri ve reklam kimliği gibi 8 Windows ayarı. Hepsini tek tek geri alabilirsin.

<img src="gorseller/ince-ayar.png" alt="Windows ince ayarları">

### Sağlık

Disklerin ve pilin durumunu donanımın kendi kayıtlarından okur, RAM, anakart ve BIOS bilgilerini gösterir. Yedek almanı gerektiren bir sorun görürse söyler. İstersen canlı sıcaklığı açabilirsin. İşlemci değeri yaklaşıktır ve bazı bilgisayarlarda görünmez.

<img src="gorseller/saglik.png" alt="Sıcaklık, pil ve disk sağlığı">

## İnternet erişimi

Erişim engellerini aşmak için [GoodbyeDPI](https://github.com/ValdikSS/GoodbyeDPI)'yi resmi sayfasından indirip çalıştırır. Tüm sitelerde ya da yalnızca seçtiklerinde çalışır, istersen Windows ile birlikte açılır.

FPS'e etkisi yoktur. Bazı antivirüsler uyarı verebilir. VALORANT ya da FACEIT oynuyorsan kapalı tut.

<img src="gorseller/erisim.png" alt="İnternet erişimi sayfası">

## Android

Telefon için hafif sürüm: temizlik, şifreli DNS ve Discord erişimi. Android 8 ve üstünde çalışır, 230 KB.

**[Kalymos.apk dosyasını indir](https://github.com/Batuhime/Kalymos/raw/main/android/Kalymos.apk)**

- **Temizlik:** Uygulama önbelleklerini, eski geçici dosyaları ve inen APK'ları temizler, büyük dosyaları listeler. Dosyaları silmeden önce sorar.
- **DNS:** Cloudflare, Google, Quad9, AdGuard ya da Yandex. Sorgular şifreli gider.
- **Telefon:** RAM, depolama, pil sıcaklığı ve pil durumunu gösterir.
- **Discord:** Ağın Discord uygulamasını engelliyorsa bağlantıyı bölerek açmayı dener. Verin başka bir sunucuya gitmez. Her sağlayıcıda çalışmayabilir.

Kurarken Android "bilinmeyen kaynak" izni ister, çünkü uygulama Play Store'da değil. DNS'i Android VPN olarak gösterir ve başka bir VPN ile aynı anda çalışmaz. Yeni sürüm çıkınca uygulamada **Güncelle** düğmesi görünür.

<img src="gorseller/android.png" width="270" alt="Kalymos Android DNS sayfası">

## Sık sorulanlar

**FPS'im ne kadar artar?**<br>
Bilgisayarına ve oyuna bağlı, bu yüzden sayı vermiyoruz. **FPS göstergesi ve testi** ile kendi bilgisayarında önce ve sonra ölçebilirsin. Arka plan işlemciyi yoruyorsa fark görebilirsin. Sınır ekran kartındaysa oyunun grafik ayarları daha çok işe yarar.

**Windows neden "Bilinmeyen yayımcı" diyor?**<br>
Kalymos'un ücretli bir kod imzalama sertifikası yok. Dosyayı bu sayfadan indirdiysen **Ek bilgi**, ardından **Yine de çalıştır** ile açabilirsin.

**Neden yönetici izni istiyor?**<br>
Windows hizmetlerini durdurmak ve bazı sistem ayarlarını değiştirmek için.

**Kapattığı uygulamalar geri açılır mı?**<br>
Hayır, ayarlar ve durdurulan hizmetler geri gelir ama kapanan uygulamaları sen açarsın. Başlamadan önce işini kaydet.

**Oyun sırasında bilgisayar kapanırsa ne olur?**<br>
Değişiklikler önceden kaydedilir. Kalymos'u bir daha açtığında ayarların geri alınır.

**Nasıl güncellenir?**<br>
Yeni sürüm çıkınca uygulamada **Güncelle** düğmesi görünür. İndirilen dosya kurulmadan önce doğrulanır.

---

<div align="center">

Batuhime tarafından yapıldı · [Sorun bildir](https://github.com/Batuhime/Kalymos/issues) · [Kullanılan bileşenlerin lisansları](LISANSLAR.txt)

Ekran görüntüleri örnek verilerle hazırlandı.

</div>
