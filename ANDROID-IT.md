# Installa Orbita sulla TV dal telefono Android

[← Guida principale](GUIDA.md) · [English](ANDROID-EN.md)

Con **atvTools** puoi installare entrambi gli APK sulla TV dal telefono, senza cavi o comandi. Attiva il debug solo sulla TV.

## 1. Prepara il telefono

1. Installa [atvTools dal Play Store](https://play.google.com/store/apps/details?id=dev.vodik7.atvtools) e collega telefono e TV alla stessa rete Wi-Fi di casa.
2. Apri la [release ufficiale su GitHub](https://github.com/1Antonio1l/Orbita-Launcher/releases/latest). In **Assets** scarica **Orbita Accessibility** e **Orbita Launcher**. In alternativa, apri [Downloader di AFTVnews](https://play.google.com/store/apps/details?id=com.esaba.downloader) sul telefono e inserisci il codice **6084015**.
3. Salva entrambi i file sul telefono. Se Android propone di installarli sul telefono, annulla la richiesta. L’installazione avverrà sulla TV.

## 2. Prepara la TV

1. Apri **Impostazioni → Sistema → Informazioni**. Su alcuni modelli trovi **Informazioni** in **Preferenze dispositivo**.
2. Seleziona **Build OS Android TV** o **Numero build** e premi **OK 7 volte** finché compare il messaggio che conferma l’attivazione delle opzioni sviluppatore.
3. Torna indietro, apri **Opzioni sviluppatore**, attiva **Debug USB** e conferma.

## 3. Installa i due APK sulla TV

1. Apri **atvTools** sul telefono. Seleziona la TV dall’elenco. Se hai più TV, confronta l’indirizzo IP con quello in **Impostazioni → Rete e Internet** sulla TV.
2. Quando sulla TV compare **Consenti debug USB?**, conferma la richiesta del tuo telefono con il telecomando.
3. In **App** su atvTools scegli l’installazione di un APK. Apri **Download** o la cartella usata da Downloader e seleziona **Orbita Accessibility**. Attendi la conferma.
4. Ripeti il passaggio 3 per **Orbita Launcher**. Se il launcher è già installato e aggiornato, puoi saltare questo passaggio.

## 4. Attiva il servizio con il telecomando

Apri **Orbita → Impostazioni → Autorizzazioni → Accessibilità di Orbita**. Nelle impostazioni della TV seleziona **Orbita Accessibility**, attiva l’interruttore, leggi l’avviso e conferma. Poi [prova il tasto Home](GUIDA.md#quando-usare-la-mappatura-del-tasto-home).

**La TV non compare?** Controlla la rete e il Debug USB. Su alcune TV questa opzione non consente il collegamento dal telefono. In quel caso segui la [guida con ADB TV](GUIDA.md).
