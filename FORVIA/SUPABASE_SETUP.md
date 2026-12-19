# Supabase sohbet kurulumu

## Üyelik

Kayıt ve giriş alanı aynı Supabase proje URL'si ve `anon`/publishable key ile Supabase Auth'u kullanır. Supabase Dashboard'da Authentication → Providers → Email bölümünde e-posta sağlayıcısını etkinleştir. E-posta doğrulaması açıksa yeni üyelerin kayıt sonrası gelen doğrulama bağlantısına tıklaması gerekir. Siteyi yayınladığın adresi Authentication → URL Configuration bölümündeki izinli yönlendirme adreslerine ekle.

Sohbetin farklı ziyaretçiler arasında gerçek zamanlı çalışması için bir Supabase projesi gerekir.

1. Supabase'de bir proje oluştur.
2. SQL Editor'de `supabase-chat-setup.sql` dosyasının tamamını çalıştır.
3. Project Settings → API bölümünden Project URL ve `anon`/publishable key değerini al.
4. Bu değerleri `supabase-config.js` içindeki `url` ve `anonKey` alanlarına ekle.
5. Siteyi HTTPS destekleyen bir web sunucusunda yayınla ve sohbeti farklı tarayıcı/cihazlardan dene.

`anon`/publishable key tarayıcıda kullanılmak üzere tasarlanmıştır; `service_role` key'i bu dosyaya veya istemci koduna hiçbir zaman koyma. Mesajlar herkese açıktır. SQL, anonim ziyaretçilere yalnızca geçerli mesaj ekleme ve mesajları okuma izni verir; düzenleme/silme izni vermez.
