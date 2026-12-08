# Mimari

Expo Router ekran ve deep link yaşam döngüsünü yönetir. Ekranlar SQLite erişim modülünü çağırır. Porsiyon ve enerji hesapları platformdan bağımsız TypeScript fonksiyonlarıdır. SQLite hazırlığı şema sürümü ve transaction ile çalışır. Tercihler bir React Context üzerinden paylaşılır. İlk yerel dilimde global store veya sunucu cache'i gerekmez.

Bütün takvim anahtarları Europe/Istanbul yerel günü olarak saklanır. İstemci porsiyon ölçeğini tam hassasiyetle hesaplar ve yalnızca gösterim sırasında yuvarlar. UI, kullanıcının girdiği hedef yoksa tüketilen kcal değerini gösterir.

Supabase bağlantısı için auth ve repository sınırları ayrı tutulacak. Çevrimdışı senkronizasyon aşamasında değişmez kayıt kimliği, kullanıcı kapsamlı kuyruk, aynı işlemi güvenle tekrar gönderme ve silme kayıtları tasarlanacak. Misafir günlük verilerinin bir hesaba taşınması kullanıcı kararıyla yapılacak.
