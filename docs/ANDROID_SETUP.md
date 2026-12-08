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

## Android Studio hazırsa macOS terminalinden çalıştırma

```sh
export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
"$JAVA_HOME/bin/java" -version
emulator -list-avds
adb devices -l
```

Device Manager'da mevcut ARM64 sanal cihazı başlat. `adb devices -l` çıktısında cihazın durumu `device` olduktan sonra `npm run android` çalıştır. İlk derlemede Gradle, Android Build Tools ve NDK indirilebilir. Android Studio'nun **SDK Manager → SDK Tools** ekranında **Show Package Details** seçeneğiyle Build Tools 37.0.0 ve NDK 27.1.12297006 bileşenlerini de kontrol edebilirsin.

Bu geliştirme APK'sı çalışırken JavaScript'i Metro'dan alır. Aynı emülatörde tekrar açmak için proje dizininde `npm start -- --dev-client` ile Metro'yu başlat. Emülatörde MUSFİT’i aç veya Expo terminalinde `a` tuşuna bas. Metro bağlantısı gerektirmeyen Preview APK için [dağıtım rehberini](DEPLOYMENT.md) kullan.
