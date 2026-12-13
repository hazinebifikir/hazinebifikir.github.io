# Hazine · hazine.bifikir — Yayın rehberi (GitHub Pages + Firebase)

Bu klasör yayına hazır statik sitedir.
- Tanıtım sayfası: `index.html`
- Deneyim uygulaması: `index.html#deneyim`
- Metinler: `aydinlatma.html`, `cerez.html` (iletişim: humeyra.sezgiin@gmail.com)

Veriler yalnızca ziyaretçinin çerez tercihine göre Firebase Cloud Firestore'a yazılır, anonim kullanılır ve her kayıt **ilk ziyaretten 30 gün sonra** otomatik silinir (`expireAt` alanı + TTL politikası).

---

## A. Firebase (≈15 dk)

1. https://console.firebase.google.com → **Proje ekle** → ad: `hazine-bifikir` → Google Analytics: **kapalı** → Oluştur.
2. Sol menü **Build › Authentication** → **Başlayın** → **Sign-in method** → **Anonymous** → Etkinleştir → Kaydet.
3. **Build › Firestore Database** → **Veritabanı oluştur** → konum: **eur3 (Europe)** ya da **europe-west3 (Frankfurt)** → **Production mode** → Oluştur.
4. Firestore › **Kurallar (Rules)** sekmesi → içeriği silip bu klasördeki `firestore.rules` dosyasının tamamını yapıştırın → **Yayınla**.
5. Firestore › **TTL (Time-to-live)** sekmesi → **Politika oluştur**, altı kez tekrarlayın:
   | Koleksiyon grubu | Zaman damgası alanı |
   |---|---|
   | `events` | `expireAt` |
   | `snapshots` | `expireAt` |
   | `consents` | `expireAt` |
   | `leads` | `expireAt` |
   | `feedback` | `expireAt` |
   | `restore` | `expireAt` |
   TTL silmesi süre dolduktan sonra genelde 24 saat içinde yapılır. Konsol bu sekmeyi göstermezse ya da faturalandırma isterse, ilk kayıttan 30 gün sonra koleksiyonları Firestore › Veriler ekranından elle silin.
6. **Proje ayarları (⚙) › Genel › Uygulamalarınız › Web (</>)** → takma ad `hazine-web` → *Firebase Hosting* kutusunu **işaretlemeyin** → Kaydet.
7. Çıkan `firebaseConfig` bloğundaki değerleri `firebase-config.js` dosyasına yazın (Not Defteri / TextEdit ile açın):
   ```js
   window.HAZINE_FIREBASE = {
     apiKey: "…",
     authDomain: "hazine-bifikir.firebaseapp.com",
     projectId: "hazine-bifikir",
     appId: "…"
   };
   ```
   Bu değerler gizli değildir; veritabanını `firestore.rules` korur.

## B. GitHub Pages (≈10 dk)

8. https://github.com/new → Repository name: `hazine` → **Public** → **Create repository**.
9. Açılan sayfada **uploading an existing file** bağlantısı → zip'ten çıkardığınız klasörün **içindekileri** (klasörün kendisini değil) sürükleyin:
   `index.html`, `aydinlatma.html`, `cerez.html`, `firebase-config.js`, `firestore.rules`, `README.md`, `tools/`
   (`.nojekyll` ve `.gitignore` gizli dosyalardır; yüklemeseniz de site çalışır.) → **Commit changes**.
10. Depo › **Settings › Pages** → *Source*: **Deploy from a branch** → *Branch*: **main** / **(root)** → **Save**.
11. 1–2 dakika sonra aynı sayfanın üstünde adres görünür: `https://<kullanıcı-adınız>.github.io/hazine/`

## C. Bağlantıyı güvene alma (≈5 dk)

12. Firebase › **Authentication › Settings › Authorized domains** → **Add domain** → `<kullanıcı-adınız>.github.io`.
13. (Önerilir) https://console.cloud.google.com → projeyi seçin → **APIs & Services › Credentials** → *Browser key (auto created by Firebase)* → **Application restrictions: Websites** → `https://<kullanıcı-adınız>.github.io/*` ekleyin → Kaydet.

## D. Test (≈5 dk)

14. Siteyi **gizli pencerede** açın → altta çerez bandı görünmeli.
15. **Yalnızca zorunlu** → Firestore › Veriler'de yalnızca `consents` koleksiyonunda 1 kayıt oluşmalı (analytics: false).
16. Gizli pencereyi kapatıp yeniden açın → **Tümünü kabul et** → "Deneyime katıl" → kurulumu bitirin → birkaç saniye sonra `events` ve `snapshots` dolmalı. Her kayıtta `expireAt` alanı ~30 gün sonrasını göstermeli.
17. Uygulamada **Ayarlar** → e-posta + onay kutusu → Kaydet → `leads`; puan + yazı → Gönder → `feedback`.
18. `aydinlatma.html` ve `cerez.html` bağlantılarının açıldığını kontrol edin.
   Bir şey yazılmıyorsa: tarayıcıda F12 › Console'daki "Firebase kullanılamadı" ya da "Kayıt gönderilemedi" mesajına bakın (genelde 2., 4. veya 12. adım eksiktir).

## E. Yayın

19. Instagram biyografisindeki bağlantı: `https://<kullanıcı-adınız>.github.io/hazine/#deneyim`
    (Tanıtım sayfasından gelmesini istediğiniz gönderilerde `#deneyim` olmadan verin.)
20. Değişiklik yapmak için GitHub'da dosyayı açıp ✎ ile düzenleyin ya da yeniden yükleyin; site 1–2 dakikada güncellenir.

## F. Verileri okuma ve 1 ay kuralı

- Hızlı bakış: Firebase › Firestore › Veriler.
- CSV almak için (kendi bilgisayarınızda): `npm i firebase-admin` → Proje ayarları › **Hizmet hesapları** › *Yeni özel anahtar oluştur* → dosyayı `serviceAccount.json` adıyla bu klasöre koyun → `node tools/export.mjs`. **serviceAccount.json'u asla GitHub'a yüklemeyin.**
- Metinlerde verilerin anonim kullanılacağını ve 1 ay içinde silineceğini söylüyoruz. Bu yüzden dışa aktardığınız CSV'leri de 1 ay dolunca silin; raporlarda yalnızca toplu sonuçları (yüzdeler, ortalamalar) kullanın, `leads` e-postalarını analizlere koymayın.

## Koleksiyonlar
| Koleksiyon | Ne zaman yazılır | İçerik |
|---|---|---|
| `consents` | Her çerez tercihinde | analytics (true/false), sayfa, zaman |
| `events` | Yalnızca istatistik izni varsa | ekran gezintisi, tıklamalar, quiz cevapları, "Bağla" niyeti |
| `snapshots` | Yalnızca istatistik izni varsa, kullanıcı başına tek kayıt | bankalar, maaş bankası, gelir, kategoriler/limitler, hayaller, Finans 101 ilerlemesi |
| `leads` | Kullanıcı e-posta yazıp açık rıza verince | e-posta |
| `feedback` | Kullanıcı gönderince | puan, geri bildirim yazısı |

Ücretsiz Spark planında Firestore günlük 20.000 yazma içerir; deneyim araştırması için genelde yeterlidir.
