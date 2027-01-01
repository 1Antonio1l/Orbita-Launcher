# Orbita Accessibility

[Sito ufficiale](https://1antonio1l.github.io/Orbita-Launcher/) · [English](GUIDE.md) · [Attivazione](#3-attiva-il-servizio-sulla-tv) · [Domande frequenti](#domande-frequenti)

**Orbita Accessibility** gestisce le funzioni di accessibilità del launcher, dalla mappatura del tasto Home ai comandi di spegnimento. È un’app separata per evitare che problemi con i permessi interferiscano con Orbita.

L’autorizzazione di accessibilità resta associata a **Orbita Accessibility**. Puoi quindi **aggiornare Orbita direttamente dall’app** senza dover concedere nuovamente l’autorizzazione.

## Installa Orbita direttamente sulla TV
**Metodo consigliato** · Ti basta il telecomando. In alternativa, segui la guida per installare Orbita sulla TV tramite [telefono Android](ANDROID-IT.md) o [computer](ADB-IT.md).

### 1. Scarica i due APK con Downloader

1. Installa sulla TV [Downloader di AFTVnews](https://play.google.com/store/apps/details?id=com.esaba.downloader) e [ADB TV](https://play.google.com/store/apps/details?id=com.cybercat.adbappcontrol.tv).
2. In Downloader inserisci il codice **6084015** e premi **Go**. Puoi anche aprire la [release su GitHub](https://github.com/1Antonio1l/Orbita-Launcher/releases/latest) e scegliere **Assets**.
3. Scarica entrambi gli APK. Puoi installare **Orbita Launcher**, mentre per **Orbita Accessibility** devi solo conservare il file. Se Downloader ti propone di installarlo, scegli **Annulla**.

> [!IMPORTANT]
> Installa **Orbita Accessibility** solo tramite ADB, come indicato nel passaggio successivo.

### 2. Attiva il Debug USB e installa con ADB TV

1. Apri **Impostazioni → Sistema → Informazioni**. Su alcuni modelli trovi **Informazioni** in **Preferenze dispositivo**.
2. Su **Build OS Android TV** o **Numero build**, premi **OK 7 volte**.
3. Torna indietro e attiva **Opzioni sviluppatore → Debug USB**. Non serve un cavo.
4. Apri **ADB TV** e, quando compare la richiesta **Consenti debug USB?**, conferma con il telecomando.
5. Vai su **Installa** e seleziona **Da Download**.
6. Nell’elenco seleziona **Orbita Accessibility** e premi **OK** per installarlo. Attendi la conferma.

### 3. Attiva il servizio sulla TV

Ora attiva manualmente **Orbita Accessibility**. Puoi aprire le impostazioni di accessibilità della TV in due modi.

- **Da Orbita Launcher** → Impostazioni → Autorizzazioni → Accessibilità di Orbita.
- **Dalla TV** → Impostazioni → Accessibilità. Su alcuni modelli la voce è in **Sistema → Accessibilità**.

Seleziona **Orbita Accessibility**, attiva l’interruttore con il telecomando, leggi l’avviso e conferma.

#### Quando usare la mappatura del tasto Home?

In Orbita vai su **Impostazioni → Schermata Home predefinita → Imposta Orbita come predefinito**. Se puoi, scegli **Orbita**. Apri un’altra app e premi **Home** sul telecomando.

- **Se si apre Orbita**, il tasto Home funziona già. Non serve attivare la mappatura.
- **Se si apre la Home originale della TV**, come può succedere su Google TV anche dopo aver impostato Orbita come predefinito, apri Orbita, vai su **Impostazioni → Schermata Home predefinita** e attiva **Intercetta tasto Home**.

## Domande frequenti

**Perché vedo solo “Fine” dopo l’installazione?** Orbita Accessibility è un servizio senza icona nel menu delle app. Lo trovi nelle impostazioni di accessibilità della TV.

**Posso lasciare attivo il Debug USB?** Sì, se prevedi di usare ancora atvTools, ADB TV o il computer. Orbita funziona anche con il debug disattivato. Autorizza solo le connessioni che avvii da dispositivi fidati.

**L’interruttore resta bloccato?** Verifica di aver installato Orbita Accessibility tramite ADB dalla TV, dal [telefono](ANDROID-IT.md) o dal [computer](ADB-IT.md). Se il problema persiste, [consulta le soluzioni](ADB-IT.md#problemi-frequenti).
