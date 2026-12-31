# Orbita Launcher

[![Download Orbita 3.6.4 APK](https://img.shields.io/badge/Download_APK-3.6.4_%C2%B7_1.27_MiB-77e5ce?style=for-the-badge)](https://github.com/1Antonio1l/Orbita-Launcher/releases/latest)

[![Release asset downloads](https://badgen.net/github/assets-dl/1Antonio1l/Orbita-Launcher/total?label=Release%20asset%20downloads&color=76e5ce&style=flat)](https://github.com/1Antonio1l/Orbita-Launcher/releases)

**[Download the signed APK](https://github.com/1Antonio1l/Orbita-Launcher/releases/latest)** · [Watch the trailer](https://github.com/1Antonio1l/Orbita-Launcher/releases/download/v3.6.0/Orbita-Trailer.mp4) · [Discussions](https://github.com/1Antonio1l/Orbita-Launcher/discussions)

![Orbita for Android TV and Google TV — Lightweight by design. Powerful by nature.](Orbita.png)

Orbita brings your favorite apps, unfinished shows and music controls together on one Home screen for Android TV and Google TV.

[Why Orbita?](#why-orbita) · [Installation](#install-on-your-tv) · [Troubleshooting](#troubleshooting) · [Languages](#languages) · [Updates](#updates-and-support)

## Why Orbita?

**A 1.27 MiB download (1.33 MB), virtually the same size as version 3.6.3. A Home screen built around your remote.**

- **One press from favorites to all apps.** Pin the apps you use every day. Press Down from your favorites to reach everything else.
- **Built-in update checks.** Orbita can check for stable updates automatically while it is active and display an update indicator on Home. Download and installation are always your choice.
- **Keep the music playing.** Expand Dynamic Island to pause or skip a track while you browse. Return to an unfinished show from Continue watching. Both features work with compatible apps.
- **Three distinct looks, one familiar layout.** Switch from Aurora’s mint highlights to Cinema’s warm gold or Glass’s clear edges and translucent panels. Your controls stay where you know them.
- **Ready in your language.** Orbita follows your TV’s language across 22 supported languages. You can try it before changing your default Home.

## Choose a theme

![Aurora, Cinema and Glass theme previews](themes.png)

Open **Settings → Appearance → Theme**. Preview the options with the remote and press **OK** to apply one.

| Theme | What changes | Try it if you prefer |
| --- | --- | --- |
| Aurora | Rounded navy panels and a mint highlight | A colorful Home with a clear focus indicator |
| Cinema | Dark panels, tighter corners and warm gold highlights | A subdued interface in a dim room |
| Glass | Clear light edges, translucent panels and sharp original app artwork | Seeing the wallpaper through menus |

## Make it yours

- **Aurora, Cinema and Glass** — Choose a theme, set a wallpaper and adjust motion. Glass preserves original app artwork, with a transparent shell that stays visible while navigating. Artwork resolution adapts to the TV interface and available resources.
- **42 gallery wallpapers and rotation** — Preview six photos in each of seven collections. Rotate a collection or the entire gallery. Choosing a single photo makes it static. Full-size photos follow the display resolution up to 1080p; miniature previews are optimized separately.
- **Favorites** — Pick your apps, replace favorites with an animated Home transition, and press Down to open All Apps.
- **Continue watching** — Resume content from apps that share playback information with Android TV. Remove all is offered only when more than one item is available.
- **Dynamic Island** — Control compatible music sessions from Home. Optionally show a brief track-change banner in compatible apps. The compact Home-style pill slides down from the top and up again, with animated music bars and available embedded or local/cache cover art. A disc is shown if artwork is unavailable. In the expanded Home panel, Orbita avoids a premature placeholder while compatible artwork is arriving. Improved handling of incomplete or delayed track metadata; ambiguous sessions and reported video remain excluded. Selecting Other apps opens the required Android permission screen directly when access is missing; declining keeps your existing mode. Apps that do not report video playback accurately may still show the banner over video.
- **Weather** — See local conditions and the forecast. Data from [Open-Meteo](https://open-meteo.com/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **22 languages** — Orbita follows the TV language and falls back to English.

The trailer and theme previews are promotional recreations. Available features and system menus vary by device, firmware and app.

## Install on your TV

[**Download Orbita-3.6.4.apk**](https://github.com/1Antonio1l/Orbita-Launcher/releases/latest) on your phone or computer. Choose the APK, not the ZIP or TAR archives.

### Option 1 — Send the APK from your phone (recommended)

1. Connect your phone and TV to the same Wi-Fi network.
2. Install the file transfer app on both your TV and your phone using the links below.
   - **Android TV, Google TV and Android phones** — [Send files to TV - File share on Google Play](https://play.google.com/store/apps/details?id=com.wisdomlogix.send.files.tv.fileshare)
   - **iPhone and iPad** — [Send files to Android TV on the App Store](https://apps.apple.com/app/id6723898949)
3. Open the app on your TV and choose **Receive** if prompted.
4. Open the app on your phone, select **Orbita-3.6.4.apk** from **Downloads**, then choose your TV. On iPhone, look in **Files → Downloads**.

The transfer app is optional. If the app is unavailable or you can’t select the APK, use USB instead.

### Option 2 — Transfer by USB (alternative)

Copy **Orbita-3.6.4.apk** from your computer to a USB drive, then plug the drive into your TV.

### Finish installation on your TV

1. Open a file manager and find **Orbita-3.6.4.apk** in the transfer app’s receiving folder or on the USB drive.
2. Select the APK and choose **Install**. If prompted, allow that file manager to install unknown apps. Turn the permission off again after installation.
3. Open Orbita and choose your favorites. To use it as Home, open the default launcher settings if your device supports them.

Android 8.0 (API 26) is the minimum OS version. Some TVs restrict launcher selection or hide permission screens. You can try Orbita before changing your default Home.

## Home and optional access

Choose Orbita as your default Home app in Android settings where available. The separate **Intercept Home button** switch explains the optional override rather than changing your default Home choice. If pressing Home already opens Orbita, leave it off unless an additional return path is needed. The factory launcher stays installed.

On compatible Android TV and Google TV firmware, the faster system-Home return uses a direct event only after an informed opt-in. If you have enabled **Intercept Home button** in an older Orbita version without that opt-in, open **Settings → Default Home screen**, turn the switch off and on after reading its short warning. Turning it on is your opt-in; there is no separate popup. A delayed system Home event can occasionally bring Orbita in front of another app. If that happens, turn off interception. Other devices use their supported routes; not every TV exposes the same Home or source selector. There is no universal firmware compatibility claim.

Only enable the features you want. Notification access lets Orbita work with compatible media sessions and Android may expose other notifications to the listener. Accessibility grants access to windows; Orbita uses Home and input-selector identity for this feature, not app text or images. Other buttons are not remapped by Home interception. Location may be needed for Wi-Fi details. Dynamic Island in compatible apps uses the optional permissions described in the app. You can revoke access in Android settings.

## Troubleshooting

<details>
<summary>Why is a show missing from Continue watching?</summary>

Check the **Continue Watching** setting in Orbita. A streaming app can keep its own viewing history without sharing it with Android TV. In that case, resume from inside the app. Support can vary even between versions of the same app.

</details>

<details>
<summary>How do I get music controls on Home?</summary>

Enable the music widget or Dynamic Island in Orbita settings and grant notification access if you are comfortable with it. Start music in a compatible player, then return Home while playback continues. A video that stops when you leave its app will not appear as a music session. Some TV boxes hide the Android notification access screen.

</details>

<details>
<summary>What if the Home button still opens the factory launcher?</summary>

Check the default Home settings. On devices that restrict Home, review the optional **Intercept Home button** feature in Orbita. On compatible firmware, existing users who have not yet opted in should re-enable the switch once after reading the direct-mode warning as described above. An existing informed direct-mode choice is kept when updating. Keep the factory launcher installed. To switch back, turn interception off and select the previous launcher in Android settings where available.

</details>

<details>
<summary>How do I reduce motion or change the wallpaper?</summary>

Open **Settings → Appearance**. You can reduce animations or change the wallpaper. Choose rotation within a collection or across the entire gallery, or choose one static photo. The shortest wallpaper rotation interval is two minutes. Your TV controls sleep and standby separately.

</details>

## Languages

Orbita follows your TV language. The 22 language resources cover Arabic, Czech, Dutch, English, French, German, Greek, Hindi, Indonesian, Italian, Japanese, Korean, Polish, Portuguese, Romanian, Russian, Simplified Chinese, Spanish, Swedish, Turkish, Ukrainian and Vietnamese. Brazilian Portuguese has partial regional adjustments. Some labels may fall back to English.

## Updates and support

Open **Settings → Check for updates** for a manual check, or leave automatic checks enabled. When a stable update is available, an indicator appears on Home. Select it or open the update settings, choose Download, then use Android’s standard installer to confirm installation. Orbita does not silently install updates. You can turn automatic checking off.

If you are upgrading from a version before 3.6.4, install the newer signed APK over your existing installation once to get this feature and keep your setup. To [report an issue](https://github.com/1Antonio1l/Orbita-Launcher/issues/new), include your TV model, Android version, Orbita version and steps to reproduce it. Remove personal information from screenshots before posting.

**Version** 3.6.4 · **Build** 30825 · **Package** `it.orbita.launcher`

APK SHA-256

```
7c539dfad3277ad37c21cbb9d7b141e96f54d0d4a8b2efd1908f59272cef7553
```

## Open components and licensing

Wallpaper source and license credits are included in the APK at `assets/credits/wallpapers.txt`.

Two independent components are available in [open-components](open-components/): a notification-access status utility and a switch styling helper. They are licensed under the [MIT License](open-components/LICENSE), copyright © 2026 1Antonio1l. The license applies only to the material in that folder, not the full app.

Orbita is distributed as a signed APK. The launcher source, Home mapping, application core, renderer, other optimizations, graphics and signing materials remain private. The open components cannot build a complete Orbita launcher.
