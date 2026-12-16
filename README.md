# DEUTZ Service Portal – Wartungsseite

Statische, responsive Wartungsseite auf Basis der PowerPoint „404 Page Service Portal“ und des DEUTZ Logos.

Sprachen: **Deutsch, Englisch, Französisch, Spanisch und Italienisch**. Die Auswahl erfolgt per Sprachschalter, `?lang=xx`, gespeicherter Auswahl oder Browsersprache.

## Dateien

```text
DEUTZ-Service-Portal/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    └── deutz-logo.png
```

Es gibt keine Build-Schritte, kein Framework und keine serverseitige Anwendungslogik.

## Aktivierung durch das Netzwerk-Team

Die Website enthält **keine Zeitsteuerung und keine automatische Weiterleitung**. Sie wird immer angezeigt, sobald sie vom Webserver ausgeliefert wird.

Beginn und Ende der Wartungsanzeige bestimmt ausschließlich das Netzwerk-Team, zum Beispiel über:

- Load Balancer oder F5,
- Nginx-/Webserver-Konfiguration,
- zeitgesteuerten GitLab-CI-Deploy,
- Umschaltung der Route bzw. des Backends.

Während der Wartung sollte der Server nach Möglichkeit den HTTP-Status **503 Service Unavailable** sowie einen geeigneten `Retry-After`-Header liefern.

Beispiel für Nginx:

```nginx
location / {
    return 503;
}

error_page 503 @maintenance;

location @maintenance {
    root /var/www/deutz-maintenance;
    add_header Retry-After 3600 always;
    rewrite ^ /index.html break;
}

location ~ \.(css|js|png)$ {
    root /var/www/deutz-maintenance;
}
```

Das konkrete Umschaltverfahren und die Zeitpunkte legt das Netzwerk-Team fest.

## Sichtbare Datumsangaben

Die im Text angezeigten Datumsangaben stehen am Anfang von `app.js`:

```js
const CONTENT = {
  unavailableUntil: '05.01.2027',
  availableFrom: '06.01.2027',
  dealerUrl: 'https://www.deutz.com/en/parts-service/sales-and-service-network/'
};
```

Diese Werte sind reine Inhalte. Sie lösen weder eine zeitgesteuerte Anzeige noch eine Weiterleitung aus.

## Lokal testen

```bash
python3 -m http.server 8080
# http://localhost:8080/
# Englisch: http://localhost:8080/?lang=en
```

## Git

```bash
git checkout -b feature/service-portal-maintenance
git add index.html styles.css app.js assets/deutz-logo.png README.md
git commit -m "Add multilingual DEUTZ Service Portal maintenance page"
git push -u origin feature/service-portal-maintenance
```

Danach einen Merge Request an das Netzwerk-Team stellen.

## Vor Veröffentlichung prüfen

- sichtbare Datumsangaben in `app.js`,
- Freigabe der Texte und Übersetzungen,
- Freigabe und Darstellung des DEUTZ Logos,
- Ziel des Partner-Buttons,
- Links zu Impressum und Datenschutz,
- serverseitige Umschaltung durch das Netzwerk-Team,
- HTTP-Status 503 und `Retry-After`, sofern technisch möglich,
- `robots`: aktuell `noindex, nofollow`.
