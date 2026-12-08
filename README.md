# MUSFİT

Kendin için daha iyisi. Android öncelikli Türkçe beslenme ve ölçüm günlüğü.

İlk sürümde etiket üzerinden öğün girilebilir, porsiyonun enerjisi ve makroları hesaplanır, su ve kilo kaydedilir. “Bugün” ekranından son yedi gün incelenebilir. İsteğe bağlı kalori hedefi ve tema tercihi kayıtlarla birlikte cihazda saklanır.

## Hızlı başlangıç

Node.js 24 ve npm kur. Terminalde bu dizine geç.

```sh
npm ci
npm start
```

Android Studio kurulumundan sonra bir emülatör başlat veya USB hata ayıklama açık Android cihazı bağla. Başka bir terminalde aşağıdaki komutu çalıştır.

```sh
npm run android
```

Yerel günlük için API anahtarı veya hesap gerekmez. Uygulamayı kaldırmadan önce kayıtları korumak istiyorsan bu sürümde dışa aktarma özelliğinin henüz bulunmadığını dikkate al.

```sh
npm run typecheck
npm run lint
npm test
npx expo export --platform android
```

- [Android kurulumu](docs/ANDROID_SETUP.md)
- [Sürüm durumu](PROJECT_STATUS.md)
- [Ürün gereksinimleri](docs/PRODUCT_REQUIREMENTS.md)
- [Mimari](docs/ARCHITECTURE.md)
