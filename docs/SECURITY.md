# Güvenlik

SQL sorgularında kullanıcı girdileri parametre olarak bağlanır. Android otomatik yedekleme kapalıdır. Yerel SQLite dosyası uygulamanın cihaz alanındadır ve SQLite düzeyinde ayrıca şifrelenmez. Ağ üzerinden sağlık verisi aktarımı ve analitik bu sürümde yoktur.

Yayımlama öncesi açık rıza, veri saklama süresi, dışa aktarma, hesap ve yerel dosya silme, Google Play sağlık bildirimi, Data Safety formu ve KVKK değerlendirilmelidir. Sunucu devreye girmeden önce RLS ve private Storage politikaları iki bağımsız kullanıcıyla doğrulanmalıdır. Erişim ve hata logları sağlık verilerini içermemelidir.
