# Installa Orbita sulla TV dal computer

[← Guida principale](GUIDA.md) · [English](ADB-EN.md)

## 1. Prepara il computer

1. Dalla [release ufficiale su GitHub](https://github.com/1Antonio1l/Orbita-Launcher/releases/latest) scarica i due APK nella sezione **Assets**.
2. Scarica i [Platform-Tools ufficiali di Google](https://developer.android.com/tools/releases/platform-tools) per il tuo sistema ed estrai l’archivio.
3. Copia entrambi gli APK nella cartella `platform-tools`. Rinomina il servizio `OrbitaAccessibility.apk` e il launcher `OrbitaLauncher.apk`. Verifica che i nomi non terminino in `.apk.apk`.

Apri il terminale nella stessa cartella. I comandi della guida sono per **Windows, Prompt dei comandi**. In **PowerShell** usa `.\adb.exe` al posto di `adb`. Su **macOS e Linux** usa `./adb`.

## 2. Attiva il debug sulla TV

1. Collega TV e computer alla stessa rete Wi-Fi di casa. Evita reti pubbliche o per ospiti.
2. Sulla TV apri **Impostazioni → Sistema → Informazioni**. Su alcuni modelli trovi **Informazioni** in **Preferenze dispositivo**.
3. Seleziona **Build OS Android TV** o **Numero build** e premi **OK** sette volte, finché la TV conferma che sei uno sviluppatore.
4. Torna indietro, apri **Opzioni sviluppatore** e attiva **Debug USB**.
5. In **Impostazioni → Rete e Internet** seleziona la rete connessa e annota l’indirizzo IP della TV.

## 3. Collega il computer e installa i due APK

Questo metodo funziona sulle TV che permettono ad ADB di collegarsi tramite rete locale con **Debug USB** attivo. Sostituisci `192.168.1.50` con l’IP della TV. Omettendo la porta, [ADB usa la 5555](https://android.googlesource.com/platform/packages/modules/adb/+/refs/heads/main/docs/user/adb.1.md).

```sh
adb connect 192.168.1.50
```

Conferma sulla TV la richiesta del tuo computer. Poi verifica la connessione.

```sh
adb devices
```

Se la TV è l’unico dispositivo elencato e accanto all’indirizzo leggi `device`, esegui una riga alla volta. Attendi `Success` prima di continuare.

```sh
adb install -r OrbitaAccessibility.apk
adb install -r OrbitaLauncher.apk
```

Se compaiono più dispositivi, sostituisci `adb install` con `adb -s ID_TV install` in entrambe le righe. Usa come `ID_TV` l’identificativo completo della TV nella prima colonna.

Se il launcher è già aggiornato, basta il primo comando di installazione.

Quando leggi `Success`, scollega il computer con `adb disconnect 192.168.1.50` e [attiva manualmente il servizio sulla TV](GUIDA.md#3-attiva-il-servizio-sulla-tv).

## Problemi frequenti

<details>
<summary>La TV non compare o ADB mostra <code>unauthorized</code>. Come procedo?</summary>

Verifica che i dispositivi siano sulla stessa rete e controlla l’IP. Con `unauthorized`, autorizza il tuo dispositivo sullo schermo della TV. Su alcuni modelli il solo Debug USB non consente connessioni via rete. In questo caso prova [ADB TV direttamente sulla TV](GUIDA.md).

</details>

<details>
<summary>Android blocca l’interruttore di accessibilità. Cosa posso fare?</summary>

Per prima cosa, assicurati di aver installato **Orbita Accessibility** tramite [uno dei tre metodi ADB](GUIDA.md) con **atvTools**, **ADB TV** o **ADB da computer**.

Se Android segnala **Impostazioni con limitazioni**, verifica di aver scaricato l’APK ufficiale. Solo se ti fidi della provenienza, cerca **Impostazioni → App → Orbita Accessibility → Altro → Consenti impostazioni con limitazioni**. Poi [attiva il servizio sulla TV](GUIDA.md#3-attiva-il-servizio-sulla-tv). Alcune TV non offrono questa voce. Puoi continuare a usare Orbita Launcher senza il servizio.

L’accessibilità è un’autorizzazione sensibile. Android può consentire al servizio di leggere contenuti sullo schermo e interagire con le app. [Scopri cosa comporta nella guida di Google](https://support.google.com/android/answer/12623953?hl=it).

</details>

<details>
<summary>Il tasto Home apre ancora Google TV. Cosa controllo?</summary>

Verifica che **Orbita Accessibility** sia attivo sulla TV e che **Intercetta tasto Home** sia attivo in Orbita. Il comportamento può variare in base al modello e al software della TV.

</details>

<details>
<summary>Posso disattivare la mappatura e tenere il pulsante di spegnimento?</summary>

Sì. Disattiva solo **Intercetta tasto Home**. Fallo anche se Orbita si apre mentre stai usando un’altra app. Per disattivare entrambe le funzioni, disabilita **Orbita Accessibility** nelle impostazioni di accessibilità della TV. Il launcher continuerà a funzionare.

</details>
