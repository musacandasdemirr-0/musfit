# Sorun giderme

- npm bulunamıyorsa bağımsız Node.js 24 dağıtımını kur ve terminali yeniden aç.
- Android cihaz görünmüyorsa adb devices çıktısını incele. USB iznini cihazdan onayla veya emülatörü başlat.
- SDK yolu bulunmuyorsa Android Studio SDK Manager yolunu ANDROID_HOME ile tanımla.
- Kablosuz Metro erişimi yoksa fiziksel cihazla aynı yerel ağa bağlan veya USB üzerinden adb reverse tcp:8081 tcp:8081 dene.
- Günlük açılamıyorsa yeniden dene, ardından uygulamayı yeniden başlat. Uygulama verilerini temizlemek yerel kayıtları siler.
