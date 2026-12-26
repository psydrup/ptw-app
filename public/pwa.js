// Eigene Datei statt Skript in der Seite, damit die Schutzregeln in _headers eingebettete Skripte sperren können.
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
