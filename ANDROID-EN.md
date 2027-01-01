# Install Orbita on your TV from an Android phone

[← Main guide](GUIDE.md) · [Italiano](ANDROID-IT.md)

Use **atvTools** to install both APKs on your TV from your phone without cables or commands. Only the TV needs debugging enabled.

## 1. Prepare your phone

1. Install [atvTools from Google Play](https://play.google.com/store/apps/details?id=dev.vodik7.atvtools) and connect your phone and TV to the same home Wi-Fi network.
2. Open the [official GitHub release](https://github.com/1Antonio1l/Orbita-Launcher/releases/latest). Under **Assets**, download **Orbita Accessibility** and **Orbita Launcher**. Alternatively, open [Downloader by AFTVnews](https://play.google.com/store/apps/details?id=com.esaba.downloader) on your phone and enter **6084015**.
3. Save both files on your phone. Dismiss any prompt to install them on your phone. You’ll install them on the TV.

## 2. Prepare your TV

1. Open **Settings → System → About**. Some TVs put **About** under **Device Preferences**.
2. Highlight **Android TV OS build** or **Build number** and press **OK 7 times** until a message confirms developer options are enabled.
3. Go back, open **Developer options**, turn on **USB debugging** and confirm.

## 3. Install both APKs on your TV

1. Open **atvTools** on your phone. Select your TV from the list. If several appear, check the IP address under **Settings → Network & Internet** on your TV.
2. When the TV asks **Allow USB debugging?**, approve your phone’s request using the remote.
3. Under **Apps** in atvTools, choose APK installation. Open **Downloads** or the folder used by Downloader and select **Orbita Accessibility**. Wait for confirmation.
4. Repeat step 3 for **Orbita Launcher**. Skip this step if the launcher is already installed and up to date.

## 4. Enable the service with your remote

Open **Orbita → Settings → Permissions → Orbita accessibility**. In the TV settings select **Orbita Accessibility**, turn on the switch, read the notice and confirm. Then [test your Home button](GUIDE.md#when-should-you-use-home-button-mapping).

**TV missing from the list?** Check the network and USB debugging. Some TVs do not allow connections from a phone through this setting. If so, follow the [ADB TV guide](GUIDE.md).
