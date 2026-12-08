# Atd Center Front-end

Atd Center Frontend tasarımının backend teslimi için hazırlanmış, çok sayfalı statik frontend kaynağıdır.

## Çalıştırma

```bash
pnpm install
pnpm dev
```

Üretim çıktısı için:

```bash
pnpm build
```

Derlenmiş dosyalar `dist/` altında oluşur. Kaynak HTML sayfaları `src/pages`, ortak kabuk `src/partials`, stil giriş noktası `src/style.scss`, site etkileşimleri ise `src/main.js` ve `src/script` içindedir.

## Tasarım notları
- build.js: partial include’larını dist içine derler.
- esbuild.js: JS bundle/minify işlemi.
- minify-css.js, clean-css.js: CSS optimizasyonu.
- image.js: görsel build aracı.
- Runtime JS: yalnızca menü, slider, accordion, scroll ve diğer etkileşimler.
- thank-you.js: senin referans projendeki özel başarı/hata bildirimi olarak bırakıldı.
pnpm build sonrası dist çıktısı doğrulandı.
 

## Backend entegrasyonu

- Her sayfadaki JSON-LD, canonical ve meta açıklamalar var.
- İletişim bağlantıları şu an tasarımda verilen telefon, e-posta ve WhatsApp bilgilerini kullanır.
- Form alanları backend endpoint’i bağlanmadan `action` içermez; entegrasyonda doğrulama, CSRF ve başarılı gönderim akışı eklenmelidir.# eliz-atdcenter-frontend
