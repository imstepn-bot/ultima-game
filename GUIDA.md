# Ultima Card Game

Browser game multiplayer per 2–8 persone. Node 22 e PostgreSQL. Imposta DATABASE_URL nell'ambiente del servizio. Non commettere credenziali.

Esegui npm ci, npm test, npm run build e npm start. Il server crea le tabelle al primo avvio. Il controllo di disponibilità è /health.

In HARD il mazzo comprende un +7 e un +10. La giocata multipla richiede una prima carta valida e carte numeriche dello stesso valore. L'ultima scelta determina il colore attivo. I contrasti +2 su +2 e +4 su +4 sono indipendenti. In Sopravvivenza il primo ottiene 3 punti, gli altri che finiscono 1, il perdente 0.
