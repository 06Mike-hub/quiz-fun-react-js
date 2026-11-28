# Quiz fun

Mini-projet React : un quiz à choix unique. Une question s'affiche à la fois,
on peut revenir en arrière pour modifier une réponse, et le score est affiché
à la fin.

## Fonctionnalités

- La première question s'affiche dès le lancement (numéro, énoncé, 4 réponses).
- 5 questions tirées au hasard au lancement dans une banque de 20 questions
  (`src/data/questions.json`).
- Une seule réponse sélectionnable par question, modifiable à tout moment.
- Boutons « Précédent » (désactivé à la première question) et « Suivant ».
- « Suivant » est désactivé tant qu'aucune réponse n'est sélectionnée.
- Chaque réponse reste sélectionnée quand on quitte une question puis qu'on y revient.
- À la dernière question, « Terminer le quiz » ouvre l'écran des résultats.
- Le score indique le nombre de bonnes réponses sur le nombre de questions.
- « Recommencer » efface les réponses et ramène à la première question
  (les mêmes 5 questions sont conservées).
- Interface lisible sur mobile et sur ordinateur.

## Lancer le projet

Prérequis : Node.js 18 ou plus récent.

```bash
npm install
npm run dev
```

Ouvrez ensuite l'adresse affichée dans le terminal (en général http://localhost:5173).

Pour compiler la version de production :

```bash
npm run build
```

## Technologies

React 19, Vite 6, Tailwind CSS v4, JavaScript (sans TypeScript).

## Organisation du code

```
src/
├── main.jsx              point d'entrée React
├── App.jsx               interface du quiz et état (useState)
├── quizLogic.js          tirage aléatoire des questions et calcul du score
├── styles.css            Tailwind et variables de couleurs
└── data/questions.json   banque de 20 questions
```

### Format des questions

Chaque question est un objet du fichier `questions.json` :

```json
{
  "id": 1,
  "question": "Quel animal est surnommé le roi de la jungle ?",
  "options": ["Le tigre", "Le lion", "L'éléphant", "Le gorille"],
  "correctIndex": 1
}
```

`correctIndex` est la position (de 0 à 3) de la bonne réponse dans `options`.

### Où sont conservées les réponses ?

Dans `App.jsx`, avec `useState`. L'état du quiz est :

- `quizQuestions` : les 5 questions tirées au lancement ;
- `current` : l'indice de la question affichée ;
- `answers` : un tableau avec une case par question, qui contient `null`
  (pas encore de réponse) ou l'indice de la réponse choisie ;
- `done` : indique si on affiche le questionnaire ou les résultats
  (rendu conditionnel).

Comme `answers` garde toutes les réponses, une réponse reste sélectionnée quand
on change de question puis qu'on revient.

### Comment est calculé le score ?

Le score n'est pas stocké dans le state : `calculateScore` (dans `quizLogic.js`)
le recalcule à chaque rendu en comparant chaque réponse de `answers` avec le
`correctIndex` de la question correspondante.

### Choix techniques

- **Mise à jour immuable** : quand on sélectionne une réponse, `answers` est
  remplacé par un nouveau tableau créé avec `map()`. React compare les références
  pour savoir si le state a changé : modifier directement le tableau existant ne
  garantirait pas un nouveau rendu.
- **Affichage des réponses** : les 4 réponses sont affichées avec `map()` sur
  `q.options`, avec `key={option}` pour que React identifie chaque élément de la liste.
- **Boutons désactivés** : « Précédent » est désactivé quand `current === 0`,
  « Suivant » et « Terminer le quiz » le sont tant que `answers[current]` vaut `null`.
- **Tirage aléatoire** : `drawQuestions` mélange une copie de la banque
  (algorithme de Fisher-Yates) et garde les 5 premières. Il est appelé une seule fois,
  au lancement, via `useState(() => drawQuestions())`.

## Ressources utilisées

- **VS Code** : éditeur de code du projet.
- **Lovable** : aide pour générer une première version de l'interface.
- **Claude** : aide pour relire le code, vérifier la conformité avec le sujet
  (fonctionnalités F01 à F10) et corriger les écarts.
- **ChatGPT** : aide pour la génération de code et la compréhension de React.

## Difficultés et apprentissages

Une des choses qui ont rendu le projet difficile etait de ne pas trop compter sur le travail fait par l'IA, surtout sur l'ecriture des codes. Ainsi pour y remedier, j'ai pris toute une nuit a lire et a corriger certaines lignes de code que je connaissait et de laisser les autres au bon grace de Dieu. 
