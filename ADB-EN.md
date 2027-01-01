# Install Orbita on your TV from a computer

[← Main guide](GUIDE.md) · [Italiano](ADB-IT.md)

## 1. Prepare your computer

1. Download both APKs from **Assets** on the [official GitHub release](https://github.com/1Antonio1l/Orbita-Launcher/releases/latest).
2. Download [Google’s official Platform-Tools](https://developer.android.com/tools/releases/platform-tools) for your operating system and extract the archive.
3. Copy both APKs into the `platform-tools` folder. Rename the service `OrbitaAccessibility.apk` and the launcher `OrbitaLauncher.apk`. Check that neither filename ends in `.apk.apk`.

Open a terminal in that folder. The commands in the guide use **Windows Command Prompt**. In **PowerShell**, replace `adb` with `.\adb.exe`. On **macOS and Linux**, use `./adb`.

## 2. Enable debugging on the TV

1. Connect the TV and your computer to the same home Wi-Fi network. Avoid public and guest networks.
2. On the TV, open **Settings → System → About**. Some TVs put **About** under **Device Preferences**.
3. Highlight **Android TV OS build** or **Build number** and press **OK** seven times until a message confirms you are a developer.
4. Go back, open **Developer options** and turn on **USB debugging**.
5. In **Settings → Network & Internet**, select the connected network and note your TV’s IP address.

## 3. Connect your computer and install both APKs

This method works on TVs that allow ADB connections over the local network with **USB debugging** enabled. Replace `192.168.1.50` with your TV’s IP address. If you omit the port, [ADB uses port 5555](https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/main/docs/user/adb.1.md).

```sh
adb connect 192.168.1.50
```

Approve your computer’s request on the TV. Then check the connection.

```sh
adb devices
```

If the TV is the only device listed and its status is `device`, run one line at a time. Wait for `Success` before continuing.

```sh
adb install -r OrbitaAccessibility.apk
adb install -r OrbitaLauncher.apk
```

If several devices appear, replace `adb install` with `adb -s TV_ID install` in both lines. Use the TV’s full identifier from the first column as `TV_ID`.

If the launcher is already up to date, only run the first installation command.

When you see `Success`, run `adb disconnect 192.168.1.50` and [manually enable the service on your TV](GUIDE.md#3-enable-the-service-on-your-tv).

## Troubleshooting

<details>
<summary>My TV is missing or ADB shows <code>unauthorized</code>. What should I do?</summary>

Check that both devices are on the same network and verify the IP address. For `unauthorized`, approve your device on the TV screen. Some TVs do not allow network connections with USB debugging alone. In that case, try [ADB TV directly on the TV](GUIDE.md).

</details>

<details>
<summary>Android blocks the accessibility switch. What can I do?</summary>

First, make sure you installed **Orbita Accessibility** using [one of the three ADB methods](GUIDE.md) with **atvTools**, **ADB TV** or **ADB on a computer**.

If Android reports **Restricted settings**, verify you downloaded the official APK. Only if you trust the source, look for **Settings → Apps → Orbita Accessibility → More → Allow restricted settings**. Then [enable the service on your TV](GUIDE.md#3-enable-the-service-on-your-tv). Some TVs hide this option. You can continue using Orbita Launcher without the service.

Accessibility is a sensitive permission. Android can allow the service to read screen content and interact with apps. [Learn more in Google’s guide](https://support.google.com/android/answer/12623953?hl=en).

</details>

<details>
<summary>Home still opens Google TV. What should I check?</summary>

Check that **Orbita Accessibility** is enabled on the TV and **Intercept Home button** is on in Orbita. Results vary by TV model and software.

</details>

<details>
<summary>Can I turn off Home button mapping and keep power controls?</summary>

Yes. Turn off only **Intercept Home button**. This can also help if Orbita opens unexpectedly over another app. To disable both features, turn off **Orbita Accessibility** in your TV’s accessibility settings. The launcher will keep working.

</details>
