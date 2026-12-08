# Test

```sh
npm run typecheck
npm run lint
npm test
npx expo install --check
npx expo export --platform android
```

Birim testleri porsiyon ve toplam aritmetiği, hedef boş/dolu/aşılmış durumları ve İstanbul gün sınırını doğrular. Node SQLite entegrasyon testi şema geçişini, gün izolasyonunu ve sorgu parametrelerini doğrular. Android üzerinde şu akışları ayrıca doğrula.

- Temiz açılış ve boş günlük. Etiketten kaydet, dashboard değerlerini kontrol et. Süreci kapatıp açarak kalıcılığı doğrula.
- Su ve kilo ekle. Hızlı ekleme modalını ve fiziksel geri tuşunu kullan.
- Uçak modunda kayıt gir. Geçmiş gün girişini, tema değişikliğini ve hedef temizlemeyi dene.
- 320, 360, 390, 430 ve 600 dp ekranlarda portre, büyük yazı, TalkBack, tema ve açık klavye davranışını incele.
