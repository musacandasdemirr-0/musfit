# Android kurulumu

1. Node.js 24 ve npm kur. Android Studio'da SDK Manager üzerinden Android SDK Platform 37, Platform Tools ve Emulator bileşenlerini kur.
2. Android Studio'nun gömülü JDK'sını veya uygun JDK 17 kurulumunu kullan. Android SDK yolunu kendi SDK Manager ekranından doğrula.
3. Device Manager'da Apple Silicon için ARM64 sistem imajıyla bir sanal cihaz oluştur. Fiziksel cihaz kullanıyorsan USB hata ayıklamayı etkinleştir.
4. Örnek macOS oturum ayarlarını kurulumuna göre düzenle.

```sh
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
adb devices
npm ci
npm run android
```

Android Studio'nun gömülü JDK'sını terminalde kullanmak gerekiyorsa `JAVA_HOME` değerini kurulu Android Studio'nun `Contents/jbr/Contents/Home` dizinine ayarla. Android build ve yükleme komutlarını proje kökünden çalıştır.
