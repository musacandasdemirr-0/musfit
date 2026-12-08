# MUSFİT geliştirme kuralları

- Android öncelikli kişisel sağlık ve fitness günlüğü. Kullanıcıya MUSFİT, teknik isimlerde musfit yaz. Arayüz Türkçe ve teknik isimler İngilizce olsun.
- Tasarımda koyu kalori alanı, dairesel gösterge, açık kartlar, mavi vurgu ve hızlı ekleme kullan. Tasarım kararları için docs/DESIGN_SYSTEM.md dosyasını oku.
- Expo Router dosyalarında ekran ve yönlendirme, src/features içinde saf iş mantığı, src/database içinde yerel erişim ve migration tut. TypeScript strict kullan.
- Mobil pakete gizli anahtar gömme. Kişisel veri, erişim anahtarı ve gerçek kullanıcı ölçümlerini kaynak koda, seed dosyalarına veya loglara yazma.
- Backend eklendiğinde her kullanıcı tablosunda RLS, en düşük yetki, oturumdan türetilen sahiplik ve iki kullanıcıyla CRUD izolasyonu testi zorunludur.
- Sağlık verisi eksikse takip modunu kullan. Açık onay olmadan hassas sağlık bilgisi toplama. Oruç, egzersiz ve kişisel hedef önerileri güvenlik değerlendirmesinden geçsin.
- SDK ile uyumlu paketleri Expo CLI ile kur, lockfile'ı commit et. Geliştirmede npm ci, npm start ve npm run android kullan.
- Değişikliğe göre npm run typecheck, npm run lint, npm test ve Android dışa aktarma çalıştır. Native özellikler için emülatör veya cihaz testi yap.
- Sahte servis, işlevsiz buton ve uydurma veri ekleme. İzinli veri kaynakları kullan. Ücretli servis, uzak push ve production dağıtımı için yetkiyi kontrol et.
- Tamamlanma ölçütü ekran, iş mantığı, kalıcılık, hata yönetimi ve ilgili testlerdir. Test veya build sonucunu yalnızca çalıştırdıysan yaz.
- Conventional Commits kullan. Her oturum sonunda PROJECT_STATUS.md ve TASKS.md dosyalarını güncelle.
