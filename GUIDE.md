# Orbita Accessibility

[Official website](https://1antonio1l.github.io/Orbita-Launcher/) · [Italiano](GUIDA.md) · [Activation](#3-enable-the-service-on-your-tv) · [FAQ](#frequently-asked-questions)

**Orbita Accessibility** handles the launcher’s accessibility features, from Home button mapping to power controls. Running the service separately helps prevent permission issues from affecting Orbita.

Accessibility permission stays with **Orbita Accessibility**, so you can **update Orbita directly from the app** without granting permission again.

## Install Orbita directly on your TV
**Recommended** · All you need is your remote. Alternatively, follow the guide to install Orbita on your TV using an [Android phone](ANDROID-EN.md) or [computer](ADB-EN.md).

### 1. Download both APKs with Downloader

1. Install [Downloader by AFTVnews](https://play.google.com/store/apps/details?id=com.esaba.downloader) and [ADB TV](https://play.google.com/store/apps/details?id=com.cybercat.adbappcontrol.tv) on your TV.
2. Enter **6084015** in Downloader and select **Go**. You can also open the [GitHub release](https://github.com/1Antonio1l/Orbita-Launcher/releases/latest) and expand **Assets**.
3. Download both APKs. You can install **Orbita Launcher**. For **Orbita Accessibility**, just keep the file. If Downloader prompts you to install it, select **Cancel**.

> [!IMPORTANT]
> Install **Orbita Accessibility** only through ADB, as shown in the next step.

### 2. Enable USB debugging and install with ADB TV

1. Open **Settings → System → About**. Some TVs put **About** under **Device Preferences**.
2. Highlight **Android TV OS build** or **Build number** and press **OK 7 times**.
3. Go back and enable **Developer options → USB debugging**. No cable is needed.
4. Open **ADB TV** and use your remote to confirm the **Allow USB debugging?** prompt.
5. Go to **Install** and select **From Downloads**.
6. Select **Orbita Accessibility** from the list and press **OK** to install it. Wait for confirmation.

### 3. Enable the service on your TV

Now enable **Orbita Accessibility** manually. You can open your TV’s accessibility settings in either of these ways.

- **From Orbita Launcher** → Settings → Permissions → Orbita accessibility.
- **From your TV** → Settings → Accessibility. Some models use **System → Accessibility**.

Select **Orbita Accessibility**, turn on the switch with your remote, read the notice and confirm.

#### When should you use Home button mapping?

In Orbita, open **Settings → Default Home screen → Set Orbita as default**. Select **Orbita** if available. Open another app and press **Home** on the remote.

- **If Orbita opens**, the Home button already works. You don’t need to enable Home button mapping.
- **If the TV’s original Home screen opens**, as can happen on Google TV even after setting Orbita as the default, open Orbita, go to **Settings → Default Home screen** and turn on **Intercept Home button**.

## Frequently asked questions

**Why do I only see “Done” after installation?** Orbita Accessibility runs as a service and has no separate app icon. You can find it in your TV’s accessibility settings.

**Can I leave USB debugging enabled?** Yes, if you plan to use atvTools, ADB TV or a computer again. Orbita also works with debugging off. Only approve connections you initiate from trusted devices.

**Is the switch blocked?** Check that you installed Orbita Accessibility via ADB from your TV, [phone](ANDROID-EN.md) or [computer](ADB-EN.md). If the problem persists, [see troubleshooting](ADB-EN.md#troubleshooting).
