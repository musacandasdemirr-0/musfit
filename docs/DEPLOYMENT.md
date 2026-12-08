# Android dağıtımı

eas.json development, preview APK ve production AAB profillerini içerir. EAS hesabı ve projeyi bağlama yetkisi varsa aşağıdaki komutlar Preview APK işini başlatır. Ücret veya plan değişikliği gerektiriyorsa işlemden önce onay al.

```sh
npx eas-cli login
npx eas-cli init
npx eas-cli build --platform android --profile preview
adb install path/to/musfit.apk
```

İmzalama anahtarını Git'e koyma. Play sürümü için production profili, mağaza erişimi, imzalama, mağaza kontrol listesi ve cihaz testi gerekir. Henüz APK veya AAB üretilmedi.
