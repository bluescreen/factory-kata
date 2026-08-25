# factory-kata

Was die Sandbox-Fabrik aus [`15-sandbox-factory`](https://github.com/) produziert
hat. Jeder Branch hier ist das Ergebnis eines Laufs, den niemand begleitet hat:
eine Box wurde aufgemacht, ein Agent hat eine Kata gelöst, ein Gate hat sie
geprüft, und der Branch ist das Einzige, was den Abriss der Box überlebt hat.

## Wie die Branches heißen

| Muster | Was es ist |
|---|---|
| `kata/<id>` | Der unveränderte Stand einer Kata. Basis jedes Pull Requests. |
| `sandbox/<kata>/<lauf>/<box>` | Ein Kandidat: was eine Box aus dieser Kata gemacht hat. |

Die Kata steht im Namen, weil jede ihr eigenes Repo mit eigenem `main` hat. Auf
der Platte sagt das Verzeichnis, welche gemeint ist — hier gibt es keins, also
muss der Name es sagen.

Ein Pull Request wird gegen `kata/<id>` gelesen, nie gegen `main`: zwei Katas
haben zusammenhanglose Historien, und ein Diff über zwei davon bedeutet nichts.

## Was hier nicht passiert

Gemergt wird nichts automatisch. Die Fabrik legt nebeneinander, was sie gebaut
hat; was davon in eine Kata zurückgeht, entscheidet ein Mensch.
