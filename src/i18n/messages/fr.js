// Français texts for the coded questions in ../questions/fr.js.
// Trial (experiment/question-message-codes): keys are codes ("q001" =
// question id 1), values are the question,
// options and explanation shown in the game. Question texts use a small
// markdown subset: blank-line paragraphs, fenced code blocks and backtick
// inline spans. Edit wording here; keep codes stable.
export const messages = {
  "q001": {
    "question": "Quel mot-clé déclare une constante qui ne peut pas être réassignée ?",
    "options": [
      "var",
      "let",
      "const",
      "static"
    ],
    "explanation": "`const` crée une liaison en lecture seule. La réassigner lève une TypeError. Notez : les propriétés d’un objet `const` peuvent toujours être modifiées — seule la liaison elle-même est fixe."
  },
  "q002": {
    "question": "Qu’affiche ceci ?\n\n```\nconsole.log(typeof null);\n```",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "\"object\"",
      "\"string\""
    ],
    "explanation": "C’est un célèbre bogue historique du premier moteur JavaScript : `typeof null` vaut `\"object\"`. Il n’a jamais été corrigé, car le faire casserait du vieux code."
  },
  "q003": {
    "question": "Quelle est la différence entre `==` et `===` ?",
    "options": [
      "`===` est plus rapide",
      "`==` ne fonctionne qu’avec les nombres",
      "=== compare la valeur et le type, sans conversion",
      "Il n’y a aucune différence"
    ],
    "explanation": "`==` convertit les types avant de comparer (l’égalité \"souple\" : `1 == \"1\"` est vrai). `===` (égalité stricte) exige le même type et la même valeur, donc `1 === \"1\"` est faux."
  },
  "q004": {
    "question": "Qu’affiche ceci ?\n\n```\nconsole.log(2 + \"2\");\n```",
    "options": [
      "4",
      "\"22\"",
      "NaN",
      "Error"
    ],
    "explanation": "Quand `+` a un opérande chaîne, JavaScript convertit l’autre opérande en chaîne et concatène : `2 + \"2\"` devient `\"22\"`."
  },
  "q005": {
    "question": "Quelle valeur JavaScript attribue-t-il automatiquement à une variable déclarée sans valeur initiale ?",
    "options": [
      "null",
      "undefined",
      "NaN",
      "false"
    ],
    "explanation": "`let x;` laisse `x` à `undefined`. `null` est différent — c’est une valeur que le programmeur définit délibérément pour dire \"pas d’objet ici\"."
  },
  "q006": {
    "question": "Quelle méthode de tableau crée un NOUVEAU tableau en transformant chaque élément ?",
    "options": [
      "forEach",
      "map",
      "push",
      "sort"
    ],
    "explanation": "`map` appelle votre fonction pour chaque élément et collecte les valeurs de retour dans un nouveau tableau. `forEach` se contente de boucler — il renvoie `undefined`."
  },
  "q007": {
    "question": "Dans une fonction fléchée, `this` est...",
    "options": [
      "Lié à l’élément cliqué",
      "Toujours l’objet global",
      "Pris lexicalement depuis le périmètre environnant",
      "Undefined"
    ],
    "explanation": "Les fonctions fléchées ne créent pas leur propre `this` — elles utilisent celui du périmètre où elles ont été définies. C’est pourquoi elles sont si pratiques dans les méthodes de classe et les rappels."
  },
  "q008": {
    "question": "Que renvoie toujours une fonction `async` ?",
    "options": [
      "La valeur de retour directement",
      "Une Promise",
      "undefined",
      "Un générateur"
    ],
    "explanation": "Une fonction `async` renvoie toujours une Promise. `return 5` dedans résout cette Promise avec `5`, et une erreur levée la rejette."
  },
  "q009": {
    "question": "Qu’est-ce qu’une fermeture (closure) ?",
    "options": [
      "Un moyen de fermer un fichier",
      "Une fonction qui conserve l’accès aux variables du lieu où elle a été créée, même après la fin de ce périmètre",
      "Un champ privé de classe",
      "Une balise fermante en HTML"
    ],
    "explanation": "Quand une fonction est créée dans une autre fonction, elle \"ferme\" les variables externes et les garde en vie. C’est ainsi que se construisent les compteurs, les fabriques et l’état privé en JS."
  },
  "q010": {
    "question": "Que se passe-t-il ici ?\n\n```\nconsole.log(x);\nlet x = 10;\n```",
    "options": [
      "Affiche 10",
      "Affiche undefined",
      "Affiche null",
      "Lève une ReferenceError"
    ],
    "explanation": "Les déclarations `let` et `const` sont hissées mais restent dans la \"zone morte temporaire\" jusqu’à ce que l’exécution les atteigne. Y accéder avant lève une ReferenceError."
  },
  "q011": {
    "question": "Quel est le résultat de `NaN === NaN` ?",
    "options": [
      "true",
      "false",
      "undefined",
      "Error"
    ],
    "explanation": "`NaN` n’est égal à rien — pas même à lui-même. Voilà pourquoi `NaN === NaN` est `false`. Utilisez `Number.isNaN(value)` pour le tester."
  },
  "q012": {
    "question": "Qu’affiche ceci ?\n\n```\nconst [a, b] = [1, 2, 3];\nconsole.log(b);\n```",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "explanation": "La déstructuration de tableau prend les éléments par position : `a` reçoit `1`, `b` reçoit `2`. Le troisième élément (3) n’est tout simplement pas assigné ici."
  },
  "q013": {
    "question": "Que fait l’opérateur spread dans `[1, ...[2, 3], 4]` ?",
    "options": [
      "Ajoute le tableau [2, 3] comme un seul élément",
      "Multiplie les éléments",
      "Éparpille [2, 3] en éléments individuels, donnant [1, 2, 3, 4]",
      "Lève une erreur"
    ],
    "explanation": "`...` déballe un itérable en éléments individuels. `[1, ...[2, 3], 4]` produit `[1, 2, 3, 4]`. Le spread sert aussi à copier tableaux/objets sans muter l’original."
  },
  "q014": {
    "question": "Dans quel ordre ces lignes s’affichent-elles ?\n\n```\nconsole.log(\"1\");\nsetTimeout(() => console.log(\"2\"), 0);\nconsole.log(\"3\");\n```",
    "options": [
      "1, 2, 3",
      "1, 3, 2",
      "2, 1, 3",
      "3, 1, 2"
    ],
    "explanation": "Les rappels `setTimeout` attendent que la pile d’appels soit vide (la boucle d’événements). Les journaux synchrones partent donc en premier : 1, puis 3, et le rappel du minuteur en dernier : 2."
  },
  "q015": {
    "question": "Après ce code, pouvez-vous encore modifier l’objet ?\n\n```\nconst user = { name: \"Sam\" };\nuser.name = \"Alex\";\n```",
    "options": [
      "Non — les objets const sont figés",
      "Oui — const empêche seulement de réassigner la variable, pas de modifier ses propriétés",
      "Non — cela lève une erreur",
      "Oui, mais uniquement en mode strict"
    ],
    "explanation": "`const` empêche de réassigner la liaison (`user = {...}` lèverait une erreur), mais l’objet lui-même peut être modifié. Utilisez `Object.freeze(user)` pour le rendre vraiment immuable."
  },
  "q016": {
    "question": "Laquelle de ces valeurs est FALSY en JavaScript ?",
    "options": [
      "\"0\"",
      "[]",
      "{}",
      "\"\" (chaîne vide)"
    ],
    "explanation": "Il n’y a que quelques valeurs falsy : `false`, `0`, `\"\"`, `null`, `undefined` et `NaN`. Étonnamment, `[]` et `{}` sont truthy — même vides."
  },
  "q017": {
    "question": "Que renvoie `parseInt(\"42px\")` ?",
    "options": [
      "Error",
      "42",
      "NaN",
      "420"
    ],
    "explanation": "`parseInt` lit les chiffres de tête et s’arrête au premier caractère non numérique, donc `\"42px\"` devient `42`. Sans chiffres de tête, il renvoie `NaN`."
  },
  "q018": {
    "question": "Que fait l’enchaînement optionnel (`?.`) ?\n\n```\nuser?.address?.city\n```",
    "options": [
      "Lève une erreur si un élément manque",
      "Renvoie undefined en toute sécurité au lieu de lever une erreur quand une valeur est null ou undefined",
      "Supprime les propriétés manquantes",
      "Trie les clés de l’objet"
    ],
    "explanation": "Si la valeur avant `?.` est `null` ou `undefined`, toute l’expression devient `undefined` au lieu de lever une TypeError. Cela rend l’accès imbriqué sûr et lisible."
  },
  "q019": {
    "question": "Quel est le résultat de `\"5\" - 1` ?",
    "options": [
      "\"51\"",
      "4",
      "\"4\"",
      "NaN"
    ],
    "explanation": "Contrairement à `+`, l’opérateur `-` convertit toujours les opérandes en nombres. `\"5\" - 1` convertit `\"5\"` en `5`, donnant `4`."
  },
  "q020": {
    "question": "Quelle méthode renvoie un nouveau tableau ne contenant que les éléments qui passent un test ?",
    "options": [
      "slice",
      "filter",
      "find",
      "splice"
    ],
    "explanation": "`filter` conserve les éléments pour lesquels votre rappel renvoie une valeur truthy. `find` ne renvoie que la première correspondance, et `slice`/`splice` découpent des plages contiguës."
  },
  "q021": {
    "question": "Que fait `\"use strict\"` en haut d’un fichier ?",
    "options": [
      "Rend le code plus rapide",
      "Active le mode strict : les erreurs silencieuses (comme les variables non déclarées) deviennent des erreurs",
      "Force toutes les chaînes en majuscules",
      "Désactive la console"
    ],
    "explanation": "Le mode strict transforme les erreurs silencieuses courantes en erreurs levées — assigner à une variable non déclarée, par exemple — et interdit certaines syntaxes obsolètes. Les modules modernes tournent automatiquement en mode strict."
  },
  "q022": {
    "question": "Comment vérifier qu’un objet est une instance d’une classe/constructeur ?",
    "options": [
      "typeof obj === MyClass",
      "obj instanceof MyClass",
      "obj is MyClass",
      "MyClass.of(obj)"
    ],
    "explanation": "L’opérateur `instanceof` remonte la chaîne des prototypes et indique si le prototype du constructeur y figure. `[] instanceof Array` est `true`."
  },
  "q023": {
    "question": "Que renvoie `[1, 2, 3].reduce((sum, n) => sum + n, 0)` ?",
    "options": [
      "6",
      "3",
      "0",
      "[1, 2, 3]"
    ],
    "explanation": "`reduce` replie le tableau en une seule valeur : il démarre de la valeur initiale `0` et fait passer chaque élément dans le rappel. 0 + 1 + 2 + 3 = 6."
  },
  "q024": {
    "question": "Les littéraux de gabarit (avec des backticks) permettent de...",
    "options": [
      "Écrire des chaînes multilignes et y intégrer des ${expressions}",
      "Exécuter des requêtes SQL",
      "Définir des classes",
      "Ne contenir que du HTML"
    ],
    "explanation": "Les chaînes entre backticks peuvent s’étendre sur plusieurs lignes et interpoler des valeurs avec `${...}` : `` `Hello, ${name}!` ``. C’est le remplacement moderne de la concaténation avec `+`."
  },
  "q025": {
    "question": "Quel est le résultat de `console.log(Boolean([]))` ?",
    "options": [
      "false",
      "true",
      "undefined",
      "Error"
    ],
    "explanation": "Les tableaux sont des objets, et tous les objets sont truthy en JavaScript — même vides. `Boolean([])` vaut donc `true`. Seules les quelques valeurs falsy vues plus tôt se convertissent en `false`."
  },
  "q026": {
    "question": "Une fonction définie ainsi s’exécute immédiatement, une fois :\n\n```\n(function () { /* ... */ })();\n```\n\nComment l’appelle-t-on ?",
    "options": [
      "Un rappel",
      "Une IIFE (fonction immédiatement invoquée)",
      "Une fermeture",
      "Une fabrique"
    ],
    "explanation": "Une IIFE est une expression de fonction entourée de parenthèses et invoquée aussitôt. Avant les modules, c’était le moyen standard de créer un périmètre privé."
  },
  "q027": {
    "question": "Que fait `await` dans une fonction `async` ?",
    "options": [
      "Pause l’exécution jusqu’à ce que la Promise se règle, puis continue avec sa valeur",
      "Bloque tout le navigateur",
      "Démarre un nouveau thread",
      "Répète la fonction"
    ],
    "explanation": "`await` pause uniquement la fonction async courante (pas la page) jusqu’à la résolution de la Promise, puis reprend avec la valeur résolue. Si elle est rejetée, vous atterrissez dans `catch`."
  },
  "q028": {
    "question": "Comment gérer une Promise rejetée avec async/await ?",
    "options": [
      "Avec un bloc try/catch autour de l’await",
      "Avec `await.catch()`",
      "C’est impossible — ça plante",
      "Avec un switch"
    ],
    "explanation": "Une Promise rejetée attendue dans un `try` saute dans `catch`, comme une erreur levée. Sans catch, le rejet se propage à l’appelant de la fonction async."
  },
  "q029": {
    "question": "Quel est le résultat de `console.log(0.1 + 0.2 === 0.3)` ?",
    "options": [
      "true",
      "false",
      "Error",
      "undefined"
    ],
    "explanation": "Les nombres JavaScript sont des doubles IEEE-754, et 0.1 + 0.2 vaut en réalité 0.30000000000000004. Les comparaisons d’égalité en virgule flottante sont peu fiables — comparez avec une petite tolérance."
  },
  "q030": {
    "question": "Quelle affirmation sur `===` avec des objets est correcte ?",
    "options": [
      "Deux objets aux propriétés identiques sont ===",
      "Les objets sont === seulement s’ils partagent la même référence",
      "=== compare les objets en les convertissant en chaînes",
      "=== renvoie toujours false pour les objets"
    ],
    "explanation": "Pour les objets, `===` compare des références, pas des contenus : `const a = {}; a === {}` vaut `false`, mais `a === a` vaut `true`. L’égalité profonde exige un utilitaire ou une comparaison JSON."
  }
};
