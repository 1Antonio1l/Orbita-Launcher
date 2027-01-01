# Orbita Launcher for Android TV and Google TV

## [Official website · Sito ufficiale ↗](https://1antonio1l.github.io/Orbita-Launcher/)

Orbita is a lightweight Home screen for Android TV and Google TV. Pin your favorite apps, pick up a show where you left off and control your music with the remote.

[**Download APK**](https://github.com/1Antonio1l/Orbita-Launcher/releases/latest) · [Installation](#install-on-your-tv) · [Discussions](https://github.com/1Antonio1l/Orbita-Launcher/discussions)

[![Total downloads](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2F1Antonio1l%2FOrbita-Launcher%2Fmetrics%2Fdownloads.json&cacheSeconds=300)](https://1antonio1l.github.io/Orbita-Launcher/?stats=1) ![GitHub views · 250+](https://img.shields.io/badge/GitHub_views-250%2B-9ac8ff?style=flat) [![GitHub stars](https://img.shields.io/github/stars/1Antonio1l/Orbita-Launcher?style=flat&label=Stars&color=ffdda1)](https://github.com/1Antonio1l/Orbita-Launcher/stargazers)

[![Orbita Launcher with the Aurora, Cinema and Glass themes](Orbita.png)](https://1antonio1l.github.io/Orbita-Launcher/)

> [!IMPORTANT]
> **Downloader · 6084015** — Download both APKs. Install **Orbita Accessibility** through ADB and enable it in the TV settings.
>
> [Installation guide](GUIDE.md) · [Guida in italiano](GUIDA.md)

[Why Orbita?](#why-orbita) · [Troubleshooting](#troubleshooting) · [Languages](#languages) · [Updates](#updates-and-support)

## Why Orbita?

- **Find your apps with the remote.** Keep favorites on Home and press Down to see all your apps.
- **Continue watching.** Resume shows and films from apps that share playback progress with Android TV.
- **Control music on Home.** Expand Dynamic Island to pause a track or skip to the next one in a compatible player.
- **Personalize your screen.** Choose a solid color, a photo or a rotating gallery. Adjust animations and add a local weather forecast.

## Choose a theme

![Aurora, Cinema and Glass theme previews](themes.png)

With **Orbita Ambient**, the themes pair Aurora with waves of mint light, Cinema with a warm projector beam and Glass with cool reflections. Your own photos stay unchanged.

Open **Settings → Appearance → Theme**. Use the arrow keys to preview each theme on Home and in the menu together. Press **OK** to save your choice or **Back** to restore the previous theme.

| Theme | What changes | Try it if you prefer |
| --- | --- | --- |
| Aurora | Rounded navy panels and a mint highlight | A colorful Home with a clear focus indicator |
| Cinema | Dark panels, tighter corners and warm gold highlights | A subdued interface in a dim room |
| Glass | Clear light edges, translucent panels and sharp original app artwork | Seeing the wallpaper through menus |

The two arcs in Orbita’s “O” rotate when you return with **Home** and about every two minutes while the screen is idle. The white dot stays still. To disable the animation, turn on **Reduce motion**.

Weather data from [Open-Meteo](https://open-meteo.com/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The images are illustrations of the three themes. Available features and system menus vary by device, firmware and app.

## Install on your TV

**Recommended** · [Use Downloader and ADB TV directly on your TV](GUIDE.md#install-orbita-directly-on-your-tv).

Other options · [Android phone](ANDROID-EN.md) · [Windows, macOS or Linux](ADB-EN.md)

Android 8.0 (API 26) is the minimum OS version. Some TVs restrict launcher selection or hide permission screens. You can try Orbita before changing your default Home.

## Orbita Accessibility

Once both APKs are installed, [enable Orbita Accessibility](GUIDE.md#3-enable-the-service-on-your-tv) to use power controls and Home button mapping. If pressing Home already opens Orbita, leave **Intercept Home button** off. If your TV keeps opening the factory launcher, [follow the Home button test](GUIDE.md#when-should-you-use-home-button-mapping).

Accessibility allows access to windows. Orbita uses Home and input selector identities for mapping. Notification access lets Orbita work with compatible media sessions and Android may expose other notifications to the listener. Location access may be needed for Wi-Fi details. You can revoke access in Android settings.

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

[Check your Home settings and enable Orbita Accessibility](GUIDE.md#when-should-you-use-home-button-mapping). Keep the factory launcher installed.

</details>

<details>
<summary>How do I reduce motion or change the wallpaper?</summary>

Open **Settings → Appearance**. You can reduce animations or change the wallpaper. Choose rotation within a collection or across the entire gallery, or choose one static photo. The shortest wallpaper rotation interval is two minutes. Your TV controls sleep and standby separately.

</details>

## Languages

Orbita follows your TV language. Supported languages include Arabic, Czech, Dutch, English, French, German, Greek, Hindi, Indonesian, Italian, Japanese, Korean, Polish, Portuguese, Romanian, Russian, Simplified Chinese, Spanish, Swedish, Turkish, Ukrainian and Vietnamese. Brazilian Portuguese has partial regional adjustments. Some labels may fall back to English.

## Updates and support

Check for updates in Orbita settings or select the update indicator on Home. You decide when to download and install an update.

To [report an issue](https://github.com/1Antonio1l/Orbita-Launcher/issues/new), include your TV model, Android version, Orbita version and steps to reproduce it. Remove personal information from screenshots before posting.

## Open components and licensing

Wallpaper source and license credits are included in the APK at `assets/credits/wallpapers.txt`.

Two independent components are available in [open-components](open-components/): a notification-access status utility and a switch styling helper. They are licensed under the [MIT License](open-components/LICENSE), copyright © 2026 1Antonio1l. The license applies only to the material in that folder, not the full app.

Orbita is distributed as signed APKs. The launcher source, Home mapping, application core, renderer, other optimizations, graphics and signing materials remain private. The open components cannot build a complete Orbita launcher.
