# Veritabanı şeması

SQLite v1, src/database/journal.ts içinde atomik şema geçişiyle oluşturulur.

- meals, yerel gün ve isimle birlikte gram, kcal, protein, karbonhidrat ve yağ anlık değerleri.
- activity, yerel gün, water veya weight türü ve ml veya kg cinsinden değer.
- preferences, tek satırda isteğe bağlı kcal hedefi ve tema.

Sunucu şema planında auth.users kimliğiyle ilişkili profiles, meal_entries, measurements, program_instances ve user_preferences bulunur. Sahiplik auth.uid() ile sınırlandırılır. Tarif ve besin kataloglarının okunabilirliği ile kullanıcı kayıtlarının erişim politikaları ayrı tanımlanır. Sunucu şeması henüz dağıtılmadı.
