// French questions. Keep the same ids, options order and correctIndex
// in every other language file - only the texts are translated.
export const questions = [
  {
    "id": 1,
    "question": "Quel mot-clé déclare une constante qui ne peut pas être réassignée ?",
    "options": [
      "var",
      "let",
      "const",
      "static"
    ],
    "correctIndex": 2,
    "explanation": "`const` crée une liaison en lecture seule. La réassigner lève une TypeError. Notez : les propriétés d’un objet `const` peuvent toujours être modifiées — seule la liaison elle-même est fixe."
  },
  {
    "id": 2,
    "question": "Qu’affiche ceci ?\n\nconsole.log(typeof null);",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "\"object\"",
      "\"string\""
    ],
    "correctIndex": 2,
    "explanation": "C’est un célèbre bogue historique du premier moteur JavaScript : `typeof null` vaut `\"object\"`. Il n’a jamais été corrigé, car le faire casserait du vieux code."
  },
  {
    "id": 3,
    "question": "Quelle est la différence entre `==` et `===` ?",
    "options": [
      "`===` est plus rapide",
      "`==` ne fonctionne qu’avec les nombres",
      "=== compare la valeur et le type, sans conversion",
      "Il n’y a aucune différence"
    ],
    "correctIndex": 2,
    "explanation": "`==` convertit les types avant de comparer (l’égalité \"souple\" : `1 == \"1\"` est vrai). `===` (égalité stricte) exige le même type et la même valeur, donc `1 === \"1\"` est faux."
  },
  {
    "id": 4,
    "question": "Qu’affiche ceci ?\n\nconsole.log(2 + \"2\");",
    "options": [
      "4",
      "\"22\"",
      "NaN",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Quand `+` a un opérande chaîne, JavaScript convertit l’autre opérande en chaîne et concatène : `2 + \"2\"` devient `\"22\"`."
  },
  {
    "id": 5,
    "question": "Quelle valeur JavaScript attribue-t-il automatiquement à une variable déclarée sans valeur initiale ?",
    "options": [
      "null",
      "undefined",
      "NaN",
      "false"
    ],
    "correctIndex": 1,
    "explanation": "`let x;` laisse `x` à `undefined`. `null` est différent — c’est une valeur que le programmeur définit délibérément pour dire \"pas d’objet ici\"."
  },
  {
    "id": 6,
    "question": "Quelle méthode de tableau crée un NOUVEAU tableau en transformant chaque élément ?",
    "options": [
      "forEach",
      "map",
      "push",
      "sort"
    ],
    "correctIndex": 1,
    "explanation": "`map` appelle votre fonction pour chaque élément et collecte les valeurs de retour dans un nouveau tableau. `forEach` se contente de boucler — il renvoie `undefined`."
  },
  {
    "id": 7,
    "question": "Dans une fonction fléchée, `this` est...",
    "options": [
      "Lié à l’élément cliqué",
      "Toujours l’objet global",
      "Pris lexicalement depuis le périmètre environnant",
      "Undefined"
    ],
    "correctIndex": 2,
    "explanation": "Les fonctions fléchées ne créent pas leur propre `this` — elles utilisent celui du périmètre où elles ont été définies. C’est pourquoi elles sont si pratiques dans les méthodes de classe et les rappels."
  },
  {
    "id": 8,
    "question": "Que renvoie toujours une fonction `async` ?",
    "options": [
      "La valeur de retour directement",
      "Une Promise",
      "undefined",
      "Un générateur"
    ],
    "correctIndex": 1,
    "explanation": "Une fonction `async` renvoie toujours une Promise. `return 5` dedans résout cette Promise avec `5`, et une erreur levée la rejette."
  },
  {
    "id": 9,
    "question": "Qu’est-ce qu’une fermeture (closure) ?",
    "options": [
      "Un moyen de fermer un fichier",
      "Une fonction qui conserve l’accès aux variables du lieu où elle a été créée, même après la fin de ce périmètre",
      "Un champ privé de classe",
      "Une balise fermante en HTML"
    ],
    "correctIndex": 1,
    "explanation": "Quand une fonction est créée dans une autre fonction, elle \"ferme\" les variables externes et les garde en vie. C’est ainsi que se construisent les compteurs, les fabriques et l’état privé en JS."
  },
  {
    "id": 10,
    "question": "Que se passe-t-il ici ?\n\nconsole.log(x);\nlet x = 10;",
    "options": [
      "Affiche 10",
      "Affiche undefined",
      "Affiche null",
      "Lève une ReferenceError"
    ],
    "correctIndex": 3,
    "explanation": "Les déclarations `let` et `const` sont hissées mais restent dans la \"zone morte temporaire\" jusqu’à ce que l’exécution les atteigne. Y accéder avant lève une ReferenceError."
  },
  {
    "id": 11,
    "question": "Quel est le résultat de `NaN === NaN` ?",
    "options": [
      "true",
      "false",
      "undefined",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "`NaN` n’est égal à rien — pas même à lui-même. Voilà pourquoi `NaN === NaN` est `false`. Utilisez `Number.isNaN(value)` pour le tester."
  },
  {
    "id": 12,
    "question": "Qu’affiche ceci ?\n\nconst [a, b] = [1, 2, 3];\nconsole.log(b);",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "La déstructuration de tableau prend les éléments par position : `a` reçoit `1`, `b` reçoit `2`. Le troisième élément (3) n’est tout simplement pas assigné ici."
  },
  {
    "id": 13,
    "question": "Que fait l’opérateur spread dans `[1, ...[2, 3], 4]` ?",
    "options": [
      "Ajoute le tableau [2, 3] comme un seul élément",
      "Multiplie les éléments",
      "Éparpille [2, 3] en éléments individuels, donnant [1, 2, 3, 4]",
      "Lève une erreur"
    ],
    "correctIndex": 2,
    "explanation": "`...` déballe un itérable en éléments individuels. `[1, ...[2, 3], 4]` produit `[1, 2, 3, 4]`. Le spread sert aussi à copier tableaux/objets sans muter l’original."
  },
  {
    "id": 14,
    "question": "Dans quel ordre ces lignes s’affichent-elles ?\n\nconsole.log(\"1\");\nsetTimeout(() => console.log(\"2\"), 0);\nconsole.log(\"3\");",
    "options": [
      "1, 2, 3",
      "1, 3, 2",
      "2, 1, 3",
      "3, 1, 2"
    ],
    "correctIndex": 1,
    "explanation": "Les rappels `setTimeout` attendent que la pile d’appels soit vide (la boucle d’événements). Les journaux synchrones partent donc en premier : 1, puis 3, et le rappel du minuteur en dernier : 2."
  },
  {
    "id": 15,
    "question": "Après ce code, pouvez-vous encore modifier l’objet ?\n\nconst user = { name: \"Sam\" };\nuser.name = \"Alex\";",
    "options": [
      "Non — les objets const sont figés",
      "Oui — const empêche seulement de réassigner la variable, pas de modifier ses propriétés",
      "Non — cela lève une erreur",
      "Oui, mais uniquement en mode strict"
    ],
    "correctIndex": 1,
    "explanation": "`const` empêche de réassigner la liaison (`user = {...}` lèverait une erreur), mais l’objet lui-même peut être modifié. Utilisez `Object.freeze(user)` pour le rendre vraiment immuable."
  },
  {
    "id": 16,
    "question": "Laquelle de ces valeurs est FALSY en JavaScript ?",
    "options": [
      "\"0\"",
      "[]",
      "{}",
      "\"\" (chaîne vide)"
    ],
    "correctIndex": 3,
    "explanation": "Il n’y a que quelques valeurs falsy : `false`, `0`, `\"\"`, `null`, `undefined` et `NaN`. Étonnamment, `[]` et `{}` sont truthy — même vides."
  },
  {
    "id": 17,
    "question": "Que renvoie `parseInt(\"42px\")` ?",
    "options": [
      "Error",
      "42",
      "NaN",
      "420"
    ],
    "correctIndex": 1,
    "explanation": "`parseInt` lit les chiffres de tête et s’arrête au premier caractère non numérique, donc `\"42px\"` devient `42`. Sans chiffres de tête, il renvoie `NaN`."
  },
  {
    "id": 18,
    "question": "Que fait l’enchaînement optionnel (`?.`) ?\n\nuser?.address?.city",
    "options": [
      "Lève une erreur si un élément manque",
      "Renvoie undefined en toute sécurité au lieu de lever une erreur quand une valeur est null ou undefined",
      "Supprime les propriétés manquantes",
      "Trie les clés de l’objet"
    ],
    "correctIndex": 1,
    "explanation": "Si la valeur avant `?.` est `null` ou `undefined`, toute l’expression devient `undefined` au lieu de lever une TypeError. Cela rend l’accès imbriqué sûr et lisible."
  },
  {
    "id": 19,
    "question": "Quel est le résultat de `\"5\" - 1` ?",
    "options": [
      "\"51\"",
      "4",
      "\"4\"",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "Contrairement à `+`, l’opérateur `-` convertit toujours les opérandes en nombres. `\"5\" - 1` convertit `\"5\"` en `5`, donnant `4`."
  },
  {
    "id": 20,
    "question": "Quelle méthode renvoie un nouveau tableau ne contenant que les éléments qui passent un test ?",
    "options": [
      "slice",
      "filter",
      "find",
      "splice"
    ],
    "correctIndex": 1,
    "explanation": "`filter` conserve les éléments pour lesquels votre rappel renvoie une valeur truthy. `find` ne renvoie que la première correspondance, et `slice`/`splice` découpent des plages contiguës."
  },
  {
    "id": 21,
    "question": "Que fait `\"use strict\"` en haut d’un fichier ?",
    "options": [
      "Rend le code plus rapide",
      "Active le mode strict : les erreurs silencieuses (comme les variables non déclarées) deviennent des erreurs",
      "Force toutes les chaînes en majuscules",
      "Désactive la console"
    ],
    "correctIndex": 1,
    "explanation": "Le mode strict transforme les erreurs silencieuses courantes en erreurs levées — assigner à une variable non déclarée, par exemple — et interdit certaines syntaxes obsolètes. Les modules modernes tournent automatiquement en mode strict."
  },
  {
    "id": 22,
    "question": "Comment vérifier qu’un objet est une instance d’une classe/constructeur ?",
    "options": [
      "typeof obj === MyClass",
      "obj instanceof MyClass",
      "obj is MyClass",
      "MyClass.of(obj)"
    ],
    "correctIndex": 1,
    "explanation": "L’opérateur `instanceof` remonte la chaîne des prototypes et indique si le prototype du constructeur y figure. `[] instanceof Array` est `true`."
  },
  {
    "id": 23,
    "question": "Que renvoie `[1, 2, 3].reduce((sum, n) => sum + n, 0)` ?",
    "options": [
      "6",
      "3",
      "0",
      "[1, 2, 3]"
    ],
    "correctIndex": 0,
    "explanation": "`reduce` replie le tableau en une seule valeur : il démarre de la valeur initiale `0` et fait passer chaque élément dans le rappel. 0 + 1 + 2 + 3 = 6."
  },
  {
    "id": 24,
    "question": "Les littéraux de gabarit (avec des backticks) permettent de...",
    "options": [
      "Écrire des chaînes multilignes et y intégrer des ${expressions}",
      "Exécuter des requêtes SQL",
      "Définir des classes",
      "Ne contenir que du HTML"
    ],
    "correctIndex": 0,
    "explanation": "Les chaînes entre backticks peuvent s’étendre sur plusieurs lignes et interpoler des valeurs avec `${...}` : `` `Hello, ${name}!` ``. C’est le remplacement moderne de la concaténation avec `+`."
  },
  {
    "id": 25,
    "question": "Quel est le résultat de `console.log(Boolean([]))` ?",
    "options": [
      "false",
      "true",
      "undefined",
      "Error"
    ],
    "correctIndex": 1,
    "explanation": "Les tableaux sont des objets, et tous les objets sont truthy en JavaScript — même vides. `Boolean([])` vaut donc `true`. Seules les quelques valeurs falsy vues plus tôt se convertissent en `false`."
  },
  {
    "id": 26,
    "question": "Une fonction définie ainsi s’exécute immédiatement, une fois :\n\n(function () { /* ... */ })();\n\nComment l’appelle-t-on ?",
    "options": [
      "Un rappel",
      "Une IIFE (fonction immédiatement invoquée)",
      "Une fermeture",
      "Une fabrique"
    ],
    "correctIndex": 1,
    "explanation": "Une IIFE est une expression de fonction entourée de parenthèses et invoquée aussitôt. Avant les modules, c’était le moyen standard de créer un périmètre privé."
  },
  {
    "id": 27,
    "question": "Que fait `await` dans une fonction `async` ?",
    "options": [
      "Pause l’exécution jusqu’à ce que la Promise se règle, puis continue avec sa valeur",
      "Bloque tout le navigateur",
      "Démarre un nouveau thread",
      "Répète la fonction"
    ],
    "correctIndex": 0,
    "explanation": "`await` pause uniquement la fonction async courante (pas la page) jusqu’à la résolution de la Promise, puis reprend avec la valeur résolue. Si elle est rejetée, vous atterrissez dans `catch`."
  },
  {
    "id": 28,
    "question": "Comment gérer une Promise rejetée avec async/await ?",
    "options": [
      "Avec un bloc try/catch autour de l’await",
      "Avec `await.catch()`",
      "C’est impossible — ça plante",
      "Avec un switch"
    ],
    "correctIndex": 0,
    "explanation": "Une Promise rejetée attendue dans un `try` saute dans `catch`, comme une erreur levée. Sans catch, le rejet se propage à l’appelant de la fonction async."
  },
  {
    "id": 29,
    "question": "Quel est le résultat de `console.log(0.1 + 0.2 === 0.3)` ?",
    "options": [
      "true",
      "false",
      "Error",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Les nombres JavaScript sont des doubles IEEE-754, et 0.1 + 0.2 vaut en réalité 0.30000000000000004. Les comparaisons d’égalité en virgule flottante sont peu fiables — comparez avec une petite tolérance."
  },
  {
    "id": 30,
    "question": "Quelle affirmation sur `===` avec des objets est correcte ?",
    "options": [
      "Deux objets aux propriétés identiques sont ===",
      "Les objets sont === seulement s’ils partagent la même référence",
      "=== compare les objets en les convertissant en chaînes",
      "=== renvoie toujours false pour les objets"
    ],
    "correctIndex": 1,
    "explanation": "Pour les objets, `===` compare des références, pas des contenus : `const a = {}; a === {}` vaut `false`, mais `a === a` vaut `true`. L’égalité profonde exige un utilitaire ou une comparaison JSON."
  },
  {
    "id": 31,
    "question": "Dans le code \"let a = 10; let b = a; b = 20;\", quelle est la valeur de a ?",
    "options": [
      "10",
      "20",
      "undefined",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs primitives sont copiées par valeur. Assigner à b ne change pas a, donc la réaffectation de b laisse a égal à 10."
  },
  {
    "id": 32,
    "question": "Dans le code \"const a = { n: 1 }; const b = a; b.n = 2;\", quelle est la valeur de a.n ?",
    "options": [
      "1",
      "undefined",
      "2",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Les liaisons d'objets référencent le même objet. Modifier via b change l'objet auquel a fait référence aussi."
  },
  {
    "id": 33,
    "question": "Quelle affirmation à propos d'une liaison const à un objet est vraie ?",
    "options": [
      "L'objet ne peut pas être muté",
      "Toutes les propriétés deviennent en lecture seule",
      "Elle peut être réaffectée une seule fois",
      "La liaison ne peut pas être réaffectée, mais les propriétés de l'objet peuvent être mutées"
    ],
    "correctIndex": 3,
    "explanation": "const empêche de réaffecter l'identifiant, pas de muter l'objet qu'il référence. L'affectation de propriétés reste autorisée, sauf si la propriété est rendue non écrasable."
  },
  {
    "id": 34,
    "question": "Pourquoi \"abc\".toUpperCase() peut-il fonctionner alors que les chaînes sont des primitives ?",
    "options": [
      "Les primitives de type chaîne sont en réalité des objets mutables",
      "JavaScript crée un String temporaire pour l'accès aux propriétés",
      "Les méthodes de chaîne mutent la valeur primitive d'origine",
      "toUpperCase n'est disponible qu'après avoir appelé Object.assign"
    ],
    "correctIndex": 1,
    "explanation": "L'accès aux propriétés sur un primitive le place temporairement dans un wrapper correspondant. La méthode renvoie une nouvelle chaîne et ne mute pas la primitive."
  },
  {
    "id": 35,
    "question": "Que signifie l'affectation obj.x = null ?",
    "options": [
      "x a volontairement aucune valeur d'objet",
      "x crée un nouvel objet",
      "x devient indéclaré",
      "x est converti en nombre zéro"
    ],
    "correctIndex": 0,
    "explanation": "La valeur null est une primitive couramment utilisée pour représenter une absence volontaire d'objet. La propriété existe toujours sur l'objet."
  },
  {
    "id": 36,
    "question": "Quelle affirmation concernant les valeurs Symbol est correcte ?",
    "options": [
      "Deux Symboles avec la même description sont égaux",
      "Les Symboles sont des wrappers d'objets autour de chaînes",
      "Les Symboles sont automatiquement convertis en chaînes lors d'une concaténation de chaînes",
      "Chaque appel à Symbol() crée une valeur primitive unique qui peut servir de clé d'objet"
    ],
    "correctIndex": 3,
    "explanation": "Chaque appel à Symbol() produit une valeur primitive unique. Les Symboles sont utiles comme clés de propriétés non chaînes, et des descriptions identiques ne rendent pas deux symboles égaux."
  },
  {
    "id": 37,
    "question": "Que se passe-t-il dans un calcul qui mélange BigInt et Number, comme \"1n + 2\" ?",
    "options": [
      "3",
      "3n",
      "Une TypeError",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs BigInt et Number ne peuvent pas être mélangées directement dans un calcul. Les opérandes doivent être convertis explicitement, mais cela peut perdre en précision."
  },
  {
    "id": 38,
    "question": "Quel est le résultat de Number(\"   \") ?",
    "options": [
      "NaN",
      "0",
      "Infinity",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "La conversion numérique d'une chaîne contenant uniquement des espaces produit zéro. Une chaîne non vide avec des caractères non numériques produirait plutôt NaN."
  },
  {
    "id": 39,
    "question": "Quelle expression convertit explicitement une valeur en nombre ?",
    "options": [
      "+value",
      "!!value",
      "typeof value",
      "value.toString()"
    ],
    "correctIndex": 0,
    "explanation": "Le plus unaire applique une conversion numérique à son opérande. La double négation convertit en booléen, typeof renvoie une chaîne, et toString convertit en chaîne."
  },
  {
    "id": 40,
    "question": "Quelle valeur est falsy dans un contexte booléen ?",
    "options": [
      "[]",
      "{}",
      "NaN",
      "function () {}"
    ],
    "correctIndex": 2,
    "explanation": "NaN est l'une des valeurs falsy de JavaScript. Les tableaux vides, les objets vides et les fonctions sont truthy (vrais) car ce sont des objets ou des fonctions appelables."
  },
  {
    "id": 41,
    "question": "Pourquoi une instruction if dont la condition est un tableau vide exécute-t-elle son corps ?",
    "options": [
      "Les tableaux vides sont falsy",
      "JavaScript compare la longueur du tableau à zéro",
      "Les tableaux sont convertis en null dans les conditions",
      "Un tableau vide est un objet, et les objets sont truthy"
    ],
    "correctIndex": 3,
    "explanation": "Les tableaux sont des objets, et les objets ordinaires sont toujours truthy (vrais). La condition vérifie la valeur du tableau elle-même, pas la présence d'éléments."
  },
  {
    "id": 42,
    "question": "Que fait le code const x = 0 || \"fallback\" ; pour assigner à x ?",
    "options": [
      "true",
      "false",
      "0",
      "\"fallback\""
    ],
    "correctIndex": 3,
    "explanation": "Le OU logique renvoie un opérande, pas nécessairement un booléen. Comme 0 est falsy (faux), l'expression renvoie l'opérande de droite, \"fallback\"."
  },
  {
    "id": 43,
    "question": "Que retourne l'expression user && user.name lorsque user est null ?",
    "options": [
      "TypeError",
      "undefined",
      "null",
      "false"
    ],
    "correctIndex": 2,
    "explanation": "Le ET logique court-circuite lorsque l'opérande de gauche est falsy. Comme null est falsy, l'opérande de droite n'est jamais évalué et null est renvoyé."
  },
  {
    "id": 44,
    "question": "Quel est le résultat de 0 ?? 10 ?",
    "options": [
      "0",
      "10",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "La coalescence nullish (??) renvoie l'opérande de droite uniquement si l'opérande de gauche est null ou undefined. Zéro n'est ni l'un ni l'autre, donc 0 est renvoyé."
  },
  {
    "id": 45,
    "question": "Pour un objet ordinaire sans méthode de conversion personnalisée, quelle méthode est essayée en premier pour la coercition de chaîne ?",
    "options": [
      "valueOf()",
      "toString()",
      "toJSON()",
      "constructor()"
    ],
    "correctIndex": 1,
    "explanation": "Avec un indice de chaîne, la conversion d'objet en primitive ordinaire essaie d'abord toString avant valueOf. Une méthode personnalisée Symbol.toPrimitive prendrait le pas si elle existait."
  },
  {
    "id": 46,
    "question": "Dans une fonction, quelle portée une déclaration var appartient-elle ?",
    "options": [
      "Uniquement le bloc le plus proche",
      "Uniquement l'instruction actuelle",
      "La fonction englobante, ou la portée globale si elle est en dehors d'une fonction",
      "Uniquement le fichier qui la déclare"
    ],
    "correctIndex": 2,
    "explanation": "Les déclarations var sont à portée de fonction (function-scoped) plutôt qu'à portée de bloc (block-scoped). Des blocs comme if et for ne créent pas de portée var séparée."
  },
  {
    "id": 47,
    "question": "Dans une fonction, que vaut console.log(x) ; var x = 3 ; ?",
    "options": [
      "undefined",
      "3",
      "ReferenceError",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "La liaison var est hisse au début de sa portée de fonction avec une valeur initiale de undefined. L'affectation à 3 se produit après le log."
  },
  {
    "id": 48,
    "question": "Pourquoi une déclaration de fonction peut-elle être appelée avant sa position textuelle dans la même portée ?",
    "options": [
      "Une déclaration de fonction est enveloppée dans une Promise",
      "JavaScript la traite comme une méthode de classe",
      "Les déclarations de fonction ne s'exécutent qu'après une frontière await",
      "La déclaration est hisse avec sa valeur de fonction lors de l'instanciation"
    ],
    "correctIndex": 3,
    "explanation": "Les déclarations de fonction sont hisses avec leur valeur de fonction initialisée. Cela rend la fonction callable avant que la déclaration n'apparaisse dans l'ordre source."
  },
  {
    "id": 49,
    "question": "Que se passe-t-il généralement lorsqu'une expression de fonction assignée avec const est appelée avant sa ligne de définition ?",
    "options": [
      "Cela fonctionne toujours parce que les expressions de fonction hissent leurs valeurs",
      "La liaison const n'est pas initialisée tant que l'expression n'est pas évaluée, donc l'accès lève une erreur",
      "Elle renvoie undefined et l'appel est ignoré",
      "Cela cause toujours une SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "Une expression de fonction n'est pas hisse comme une déclaration de fonction. Avec const, la liaison n'est pas initialisée tant que l'initialiseur n'a pas été exécuté, donc un accès anticipé lève une erreur."
  },
  {
    "id": 50,
    "question": "Dans le code const f = function g() { return g === f; }; f(); que renvoie-t-on ?",
    "options": [
      "SyntaxError",
      "false",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Une expression de fonction nommée crée une liaison interne pour son propre nom. Ici, g et f désignent tous deux le même objet de fonction."
  },
  {
    "id": 51,
    "question": "Quelle est la valeur de sum.length pour function sum(a, b = 0, ...rest) {} ?",
    "options": [
      "0",
      "2",
      "3",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "La propriété length d'une fonction compte les paramètres situés avant le premier avec une valeur par défaut. Seul a est concerné, donc sum.length vaut 1."
  },
  {
    "id": 52,
    "question": "Quelle fonctionnalité permet à une fonction interne de conserver l'accès à une variable externe après le retour de la fonction externe ?",
    "options": [
      "Une fermeture (closure)",
      "Une chaîne de prototypes",
      "La boucle d'événements (event loop)",
      "Une file de rappel (callback queue)"
    ],
    "correctIndex": 0,
    "explanation": "Une fermeture est une fonction associée à son environnement lexical. La fonction interne peut continuer de lire les variables de cet environnement après la fin de l'appel externe."
  },
  {
    "id": 53,
    "question": "À quoi une fermeture conserve-t-elle l'accès ?",
    "options": [
      "Une copie de chaque valeur au moment de la création",
      "Les liaisons de variables de son environnement lexical",
      "Un instantané de la pile d'appels",
      "Uniquement les variables globales"
    ],
    "correctIndex": 1,
    "explanation": "Une fermeture capture des liaisons, pas des copies indépendantes des valeurs. Si une liaison capturée change plus tard, la fermeture observe la nouvelle valeur."
  },
  {
    "id": 54,
    "question": "Après la boucle for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i)); }, que s'affiche ?",
    "options": [
      "0, 1, 2",
      "0, 0, 0",
      "3, 3, 3",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "var crée une seule liaison à portée de fonction partagée par tous les rappels. Les minuteries s'exécutent après la fin de la boucle, quand i vaut 3."
  },
  {
    "id": 55,
    "question": "Après la boucle for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i)); }, que s'affiche ?",
    "options": [
      "3, 3, 3",
      "ReferenceError après la boucle",
      "0, 0, 0",
      "0, 1, 2"
    ],
    "correctIndex": 3,
    "explanation": "Une déclaration let dans une boucle for crée une nouvelle liaison à chaque itération. Chaque rappel ferme sur sa propre valeur i."
  },
  {
    "id": 56,
    "question": "Quel est un but courant d'une IIFE (Immediately Invoked Function Expression) dans le code de script ?",
    "options": [
      "Exécuter le code immédiatement dans sa propre portée et éviter la pollution globale",
      "Convertir n'importe quelle fonction en fonction asynchrone",
      "Forcer le mode strict pour tout le programme",
      "Créer une nouvelle chaîne de prototypes"
    ],
    "correctIndex": 0,
    "explanation": "Une Immediately Invoked Function Expression s'exécute dès qu'elle est définie. Ses variables locales restent en dehors de l'espace de noms global."
  },
  {
    "id": 57,
    "question": "Quelle fonction fléchée retourne un littéral d'objet avec une propriété x égale à 1 ?",
    "options": [
      "const f = () => { x: 1 };",
      "const f = () => ({ x: 1 });",
      "const f = () => new { x: 1 };",
      "const f = () => x: 1;"
    ],
    "correctIndex": 1,
    "explanation": "Les parenthèses autour du littéral d'objet le rendent une expression plutôt qu'un corps de fonction. Sans elles, les accolades sont analysées comme un bloc et la fonction renvoie undefined."
  },
  {
    "id": 58,
    "question": "Quel type de fonction n'a pas de propriété prototype propre et ne peut pas être utilisé avec new ?",
    "options": [
      "Une déclaration de fonction",
      "Une expression de fonction",
      "Une fonction fléchée (arrow function)",
      "Une méthode d'objet"
    ],
    "correctIndex": 2,
    "explanation": "Les fonctions fléchées ne sont pas des constructeurs et n'ont pas de propriété prototype propre. Utiliser new avec une fonction fléchée lève une TypeError."
  },
  {
    "id": 59,
    "question": "Dans une fonction fléchée, à quoi la variable arguments fait-elle référence ?",
    "options": [
      "Un nouvel tableau contenant uniquement les paramètres de la flèche",
      "Un objet vide",
      "Une Map des noms de paramètres",
      "L'objet arguments de la fonction englobante non-fléchée la plus proche"
    ],
    "correctIndex": 3,
    "explanation": "Les fonctions fléchées ne créent pas leur propre liaison arguments. Une référence à l'intérieur d'une fonction fléchée est résolue vers la fonction englobante la plus proche qui en possède une."
  },
  {
    "id": 60,
    "question": "Comment un paramètre rest tel que ...nums est-il représenté dans le corps de la fonction ?",
    "options": [
      "Un vrai tableau (Array)",
      "Un objet semblable à un tableau sans length",
      "Une chaîne",
      "Uniquement un itérateur, sans index"
    ],
    "correctIndex": 0,
    "explanation": "Un paramètre rest collecte les arguments restants dans un véritable tableau (Array). Les méthodes et l'indexation de ce tableau peuvent être utilisées directement."
  },
  {
    "id": 61,
    "question": "Pour function f(x = 5) { return x; }, que retourne f(null) ?",
    "options": [
      "5",
      "null",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs par défaut des paramètres s'appliquent lorsque l'argument est undefined, pas lorsqu'il est null. Passer null fait que x vaut null."
  },
  {
    "id": 62,
    "question": "Pour let n = 1; function f(x = n) { return x; } n = 2; f(); que retourne-t-on ?",
    "options": [
      "1",
      "undefined",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "Une expression de paramètre par défaut est évaluée lorsque la fonction est appelée. Puisque n vaut 2 au moment de l'appel, x devient 2."
  },
  {
    "id": 63,
    "question": "Quel ordre de paramètres est généralement le plus prévisible lorsque des valeurs par défaut sont utilisées ?",
    "options": [
      "Placer les paramètres avec valeur par défaut avant les paramètres requis",
      "Placer les paramètres rest avant les paramètres avec valeur par défaut",
      "Utiliser les valeurs par défaut uniquement après le paramètre rest",
      "Placer les paramètres requis avant les paramètres avec valeur par défaut"
    ],
    "correctIndex": 3,
    "explanation": "Les arguments sont assignés de gauche à droite, donc placer les paramètres requis en premier évite des trous surprenants. Un appelant peut toujours passer undefined pour demander explicitement une valeur par défaut."
  },
  {
    "id": 64,
    "question": "Pour function f({ x = 1 } = {}) { return x; }, que retourne f() ?",
    "options": [
      "1",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "L'objet vide par défaut évite la déstructuration de undefined. La valeur par défaut de la propriété fournit alors 1 lorsque x est absent."
  },
  {
    "id": 65,
    "question": "Quelle opération fonctionne directement sur l'objet arguments d'une fonction normale ?",
    "options": [
      "arguments.map(callback)",
      "arguments.slice(1)",
      "arguments.length",
      "arguments.includes(value)"
    ],
    "correctIndex": 2,
    "explanation": "L'objet arguments est semblable à un tableau : il a des entrées indexées et une propriété length. Il n'hérite pas des méthodes de Array telles que map, slice ou includes."
  },
  {
    "id": 66,
    "question": "Dans un code non strict avec des paramètres simples, modifier arguments[0] peut aussi modifier le premier paramètre. Quelle fonctionnalité empêche ce comportement mappé ?",
    "options": [
      "Utiliser deux paramètres",
      "Ajouter un paramètre par défaut ou un paramètre rest",
      "Appeler avec moins d'arguments",
      "Renvoyer tôt"
    ],
    "correctIndex": 1,
    "explanation": "Les listes de paramètres simples peuvent créer un objet arguments mappé. Les paramètres par défaut, rest ou déstructurés rendent l'objet arguments non mappé."
  },
  {
    "id": 67,
    "question": "Où une directive use strict peut-elle activer le mode strict pour un script ou une fonction entier ?",
    "options": [
      "Après n'importe quelle instruction exécutable",
      "Uniquement dans les constructeurs de classe",
      "Uniquement dans les modules",
      "En haut d'un script ou en haut du corps d'une fonction"
    ],
    "correctIndex": 3,
    "explanation": "Une directive de mode strict doit apparaître avant les autres instructions de son script ou de son corps de fonction. Les modules sont déjà strict par défaut."
  },
  {
    "id": 68,
    "question": "Que se passe-t-il en mode strict lorsqu'un code affecte à un identifiant indéclaré ?",
    "options": [
      "Une ReferenceError",
      "Une nouvelle variable globale",
      "Une variable locale",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Le mode strict transforme une création globale erronée en erreur. Affecter à un identifiant indéclaré lève une ReferenceError."
  },
  {
    "id": 69,
    "question": "Dans une fonction simple (plain function) en mode strict appelée comme f(), quelle est la valeur de this ?",
    "options": [
      "L'objet global",
      "undefined",
      "La fonction elle-même",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "En mode strict, this n'est pas enveloppé (boxed) ni remplacé par l'objet global pour un appel non lié. Il reste à undefined."
  },
  {
    "id": 70,
    "question": "Pour l'appel obj.method(), que vaut this dans une fonction ordinaire utilisée comme méthode ?",
    "options": [
      "L'objet de la fonction méthode",
      "L'objet global",
      "L'objet situé avant le point",
      "Toujours undefined"
    ],
    "correctIndex": 2,
    "explanation": "Un appel de méthode utilise l'objet récepteur comme this. Dans obj.method(), le récepteur est obj."
  },
  {
    "id": 71,
    "question": "Pourquoi une méthode détachée peut-elle perdre son récepteur d'origine ?",
    "options": [
      "Les méthodes stockent définitivement leur récepteur d'origine",
      "Les propriétés d'objet sont copiées lors de l'accès",
      "this est ignoré dans les fonctions ordinaires",
      "this est déterminé par le site d'appel, et non par l'endroit où la fonction a été définie"
    ],
    "correctIndex": 3,
    "explanation": "Pour les fonctions ordinaires, this provient de la manière dont la fonction est appelée. Supprimer la forme d'appel obj.method() supprime obj comme récepteur."
  },
  {
    "id": 72,
    "question": "Quel appel définit this sur user et passe 1 et 2 comme arguments séparés à fn ?",
    "options": [
      "fn.call(user, [1, 2])",
      "fn.apply(user, 1, 2)",
      "fn.call(user, 1, 2)",
      "fn.bind([1, 2], user)"
    ],
    "correctIndex": 2,
    "explanation": "Function.prototype.call prend le thisArg en premier, puis les arguments individuels. La forme tableau est utilisée par apply."
  },
  {
    "id": 73,
    "question": "Quelle méthode invoque une fonction avec un thisArg choisi et une liste de type tableau d'arguments ?",
    "options": [
      "call",
      "apply",
      "bind",
      "valueOf"
    ],
    "correctIndex": 1,
    "explanation": "apply invoque la fonction immédiatement en utilisant un tableau ou un objet semblable à un tableau pour les arguments. call reçoit des valeurs d'arguments séparées, et bind renvoie une nouvelle fonction."
  },
  {
    "id": 74,
    "question": "Que retourne fn.bind(obj) ?",
    "options": [
      "La valeur de retour immédiate de fn",
      "Une nouvelle fonction liée avec this fixé à obj",
      "Un objet simple enveloppant fn",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "bind n'appelle pas la fonction immédiatement. Il renvoie une nouvelle fonction qui, lorsqu'elle est invoquée, a son this fixé à l'objet fourni."
  },
  {
    "id": 75,
    "question": "Lorsqu'une fonction normale est utilisée avec new, à quoi this fait-il référence pendant la construction ?",
    "options": [
      "La nouvelle instance créée",
      "L'objet global",
      "La fonction de l'appelant",
      "L'objet prototype lui-même"
    ],
    "correctIndex": 0,
    "explanation": "L'opérateur new crée un nouvel objet et appelle le constructeur avec this lié à cet objet. Les champs d'instance sont souvent ajoutés via this."
  },
  {
    "id": 76,
    "question": "Si un constructeur appelé avec new retourne explicitement une valeur primitive, que se passe-t-il ?",
    "options": [
      "La primitive est renvoyée",
      "La nouvelle instance créée est renvoyée",
      "Une TypeError est levée",
      "undefined est renvoyé"
    ],
    "correctIndex": 1,
    "explanation": "Un constructeur peut remplacer le résultat uniquement en renvoyant un objet. Une primitive renvoyée est ignorée, donc la nouvelle instance créée est renvoyée."
  },
  {
    "id": 77,
    "question": "Pourquoi une fonction récursive a-t-elle besoin d'un cas de base ?",
    "options": [
      "Pour rendre la fonction asynchrone",
      "Pour lier this à l'appelant",
      "Pour arrêter les appels récursifs et prévenir une croissance illimitée de la pile",
      "Pour activer les paramètres rest"
    ],
    "correctIndex": 2,
    "explanation": "Un cas de base donne à la récursivité une condition d'arrêt. Sans lui, les appels continuent de s'accumuler jusqu'à ce que le moteur épuise la pile d'appels."
  },
  {
    "id": 78,
    "question": "Quelle erreur résulte généralement d'une récursion qui ne parvient jamais à un cas de base ?",
    "options": [
      "RangeError ou InternalError pour une trop grande profondeur de récursivité",
      "SyntaxError pour une récursion invalide",
      "TypeError pour l'appel d'une fonction",
      "ReferenceError pour un this manquant"
    ],
    "correctIndex": 0,
    "explanation": "Des appels récursifs excessifs épuisent la pile d'appels. Selon le moteur, l'erreur signalée est un RangeError ou un InternalError."
  },
  {
    "id": 79,
    "question": "Quelle affirmation décrit le mieux une fonction pure (pure function) ?",
    "options": [
      "Elle renvoie toujours une Promise",
      "Elle modifie toujours ses entrées",
      "Elle doit utiliser la récursivité",
      "Elle renvoie le même résultat pour les mêmes entrées et n'a aucun effet de bord observable"
    ],
    "correctIndex": 3,
    "explanation": "La pureté signifie un résultat déterministe pour les mêmes entrées et aucun effet de bord observable tel que la mutation de l'état externe."
  },
  {
    "id": 80,
    "question": "Quelle affirmation concernant les déclarations de fonction et les expressions de fonction est correcte ?",
    "options": [
      "Une déclaration de fonction peut être passée directement comme argument dans tous les cas",
      "Une expression de fonction produit une valeur de fonction et peut être utilisée là où une expression est attendue",
      "Seules les déclarations de fonction async sont des expressions",
      "Les déclarations et les expressions ont une grammaire identique"
    ],
    "correctIndex": 1,
    "explanation": "Une expression de fonction s'évalue en un objet Function, elle peut donc être assignée, passée comme argument ou invoquée immédiatement. Une déclaration est une forme de déclaration."
  },
  {
    "id": 81,
    "question": "Dans un littéral d'objet, que fait une clé de propriété calculée comme { [key]: 1 } lorsque key vaut 'score' ?",
    "options": [
      "Elle crée une propriété nommée littéralement key",
      "Elle crée une propriété nommée littéralement [key]",
      "Elle crée une propriété nommée score",
      "Elle produit une erreur de syntaxe"
    ],
    "correctIndex": 2,
    "explanation": "Les crochets autour d'une clé amènent JavaScript à évaluer l'expression et à utiliser son résultat comme clé de propriété. Comme key contient 'score', le nom de la propriété est score."
  },
  {
    "id": 82,
    "question": "Dans un littéral d'objet, que signifie la forme abrégée { name } ?",
    "options": [
      "Elle crée une propriété dont la valeur est la chaîne name",
      "C'est la même chose que { name: name } en utilisant la variable nommée name",
      "Elle crée une méthode qui renvoie toujours la chaîne name",
      "Elle crée une propriété dont la clé est un symbole"
    ],
    "correctIndex": 1,
    "explanation": "Les propriétés abrégées prennent leur valeur dans une variable portant le même nom. L'objet reçoit une propriété propre nommée name dont la valeur est celle de cette variable."
  },
  {
    "id": 83,
    "question": "Que utilise Object.create(proto) comme prototype du nouvel objet ?",
    "options": [
      "Une copie superficielle de proto comme propriétés propres",
      "Toujours Object.prototype",
      "null, parce qu'aucun parent ne peut être fourni",
      "Un objet dont le prototype interne est proto"
    ],
    "correctIndex": 3,
    "explanation": "Object.create affecte le premier argument au slot interne [[Prototype]] du nouvel objet. Il ne copie pas les propriétés de proto sur le nouvel objet."
  },
  {
    "id": 84,
    "question": "Quelle vérification renvoie false pour les propriétés héritées ?",
    "options": [
      "key in obj",
      "Object.hasOwn(obj, key)",
      "obj[key] !== undefined",
      "Reflect.has(obj, key)"
    ],
    "correctIndex": 1,
    "explanation": "Object.hasOwn n'examine que les propriétés propres. L'opérateur in et Reflect.has parcourent aussi la chaîne de prototypes, et une vérification de valeur ne peut pas distinguer une propriété héritée d'une propriété absente lorsque la valeur est undefined."
  },
  {
    "id": 85,
    "question": "Lors de la lecture de obj.missing alors que cette clé n'est pas une propriété propre, que se passe-t-il par défaut ?",
    "options": [
      "La lecture lève toujours une ReferenceError",
      "Le moteur crée automatiquement une nouvelle propriété propre",
      "Le moteur suit la chaîne de prototypes jusqu'à ce que la clé soit trouvée ou que la chaîne se termine",
      "La lecture renvoie Object.prototype quelle que soit la chaîne"
    ],
    "correctIndex": 2,
    "explanation": "La recherche d'une propriété examine d'abord l'objet lui-même, puis chaque objet de la chaîne de prototypes. Si aucune correspondance n'est trouvée avant null, le résultat est undefined."
  },
  {
    "id": 86,
    "question": "Quel appel renvoie le prototype interne de obj ?",
    "options": [
      "Object.getPrototypeOf(obj)",
      "obj.constructor.prototype",
      "Object.prototype",
      "Object.getOwnPropertyDescriptor(obj)"
    ],
    "correctIndex": 0,
    "explanation": "Object.getPrototypeOf lit le [[Prototype]] interne d'un objet. La propriété constructor peut être masquée, donc obj.constructor.prototype n'est pas un substitut fiable."
  },
  {
    "id": 87,
    "question": "Pourquoi évite-t-on souvent Object.setPrototypeOf sur des objets déjà utilisés ?",
    "options": [
      "Il gèle définitivement l'objet",
      "Il convertit toutes les propriétés de données en accesseurs",
      "Modifier le prototype interne après la création peut déoptimiser les moteurs qui reposent sur des formes stables",
      "Il supprime d'abord toutes les propriétés propres"
    ],
    "correctIndex": 2,
    "explanation": "Modifier le prototype interne après la création peut invalider les hypothèses du moteur sur la disposition de l'objet. Il est généralement préférable de créer le bon prototype dès le départ avec Object.create ou une classe."
  },
  {
    "id": 88,
    "question": "Quelle affirmation décrit le mieux ce que fait new C() pour une fonction constructeur normale ?",
    "options": [
      "Elle appelle C avec this défini sur l'objet global et renvoie undefined",
      "Elle crée un nouvel objet ayant C.prototype pour prototype, appelle C avec cet objet comme this et renvoie l'objet",
      "Elle copie toutes les propriétés statiques de C sur un objet ordinaire",
      "Elle ne fonctionne que lorsque C est une fonction fléchée"
    ],
    "correctIndex": 1,
    "explanation": "Un nouvel objet dont le prototype est C.prototype est créé, le constructeur s'exécute avec cet objet comme this et les retours primitifs sont ignorés. Si le constructeur renvoie un objet, c'est cet objet qui devient le résultat."
  },
  {
    "id": 89,
    "question": "Par défaut, que vérifie obj instanceof C ?",
    "options": [
      "Si obj a été créé par le texte source exact de C",
      "Si obj possède une propriété propre nommée prototype",
      "Si C possède une propriété propre nommée constructor",
      "Si C.prototype apparaît quelque part dans la chaîne de prototypes de obj"
    ],
    "correctIndex": 3,
    "explanation": "La vérification ordinaire de instanceof parcourt la chaîne de prototypes de obj et cherche C.prototype. Les relations de prototype peuvent être modifiées, donc la vérification porte sur la chaîne plutôt que sur l'historique de création."
  },
  {
    "id": 90,
    "question": "Comment une classe peut-elle personnaliser le résultat de value instanceof MyClass ?",
    "options": [
      "Définir une méthode statique [Symbol.hasInstance](value)",
      "Définir une méthode d'instance nommée instanceof",
      "Redéfinir Object.prototype.toString",
      "Rendre la classe non extensible"
    ],
    "correctIndex": 0,
    "explanation": "instanceof appelle la méthode statique Symbol.hasInstance lorsqu'elle existe. Celle-ci reçoit la valeur de gauche et renvoie un booléen."
  },
  {
    "id": 91,
    "question": "Quel objet descripteur de propriété est valide pour Object.defineProperty ?",
    "options": [
      "{ value: 1, get() { return 1; } }",
      "{ writable: true, set(v) { this.value = v; } }",
      "{ value: 1, writable: true, enumerable: true, configurable: true }",
      "{ get() { return 1; }, configurable: true, enumerable: true, writable: false }"
    ],
    "correctIndex": 2,
    "explanation": "Un descripteur de données classique peut définir value, writable, enumerable et configurable. Un descripteur ne peut pas mélanger des attributs de données avec get ou set."
  },
  {
    "id": 92,
    "question": "Une propriété de données existante a writable fixé à false. Que se passe-t-il lorsque du code en mode strict lui affecte une valeur ?",
    "options": [
      "La propriété devient configurable",
      "Une TypeError est levée",
      "L'affectation réussit silencieusement en mode strict",
      "La propriété est convertie en setter"
    ],
    "correctIndex": 1,
    "explanation": "On ne peut pas affecter une nouvelle valeur à une propriété de données non accessible en écriture. Le mode non strict ignore silencieusement l'affectation, mais le mode strict lève une TypeError."
  },
  {
    "id": 93,
    "question": "Que renvoie Object.keys(obj) ?",
    "options": [
      "Toutes les propriétés propres, y compris les clés symboles",
      "Toutes les clés de chaîne héritées",
      "Uniquement les clés de chaîne propres non énumérables",
      "Un tableau des clés de chaîne propres et énumérables"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys répertorie les propriétés propres et énumérables dont les clés sont des chaînes. Il exclut les symboles, les propriétés héritées et les propriétés non énumérables."
  },
  {
    "id": 94,
    "question": "Si un descripteur de propriété a configurable fixé à false et writable à true, quelle modification reste autorisée ?",
    "options": [
      "Affecter une nouvelle valeur à la propriété de données",
      "Passer configurable à true",
      "Passer enumerable à false",
      "La convertir en accesseur"
    ],
    "correctIndex": 0,
    "explanation": "Avec configurable à false et writable à true, la valeur stockée peut encore être modifiée. Les modifications du descripteur qui nécessitent la configurabilité, comme changer l'énumérabilité ou convertir en accesseur, sont bloquées."
  },
  {
    "id": 95,
    "question": "Une propriété d'accesseur possède un getter mais pas de setter. Que se passe-t-il en mode strict lorsqu'on lui affecte une valeur ?",
    "options": [
      "La valeur est stockée comme une nouvelle propriété de données",
      "Le getter est appelé avec la valeur affectée",
      "Une TypeError est levée",
      "L'affectation est toujours ignorée sans erreur"
    ],
    "correctIndex": 2,
    "explanation": "Un accesseur sans setter ne peut pas accepter d'affectation. En mode strict, l'affectation lève une TypeError ; en mode non strict, elle est ignorée."
  },
  {
    "id": 96,
    "question": "Une propriété d'accesseur possède un setter mais pas de getter. Que donne sa lecture ?",
    "options": [
      "La dernière valeur passée au setter",
      "undefined",
      "La fonction setter elle-même",
      "Une ReferenceError est levée"
    ],
    "correctIndex": 1,
    "explanation": "Lire un accesseur invoque son getter. Lorsqu'il n'existe pas de getter, la lecture produit undefined même si un setter a été appelé auparavant."
  },
  {
    "id": 97,
    "question": "Étant donné const proto = { get label() { return this.name; } }; const a = Object.create(proto); a.name = 'Ada'; que vaut a.label ?",
    "options": [
      "undefined",
      "Une chaîne vide",
      "Ada",
      "Une TypeError est levée"
    ],
    "correctIndex": 2,
    "explanation": "Le getter s'exécute avec a comme récepteur, donc this.name trouve la propriété propre sur a. Les getters ne sont pas liés à l'objet où ils ont été définis."
  },
  {
    "id": 98,
    "question": "Quelle affirmation concernant Object.assign(target, source) est exacte ?",
    "options": [
      "Elle copie les propriétés héritées ainsi que les propriétés propres",
      "Elle crée une copie profonde de chaque objet imbriqué",
      "Elle ignore les propriétés dont la clé est un symbole",
      "Elle copie les propriétés propres et énumérables dont la clé est une chaîne ou un symbole, et elle est superficielle"
    ],
    "correctIndex": 3,
    "explanation": "Object.assign lit les propriétés propres et énumérables dont la clé est une chaîne ou un symbole de source et les écrit dans target. Elle est superficielle et utilise les opérations Get et Set, donc les getters et setters peuvent s'exécuter."
  },
  {
    "id": 99,
    "question": "Que fait const copy = { ...obj } ?",
    "options": [
      "Crée une copie profonde de obj",
      "Crée une copie superficielle des propriétés propres et énumérables de obj",
      "Crée un objet avec le même prototype mais sans propriétés",
      "Lève une erreur sauf si obj est une instance de classe"
    ],
    "correctIndex": 1,
    "explanation": "La propagation d'objet énumère les propriétés propres et énumérables et les définit sur un nouvel objet ordinaire. Les objets imbriqués sont partagés, donc la copie est superficielle."
  },
  {
    "id": 100,
    "question": "Après Object.freeze(obj), quelle affirmation est vraie ?",
    "options": [
      "L'objet ne peut ni gagner ni perdre de propriétés, et ses propriétés de données ne peuvent pas être réécrites",
      "Chaque objet imbriqué est également gelé",
      "Toutes les propriétés de données deviennent des getters",
      "Le prototype de l'objet est supprimé"
    ],
    "correctIndex": 0,
    "explanation": "Object.freeze rend l'objet non extensible et marque ses propriétés comme non configurables et non accessibles en écriture. Il est superficiel, donc les objets référencés par les propriétés peuvent encore changer."
  },
  {
    "id": 101,
    "question": "Qu'est-ce que Object.seal(obj) empêche ?",
    "options": [
      "Toute affectation aux propriétés existantes",
      "Seulement l'accès aux propriétés héritées",
      "L'ajout ou la suppression de propriétés et le passage des propriétés existantes en non configurables",
      "Toutes les modifications, y compris la mutation d'objets imbriqués"
    ],
    "correctIndex": 2,
    "explanation": "Le scellement rend un objet non extensible et ses propriétés existantes non configurables. Les propriétés de données existantes accessibles en écriture peuvent encore recevoir une valeur."
  },
  {
    "id": 102,
    "question": "Quel est l'effet principal de Object.preventExtensions(obj) ?",
    "options": [
      "Il empêche la lecture de propriétés absentes",
      "Il rend toutes les propriétés non accessibles en écriture",
      "Il supprime le prototype de obj",
      "Il empêche l'ajout de nouvelles propriétés propres"
    ],
    "correctIndex": 3,
    "explanation": "Un objet non extensible ne peut pas acquérir de nouvelles propriétés propres. Les propriétés existantes peuvent encore être modifiées ou supprimées si leurs descripteurs le permettent."
  },
  {
    "id": 103,
    "question": "Quelle expression teste si une propriété existe sur l'objet ou n'importe où dans sa chaîne de prototypes ?",
    "options": [
      "'x' in obj",
      "Object.hasOwn(obj, 'x')",
      "Object.keys(obj).includes('x')",
      "obj.hasOwnProperty('x')"
    ],
    "correctIndex": 0,
    "explanation": "L'opérateur in vérifie toute la chaîne de prototypes pour la clé de propriété. Object.hasOwn et un appel à hasOwnProperty ne vérifient que les propriétés propres."
  },
  {
    "id": 104,
    "question": "Quel est l'effet de delete obj.x lorsque x est une propriété propre configurable ?",
    "options": [
      "Il fixe x à null mais conserve la propriété",
      "Il supprime toutes les propriétés héritées portant le même nom",
      "Il supprime la propriété propre et renvoie true",
      "Il rend x non énumérable"
    ],
    "correctIndex": 2,
    "explanation": "Supprimer une propriété propre configurable retire cette propriété de l'objet. Pour une propriété non configurable, delete échoue au lieu de la supprimer."
  },
  {
    "id": 105,
    "question": "Qu'énumère for (const key in obj) ?",
    "options": [
      "Uniquement les clés symboles propres",
      "Les clés de chaîne énumérables, y compris les héritées",
      "Uniquement les clés propres non énumérables",
      "Uniquement les méthodes définies sur le prototype"
    ],
    "correctIndex": 1,
    "explanation": "Une boucle for...in parcourt les clés de chaîne énumérables de l'objet et de sa chaîne de prototypes. Elle ne parcourt pas les clés symboles, et les clés héritées peuvent être filtrées avec Object.hasOwn."
  },
  {
    "id": 106,
    "question": "Que renvoie Object.entries(obj) ?",
    "options": [
      "Un tableau de toutes les clés symboles propres",
      "Un objet contenant les propriétés héritées",
      "Une liste de descripteurs non énumérables",
      "Un tableau de paires [key, value] propres et énumérables dont la clé est une chaîne"
    ],
    "correctIndex": 3,
    "explanation": "Object.entries renvoie des tableaux à deux éléments pour les propriétés propres et énumérables dont la clé est une chaîne. Les clés symboles et les propriétés héritées ne sont pas incluses."
  },
  {
    "id": 107,
    "question": "Quelle expression crée un objet à partir de [['a', 1], ['b', 2]] ?",
    "options": [
      "Object.fromEntries([['a', 1], ['b', 2]])",
      "Object.entries([['a', 1], ['b', 2]])",
      "Object.assign([['a', 1], ['b', 2]])",
      "Object.create([['a', 1], ['b', 2]])"
    ],
    "correctIndex": 0,
    "explanation": "Object.fromEntries transforme un itérable de paires clé-valeur en un nouvel objet. C'est l'opération inverse de Object.entries pour les données à clés de chaîne."
  },
  {
    "id": 108,
    "question": "Comment créer un objet qui n'a aucune propriété ni méthode héritée ?",
    "options": [
      "Appeler Object.freeze({})",
      "Utiliser le littéral d'objet vide et supprimer Object.prototype",
      "Utiliser Object.create(null)",
      "Utiliser Object.seal(null)"
    ],
    "correctIndex": 2,
    "explanation": "Object.create(null) fixe le prototype interne à null, donc le nouvel objet n'a pas de méthodes de Object.prototype comme toString. Il est souvent utilisé pour des tables de correspondance sûres."
  },
  {
    "id": 109,
    "question": "Lorsque la notation entre crochets utilise obj[1], quelle clé de propriété est utilisée ?",
    "options": [
      "Le nombre 1 sans conversion",
      "La chaîne '1'",
      "Un symbole nommé 1",
      "Deux clés, une nombre et une chaîne"
    ],
    "correctIndex": 1,
    "explanation": "Les clés de propriété doivent être des chaînes ou des symboles. Les expressions numériques sont converties en chaînes avant la recherche, donc obj[1] accède à la même clé que obj['1']."
  },
  {
    "id": 110,
    "question": "Que produit obj?.profile?.name lorsque obj.profile est null ?",
    "options": [
      "Une TypeError",
      "null",
      "Un objet vide",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "La chaîne optionnelle court-circuite vers undefined lorsqu'une valeur avant un point est null ou undefined. Elle empêche l'accès à la propriété suivante de lever une erreur."
  },
  {
    "id": 111,
    "question": "En code non strict, que vaut this dans une fonction ordinaire appelée comme f() plutôt que comme méthode d'un objet ?",
    "options": [
      "globalThis",
      "undefined",
      "L'objet fonction f",
      "Un nouvel objet vide"
    ],
    "correctIndex": 0,
    "explanation": "Un appel simple ne fournit pas de récepteur. En mode non strict, this prend par défaut l'objet global, tandis qu'en mode strict il vaut undefined."
  },
  {
    "id": 112,
    "question": "Que vaut this dans obj.method() lorsque method est une fonction ordinaire ?",
    "options": [
      "L'objet global",
      "Toujours undefined",
      "L'objet obj utilisé comme récepteur de l'appel",
      "La fonction elle-même"
    ],
    "correctIndex": 2,
    "explanation": "La syntaxe d'appel de membre passe la valeur située avant le point comme récepteur. L'endroit où la fonction a été défini ne change pas ce récepteur."
  },
  {
    "id": 113,
    "question": "Après const m = obj.method, que fait m() en mode strict ?",
    "options": [
      "Elle appelle automatiquement avec obj comme this",
      "Elle appelle avec this valant undefined parce que le récepteur est perdu",
      "Elle lève une erreur parce que les méthodes ne peuvent pas être détachées",
      "Elle lie this à l'objet global"
    ],
    "correctIndex": 1,
    "explanation": "Une fonction n'est pas liée de façon permanente à l'objet dans lequel elle était stockée. L'appeler comme une fonction simple ne fournit aucun récepteur, donc le mode strict donne à this la valeur undefined."
  },
  {
    "id": 114,
    "question": "Quel appel invoque fn avec this défini à ctx et passe 1 et 2 comme arguments distincts ?",
    "options": [
      "fn(ctx, 1, 2)",
      "fn.apply(ctx, 1, 2)",
      "fn.bind(1, 2, ctx)",
      "fn.call(ctx, 1, 2)"
    ],
    "correctIndex": 3,
    "explanation": "Function.prototype.call prend d'abord la valeur de this, puis les arguments un par un. Function.prototype.apply prend les arguments sous forme d'un objet semblable à un tableau."
  },
  {
    "id": 115,
    "question": "Quelle expression passe le tableau [1, 2] comme arguments distincts avec this défini à ctx ?",
    "options": [
      "fn.apply(ctx, [1, 2])",
      "fn.call(ctx, [1, 2])",
      "fn.bind([1, 2])",
      "fn(ctx, [1, 2])"
    ],
    "correctIndex": 0,
    "explanation": "Function.prototype.apply utilise le deuxième argument comme une liste d'arguments d'appel semblable à un tableau. Avec ctx en premier, l'effet est celui d'un appel de fn avec this défini à ctx et les arguments 1 et 2."
  },
  {
    "id": 116,
    "question": "Que crée const g = fn.bind(ctx, 1) ?",
    "options": [
      "Un alias qui se comporte exactement comme fn",
      "Une copie liée de ctx",
      "Une nouvelle fonction avec this fixé à ctx et 1 prédéfini comme premier argument",
      "Une Promise qui se résout sur le résultat de fn"
    ],
    "correctIndex": 2,
    "explanation": "bind renvoie une nouvelle fonction avec une valeur this fixée et des arguments prédéfinis facultatifs. Les arguments ultérieurs passés à g sont ajoutés après les arguments liés."
  },
  {
    "id": 117,
    "question": "Lorsqu'une fonction liée est invoquée avec new, quelle affirmation est exacte ?",
    "options": [
      "La valeur this liée est toujours utilisée comme instance",
      "Un objet nouvellement créé est utilisé comme this, mais les arguments prédéfinis s'appliquent toujours",
      "L'appel lève toujours une TypeError",
      "Tous les arguments liés sont écartés"
    ],
    "correctIndex": 1,
    "explanation": "Construire une fonction liée ignore la valeur this liée et utilise la nouvelle instance. La liste d'arguments liés est tout de même placée en tête des arguments du constructeur."
  },
  {
    "id": 118,
    "question": "Quelle affirmation concernant les déclarations de classe est exacte ?",
    "options": [
      "Ce sont des déclarations de fonctions déguisées",
      "Elles sont initialisées à l'entrée de la portée avant tout code",
      "Elles peuvent être appelées sans new comme les fonctions ordinaires",
      "Elles ont une portée de bloc et ne sont pas initialisées tant que leur déclaration n'a pas été évaluée"
    ],
    "correctIndex": 3,
    "explanation": "Les déclarations de classe créent des liaisons de portée de bloc qui ne sont pas initialisées avant que l'évaluation atteigne la déclaration. Y accéder plus tôt lève une ReferenceError, et appeler une classe sans new lève une TypeError."
  },
  {
    "id": 119,
    "question": "Où sont stockées les méthodes d'instance ordinaires définies par la syntaxe de classe ?",
    "options": [
      "Comme propriétés propres énumérables de chaque instance",
      "Sur l'objet prototype de la classe et non énumérables",
      "Uniquement dans la fermeture du constructeur",
      "Comme propriétés statiques du constructeur de la classe"
    ],
    "correctIndex": 1,
    "explanation": "Les méthodes du corps de classe sont installées sur ClassName.prototype et sont non énumérables. Les instances les trouvent via la chaîne de prototypes plutôt que de porter une copie de chaque méthode."
  },
  {
    "id": 120,
    "question": "Un constructeur de classe de base renvoie 42. Que vaut new C() ?",
    "options": [
      "42",
      "Une TypeError est levée",
      "L'instance C normalement créée, car les retours primitifs du constructeur sont ignorés",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Pour un constructeur de base, renvoyer un objet remplace l'instance nouvellement créée. Les valeurs de retour primitives sont ignorées, donc l'instance normale est produite."
  },
  {
    "id": 121,
    "question": "Pourquoi un constructeur de classe dérivée doit-il appeler super() avant d'utiliser this ?",
    "options": [
      "C'est seulement une règle de style sans effet à l'exécution",
      "Le constructeur de base doit initialiser this, et le lire plus tôt lève une ReferenceError",
      "Il copie les champs statiques dans l'instance",
      "Il crée l'objet prototype de la classe"
    ],
    "correctIndex": 1,
    "explanation": "La valeur this d'un constructeur dérivé est initialisée par le processus de construction du parent. Y accéder avant super() lève une ReferenceError."
  },
  {
    "id": 122,
    "question": "Quand les champs d'instance publics sont-ils ajoutés pour une classe ?",
    "options": [
      "Au moment de la définition de la classe, comme propriétés du constructeur",
      "Uniquement lorsqu'un getter les lit pour la première fois",
      "Après la suppression de la chaîne de prototypes",
      "Avant l'exécution du corps du constructeur de base, ou juste après le retour de super() dans une classe dérivée"
    ],
    "correctIndex": 3,
    "explanation": "Chaque instance reçoit ses propres propriétés de champ au moment de la construction approprié. Les initialiseurs de champs sont évalués pour chaque instance."
  },
  {
    "id": 123,
    "question": "Quelle affirmation concernant les champs privés déclarés avec #name est exacte ?",
    "options": [
      "Ce sont des propriétés de chaîne ordinaires avec des noms cachés",
      "Elles apparaissent dans Object.getOwnPropertyNames",
      "Ce sont des noms privés imposés par la syntaxe et accessibles uniquement dans la classe qui les déclare",
      "Elles sont héritées comme propriétés énumérables"
    ],
    "correctIndex": 2,
    "explanation": "Les champs privés ne sont pas des propriétés ordinaires et ne peuvent pas être accédés par des clés de chaîne. JavaScript impose l'accès par une vérification de marque (brand check), donc le code extérieur à la classe déclarante ne peut ni les lire ni les écrire."
  },
  {
    "id": 124,
    "question": "Quelle affirmation concernant les membres statiques d'une classe est exacte ?",
    "options": [
      "Ce sont des propriétés du constructeur de la classe et sont accessibles via les sous-classes par héritage statique",
      "Elles sont copiées sur chaque instance au moment de la construction",
      "Elles ne sont disponibles que dans les autres méthodes statiques",
      "Elles doivent être déclarées avec #name"
    ],
    "correctIndex": 0,
    "explanation": "Une méthode ou un champ statique appartient au constructeur de la classe, non aux instances. Comme extends relie le constructeur de la sous-classe au constructeur de base via la chaîne de prototypes, les membres statiques sont hérités."
  },
  {
    "id": 125,
    "question": "Quelle est la portée des liaisons de niveau supérieur dans un module ES ?",
    "options": [
      "Elles deviennent toujours des propriétés de globalThis",
      "Elles vivent dans la portée du module et ne sont pas globales sauf si elles sont explicitement exposées",
      "Elles sont locales à l'instruction import uniquement",
      "Elles partagent une portée avec chaque script classique de la page"
    ],
    "correctIndex": 1,
    "explanation": "Chaque module ES possède sa propre portée de niveau supérieur. Les liaisons doivent être exportées pour être importées ailleurs, et importer un module ne les place pas dans la portée globale."
  },
  {
    "id": 126,
    "question": "Un module contient export const limit = 10. Quelle instruction import le lit correctement ?",
    "options": [
      "import limit from './config.js';",
      "import { limit: 10 } from './config.js';",
      "import limit = require('./config.js');",
      "import { limit } from './config.js';"
    ],
    "correctIndex": 3,
    "explanation": "Les exports nommés s'importent avec des accolades et le nom exporté. Un import par défaut utilise une autre syntaxe et ne correspond pas à un export nommé limit."
  },
  {
    "id": 127,
    "question": "Un module contient export default class User. Quelle affirmation est exacte ?",
    "options": [
      "Le module importateur peut choisir n'importe quel nom local pour la liaison par défaut",
      "L'import doit être écrit import { User } depuis le module",
      "Les exports par défaut ne peuvent pas être des classes",
      "Une classe par défaut ne peut être importée que par des modules du même dossier"
    ],
    "correctIndex": 0,
    "explanation": "Un export par défaut s'importe sans accolades et le nom local est choisi par l'importateur. Les exports nommés, eux, sont associés à leurs noms exportés."
  },
  {
    "id": 128,
    "question": "Que crée import * as api from './api.js' ?",
    "options": [
      "Une copie profonde de chaque valeur exportée",
      "Un objet espace de noms de module dont les propriétés exposent les exports nommés",
      "Une fonction qui peut être appelée pour exécuter le module",
      "Une variable globale nommée api"
    ],
    "correctIndex": 1,
    "explanation": "Un import d'espace de noms crée un objet avec des propriétés pour les liaisons exportées. Ces propriétés sont des vues en lecture seule des exports vivants, et non des valeurs copiées."
  },
  {
    "id": 129,
    "question": "Que renvoie import('./report.js') ?",
    "options": [
      "Le texte source du module",
      "Une fonction qui exporte le module de façon synchrone",
      "undefined, car les imports sont seulement des déclarations",
      "Une Promise qui se résout sur un objet espace de noms de module"
    ],
    "correctIndex": 3,
    "explanation": "L'import dynamique est une expression qui charge un module de façon asynchrone. Il renvoie une Promise dont la valeur de résolution est l'objet espace de noms du module."
  },
  {
    "id": 130,
    "question": "Dans un module ES, que fournit import.meta.url ?",
    "options": [
      "L'URL du module courant, telle que fournie par l'hôte",
      "L'URL du premier module importé uniquement",
      "La valeur de l'export par défaut",
      "Une Promise pour l'objet espace de noms du module"
    ],
    "correctIndex": 0,
    "explanation": "import.meta n'est disponible que dans les modules et expose des métadonnées fournies par l'hôte. Les navigateurs fixent url à l'URL depuis laquelle le module a été chargé."
  },
  {
    "id": 131,
    "question": "Quel ensemble nomme les trois états dans lesquels une promesse (Promise) peut se trouver au cours de sa vie ?",
    "options": [
      "tenue, rejetée, annulée",
      "en attente, résolue, terminée",
      "en attente, tenue, rejetée",
      "inactive, en cours, terminée"
    ],
    "correctIndex": 2,
    "explanation": "Une promesse commence en attente et se termine tenue ou rejetée. Dès qu'elle n'est plus en attente, elle est réglée (settled), mais ce terme est un terme générique plutôt qu'un troisième état."
  },
  {
    "id": 132,
    "question": "Dans promise.then(onFulfilled, onRejected), quelle fonction de rappel s'exécute lorsque la promesse est rejetée ?",
    "options": [
      "onRejected",
      "onFulfilled",
      "finally",
      "catch"
    ],
    "correctIndex": 0,
    "explanation": "Le deuxième argument de then est le gestionnaire de rejet. Le premier n'est appelé que lorsque la promesse est tenue."
  },
  {
    "id": 133,
    "question": "Que se passe-t-il pour la valeur renvoyée par un gestionnaire de réussite de .then ?",
    "options": [
      "Elle modifie la valeur de la promesse d'origine",
      "Elle est ignorée",
      "Elle est toujours convertie en undefined",
      "Elle devient la valeur de réussite de la promesse renvoyée par .then"
    ],
    "correctIndex": 3,
    "explanation": "La promesse renvoyée par .then adopte le résultat du gestionnaire. Si le gestionnaire renvoie une autre promesse, la promesse chaînée attend et adopte le résultat de cette dernière."
  },
  {
    "id": 134,
    "question": "Quand Promise.all rejette-t-elle ?",
    "options": [
      "Uniquement après que toutes les promesses d'entrée sont rejetées",
      "Dès qu'une promesse d'entrée est rejetée, en utilisant ce motif de rejet",
      "Après que toutes les entrées sont réglées, avec une AggregateError",
      "Jamais, car elle attend toujours la réussite"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all rejette dès qu'une promesse d'entrée est rejetée, en utilisant son motif de rejet. Les autres opérations peuvent continuer, mais la promesse combinée est déjà rejetée."
  },
  {
    "id": 135,
    "question": "Qu'est-ce qui détermine le résultat de Promise.race ?",
    "options": [
      "La première promesse d'entrée qui est tenue",
      "La promesse d'entrée avec l'index le plus petit",
      "La première promesse d'entrée à être réglée, qu'elle soit tenue ou rejetée",
      "La dernière promesse d'entrée à être réglée"
    ],
    "correctIndex": 2,
    "explanation": "Promise.race se règle avec le résultat de la première promesse d'entrée qui se règle. Si ce premier règlement est un rejet, la promesse de la course est rejetée."
  },
  {
    "id": 136,
    "question": "Que fournit Promise.allSettled après la fin de toutes les entrées ?",
    "options": [
      "Un tableau d'objets de résultat avec le statut fulfilled ou rejected",
      "Uniquement le premier motif de rejet",
      "Une AggregateError contenant tous les motifs",
      "Un seul booléen indiquant si toutes les promesses ont été tenues"
    ],
    "correctIndex": 0,
    "explanation": "Promise.allSettled est tenue après que chaque entrée est réglée et inclut aussi bien les réussites que les échecs. Les rejets d'entrée sont signalés comme des objets de résultat au lieu de rejeter la promesse combinée."
  },
  {
    "id": 137,
    "question": "Que se passe-t-il lorsque Promise.any reçoit des promesses dont toutes les entrées sont rejetées ?",
    "options": [
      "Elle est tenue avec undefined",
      "Elle rejette immédiatement avec le premier motif de rejet",
      "Elle se comporte exactement comme Promise.race",
      "Elle rejette avec une AggregateError contenant les motifs de rejet"
    ],
    "correctIndex": 3,
    "explanation": "Promise.any est tenue avec la première promesse d'entrée tenue. Elle ne rejette que si toutes les entrées sont rejetées, et signale alors une AggregateError."
  },
  {
    "id": 138,
    "question": "Quelle affirmation décrit le mieux promise.catch(onRejected) ?",
    "options": [
      "Elle ne fonctionne que sur les promesses déjà rejetées",
      "Elle enregistre un gestionnaire de rejet et renvoie une nouvelle promesse, afin que la récupération puisse poursuivre la chaîne",
      "Elle supprime tous les gestionnaires précédents de la chaîne",
      "Elle convertit chaque rejet en une exception synchrone"
    ],
    "correctIndex": 1,
    "explanation": "catch est un raccourci pour then avec uniquement un gestionnaire de rejet. Elle renvoie une nouvelle promesse, donc renvoyer une valeur depuis le gestionnaire peut rétablir la chaîne."
  },
  {
    "id": 139,
    "question": "Qu'est-ce qui est vrai à propos de Promise.prototype.finally ?",
    "options": [
      "Elle reçoit la valeur de réussite comme argument",
      "Elle s'exécute uniquement lorsque la promesse est tenue",
      "Elle s'exécute lorsque la promesse est réglée et préserve normalement le résultat d'origine",
      "Elle convertit toujours un rejet en réussite"
    ],
    "correctIndex": 2,
    "explanation": "finally s'exécute après le règlement, que la promesse soit tenue ou rejetée. Elle transmet le résultat d'origine, sauf si la fonction de rappel lève une erreur ou renvoie une promesse rejetée ou encore en attente."
  },
  {
    "id": 140,
    "question": "Que fait await lorsque son opérande n'est pas une promesse ?",
    "options": [
      "Elle reprend avec cette valeur après une reprise asynchrone, sans attendre le règlement d'une promesse",
      "Elle lève une TypeError",
      "Elle attend indéfiniment",
      "Elle convertit la valeur en une promesse rejetée"
    ],
    "correctIndex": 0,
    "explanation": "await traite l'opérande comme une promesse tenue, puis suspend la fonction async. La fonction reprend dans une microtâche avec la valeur comme résultat attendu."
  },
  {
    "id": 141,
    "question": "Que se passe-t-il lorsqu'une fonction async lève une erreur ?",
    "options": [
      "L'erreur est ignorée",
      "L'erreur est affichée immédiatement et l'exécution continue",
      "La fonction renvoie undefined",
      "La promesse renvoyée par la fonction est rejetée, et un appelant qui l'attend voit une erreur levée"
    ],
    "correctIndex": 3,
    "explanation": "Dans une fonction async, une erreur levée suit le chemin du rejet de la promesse. Une expression await convertit ce rejet en une exception levée au point d'appel."
  },
  {
    "id": 142,
    "question": "Qu'est-ce qu'un bloc try/catch autour d'une expression await intercepte ?",
    "options": [
      "Uniquement les erreurs de syntaxe dans le fichier source",
      "Les rejets de la promesse attendue et les exceptions synchrones levées dans le bloc try",
      "Uniquement les erreurs levées par les fonctions de rappel de setTimeout",
      "Rien, car await ne peut pas être utilisé dans un bloc try"
    ],
    "correctIndex": 1,
    "explanation": "Lorsque await reçoit une promesse rejetée, il lève le motif de rejet à cette ligne. Un catch environnant peut également intercepter les erreurs synchrones levées avant ou après l'await."
  },
  {
    "id": 143,
    "question": "Dans un script classique, que se passe-t-il si await est utilisé en dehors d'une fonction async ?",
    "options": [
      "Elle renvoie undefined",
      "Elle met en pause tout le script jusqu'au règlement d'une promesse",
      "C'est une SyntaxError ; le await de niveau supérieur n'est disponible que dans les modules",
      "Elle crée automatiquement une promesse globale"
    ],
    "correctIndex": 2,
    "explanation": "Le mot-clé await n'est valide que dans les fonctions async, sauf si le code est un module prenant en charge le await de niveau supérieur. Un script classique ne peut pas utiliser await au niveau supérieur."
  },
  {
    "id": 144,
    "question": "Comment deux opérations asynchrones indépendantes peuvent-elles être exécutées en parallèle ?",
    "options": [
      "Démarrer les deux promesses et attendre Promise.all sur elles",
      "Attendre la première promesse, puis démarrer la seconde",
      "Enfermer les deux appels dans un bloc finally",
      "Appeler JSON.stringify sur les deux promesses"
    ],
    "correctIndex": 0,
    "explanation": "Attendre chaque opération avant de démarrer la suivante rend le temps total à peu près égal à la somme des délais. Promise.all les démarre ensemble et attend la plus lente."
  },
  {
    "id": 145,
    "question": "Si une promesse dans Promise.all est rejetée, les autres opérations sont-elles annulées ?",
    "options": [
      "Oui, JavaScript annule automatiquement toutes les promesses de la liste",
      "Oui, mais uniquement les promesses créées avec fetch",
      "Non, mais elles s'arrêtent immédiatement car la boucle d'événements s'arrête",
      "Non, Promise.all cesse d'attendre mais les autres opérations peuvent continuer"
    ],
    "correctIndex": 3,
    "explanation": "Promise.all cesse d'attendre dès qu'une entrée est rejetée, mais n'annule pas les autres promesses. Les effets secondaires de ces opérations peuvent toujours se produire."
  },
  {
    "id": 146,
    "question": "Quel est l'ordre d'affichage des journaux pour setTimeout(() => console.log('timeout'), 0); Promise.resolve().then(() => console.log('promise')); console.log('sync'); ?",
    "options": [
      "timeout, promise, sync",
      "sync, promise, timeout",
      "promise, sync, timeout",
      "sync, timeout, promise"
    ],
    "correctIndex": 1,
    "explanation": "Le script courant affiche sync en premier. Les fonctions de rappel de promesse sont des microtâches et s'exécutent avant la tâche setTimeout : promise s'affiche ensuite et timeout en dernier."
  },
  {
    "id": 147,
    "question": "Que fait queueMicrotask(callback) ?",
    "options": [
      "Exécute la fonction de rappel dans la prochaine macrotâche après tout le rendu",
      "Exécute la fonction de rappel immédiatement avant que la fonction courante continue",
      "Ajoute la fonction de rappel à la file des microtâches",
      "Crée un nouveau Web Worker pour la fonction de rappel"
    ],
    "correctIndex": 2,
    "explanation": "queueMicrotask planifie une microtâche dans la file des microtâches. Elle s'exécute lorsque la pile courante est vide, avant la prochaine tâche de la file des tâches."
  },
  {
    "id": 148,
    "question": "Comment la boucle d'événements traite-t-elle les microtâches après la fin d'une tâche ?",
    "options": [
      "Elle vide la file des microtâches avant de prendre la tâche suivante",
      "Elle ignore les microtâches jusqu'à la fermeture de la page",
      "Elle exécute tous les minuteurs avant toute microtâche",
      "Elle exécute exactement une microtâche puis effectue immédiatement un rendu"
    ],
    "correctIndex": 0,
    "explanation": "Lorsque la pile d'appels est vide, la boucle d'événements exécute une tâche puis vide la file des microtâches. Les microtâches ajoutées par d'autres microtâches sont également exécutées avant la tâche suivante."
  },
  {
    "id": 149,
    "question": "Que signifie un délai de 0 dans setTimeout(callback, 0) ?",
    "options": [
      "La fonction de rappel s'exécute avant la fin du script courant",
      "La fonction de rappel s'exécute de façon synchrone",
      "La fonction de rappel ne s'exécutera jamais",
      "La fonction de rappel est planifiée pour une tâche future avec un délai minimal d'environ zéro milliseconde"
    ],
    "correctIndex": 3,
    "explanation": "Un délai de zéro ne signifie pas une exécution immédiate. La fonction de rappel est placée dans une tâche future et ne peut s'exécuter qu'une fois la pile courante et les microtâches en attente terminées."
  },
  {
    "id": 150,
    "question": "Quelle affirmation à propos de setInterval est exacte ?",
    "options": [
      "Elle exécute la fonction de rappel exactement à l'heure même quand le fil principal est occupé",
      "Elle place régulièrement la fonction de rappel dans la file avec le délai demandé et renvoie un identifiant d'intervalle",
      "Elle exécute la fonction de rappel une seule fois après le délai",
      "Elle ne peut être utilisée que dans les fonctions async"
    ],
    "correctIndex": 1,
    "explanation": "setInterval place régulièrement la fonction de rappel dans la file avec le délai demandé, mais celle-ci ne peut s'exécuter que lorsque la pile d'appels est disponible. Elle renvoie un identifiant d'intervalle qui peut être passé à clearInterval."
  },
  {
    "id": 151,
    "question": "Si une microtâche ajoute une autre microtâche à la file, quand la seconde microtâche s'exécute-t-elle ?",
    "options": [
      "Après la prochaine tâche de minuteur",
      "Uniquement après le prochain rendu du navigateur",
      "Avant la tâche suivante, pendant le même vidage de la file des microtâches",
      "Jamais, car les microtâches ne peuvent pas ajouter de microtâches"
    ],
    "correctIndex": 2,
    "explanation": "La boucle d'événements continue de vider la file des microtâches jusqu'à ce qu'elle soit vide. Une microtâche ajoutée par une autre microtâche s'exécute donc avant le début de la tâche suivante."
  },
  {
    "id": 152,
    "question": "Pourquoi requestAnimationFrame est-il préférable pour les animations dans les navigateurs ?",
    "options": [
      "Elle s'exécute avant le prochain repaint et s'aligne sur le rafraîchissement de l'écran",
      "Elle se termine toujours avant tout le code synchrone",
      "Elle contourne entièrement la boucle d'événements",
      "Elle garantit que les requêtes réseau se terminent en premier"
    ],
    "correctIndex": 0,
    "explanation": "requestAnimationFrame planifie une fonction de rappel avant le prochain repaint du navigateur et l'aligne sur la fréquence de rafraîchissement de l'écran. Un délai setTimeout n'est pas lié au rendu."
  },
  {
    "id": 153,
    "question": "Que se passe-t-il lorsqu'une fonction génératrice est appelée ?",
    "options": [
      "Tout son corps s'exécute immédiatement",
      "Elle renvoie la première valeur produite par yield",
      "Elle lève une erreur sauf si une valeur est passée",
      "Elle renvoie un objet générateur sans exécuter le corps avant l'appel de next"
    ],
    "correctIndex": 3,
    "explanation": "Appeler une fonction génératrice crée un objet générateur. Le corps de la fonction ne commence à s'exécuter que lors de l'appel de next et se met en pause à chaque yield."
  },
  {
    "id": 154,
    "question": "Quelle affirmation décrit le mieux yield dans un générateur ?",
    "options": [
      "Elle supprime définitivement la fonction génératrice",
      "Elle met l'exécution en pause et renvoie une valeur, et un appel ultérieur de next peut renvoyer une valeur",
      "Elle crée automatiquement une nouvelle promesse",
      "Elle quitte le générateur sans produire de valeur"
    ],
    "correctIndex": 1,
    "explanation": "Une expression yield met le générateur en pause et fournit une valeur à l'appelant. Une valeur passée à un appel ultérieur de next devient le résultat de cette expression yield en pause."
  },
  {
    "id": 155,
    "question": "Que fait yield* dans un générateur ?",
    "options": [
      "Ne produit que la valeur finale d'un itérable",
      "Convertit le générateur en fonction async",
      "Délègue à un autre itérable, en transmettant les valeurs produites et sa valeur de retour finale",
      "Crée une copie superficielle de l'objet générateur"
    ],
    "correctIndex": 2,
    "explanation": "yield* parcourt un autre itérable depuis un générateur. Les valeurs produites par cet itérable sont transmises via le générateur externe, et sa valeur de retour devient le résultat de yield*."
  },
  {
    "id": 156,
    "question": "Comment une boucle for...of consomme-t-elle un générateur ?",
    "options": [
      "Elle appelle next à plusieurs reprises jusqu'à ce que le résultat de l'itérateur ait done à true",
      "Elle indexe le générateur comme un tableau",
      "Elle exécute le corps du générateur jusqu'au bout avant le début de la boucle",
      "Elle lit uniquement la valeur de retour du générateur"
    ],
    "correctIndex": 0,
    "explanation": "Les générateurs suivent le protocole d'itération, donc for...of appelle next à chaque itération. La boucle s'arrête lorsque le résultat de l'itérateur a done à true."
  },
  {
    "id": 157,
    "question": "Que se passe-t-il lorsque return est appelé sur un générateur en pause ?",
    "options": [
      "Le générateur redémarre depuis le début",
      "Le générateur ignore l'appel sauf si done est à true",
      "Elle lève une SyntaxError",
      "Elle ferme le générateur après avoir exécuté les blocs finally actifs"
    ],
    "correctIndex": 3,
    "explanation": "Appeler return termine le générateur et exécute le code de nettoyage, comme les blocs finally actifs. Les appels suivants de next indiquent que le générateur est terminé."
  },
  {
    "id": 158,
    "question": "Pourquoi un générateur est-il souvent décrit comme à usage unique ?",
    "options": [
      "Il ne peut être appelé qu'une seule fois avec un argument",
      "Une fois épuisé, next renvoie done à true au lieu de rejouer les valeurs",
      "Il ne fonctionne que dans une seule portée de fonction",
      "Il ne peut pas stocker de variables locales"
    ],
    "correctIndex": 1,
    "explanation": "Une instance de générateur avance dans son corps et conserve sa position interne. Une fois épuisée, elle ne redémarre pas automatiquement."
  },
  {
    "id": 159,
    "question": "Que renvoie l'appel d'une fonction génératrice asynchrone ?",
    "options": [
      "Un simple tableau de promesses",
      "Une promesse tenue contenant toutes les valeurs",
      "Un itérateur asynchrone dont la méthode next renvoie une promesse de résultat d'itération",
      "Un générateur synchrone qui rejette à chaque yield"
    ],
    "correctIndex": 2,
    "explanation": "Appeler une fonction génératrice asynchrone renvoie un itérateur asynchrone. Sa méthode next renvoie une promesse qui se résout en un objet de résultat d'itération."
  },
  {
    "id": 160,
    "question": "Que fait for await...of ?",
    "options": [
      "Parcourt un itérable asynchrone et attend chaque résultat de next",
      "Attend la fin de toutes les tâches du navigateur avant de démarrer une boucle",
      "Convertit un tableau synchrone en générateur",
      "Exécute le corps d'une boucle uniquement si toutes les promesses sont rejetées"
    ],
    "correctIndex": 0,
    "explanation": "for await...of consomme des itérables asynchrones. Il attend chaque promesse renvoyée par l'itérateur et lie la valeur résultante à la variable de boucle."
  },
  {
    "id": 161,
    "question": "Quel symbole bien connu marque un objet comme itérable asynchrone ?",
    "options": [
      "Symbol.iterator",
      "Symbol.toPrimitive",
      "Symbol.hasInstance",
      "Symbol.asyncIterator"
    ],
    "correctIndex": 3,
    "explanation": "Un itérable asynchrone fournit une méthode clé par Symbol.asyncIterator. Cette méthode renvoie un itérateur asynchrone utilisé par for await...of."
  },
  {
    "id": 162,
    "question": "Qu'est-ce qui est autorisé dans une fonction génératrice asynchrone ?",
    "options": [
      "Uniquement des instructions yield synchrones",
      "Des expressions await et des yield pouvant produire des valeurs au fil du temps",
      "Aucun await, car les générateurs sont synchrones",
      "Uniquement des instructions return avec des valeurs de promesse"
    ],
    "correctIndex": 1,
    "explanation": "Un générateur asynchrone peut attendre des promesses dans son corps et produire des valeurs au fil du temps. Chaque appel de next attend que le générateur produise le résultat d'itération suivant."
  },
  {
    "id": 163,
    "question": "En quoi la méthode next d'un itérateur asynchrone diffère-t-elle de celle d'un itérateur synchrone ?",
    "options": [
      "Elle ne peut pas indiquer done",
      "Elle ne peut être appelée qu'une seule fois",
      "Elle renvoie une promesse pour le résultat d'itération au lieu de renvoyer directement le résultat",
      "Elle lève toujours une erreur lorsque l'itérateur est épuisé"
    ],
    "correctIndex": 2,
    "explanation": "Un appel next synchrone renvoie immédiatement un objet de résultat d'itération. Un appel next asynchrone renvoie une promesse qui se résout en un objet de ce type."
  },
  {
    "id": 164,
    "question": "Comment annuler une requête fetch en cours ?",
    "options": [
      "Passer le signal d'un AbortController à fetch et appeler abort sur le contrôleur",
      "Appeler Promise.cancel sur la promesse de fetch",
      "Définir fetch.timeout à zéro",
      "Lever une erreur dans un gestionnaire then attaché à la réponse"
    ],
    "correctIndex": 0,
    "explanation": "Passer controller.signal à fetch lie la requête au contrôleur. Appeler abort rejette la promesse de fetch avec une DOMException AbortError dans les navigateurs."
  },
  {
    "id": 165,
    "question": "Qu'est-ce qui est vrai d'un AbortSignal après l'appel de abort sur son contrôleur ?",
    "options": [
      "Sa propriété aborted devient false",
      "Il peut être réutilisé en appelant reset",
      "Il tient automatiquement toutes les promesses de la page",
      "Sa propriété aborted est à true et le signal ne peut pas être réinitialisé"
    ],
    "correctIndex": 3,
    "explanation": "Un signal annulé reste annulé pour toute sa durée de vie. Les écouteurs peuvent réagir à l'événement abort, mais le signal ne peut pas revenir à un état non annulé."
  },
  {
    "id": 166,
    "question": "Qu'est-ce que Response.ok indique ?",
    "options": [
      "Que le corps de la réponse a déjà été lu",
      "Que le statut HTTP est compris entre 200 et 299",
      "Que fetch n'utilise jamais HTTPS",
      "Que la réponse provient du cache du navigateur"
    ],
    "correctIndex": 1,
    "explanation": "Response.ok vaut true pour les codes de statut de 200 à 299. fetch ne rejette sa promesse qu'en cas d'échec réseau ou de requête : les réponses 404 et 500 se résolvent donc tout de même."
  },
  {
    "id": 167,
    "question": "Que renvoie response.json() ?",
    "options": [
      "Le corps brut de la réponse sous forme de chaîne",
      "Un objet Headers",
      "Une promesse qui se résout vers la valeur JSON analysée",
      "Un AbortSignal pour la requête"
    ],
    "correctIndex": 2,
    "explanation": "La méthode json lit le corps de la réponse comme du JSON et renvoie une promesse. En l'attendant, on obtient la valeur JavaScript analysée."
  },
  {
    "id": 168,
    "question": "Quelle affirmation à propos de l'objet Headers de fetch est exacte ?",
    "options": [
      "Les noms des champs d'en-tête sont normalisés en minuscules",
      "Les noms d'en-tête sont sensibles à la casse dans tous les cas",
      "Les en-têtes ne peuvent être que lus, jamais définis",
      "Les en-têtes ne stockent que le code de statut de la réponse"
    ],
    "correctIndex": 0,
    "explanation": "Headers normalise les noms des champs d'en-tête en minuscules et fournit des méthodes comme get, set et has. Certains en-têtes sont restreints par le navigateur pour des raisons de sécurité."
  },
  {
    "id": 169,
    "question": "Quand un rejet de promesse est-il considéré comme non géré ?",
    "options": [
      "Dès que la promesse est créée",
      "Uniquement si elle est rejetée avec un objet Error",
      "Uniquement lorsque la promesse est créée dans setTimeout",
      "Lorsqu'aucun gestionnaire de rejet n'est attaché au moment où le point de contrôle des microtâches se termine"
    ],
    "correctIndex": 3,
    "explanation": "Un rejet sans gestionnaire à la fin du point de contrôle des microtâches est considéré comme non géré. Les navigateurs peuvent déclencher l'événement unhandledrejection, tandis que les environnements d'exécution peuvent avertir ou s'arrêter."
  },
  {
    "id": 170,
    "question": "Quels champs sont couramment disponibles sur un PromiseRejectionEvent ?",
    "options": [
      "status et body",
      "promise et reason",
      "target et intervalId",
      "signal et aborted"
    ],
    "correctIndex": 1,
    "explanation": "L'objet de l'événement unhandledrejection expose la promesse rejetée comme promise et la valeur de rejet comme reason. Ces champs aident à la journalisation ou à une récupération centralisée."
  },
  {
    "id": 171,
    "question": "Que fait l'appel de preventDefault sur un événement unhandledrejection dans un navigateur ?",
    "options": [
      "Annule la promesse d'origine",
      "Convertit le rejet en une promesse tenue",
      "Marque le rejet comme géré et peut supprimer le signalement d'erreur par défaut",
      "Redémarre l'opération rejetée"
    ],
    "correctIndex": 2,
    "explanation": "Appeler preventDefault sur un événement unhandledrejection indique au navigateur que le rejet est géré. Cela peut supprimer le signalement d'erreur par défaut pour ce rejet."
  },
  {
    "id": 172,
    "question": "Pourquoi attacher catch à Promise.reject(reason) évite-t-il un avertissement de rejet non géré ?",
    "options": [
      "Un gestionnaire de rejet existe désormais pour la promesse rejetée",
      "Le motif de rejet est supprimé",
      "catch change l'état de la promesse en pending",
      "La boucle d'événements ignore toutes les promesses après catch"
    ],
    "correctIndex": 0,
    "explanation": "Attacher un gestionnaire de rejet marque le rejet comme géré. La fonction de rappel de catch reçoit le motif et peut renvoyer une valeur pour rétablir la chaîne."
  },
  {
    "id": 173,
    "question": "Que fait Promise.resolve lorsqu'on lui passe un thenable ?",
    "options": [
      "Enveloppe le thenable comme valeur de réussite sans l'appeler",
      "Rejette avec une TypeError",
      "Ignore le thenable et est tenue avec undefined",
      "Adopte l'état final du thenable en appelant sa méthode then"
    ],
    "correctIndex": 3,
    "explanation": "L'adoption d'une promesse appelle la méthode then du thenable et suit son règlement final. Cela permet aux promesses natives d'interopérer avec d'autres implémentations de promesses."
  },
  {
    "id": 174,
    "question": "Pourquoi une promesse ne peut-elle pas être tenue avec une autre promesse comme valeur finale ?",
    "options": [
      "Les promesses ne peuvent pas stocker de valeurs objet",
      "La résolution adopte une promesse ou un thenable, donc la promesse externe reflète son état final",
      "Une promesse tenue doit toujours contenir undefined",
      "JavaScript convertit les promesses en nombres"
    ],
    "correctIndex": 1,
    "explanation": "Une promesse ne peut être tenue qu'avec une valeur qui n'est pas une promesse après adoption. Si la valeur de résolution est une promesse ou un thenable, la promesse externe attend et reflète son état final."
  },
  {
    "id": 175,
    "question": "Quand les fonctions de rappel .then sont-elles invoquées ?",
    "options": [
      "De façon synchrone au moment où la promesse est réglée",
      "Uniquement après le déclenchement du prochain minuteur",
      "Comme des microtâches après la fin du code synchrone courant",
      "Uniquement lors du rechargement de la page"
    ],
    "correctIndex": 2,
    "explanation": "Le règlement d'une promesse place ses fonctions de rappel de réaction dans la file des microtâches. Même si la promesse est déjà réglée, .then n'appelle pas le gestionnaire de façon synchrone."
  },
  {
    "id": 176,
    "question": "Qu'est-ce qu'un thenable ?",
    "options": [
      "Un objet avec une méthode then appelable",
      "Une promesse qui ne peut que rejeter",
      "Une fonction planifiée par setTimeout",
      "Un type particulier d'itérateur de générateur"
    ],
    "correctIndex": 0,
    "explanation": "Un thenable est tout objet doté d'une méthode then appelable. La résolution de promesse et await assimilent les thenables en suivant cette méthode."
  },
  {
    "id": 177,
    "question": "Que se passe-t-il si un gestionnaire onFulfilled lève une erreur ?",
    "options": [
      "L'erreur est ignorée",
      "La promesse d'origine reste en attente indéfiniment",
      "L'erreur est transmise à setTimeout",
      "La promesse renvoyée par .then est rejetée et les gestionnaires catch en aval peuvent la recevoir"
    ],
    "correctIndex": 3,
    "explanation": "Une erreur levée dans une réaction de promesse est capturée comme un rejet de la promesse renvoyée par .then. Elle n'est pas levée de façon synchrone dans le code environnant."
  },
  {
    "id": 178,
    "question": "Que se passe-t-il si un gestionnaire catch lève une erreur ?",
    "options": [
      "L'erreur disparaît",
      "La promesse renvoyée par catch est rejetée, donc un autre gestionnaire en aval est nécessaire",
      "La promesse d'origine devient tenue",
      "Le gestionnaire est réessayé indéfiniment"
    ],
    "correctIndex": 1,
    "explanation": "Un gestionnaire catch se comporte comme toute autre réaction de promesse. Lever une erreur depuis celui-ci rejette la promesse renvoyée par catch."
  },
  {
    "id": 179,
    "question": "En quoi Promise.allSettled diffère-t-elle de Promise.all lorsqu'une entrée est rejetée ?",
    "options": [
      "Les deux rejettent immédiatement avec le même motif",
      "Promise.allSettled rejette mais Promise.all est tenue",
      "Promise.allSettled est quand même tenue avec tous les statuts, tandis que Promise.all rejette prématurément",
      "Il n'y a aucune différence"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all rejette au premier rejet, tandis que Promise.allSettled attend toutes les entrées. Le résultat d'allSettled décrit chaque résultat sans court-circuiter."
  },
  {
    "id": 180,
    "question": "Quelle est une méthode courante pour limiter la concurrence lors de l'exécution de nombreuses tâches asynchrones ?",
    "options": [
      "Utiliser un petit pool de travailleurs qui démarre au plus N tâches et en lance une autre à chaque fin",
      "Attendre chaque tâche dans une boucle for avant de démarrer la suivante et appeler cela du parallélisme",
      "Créer une seule Promise pour toutes les tâches et compter sur Promise.race pour les exécuter lentement",
      "Envelopper chaque tâche dans setTimeout avec le même délai"
    ],
    "correctIndex": 0,
    "explanation": "Un pool de travailleurs limite les promesses en cours en démarrant au plus N tâches et en lançant la suivante à chaque fin. Exécuter toutes les tâches en même temps peut submerger les ressources, tandis qu'une exécution strictement sérielle peut être plus lente."
  },
  {
    "id": 181,
    "question": "Quelle est la valeur de x après const data = { config: { retries: 0 } }; const { config: { retries: x = 3 }, timeout = 500 } = data; ?",
    "options": [
      "3",
      "500",
      "0",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Le motif imbriqué lit config.retries, et les valeurs par défaut de déstructuration ne s'appliquent que si la valeur est undefined ; le renommage lie cette valeur à x."
  },
  {
    "id": 182,
    "question": "Pour const [first, ...rest] = [1, 2, 3];, que contient rest ?",
    "options": [
      "[2, 3]",
      "[1, 2, 3]",
      "3",
      "[1]"
    ],
    "correctIndex": 0,
    "explanation": "L'élément rest dans un motif de tableau collecte tous les éléments restants dans un nouveau tableau."
  },
  {
    "id": 183,
    "question": "Quelles propriétés restent dans rest après const { a, b: renamed, ...rest } = { a: 1, b: 2, c: 3, d: 4 }; ?",
    "options": [
      "{ a: 1, b: 2 }",
      "{ c: 3 }",
      "{ b: 2, c: 3, d: 4 }",
      "{ c: 3, d: 4 }"
    ],
    "correctIndex": 3,
    "explanation": "La propriété a est consommée directement et b l'est sous le renommage, donc rest reçoit les propriétés propres restantes et énumérables."
  },
  {
    "id": 184,
    "question": "Que retourne function f({ a = 1, b = 2 } = {}) { return a + b; } quand elle est appelée avec f() ?",
    "options": [
      "SyntaxError",
      "3",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "La valeur par défaut du paramètre objet vide évite la déstructuration de undefined, et les valeurs par défaut des propriétés fournissent 1 et 2."
  },
  {
    "id": 185,
    "question": "Que fait Math.max(...[3, 1, 4]) ?",
    "options": [
      "Écarte les éléments du tableau en arguments individuels",
      "Crée un tableau d'arguments",
      "Retourne le tableau inchangé",
      "Lève une erreur car Math.max a besoin de nombres séparés par des virgules"
    ],
    "correctIndex": 0,
    "explanation": "La syntaxe d'extension étend le tableau en arguments séparés, donc Math.max compare 3, 1 et 4."
  },
  {
    "id": 186,
    "question": "Quelle signature de fonction collecte tous les arguments après les deux premiers dans un tableau ?",
    "options": [
      "function f(first, second, args)",
      "function f(...first, second)",
      "function f(first, second, ...args)",
      "function f(first, second, [args])"
    ],
    "correctIndex": 2,
    "explanation": "Un paramètre rest doit être le dernier et est toujours un tableau contenant les arguments restants."
  },
  {
    "id": 187,
    "question": "Qu'est-ce qui est fusionné après const merged = { a: 1, b: 2, ...{ b: 3, c: 4 } }; ?",
    "options": [
      "{ a: 1, b: 2 }",
      "{ b: 3, c: 4 }",
      "{ a: 1, b: 2, c: 3 }",
      "{ a: 1, b: 3, c: 4 }"
    ],
    "correctIndex": 3,
    "explanation": "L'étendue d'objets copie les propriétés dans l'ordre ; les propriétés suivantes avec la même clé écrasent les précédentes."
  },
  {
    "id": 188,
    "question": "Quelle déclaration de paramètre rest est valide ?",
    "options": [
      "function f(...args, last) {}",
      "function f(a, ...args) {}",
      "function f(...args,) {}",
      "function f(...args = []) {}"
    ],
    "correctIndex": 1,
    "explanation": "Un paramètre rest doit être le dernier, ne peut pas avoir de valeur par défaut et ne peut pas avoir de virgule finale."
  },
  {
    "id": 189,
    "question": "Que fait obj.method?.() lorsque method est absent ?",
    "options": [
      "Lève une TypeError en permanence",
      "Appelle obj.method avec ce point sur undefined",
      "Retourne undefined sans rien appeler",
      "Retourne null"
    ],
    "correctIndex": 2,
    "explanation": "Un appel optionnel vérifie si le destinataire est nullif et retourne sans risque undefined lorsqu'il est absent."
  },
  {
    "id": 190,
    "question": "Quel est le résultat de const key = \"id\"; obj?.[key]?.value lorsque obj est null ?",
    "options": [
      "Lève une erreur à obj?.",
      "Retourne un objet vide",
      "Retourne null",
      "Retourne undefined"
    ],
    "correctIndex": 3,
    "explanation": "La chaîne optionnelle avec crochets gère les clés dynamiques, et la deuxième accès optionnel court-circuite lorsque obj est nullif."
  },
  {
    "id": 191,
    "question": "Dans const result = maybe?.prop?.(sideEffect());, sideEffect est-il appelé lorsque maybe est null ?",
    "options": [
      "Non, la chaîne court-circuite avant d'évaluer les arguments de l'appel",
      "Oui, une fois",
      "Oui, deux fois",
      "Uniquement si prop est null"
    ],
    "correctIndex": 0,
    "explanation": "Si la base d'une chaîne optionnelle est nullif, toute la chaîne court-circuite et les arguments d'appel ne sont pas évalués."
  },
  {
    "id": 192,
    "question": "Pour const count = 0;, quels sont les résultats de count || 10 et count ?? 10 ?",
    "options": [
      "Les deux valent 10",
      "10 et 0",
      "0 et 10",
      "Les deux valent 0"
    ],
    "correctIndex": 1,
    "explanation": "Le OU logique utilise la valeur par défaut pour toute valeur falsy, tandis que la coalescence nullish n'utilise la valeur par défaut que pour null ou undefined."
  },
  {
    "id": 193,
    "question": "Quelle expression est valide sans ajouter de parenthèses autour des opérateurs mélangés ?",
    "options": [
      "const x = a || b ?? c;",
      "const x = a && b ?? c;",
      "const x = a ?? b || c;",
      "const x = (a || b) ?? c;"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript exige des parenthèses lorsque ?? est mélangé directement avec || ou && pour rendre la priorité explicite."
  },
  {
    "id": 194,
    "question": "Comment les expressions d'interpolation dans les littéraux de gabarit sont-elles évaluées ?",
    "options": [
      "Une fois au moment de l'analyse et mises en cache pour toujours",
      "Uniquement lorsque le littéral est assigné à une variable",
      "De gauche à droite à chaque évaluation du littéral, avec les résultats convertis en chaînes",
      "Comme des opérations bit à bit"
    ],
    "correctIndex": 2,
    "explanation": "Les expressions d'interpolation sont évaluées de gauche à droite à chaque évaluation du littéral, puis converties en chaînes."
  },
  {
    "id": 195,
    "question": "Dans un template tagué, que reçoit la fonction tag comme premier argument ?",
    "options": [
      "Un tableau de chaînes cuisinées avec une propriété raw contenant les chaînes source",
      "Uniquement la dernière chaîne",
      "La fonction tag elle-même",
      "Un objet indexé par les valeurs d'expression"
    ],
    "correctIndex": 0,
    "explanation": "La fonction tag reçoit les segments de chaîne cuisinés sous forme de tableau, et ce tableau a une propriété raw contenant le texte source."
  },
  {
    "id": 196,
    "question": "Que fait principalement String.raw ?",
    "options": [
      "Supprime toutes les séquences d'échappement",
      "Retourne une chaîne utilisant des littéraux bruts, donc les séquences d'échappement ne sont pas interprétées",
      "Convertit les chaînes en octets bruts",
      "Retourne toujours une promesse"
    ],
    "correctIndex": 1,
    "explanation": "String.raw utilise les données du tag afin que les séquences d'échappement restent telles qu'écrites plutôt qu'interprétées."
  },
  {
    "id": 197,
    "question": "Quelle est la valeur de Symbol(\"id\") === Symbol(\"id\") ?",
    "options": [
      "true, les descriptions définissent l'identité",
      "true, tous les symboles sont internés",
      "false, chaque appel crée une valeur de symbole unique",
      "SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "Chaque appel à Symbol crée une nouvelle valeur unique même lorsque les descriptions sont identiques."
  },
  {
    "id": 198,
    "question": "Quelle opération récupère les propriétés propres à clé de symbole d'un objet ?",
    "options": [
      "Object.keys",
      "Object.values",
      "Le résultat de JSON.stringify",
      "Object.getOwnPropertySymbols"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys et JSON.stringify ignorent les clés de symbole, tandis qu'Object.getOwnPropertySymbols retourne les propriétés propres à clé de symbole."
  },
  {
    "id": 199,
    "question": "Que doit fournir un objet pour être reconnu par for...of comme itérable ?",
    "options": [
      "Une méthode Symbol.iterator qui retourne un objet itérateur",
      "Uniquement une propriété length",
      "Une méthode valueOf",
      "Une méthode toJSON"
    ],
    "correctIndex": 0,
    "explanation": "Le protocole d'itérabilité exige une méthode Symbol.iterator qui retourne un objet implémentant le protocole d'itération."
  },
  {
    "id": 200,
    "question": "Quelle est la valeur de Symbol.for(\"token\") === Symbol.for(\"token\") ?",
    "options": [
      "false",
      "true",
      "Cela dépend que les descriptions soient différentes",
      "Lève une TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Symbol.for utilise le registre mondial des symboles, donc la même clé retourne la même valeur de symbole partagée."
  },
  {
    "id": 201,
    "question": "Quelle expression crée un BigInt en toute sécurité ?",
    "options": [
      "Math.floor(9007199254740993)",
      "new BigInt(9007199254740993)",
      "BigInt(1.5)",
      "9007199254740993n"
    ],
    "correctIndex": 3,
    "explanation": "Le suffixe n crée une littéral BigInt ; BigInt() fonctionne aussi pour les entiers et les chaînes d'entiers, mais pas pour les nombres fractionnaires."
  },
  {
    "id": 202,
    "question": "Que se passe-t-il lorsque BigInt et Number sont mélangés dans 1n + 1 ?",
    "options": [
      "Retourne 2n",
      "Retourne 2",
      "Lève une TypeError",
      "Retourne NaN"
    ],
    "correctIndex": 2,
    "explanation": "L'arithmétique entre BigInt et Number n'est pas implicite ; les deux opérandes doivent être explicitement convertis au même type."
  },
  {
    "id": 203,
    "question": "Quel littéral numérique est valide ?",
    "options": [
      "1_000_000",
      "100__000",
      "100_",
      "0_1"
    ],
    "correctIndex": 0,
    "explanation": "Les séparateurs doivent se situer entre les chiffres ; les placements répétés, finaux ou avec un zéro initial sont des erreurs de syntaxe."
  },
  {
    "id": 204,
    "question": "Quelle est la valeur de 2 ** 3 ** 2 ?",
    "options": [
      "64",
      "512",
      "36",
      "24"
    ],
    "correctIndex": 1,
    "explanation": "L'exponentiation est droite-associative, donc ceci équivaut à 2 ** (3 ** 2), ce qui vaut 512."
  },
  {
    "id": 205,
    "question": "Pourquoi -2 ** 2 est-il du JavaScript invalide ?",
    "options": [
      "Le moins unaire a une priorité supérieure à l'exponentiation",
      "L'exponentiation ne peut pas utiliser de nombres négatifs du tout",
      "Une expression unaire ne peut pas apparaître comme opérande gauche de ** sans parenthèses",
      "Cela retourne -4 en mode strict uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Utilisez (-2) ** 2 pour obtenir 4 ou -(2 ** 2) pour obtenir -4 ; la grammaire n'autorise pas une expression unaire directement comme opérande gauche de **."
  },
  {
    "id": 206,
    "question": "Quel est m.size après const m = new Map(); m.set({}, \"a\"); m.set({}, \"b\"); ?",
    "options": [
      "0",
      "1 avec la valeur \"b\"",
      "2 mais la première clé est écrasée",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Map compare les clés d'objets par identité, donc deux objets vides créés séparément sont des clés différentes."
  },
  {
    "id": 207,
    "question": "Dans quel ordre Map itère-t-il ?",
    "options": [
      "Trié par la valeur de la clé",
      "Ordre d'insertion des entrées",
      "Ordre de hachage pouvant changer",
      "Alphabétique par clé convertie en chaîne"
    ],
    "correctIndex": 1,
    "explanation": "Une Map itère ses paires clé-valeur dans l'ordre où les entrées ont été insérées pour la première fois."
  },
  {
    "id": 208,
    "question": "Quelle paire Map considère-t-elle comme étant la même clé ?",
    "options": [
      "NaN et NaN",
      "0 et \"0\" (chaîne)",
      "true et 1",
      "[] et []"
    ],
    "correctIndex": 0,
    "explanation": "Les clés de Map utilisent l'égalité SameValueZero, donc NaN correspond à NaN et 0 correspond à -0, mais il n'y a pas de conversion de type."
  },
  {
    "id": 209,
    "question": "Quelle est la valeur de [...new Set([1, 1, \"2\", 2, NaN, NaN])] ?",
    "options": [
      "[1, \"2\", 2]",
      "[1, 1, \"2\", 2, NaN, NaN]",
      "[1, \"2\", 2, NaN]",
      "[1, \"2\", NaN]"
    ],
    "correctIndex": 2,
    "explanation": "Set supprime les doublons en utilisant l'égalité SameValueZero, donc NaN est dédupliqué et la chaîne \"2\" reste distincte du nombre 2."
  },
  {
    "id": 210,
    "question": "Quelle valeur peut être utilisée comme clé de WeakMap ?",
    "options": [
      "42",
      "\"key\"",
      "null",
      "Un objet"
    ],
    "correctIndex": 3,
    "explanation": "Les clés de WeakMap doivent être des objets, et ces clés d'objets sont tenues faiblement afin qu'elles puissent être collectées par le ramasse-miettes."
  },
  {
    "id": 211,
    "question": "Pourquoi une WeakMap ne peut-elle pas être itérée ou interroger sa taille ?",
    "options": [
      "Parce que les valeurs doivent être primitives",
      "Parce que les clés sont tenues faiblement et peuvent être collectées, donc l'énumération exposerait un état non déterministe",
      "Parce que WeakMap stocke uniquement des chaînes",
      "Parce que WeakMap est déprécié"
    ],
    "correctIndex": 1,
    "explanation": "WeakMap omet délibérément taille et itération car des clés faibles actives pourraient disparaître pendant le ramasse-miettes."
  },
  {
    "id": 212,
    "question": "Qu'est-ce qui distingue WeakSet de Set ?",
    "options": [
      "Il stocke uniquement des objets et les tient faiblement",
      "Il autorise les valeurs primitives en double",
      "Il est ordonné et itérable",
      "Il convertit les valeurs en chaînes"
    ],
    "correctIndex": 0,
    "explanation": "WeakSet n'accepte que les valeurs d'objets et les tient faiblement, donc les entrées ne préviennent pas le ramasse-miettes."
  },
  {
    "id": 213,
    "question": "Que retourne une méthode next() d'itérateur ?",
    "options": [
      "Une promesse résolvant une valeur",
      "L'itérateur suivant lui-même",
      "Un objet avec les propriétés value et done",
      "undefined lorsque le traitement est terminé et la valeur brute sinon"
    ],
    "correctIndex": 2,
    "explanation": "Le protocole d'itération définit next() comme retournant un objet IteratorResult avec les champs value et done."
  },
  {
    "id": 214,
    "question": "Quelle affirmation concernant les itérables et les itérateurs est vraie ?",
    "options": [
      "Chaque itérable est son propre itérateur",
      "Un itérateur doit avoir Symbol.iterator",
      "Implémenter next est suffisant pour for...of",
      "Un itérable a Symbol.iterator qui retourne un itérateur"
    ],
    "correctIndex": 3,
    "explanation": "for...of demande au source Symbol.iterator, puis consomme l'itérateur que cette méthode retourne."
  },
  {
    "id": 215,
    "question": "Pour const a = [\"x\"]; a.extra = 1;, quelle boucle visite la propriété extra ?",
    "options": [
      "for...of",
      "for...in",
      "Aucune",
      "Les deux"
    ],
    "correctIndex": 1,
    "explanation": "for...in énumère les clés de chaînes énumérables, y compris les clés personnalisées, tandis que for...of consomme les valeurs itérables."
  },
  {
    "id": 216,
    "question": "Que se passe-t-il avec for (const x of { a: 1 }) ?",
    "options": [
      "Lève une TypeError car l'objet n'est pas itérable",
      "Journalise \"a\"",
      "Journalise 1",
      "Ne fait rien"
    ],
    "correctIndex": 0,
    "explanation": "Un objet simple n'a pas de méthode Symbol.iterator, donc for...of ne peut pas obtenir d'itérateur et lève une erreur."
  },
  {
    "id": 217,
    "question": "Quelles valeurs pour for await...of produit-il à partir d'un itérable synchrone qui produit des promesses ?",
    "options": [
      "Les objets promesse",
      "Rien car les itérables doivent être asynchrones",
      "Les valeurs résolues",
      "Un tableau de résultats réglés"
    ],
    "correctIndex": 2,
    "explanation": "La boucle attend chaque valeur produite, donc les valeurs promesse apparaissent dans le corps de la boucle comme des valeurs résolues."
  },
  {
    "id": 218,
    "question": "Quelle source Array.from peut-il convertir en tableau ?",
    "options": [
      "Uniquement les objets simples",
      "Uniquement les chaînes",
      "Uniquement les itérateurs, pas les objets analogues à des tableaux",
      "À la fois les objets analogues et les itérables"
    ],
    "correctIndex": 3,
    "explanation": "Array.from accepte les objets itérables et les objets analogues à des tableaux avec une propriété length."
  },
  {
    "id": 219,
    "question": "Quelle affirmation oppose correctement l'étendue de tableaux et l'étendue d'objets ?",
    "options": [
      "L'étendue de tableaux copie les clés de chaînes énumérables ; l'étendue d'objets nécessite un itérateur",
      "L'étendue de tableaux nécessite un itérable ; l'étendue d'objets copie les propriétés énumérables propres",
      "Les deux créent toujours des copies profondes des valeurs itérables",
      "Les deux utilisent la même conversion ToObject"
    ],
    "correctIndex": 1,
    "explanation": "L'étendue de tableaux consomme un itérable, tandis que l'étendue d'objets copie les propriétés énumérables propres de chaînes et de symboles dans un nouvel objet."
  },
  {
    "id": 220,
    "question": "Que retourne [1, [2, [3]]].flat() ?",
    "options": [
      "[1, 2, [3]]",
      "[1, 2, 3]",
      "[1, [2], [3]]",
      "[3, 2, 1]"
    ],
    "correctIndex": 0,
    "explanation": "flat utilise une profondeur de 1 par défaut, donc il aplatit le tableau imbriqué externe mais laisse [3] intact."
  },
  {
    "id": 221,
    "question": "En quoi flatMap diffère-t-il de l'appel à map puis flat(1) ?",
    "options": [
      "Il ignore les emplacements vides",
      "Il aplatit toujours à une profondeur infinie",
      "Conceptuellement, il applique un callback puis aplatit d'un niveau, mais il est plus efficace",
      "Il inverse le tableau"
    ],
    "correctIndex": 2,
    "explanation": "flatMap est équivalent à map avec un callback suivi d'un aplatissement d'un niveau, mais les combine en un seul passage."
  },
  {
    "id": 222,
    "question": "Que retourne [\"a\", \"b\", \"c\"].at(-1) ?",
    "options": [
      "undefined",
      "\"a\"",
      "-1",
      "\"c\""
    ],
    "correctIndex": 3,
    "explanation": "at accepte les index négatifs, où -1 fait référence au dernier élément du tableau."
  },
  {
    "id": 223,
    "question": "Que retourne [1, 3, 5, 4].findLast((n) => n % 2 === 0) ?",
    "options": [
      "3",
      "4",
      "undefined",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "findLast parcourt à partir de la fin et retourne le dernier élément qui passe le prédicat, soit 4."
  },
  {
    "id": 224,
    "question": "Quelle valeur trouve includes dans [NaN] ?",
    "options": [
      "NaN",
      "Rien",
      "undefined",
      "-0 seulement"
    ],
    "correctIndex": 0,
    "explanation": "includes utilise l'égalité SameValueZero, qui traite NaN comme étant égal à lui-même."
  },
  {
    "id": 225,
    "question": "Quel est l'ordre par défaut de [10, 2, 1].sort() ?",
    "options": [
      "Numérique croissant : [1, 2, 10]",
      "Numérique décroissant : [10, 2, 1]",
      "Lexicographique selon la forme de chaîne : [1, 10, 2]",
      "Inchangé : [10, 2, 1]"
    ],
    "correctIndex": 2,
    "explanation": "Sans comparateur, sort convertit les éléments en chaînes et les compare lexicographiquement."
  },
  {
    "id": 226,
    "question": "Que se passe-t-il lorsque reduce est appelé sur un tableau vide sans valeur initiale ?",
    "options": [
      "Retourne 0",
      "Retourne undefined",
      "Retourne NaN",
      "Lève une TypeError"
    ],
    "correctIndex": 3,
    "explanation": "Sans valeur initiale, reduce utilise le premier élément comme accumulateur ; un tableau vide n'a pas un tel élément et lève une erreur."
  },
  {
    "id": 227,
    "question": "Dans s.replace(pattern, callback), que reçoit callback ?",
    "options": [
      "Uniquement la sous-chaîne correspondante",
      "Le motif, les groupes de capture, le décalage et la chaîne complète",
      "Uniquement la chaîne de remplacement",
      "Une Map des remplacements"
    ],
    "correctIndex": 1,
    "explanation": "Le callback reçoit la sous-chaîne correspondante, chaque capture, le décalage et la chaîne complète d'entrée ; les groupes de capture nommés sont fournis comme argument final lorsqu'ils existent."
  },
  {
    "id": 228,
    "question": "Quelle exigence s'applique à String.prototype.matchAll ?",
    "options": [
      "L'expression régulière doit avoir le drapeau global et un itérateur est retourné",
      "Le motif doit être une chaîne sans drapeau",
      "Cela modifie la chaîne d'origine",
      "Cela retourne seulement la première correspondance"
    ],
    "correctIndex": 0,
    "explanation": "matchAll exige une expression régulière globale et retourne un itérateur sur toutes les correspondances, y compris les groupes de capture."
  },
  {
    "id": 229,
    "question": "Quelle affirmation concernant un champ de classe privé nommé #secret est vraie ?",
    "options": [
      "C'est une propriété de chaîne ordinaire nommée \"#secret\"",
      "Il peut être accédé via la notation entre crochets avec \"#secret\"",
      "C'est un élément privé de niveau syntaxique accessible uniquement dans le corps de la classe",
      "C'est une propriété configurable listée par Object.keys"
    ],
    "correctIndex": 2,
    "explanation": "Les éléments privés nommés par hachage ne sont pas des propriétés de chaînes ; JavaScript n'autorise l'accès que depuis l'intérieur du corps de la classe."
  },
  {
    "id": 230,
    "question": "Où peut-on utiliser directement l'await au niveau supérieur ?",
    "options": [
      "Dans n'importe quel script classique",
      "Dans un ES module, où il retarde l'évaluation de ce module et de ses importateurs",
      "Uniquement dans un initialiseur de champ de classe",
      "Dans une simple fonction dans un script non module"
    ],
    "correctIndex": 1,
    "explanation": "L'await au niveau supérieur d'un module est autorisé uniquement dans les modules, et les modules dépendants attendent que cette évaluation asynchrone se termine."
  },
  {
    "id": 231,
    "question": "Un bouton est imbriqué dans un div et les deux éléments ont des écouteurs de clic enregistrés avec addEventListener(type, handler) et sans options. Lorsqu'on clique sur le bouton, dans quel ordre les gestionnaires s'exécutent-ils ?",
    "options": [
      "Le gestionnaire du div s'exécute en premier, puis celui du bouton",
      "Seul le gestionnaire du bouton s'exécute, car la propagation est désactivée par défaut",
      "Le gestionnaire du bouton s'exécute en premier, puis celui du div",
      "Les deux gestionnaires s'exécutent dans un ordre que le navigateur peut choisir arbitrairement"
    ],
    "correctIndex": 2,
    "explanation": "Les événements de clic se propagent par défaut : le gestionnaire du bouton cible s'exécute pendant la phase cible, avant celui du div ancêtre pendant la phase de propagation."
  },
  {
    "id": 232,
    "question": "Dans un seul écouteur de clic attaché à un élément ul, à quoi fait référence event.target lorsque l'utilisateur clique sur un li imbriqué ?",
    "options": [
      "L'élément le plus profond réellement cliqué, comme le li ou l'un de ses enfants",
      "Toujours le ul, car c'est là que l'écouteur est enregistré",
      "L'objet document pour chaque événement",
      "L'élément qui a actuellement le focus clavier"
    ],
    "correctIndex": 0,
    "explanation": "event.target est l'objet qui a déclenché l'événement, c'est-à-dire l'élément le plus profond touché par le clic. C'est ce qui rend possible la délégation d'événements."
  },
  {
    "id": 233,
    "question": "Quelle propriété d'un Event fait toujours référence à l'élément dont le callback addEventListener est en cours d'exécution ?",
    "options": [
      "event.target",
      "event.source",
      "event.relatedTarget",
      "event.currentTarget"
    ],
    "correctIndex": 3,
    "explanation": "event.currentTarget est défini sur l'objet dont l'écouteur est invoqué, tandis que event.target reste la cible d'origine de l'événement."
  },
  {
    "id": 234,
    "question": "Un développeur veut empêcher un clic d'atteindre les écouteurs ancêtres tout en autorisant l'action par défaut du navigateur, comme suivre un lien. Quel appel permet cela ?",
    "options": [
      "event.preventDefault()",
      "event.stopPropagation()",
      "event.stopImmediatePropagation() avec event.preventDefault()",
      "return false dans l'écouteur"
    ],
    "correctIndex": 1,
    "explanation": "stopPropagation empêche l'événement de se propager vers les autres écouteurs des ancêtres sans annuler l'action par défaut. preventDefault fait l'inverse, et return false n'a pas de signification particulière dans les gestionnaires addEventListener."
  },
  {
    "id": 235,
    "question": "Que fait le passage de { capture: true } comme troisième argument à addEventListener ?",
    "options": [
      "Cela empêche le gestionnaire d'être jamais appelé pendant la propagation",
      "Cela enregistre le gestionnaire sur window au lieu de l'élément",
      "Cela enregistre le gestionnaire pour qu'il s'exécute pendant la phase de capture, avant la phase cible",
      "Cela fait exécuter le gestionnaire de façon asynchrone dans une microtâche"
    ],
    "correctIndex": 2,
    "explanation": "Avec capture à true, l'écouteur est invoqué sur le chemin descendant depuis window vers la cible, avant les écouteurs de la phase cible et de la propagation. Le gestionnaire reste synchrone."
  },
  {
    "id": 236,
    "question": "Pourquoi un appel à removeEventListener peut-il échouer à supprimer un écouteur ajouté précédemment ?",
    "options": [
      "Parce que removeEventListener a besoin de la même référence de fonction et du même réglage de capture que lors de l'ajout",
      "Parce que les écouteurs ne peuvent jamais être supprimés après que l'événement s'est produit une fois",
      "Parce que removeEventListener ne fonctionne que pour les écouteurs ajoutés avec { once: true }",
      "Parce que le navigateur ne supprime les écouteurs qu'au déchargement de la page"
    ],
    "correctIndex": 0,
    "explanation": "Le navigateur fait correspondre les écouteurs selon le type d'événement, la référence du callback et l'indicateur de capture. Passer une nouvelle fonction fléchée ou une autre valeur de capture crée un enregistrement différent que l'ancien appel ne peut pas supprimer."
  },
  {
    "id": 237,
    "question": "Quel est l'effet de l'enregistrement d'un écouteur avec addEventListener(type, handler, { once: true }) ?",
    "options": [
      "Le gestionnaire s'exécute seulement si l'événement est fiable",
      "Le gestionnaire est supprimé avant sa première exécution",
      "Le gestionnaire s'exécute pour tous les événements sauf le premier",
      "Le gestionnaire s'exécute au plus une fois, puis est supprimé automatiquement"
    ],
    "correctIndex": 3,
    "explanation": "L'option once demande au navigateur de supprimer l'écouteur après sa première invocation, ce qui est utile pour une initialisation et un nettoyage uniques sans appel manuel à removeEventListener."
  },
  {
    "id": 238,
    "question": "Quelle est la raison principale d'utiliser la délégation d'événements sur un élément parent plutôt que d'attacher un écouteur à chaque enfant ?",
    "options": [
      "Les écouteurs délégués sont toujours exécutés pendant la phase de capture",
      "Un seul écouteur continue de fonctionner pour les enfants ajoutés plus tard et réduit le nombre de gestionnaires enregistrés",
      "La délégation désactive automatiquement les actions par défaut du navigateur",
      "La délégation est la seule façon d'écouter les événements clavier"
    ],
    "correctIndex": 1,
    "explanation": "Comme les événements se propagent, un seul écouteur parent peut gérer les événements des descendants actuels et futurs. Cela réduit l'utilisation mémoire et évite de réattacher les gestionnaires après des mises à jour dynamiques du DOM."
  },
  {
    "id": 239,
    "question": "Pour les événements focus ou mouseover, quelle propriété identifie l'élément depuis lequel ou vers lequel le pointeur ou le focus se déplace ?",
    "options": [
      "event.currentTarget",
      "event.srcElement",
      "event.relatedTarget",
      "event.origin"
    ],
    "correctIndex": 2,
    "explanation": "relatedTarget contient l'élément secondaire impliqué dans les événements de transition comme focusin, focusout, mouseover et mouseout. Il vaut null lorsqu'il n'y a pas d'élément lié."
  },
  {
    "id": 240,
    "question": "Quelle propriété d'un CustomEvent contient les données spécifiques à l'application passées dans l'objet d'initialisation de son constructeur ?",
    "options": [
      "event.detail",
      "event.data",
      "event.payload",
      "event.body"
    ],
    "correctIndex": 0,
    "explanation": "Le constructeur CustomEvent accepte un champ detail dans son dictionnaire d'initialisation, et les écouteurs lisent cette valeur depuis event.detail. C'est le canal habituel des données utiles des événements personnalisés."
  },
  {
    "id": 241,
    "question": "Que fait l'appel element.dispatchEvent(new Event('click')) ?",
    "options": [
      "Il enregistre un écouteur de clic sur l'élément",
      "Il annule tous les écouteurs de clic de l'élément",
      "Il invoque de façon synchrone les écouteurs de clic de l'élément comme si l'événement s'était produit, sans déclencher les actions par défaut du navigateur",
      "Il navigue le navigateur vers l'élément"
    ],
    "correctIndex": 2,
    "explanation": "dispatchEvent fait traverser les phases de l'événement DOM et appelle les écouteurs enregistrés de façon synchrone. Les événements déclenchés par programme n'effectuent pas d'actions par défaut comme l'activation d'un lien."
  },
  {
    "id": 242,
    "question": "En quoi sessionStorage diffère-t-il de localStorage ?",
    "options": [
      "sessionStorage est partagé entre tous les onglets, tandis que localStorage est propre à chaque onglet",
      "Les données de sessionStorage sont effacées à la fin de la session de la page, tandis que celles de localStorage persistent jusqu'à suppression explicite",
      "sessionStorage peut stocker des objets directement, tandis que localStorage ne stocke que des chaînes",
      "sessionStorage est envoyé avec chaque requête HTTP, tandis que localStorage ne l'est pas"
    ],
    "correctIndex": 1,
    "explanation": "Les deux stockages contiennent des paires clé-valeur de chaînes limitées à une origine, mais sessionStorage est limité à une session de page et est effacé à la fermeture de cet onglet ou de cette session. localStorage survit aux redémarrages jusqu'à suppression."
  },
  {
    "id": 243,
    "question": "Que se passe-t-il lorsqu'on stocke un objet JavaScript ordinaire dans localStorage avec setItem ?",
    "options": [
      "L'objet est stocké par référence et reste vivant",
      "Le navigateur lève une SyntaxError et ne stocke rien",
      "L'objet est automatiquement compressé en binaire",
      "L'objet est converti en chaîne, généralement \"[object Object]\", sauf si vous le sérialisez d'abord"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs du Web Storage sont des chaînes, donc setItem convertit les valeurs non-chaînes en chaînes. Pour conserver la structure et les types, sérialisez avec JSON.stringify avant le stockage et utilisez JSON.parse à la lecture."
  },
  {
    "id": 244,
    "question": "Lorsqu'un onglet modifie localStorage, où l'événement StorageEvent se déclenche-t-il ?",
    "options": [
      "Dans les autres documents de même origine, mais pas dans celui qui a effectué la modification",
      "Uniquement dans l'onglet qui a effectué la modification",
      "Dans tous les onglets de toutes les origines",
      "Il ne se déclenche jamais, car les modifications de stockage sont silencieuses"
    ],
    "correctIndex": 0,
    "explanation": "L'événement storage est une notification inter-documents envoyée aux autres contextes de navigation de la même origine. Le document qui a écrit la donnée ne le reçoit pas, il met donc souvent sa propre interface à jour directement."
  },
  {
    "id": 245,
    "question": "Une promesse fetch se résout avec succès. Quelle vérification indique si le statut de la réponse HTTP était dans la plage 2xx ?",
    "options": [
      "Vérifier que response.body n'est pas null",
      "Vérifier que response.text() renvoie une chaîne non vide",
      "Vérifier response.ok",
      "Vérifier que la promesse n'a pas été rejetée"
    ],
    "correctIndex": 2,
    "explanation": "Response.ok vaut true lorsque le statut est compris entre 200 et 299. La résolution de la promesse signifie seulement que le navigateur a reçu une réponse, pas que la requête a réussi au niveau HTTP."
  },
  {
    "id": 246,
    "question": "Par défaut, que se passe-t-il lorsque fetch reçoit une réponse 404 ?",
    "options": [
      "La promesse est rejetée immédiatement avec une TypeError",
      "La promesse se résout avec une Response dont ok est false et status vaut 404",
      "Le navigateur lève une SyntaxError",
      "La requête est automatiquement retentée avec un GET"
    ],
    "correctIndex": 1,
    "explanation": "fetch ne rejette que pour les problèmes réseau, comme une connexion échouée ou une requête bloquée. Les statuts d'erreur HTTP sont des réponses valides : l'appelant doit donc vérifier lui-même response.ok ou response.status."
  },
  {
    "id": 247,
    "question": "Pourquoi appeler deux fois response.json() sur la même Response peut-il échouer avec l'erreur « body stream already read » ?",
    "options": [
      "Le JSON ne peut être analysé qu'une seule fois par chargement de page",
      "Le deuxième appel renvoie toujours undefined sans erreur",
      "response.json() nécessite une requête POST",
      "Le corps d'une Response est un flux qui ne peut être consommé qu'une seule fois"
    ],
    "correctIndex": 3,
    "explanation": "Les lecteurs de corps de Response consomment un flux unique : après la première lecture, le corps est marqué comme utilisé. Utilisez response.clone() avant la lecture si deux consommateurs ont besoin des mêmes données."
  },
  {
    "id": 248,
    "question": "Quelle API permet d'annuler une requête fetch en cours ?",
    "options": [
      "Passer un AbortSignal d'un AbortController dans les options de fetch",
      "Appeler window.cancelFetch() avec l'URL de la requête",
      "Définir fetch.timeout dans les en-têtes de la requête",
      "Appeler response.abort() après la résolution de la promesse"
    ],
    "correctIndex": 0,
    "explanation": "Créer un AbortController et passer son signal dans le dictionnaire d'initialisation de fetch permet d'appeler abort() pour rejeter la promesse en attente avec une AbortError. Il n'existe ni fonction cancelFetch ni en-tête de délai pour fetch."
  },
  {
    "id": 249,
    "question": "Comment les noms d'en-têtes sont-ils traités par l'interface Headers ?",
    "options": [
      "Ils sont sensibles à la casse et doivent correspondre exactement à l'orthographe du serveur",
      "Ils sont automatiquement renommés en minuscules dans la requête HTTP",
      "Ils sont insensibles à la casse : Content-Type et content-type désignent le même en-tête",
      "Seuls les en-têtes personnalisés commençant par X- sont autorisés"
    ],
    "correctIndex": 2,
    "explanation": "Les noms de champs d'en-tête HTTP sont insensibles à la casse, et l'interface Headers normalise les comparaisons en conséquence. Les recherches fonctionnent donc quelle que soit la casse utilisée."
  },
  {
    "id": 250,
    "question": "Deux URL ont le même nom d'hôte et le même protocole, mais l'une utilise le port 443 et l'autre le port 8443. Sont-elles de même origine ?",
    "options": [
      "Oui, car le nom d'hôte est identique",
      "Non, car le schéma, l'hôte et le port doivent tous correspondre",
      "Oui, dès lors que les deux utilisent HTTPS",
      "Non, car les ports sont ignorés seulement pour HTTP, pas pour HTTPS"
    ],
    "correctIndex": 1,
    "explanation": "Une origine est la combinaison du schéma, de l'hôte et du port. Un port différent crée une origine différente même si le protocole et le nom d'hôte sont les mêmes, ce qui affecte CORS et l'accès aux scripts."
  },
  {
    "id": 251,
    "question": "Pourquoi une requête inter-origines avec l'en-tête personnalisé X-Auth-Token déclenche-t-elle une requête préalable OPTIONS ?",
    "options": [
      "Parce que toutes les requêtes GET nécessitent une requête préalable",
      "Parce que les en-têtes personnalisés rendent la réponse non mise en cache",
      "Parce que les navigateurs bloquent tous les en-têtes personnalisés sauf en cas d'action de l'utilisateur",
      "Parce qu'un en-tête non simple rend la requête non simple : le navigateur demande donc l'autorisation avant de l'envoyer"
    ],
    "correctIndex": 3,
    "explanation": "La requête préalable CORS protège les serveurs des requêtes utilisant des en-têtes ou des méthodes que les requêtes inter-origines simples ne peuvent pas produire. Un en-tête personnalisé n'est pas un en-tête autorisé par CORS, donc le navigateur envoie d'abord OPTIONS pour vérifier la politique du serveur."
  },
  {
    "id": 252,
    "question": "Quel en-tête de réponse le serveur doit-il envoyer pour autoriser une requête fetch inter-origines depuis https://app.example.com sans utiliser d'identifiants ?",
    "options": [
      "Access-Control-Allow-Origin: https://app.example.com",
      "Allow-Origin: https://app.example.com",
      "Access-Control-Request-Method: GET",
      "Cross-Origin-Resource-Policy: cross-site"
    ],
    "correctIndex": 0,
    "explanation": "Access-Control-Allow-Origin indique quelle origine peut lire la réponse : une origine explicite ou le joker. Access-Control-Request-Method est envoyé par le navigateur dans la requête préalable, pas par le serveur."
  },
  {
    "id": 253,
    "question": "Pourquoi Access-Control-Allow-Origin: * n'est-il pas accepté pour une requête inter-origines qui inclut des identifiants comme les cookies ?",
    "options": [
      "Parce que les valeurs jokers expirent après 24 heures",
      "Parce que les navigateurs n'envoient jamais de cookies dans les requêtes inter-origines",
      "Parce que les requêtes avec identifiants exigent une origine explicite plutôt que le joker",
      "Parce que le joker n'est valable que pour les requêtes POST"
    ],
    "correctIndex": 2,
    "explanation": "Lorsque le mode d'identifiants est include, le protocole CORS exige que le serveur nomme l'origine demandeuse exacte et envoie Access-Control-Allow-Credentials: true. Le joker est volontairement rejeté pour éviter d'exposer des données authentifiées."
  },
  {
    "id": 254,
    "question": "Quel est l'objectif principal de la politique de même origine ?",
    "options": [
      "Faire charger les sites plus vite en mettant les scripts en cache entre les sites",
      "Empêcher un document d'une origine de lire des données sensibles d'une autre origine",
      "Garantir que tout le JavaScript s'exécute en mode strict",
      "Bloquer toutes les requêtes réseau entre serveurs différents"
    ],
    "correctIndex": 1,
    "explanation": "La politique de même origine isole les documents afin qu'une page malveillante ne puisse pas lire le DOM, le stockage ou les données réseau d'un autre site. Les lectures inter-origines ne sont autorisées que lorsque l'autre site s'y est explicitement ouvert, par exemple via CORS."
  },
  {
    "id": 255,
    "question": "Dans un script classique de navigateur, quelle déclaration crée une propriété sur l'objet global window ?",
    "options": [
      "let",
      "const",
      "class",
      "var"
    ],
    "correctIndex": 3,
    "explanation": "Un var de premier niveau dans un script classique devient une propriété de l'objet global. Les déclarations let, const et class de premier niveau vivent dans l'environnement lexical global, mais ne sont pas des propriétés de window."
  },
  {
    "id": 256,
    "question": "Dans un module JavaScript chargé avec type=\"module\", comment se comporte this au niveau supérieur ?",
    "options": [
      "Il vaut undefined plutôt que l'objet global",
      "Il est toujours égal à window",
      "Il est égal à l'objet namespace du module",
      "Il est égal à l'élément script qui a chargé le module"
    ],
    "correctIndex": 0,
    "explanation": "Les modules sont toujours en mode strict et ont leur propre portée, donc this au niveau supérieur vaut undefined. Le code qui a besoin de l'objet global peut utiliser globalThis."
  },
  {
    "id": 257,
    "question": "Que garantit setTimeout(callback, 0) ?",
    "options": [
      "Le callback s'exécute immédiatement, avant la fin du script courant",
      "Le callback s'exécute avant tout callback de promesse résolue",
      "Le callback est placé dans la file d'attente pour s'exécuter après la tâche courante, avec au moins le délai spécifié",
      "Le callback s'exécute dans un thread séparé, en parallèle"
    ],
    "correctIndex": 2,
    "explanation": "Un délai de zéro ne signifie pas une exécution immédiate. Le callback est placé dans la file des tâches après la fin de la tâche courante, et les navigateurs peuvent imposer un délai minimum pour les minuteurs imbriqués."
  },
  {
    "id": 258,
    "question": "Quelle fonction annule un minuteur répétitif créé par setInterval ?",
    "options": [
      "clearTimeout uniquement",
      "clearInterval",
      "cancelAnimationFrame",
      "stopInterval"
    ],
    "correctIndex": 1,
    "explanation": "clearInterval accepte l'identifiant renvoyé par setInterval et arrête les appels suivants. En pratique clearTimeout et clearInterval partagent le même pool d'identifiants de minuteurs, mais clearInterval explicite l'intention."
  },
  {
    "id": 259,
    "question": "Pourquoi requestAnimationFrame est-il généralement préféré à setInterval pour des animations visuelles fluides ?",
    "options": [
      "Il exécute le callback plus de fois par seconde que n'importe quel minuteur",
      "Il garantit que le callback s'exécute dans un Web Worker",
      "Il s'annule automatiquement après une image",
      "Il planifie le callback avant le prochain redessinage et se met en pause dans les onglets en arrière-plan"
    ],
    "correctIndex": 3,
    "explanation": "requestAnimationFrame synchronise les callbacks avec le rafraîchissement de l'écran et permet au navigateur de limiter ou suspendre le travail dans les onglets masqués. Cela évite le travail inutile et réduit les saccades visibles par rapport à un minuteur fixe."
  },
  {
    "id": 260,
    "question": "Après la fin du script synchrone courant, quoi s'exécute en premier : le callback d'une promesse résolue ou le callback de setTimeout(callback, 0) ?",
    "options": [
      "Le callback de la promesse, car les microtâches sont vidées avant la tâche suivante",
      "Le callback de setTimeout, car les minuteurs ont une priorité plus élevée",
      "Ils s'exécutent toujours dans l'ordre où le code les a appelés",
      "Le navigateur choisit au hasard"
    ],
    "correctIndex": 0,
    "explanation": "Les callbacks de promesse sont des microtâches, et la file des microtâches est entièrement vidée après la tâche courante et avant la tâche suivante comme un callback de minuteur. Cela peut affamer les minuteurs si les microtâches en génèrent sans cesse de nouvelles."
  },
  {
    "id": 261,
    "question": "Quel type d'erreur est levé lorsqu'un code lit une variable qui n'a pas été déclarée ?",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "RangeError"
    ],
    "correctIndex": 2,
    "explanation": "Une ReferenceError signale qu'une liaison n'a pas pu être résolue. TypeError concerne une valeur de type inapproprié et SyntaxError un code source invalide."
  },
  {
    "id": 262,
    "question": "Quel type d'erreur est levé par l'expression null.f() ?",
    "options": [
      "ReferenceError",
      "TypeError",
      "URIError",
      "EvalError"
    ],
    "correctIndex": 1,
    "explanation": "Une TypeError est levée lorsqu'une opération est effectuée sur une valeur de type inapproprié, comme lire une propriété sur null ou appeler quelque chose qui n'est pas une fonction."
  },
  {
    "id": 263,
    "question": "Un bloc try exécute return 1 et son bloc finally exécute return 2. Quelle valeur la fonction renvoie-t-elle ?",
    "options": [
      "1, car le bloc try renvoie en premier",
      "undefined, car un return dans finally est ignoré",
      "La fonction lève une SyntaxError",
      "2, car un return dans finally remplace la valeur de retour en attente"
    ],
    "correctIndex": 3,
    "explanation": "Le bloc finally s'exécute toujours avant que le contrôle ne quitte l'instruction try, et un return ou un throw présent dans celui-ci remplace toute valeur de complétion en attente de try ou catch."
  },
  {
    "id": 264,
    "question": "Quel est l'intérêt de la syntaxe de liaison catch optionnelle try { work(); } catch { cleanup(); } ?",
    "options": [
      "Elle permet de gérer une erreur sans nommer l'objet de l'exception",
      "Elle n'attrape que les erreurs synchrones, pas les rejets de promesse",
      "Elle empêche le bloc finally de s'exécuter",
      "Elle convertit l'erreur en avertissement"
    ],
    "correctIndex": 0,
    "explanation": "Lorsque le paramètre catch est omis, la valeur levée est simplement ignorée et le bloc s'exécute quand même. C'est utile lorsque la réparation ne dépend pas de l'examen de l'erreur."
  },
  {
    "id": 265,
    "question": "Quelle option de Error permet de conserver l'erreur d'origine lorsqu'on l'enveloppe dans une nouvelle ?",
    "options": [
      "new Error(message, { parent })",
      "new Error(message, { original })",
      "new Error(message, { cause })",
      "new Error(message, { from })"
    ],
    "correctIndex": 2,
    "explanation": "L'option cause stocke l'erreur d'origine sur la nouvelle instance de Error, accessible via error.cause. Cela préserve une chaîne de diagnostic lorsqu'une erreur de bas niveau est traduite en erreur spécifique au domaine."
  },
  {
    "id": 266,
    "question": "Quel est le détail le plus important lors de la définition d'une classe d'erreur personnalisée qui étend Error ?",
    "options": [
      "Elle doit s'appeler exactement Error",
      "Elle doit appeler super(message) et généralement définir this.name pour des diagnostics lisibles",
      "Elle doit redéfinir toString, sinon elle ne peut pas être levée",
      "Elle doit être déclarée avec const plutôt que class"
    ],
    "correctIndex": 1,
    "explanation": "Appeler super(message) initialise les propriétés message et stack, et définir this.name rend les journaux et les vérifications instanceof faciles à interpréter. N'importe quel objet peut être levé, il n'est donc pas nécessaire de redéfinir toString."
  },
  {
    "id": 267,
    "question": "En JavaScript, quelles valeurs peuvent être levées avec l'instruction throw ?",
    "options": [
      "Uniquement les objets Error",
      "Uniquement les chaînes",
      "Uniquement les objets ayant une propriété message",
      "N'importe quelle valeur, bien qu'il soit recommandé de lever des objets Error"
    ],
    "correctIndex": 3,
    "explanation": "L'expression throw accepte n'importe quelle valeur JavaScript, y compris les valeurs primitives. Les instances de Error sont recommandées car elles portent automatiquement un message et généralement une trace de pile."
  },
  {
    "id": 268,
    "question": "Que se passe-t-il pour un rejet de promesse auquel aucun gestionnaire catch n'est attaché ?",
    "options": [
      "Le navigateur signale un rejet de promesse non géré, mais le script continue",
      "Toute la page s'arrête immédiatement de s'afficher",
      "La promesse se résout silencieusement vers undefined",
      "Le rejet est automatiquement retenté trois fois"
    ],
    "correctIndex": 0,
    "explanation": "Les rejets ne sont pas levés de façon synchrone : un gestionnaire manquant est signalé via le mécanisme unhandledrejection ou la console. Contrairement à une exception non attrapée, cela n'arrête pas par lui-même la suite du script."
  },
  {
    "id": 269,
    "question": "Quel est l'effet d'une instruction debugger; lorsque les outils de développement sont ouverts ?",
    "options": [
      "Elle journalise un avertissement dans la console et continue",
      "Elle lève une DebuggerError",
      "Elle met l'exécution en pause à cette ligne pour vous laisser inspecter l'état",
      "Elle désactive les points d'arrêt suivants sur la page"
    ],
    "correctIndex": 2,
    "explanation": "L'instruction debugger agit comme un point d'arrêt programmatique lorsqu'un débogueur est attaché. Si aucun outil de débogage n'est présent, elle n'a pas d'effet visible."
  },
  {
    "id": 270,
    "question": "Quelle est la différence entre la transpilation et le regroupement (bundling) dans une construction front-end typique ?",
    "options": [
      "Ce sont des synonymes de minification de CSS",
      "La transpilation réécrit la syntaxe pour des environnements plus anciens, tandis que le regroupement combine modules et ressources en moins de fichiers",
      "La transpilation combine les fichiers, tandis que le regroupement convertit les annotations de type en vérifications à l'exécution",
      "Le regroupement ne s'exécute que dans le navigateur, tandis que la transpilation ne s'exécute que sur un serveur"
    ],
    "correctIndex": 1,
    "explanation": "Un transpileur comme Babel convertit une syntaxe récente vers un dialecte cible plus ancien, tandis qu'un bundler comme webpack ou Vite résout les imports et empaquette les modules pour la livraison. Les deux s'exécutent généralement à la construction, pas dans le navigateur."
  },
  {
    "id": 271,
    "question": "Quand un objet est-il éligible au ramasse-miettes dans un moteur JavaScript typique ?",
    "options": [
      "Immédiatement après que la variable qui le référençait sort de portée, même si d'autres références existent",
      "Après exactement 30 secondes d'inactivité",
      "Lorsqu'il n'est plus accessible depuis aucune racine comme les variables globales ou les piles d'appels actives",
      "Uniquement lorsque la page est fermée"
    ],
    "correctIndex": 2,
    "explanation": "Les moteurs utilisent l'accessibilité plutôt que le comptage de références. Un objet peut être collecté dès qu'aucune chaîne de références partant d'une racine comme l'objet global ou un cadre de pile actif ne l'atteint."
  },
  {
    "id": 272,
    "question": "Quel motif peut provoquer une fuite de mémoire dans une application monopage de longue durée ?",
    "options": [
      "Utiliser let dans une boucle",
      "Appeler JSON.parse sur un petit objet",
      "Utiliser const pour les fonctions de gestion d'événements",
      "Conserver des références à des nœuds DOM détachés dans un tableau global après les avoir retirés du document"
    ],
    "correctIndex": 3,
    "explanation": "Retirer un nœud du document ne le libère pas si le code de l'application le référence encore. Les caches globaux et les écouteurs oubliés sont des racines courantes qui maintiennent en vie des sous-arbres détachés."
  },
  {
    "id": 273,
    "question": "Pourquoi un WeakMap peut-il aider à éviter les fuites de mémoire lorsqu'on associe des métadonnées à des éléments DOM ?",
    "options": [
      "Ses clés sont détenues faiblement, donc une entrée peut être collectée lorsque l'objet clé n'est plus accessible par ailleurs",
      "Il supprime automatiquement toutes les entrées après un délai fixe",
      "Il ne stocke les valeurs que sous forme de chaînes",
      "Il empêche totalement le ramassage des déchets par sécurité"
    ],
    "correctIndex": 0,
    "explanation": "Les clés d'un WeakMap ne maintiennent pas leurs objets en vie. Lorsqu'un élément est supprimé et qu'aucune autre référence ne subsiste, l'élément et son entrée de métadonnées peuvent être récupérés automatiquement."
  },
  {
    "id": 274,
    "question": "Qu'est-ce qui provoque le thrashing de mise en page (layout thrashing) dans une boucle d'animation du navigateur ?",
    "options": [
      "Lire deux fois de suite le style du même élément",
      "Utiliser des transformations CSS pour le déplacement",
      "Alterner des écritures de styles avec des lectures de propriétés de mise en page comme offsetHeight dans une boucle",
      "Utiliser requestAnimationFrame au lieu de setInterval"
    ],
    "correctIndex": 2,
    "explanation": "Écrire un style invalide la mise en page, et lire une propriété géométrique force le navigateur à la recalculer immédiatement. Des cycles répétés écriture-puis-lecture dans une image annulent le regroupement et peuvent dominer le temps de trame."
  },
  {
    "id": 275,
    "question": "À quoi sert le debouncing dans la gestion des événements ?",
    "options": [
      "Exécuter un gestionnaire au plus une fois par image d'animation",
      "Retarder un gestionnaire jusqu'à ce qu'une rafale d'événements s'arrête pendant un certain intervalle, afin qu'il ne s'exécute qu'une fois",
      "Convertir un callback en promesse",
      "Supprimer le comportement par défaut du navigateur d'un événement"
    ],
    "correctIndex": 1,
    "explanation": "Une fonction debouncée redémarre un minuteur à chaque événement et ne s'exécute que lorsque les événements s'arrêtent, ce qui convient aux champs de recherche et au redimensionnement. Le throttling, lui, s'exécute à une cadence maximale régulière."
  },
  {
    "id": 276,
    "question": "Pourquoi est-il dangereux d'assigner directement du texte non fiable à element.innerHTML ?",
    "options": [
      "Cela lève toujours une TypeError pour les chaînes",
      "C'est plus lent que textContent, mais sans danger par ailleurs",
      "Cela télécharge automatiquement les ressources de la page deux fois",
      "Un balisage comme des éléments script ou des attributs de gestionnaires d'événements présents dans le texte peut être analysé et exécuté"
    ],
    "correctIndex": 3,
    "explanation": "innerHTML analyse sa chaîne comme du HTML : un contenu contrôlé par un attaquant peut donc introduire du balisage et des attributs exécutables. Utiliser textContent ou un assainisseur strict évite cette interprétation."
  },
  {
    "id": 277,
    "question": "Quel est l'objectif principal d'un jeton anti-CSRF dans un formulaire qui modifie l'état ?",
    "options": [
      "Prouver que la requête vient de la page de l'application, car un site tiers ne peut pas lire le jeton",
      "Chiffrer les données du formulaire en transit",
      "Accélérer la soumission du formulaire",
      "Autoriser les requêtes inter-origines sans CORS"
    ],
    "correctIndex": 0,
    "explanation": "Un secret par session inclus dans le formulaire et vérifié par le serveur empêche un site étranger de forger des requêtes authentifiées. Le chiffrement en transit est le rôle de TLS, pas d'un jeton CSRF."
  },
  {
    "id": 278,
    "question": "Quelle propriété DOM insère en toute sécurité du texte fourni par l'utilisateur sans l'analyser comme du HTML ?",
    "options": [
      "innerHTML",
      "outerHTML",
      "textContent",
      "insertAdjacentHTML"
    ],
    "correctIndex": 2,
    "explanation": "textContent définit le contenu textuel d'un nœud et traite les chevrons comme des caractères ordinaires. Les solutions basées sur le HTML analysent le balisage et peuvent introduire des éléments ou des scripts indésirables."
  },
  {
    "id": 279,
    "question": "Comment un élément script avec type=\"module\" se comporte-t-il par défaut par rapport à un script classique ?",
    "options": [
      "Il s'exécute de façon synchrone et bloque l'analyse comme un script classique sans defer",
      "Il est différé, s'exécute après l'analyse du document et possède sa propre portée de module",
      "Il s'exécute dans un Web Worker au lieu du thread principal",
      "Il ne peut pas importer d'autres fichiers"
    ],
    "correctIndex": 1,
    "explanation": "Les scripts de module sont différés automatiquement et s'exécutent une fois le document analysé. Ils utilisent aussi le mode strict et une portée isolée, et peuvent importer d'autres modules avec import statique ou dynamique."
  },
  {
    "id": 280,
    "question": "Dans les tests unitaires, quel est l'objectif principal d'un mock ou d'un stub ?",
    "options": [
      "Supprimer définitivement le besoin de tests d'intégration",
      "Corriger automatiquement les bugs trouvés par le test",
      "Faire exécuter la suite de tests en production plutôt qu'en développement",
      "Remplacer les dépendances par des substituts contrôlés afin de tester l'unité de façon isolée"
    ],
    "correctIndex": 3,
    "explanation": "Les mocks et les stubs éliminent la variabilité du réseau, du temps et de la base de données d'un test, afin qu'il n'exerce que l'unité testée. Les tests d'intégration restent nécessaires pour vérifier que les vrais collaborateurs fonctionnent ensemble."
  },
  {
    "id": 281,
    "question": "Que affiche ce code ?\n\nconsole.log(1 + 2 + \"3\" + 4 + 5);",
    "options": [
      "12",
      "15",
      "3345",
      "33345"
    ],
    "correctIndex": 2,
    "explanation": "L'addition regroupe de gauche à droite. 1 + 2 vaut 3, ajouter \"3\" donne \"33\", puis les nombres restants s'ajoutent pour donner \"3345\"."
  },
  {
    "id": 282,
    "question": "Que affiche ce code ?\n\nconsole.log(\"5\" - 2 + \"3\");",
    "options": [
      "33",
      "5",
      "3",
      "233"
    ],
    "correctIndex": 0,
    "explanation": "La soustraction convertit \"5\" en 5, donc \"5\" - 2 vaut 3. L'ajout de la chaîne \"3\" reconvertit le résultat en texte, ce qui donne \"33\"."
  },
  {
    "id": 283,
    "question": "Que affiche ce code ?\n\nconsole.log([] + {});",
    "options": [
      "[object Object]0",
      "[object Object]",
      "0",
      "{}"
    ],
    "correctIndex": 1,
    "explanation": "Le tableau se convertit en chaîne vide et l'objet en \"[object Object]\". Leur addition donne \"[object Object]\"."
  },
  {
    "id": 284,
    "question": "Que affiche ce code ?\n\nconsole.log(typeof [], typeof NaN, typeof /x/);",
    "options": [
      "object function object",
      "object number function",
      "function number object",
      "object number object"
    ],
    "correctIndex": 3,
    "explanation": "typeof [] vaut \"object\", typeof NaN vaut \"number\" bien que NaN ne soit pas un nombre, et typeof /x/ vaut \"object\"."
  },
  {
    "id": 285,
    "question": "Que affiche ce code ?\n\nconsole.log(NaN === NaN, Object.is(NaN, NaN));",
    "options": [
      "true true",
      "false false",
      "false true",
      "true false"
    ],
    "correctIndex": 2,
    "explanation": "NaN n'est jamais strictement égal à lui-même. Object.is considère NaN comme égal à NaN."
  },
  {
    "id": 286,
    "question": "Que affiche ce code ?\n\nconsole.log(\"0\" == false, \"\" == 0, \"0\" == 0);",
    "options": [
      "true true true",
      "true false true",
      "false true true",
      "false false false"
    ],
    "correctIndex": 0,
    "explanation": "L'égalité faible convertit les chaînes et les booléens en nombres pour ces comparaisons. Les trois comparaisons comparent finalement 0 avec 0."
  },
  {
    "id": 287,
    "question": "Que affiche ce code ?\n\nconsole.log(null == 0, null >= 0, null > 0);",
    "options": [
      "true true false",
      "false true false",
      "false false true",
      "true false true"
    ],
    "correctIndex": 1,
    "explanation": "null == 0 est faux car null n'est faiblement égal qu'à undefined. La comparaison relationnelle convertit null en 0, donc null >= 0 est vrai tandis que null > 0 est faux."
  },
  {
    "id": 288,
    "question": "Que affiche ce code ?\n\nconsole.log(undefined == null, undefined == 0, null == 0);",
    "options": [
      "false false true",
      "true true false",
      "false true false",
      "true false false"
    ],
    "correctIndex": 3,
    "explanation": "undefined et null sont faiblement égaux entre eux mais à aucune autre valeur primitive. Aucun n'égale 0 ici, donc les résultats sont true, false, false."
  },
  {
    "id": 289,
    "question": "Que affiche ce code ?\n\nconsole.log(\"\" == false, [] == false, [0] == false);",
    "options": [
      "true false true",
      "false true true",
      "true true true",
      "false false false"
    ],
    "correctIndex": 2,
    "explanation": "L'égalité faible convertit la chaîne vide en 0. [] et [0] deviennent d'abord des chaînes, puis des nombres, donc chaque comparaison est 0 == false."
  },
  {
    "id": 290,
    "question": "Que affiche ce code ?\n\nconsole.log([0] == false, [1] == true, [\"1\"] == 2);",
    "options": [
      "true true false",
      "false true false",
      "true false true",
      "false false true"
    ],
    "correctIndex": 0,
    "explanation": "Les tableaux deviennent des chaînes avant l'égalité faible. \"0\" se convertit en 0 et \"1\" en 1, tandis que true se convertit en 1 et que 2 ne correspond pas à 1."
  },
  {
    "id": 291,
    "question": "Que affiche ce code ?\n\nconsole.log(JSON.stringify(\" \" + null + undefined + NaN));",
    "options": [
      "\"nullundefinedNaN\"",
      "\" nullundefinedNaN\"",
      "\" nullundefinedNaN3\"",
      "\"undefinedNaN\""
    ],
    "correctIndex": 1,
    "explanation": "Dès que le premier opérande est une chaîne, les opérandes suivants sont concaténés comme du texte. null, undefined et NaN prennent leur forme textuelle, et JSON.stringify rend l'espace initial visible."
  },
  {
    "id": 292,
    "question": "Que affiche ce code ?\n\nconsole.log(3 * \"2\" - 1, \"3\" / \"1\", \"2\" ** 3);",
    "options": [
      "5 3 6",
      "3 3 8",
      "5 1 8",
      "5 3 8"
    ],
    "correctIndex": 3,
    "explanation": "La multiplication, la division et l'exponentiation convertissent les chaînes numériques en nombres. Les résultats sont 6 - 1, 3 / 1 et 2 au cube."
  },
  {
    "id": 293,
    "question": "Que affiche ce code ?\n\nconsole.log(5 % \"2\", -5 % 2, 5 % -2);",
    "options": [
      "1 1 -1",
      "1 -1 -1",
      "1 -1 1",
      "-1 -1 1"
    ],
    "correctIndex": 2,
    "explanation": "La chaîne est convertie en nombre. JavaScript conserve le signe du dividende dans le reste, donc -5 % 2 vaut -1 et 5 % -2 vaut 1."
  },
  {
    "id": 294,
    "question": "Que affiche ce code ?\n\nconsole.log(+\"3\", +\"\", +\"abc\", -\"3\");",
    "options": [
      "3 0 NaN -3",
      "3 NaN NaN -3",
      "3 0 0 -3",
      "NaN 0 NaN 3"
    ],
    "correctIndex": 0,
    "explanation": "Le plus unaire convertit en nombre : \"3\" devient 3 et \"\" devient 0. \"abc\" devient NaN et le moins unaire sur \"3\" donne -3."
  },
  {
    "id": 295,
    "question": "Que affiche ce code ?\n\nconsole.log([] && {} ? \"truthy\" : \"falsy\");",
    "options": [
      "falsy",
      "truthy",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Les tableaux et les objets simples sont équivalents à vrai (truthy) même vides. L'expression && donne l'objet, que le ternaire traite comme vrai."
  },
  {
    "id": 296,
    "question": "Que affiche ce code ?\n\nconsole.log(Boolean(\"false\"), Boolean(0), Boolean([]));",
    "options": [
      "false false true",
      "true true false",
      "false true true",
      "true false true"
    ],
    "correctIndex": 3,
    "explanation": "Les chaînes non vides et les objets sont équivalents à vrai, alors que zéro est équivalent à faux. Boolean renvoie true, false, true."
  },
  {
    "id": 297,
    "question": "Que affiche ce code ?\n\nlet x = 0;\nconsole.log(x && 5, x || 7, x ?? 7);",
    "options": [
      "5 7 7",
      "0 7 7",
      "0 7 0",
      "0 5 0"
    ],
    "correctIndex": 2,
    "explanation": "0 est équivalent à faux, donc && renvoie 0 et || renvoie 7. La fusion nulle ne vérifie que null ou undefined, donc elle renvoie 0."
  },
  {
    "id": 298,
    "question": "Que affiche ce code ?\n\nconsole.log(JSON.stringify([null ?? \"d\", undefined ?? \"d\", 0 ?? \"d\", \"\" ?? \"d\"]));",
    "options": [
      "[\"d\",\"d\",0,\"\"]",
      "[\"d\",\"d\",\"d\",\"d\"]",
      "[0,0,0,\"\"]",
      "[\"d\",\"d\",0,\"d\"]"
    ],
    "correctIndex": 0,
    "explanation": "La fusion nulle ne remplace que null et undefined. Zéro et la chaîne vide sont conservés, et JSON.stringify les affiche clairement."
  },
  {
    "id": 299,
    "question": "Que affiche ce code ?\n\nconsole.log(1 || 2, 0 || 2, null || 3, \"\" || 4);",
    "options": [
      "2 2 3 4",
      "1 2 3 4",
      "1 2 3 3",
      "1 0 null 4"
    ],
    "correctIndex": 1,
    "explanation": "OU logique renvoie le premier opérande équivalent à vrai. Seuls 0, null et la chaîne vide nécessitent une valeur de repli ici."
  },
  {
    "id": 300,
    "question": "Que affiche ce code ?\n\nlet x = 0;\nconsole.log(x || 10, x ?? 10);",
    "options": [
      "0 0",
      "10 10",
      "0 10",
      "10 0"
    ],
    "correctIndex": 3,
    "explanation": "La valeur équivalente à faux 0 pousse l'OU logique à choisir 10. La fusion nulle ne considère pas 0 comme absent, donc elle conserve 0."
  },
  {
    "id": 301,
    "question": "Que affiche ce code ?\n\nconsole.log(a);\nvar a = 2;\nconsole.log(a);",
    "options": [
      "undefined 2",
      "ReferenceError",
      "2 2",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "La déclaration var est hissée (hoisting) et initialisée à undefined avant l'exécution. L'affectation à 2 a lieu avant le second affichage."
  },
  {
    "id": 302,
    "question": "Que affiche ce code ?\n\nconsole.log(f());\nfunction f() { return 3; }",
    "options": [
      "undefined",
      "ReferenceError",
      "3",
      "9"
    ],
    "correctIndex": 2,
    "explanation": "Les déclarations de fonction sont hissées avec leur corps. Appeler f avant sa définition textuelle renvoie quand même 3."
  },
  {
    "id": 303,
    "question": "Que affiche ce code ?\n\nconsole.log(typeof g);\nvar g = function () {};\nconsole.log(typeof g);",
    "options": [
      "function function",
      "undefined function",
      "undefined undefined",
      "ReferenceError function"
    ],
    "correctIndex": 1,
    "explanation": "La déclaration var est hissée comme undefined, mais la fonction affectée ne l'est pas. Après l'affectation, typeof g vaut \"function\"."
  },
  {
    "id": 304,
    "question": "Que affiche ce code ?\n\nfunction demo() {\n  console.log(typeof f);\n  var f = 1;\n  function f() {}\n  console.log(f);\n}\ndemo();",
    "options": [
      "undefined 1",
      "function function",
      "1 1",
      "function 1"
    ],
    "correctIndex": 3,
    "explanation": "Dans demo, la déclaration de fonction est hissée et initialisée, donc le premier affichage voit une fonction. L'affectation ultérieure change cette même liaison en 1."
  },
  {
    "id": 305,
    "question": "Quelle erreur est signalée ?\n\ntry {\n  console.log(x);\n  let x = 1;\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "RangeError"
    ],
    "correctIndex": 2,
    "explanation": "Une liaison let est créée à l'entrée du bloc mais reste non initialisée jusqu'à l'exécution de sa déclaration. La lire avant provoque une ReferenceError, que le catch signale par son nom."
  },
  {
    "id": 306,
    "question": "Que affiche ce code ?\n\nlet x = 1;\ntry {\n  { console.log(x); let x = 2; }\n} catch (e) {\n  console.log(e.name, x);\n}",
    "options": [
      "ReferenceError 1",
      "1 2",
      "ReferenceError 2",
      "SyntaxError 1"
    ],
    "correctIndex": 0,
    "explanation": "Le let x interne masque le x externe pour tout le bloc et se trouve dans sa zone morte temporaire au premier affichage. Le catch affiche ReferenceError, puis la valeur externe inchangée 1."
  },
  {
    "id": 307,
    "question": "Que affiche ce code ?\n\nvar x = 1;\n{ let x = 2; console.log(x); }\nconsole.log(x);",
    "options": [
      "1 2",
      "2 1",
      "2 2",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "Le let x de portée de bloc est distinct du var x de portée de fonction. L'affichage interne donne 2 et l'affichage externe donne toujours 1."
  },
  {
    "id": 308,
    "question": "Que affiche ce code ?\n\nconst fs = [];\nfor (var i = 0; i < 3; i++) fs.push(() => i);\nconsole.log(fs[0](), fs[1](), fs[2]());",
    "options": [
      "0 1 2",
      "1 2 3",
      "0 0 0",
      "3 3 3"
    ],
    "correctIndex": 3,
    "explanation": "Toutes les fonctions fléchées captent la même liaison var (fermeture). Après la boucle, cette liaison vaut 3, donc chaque appel affiche 3."
  },
  {
    "id": 309,
    "question": "Que affiche ce code ?\n\nconst fs = [];\nfor (let i = 0; i < 3; i++) fs.push(() => i);\nconsole.log(JSON.stringify(fs.map(f => f())));",
    "options": [
      "[3,3,3]",
      "[0,0,0]",
      "[0,1,2]",
      "[1,2,3]"
    ],
    "correctIndex": 2,
    "explanation": "Chaque itération de boucle avec let crée une nouvelle liaison capturée par sa fonction fléchée. L'application des fonctions donne les valeurs 0, 1 et 2, et JSON.stringify supprime les espaces."
  },
  {
    "id": 310,
    "question": "Que affiche ce code ?\n\nconst obj = {\n  x: 1,\n  f: function () { \"use strict\"; return this && this.x; }\n};\nconst g = obj.f;\nconsole.log(obj.f(), g());",
    "options": [
      "1 undefined",
      "1 1",
      "undefined 1",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "La fonction stricte est d'abord appelée comme méthode, donc this vaut obj et this && this.x vaut 1. Extraite puis appelée simplement, elle a this à undefined et le garde-fou renvoie undefined."
  },
  {
    "id": 311,
    "question": "Que affiche ce code ?\n\nfunction f() { \"use strict\"; return this === undefined; }\nconsole.log(f());",
    "options": [
      "false",
      "true",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "La directive de mode strict rend this à undefined dans un appel de fonction simple. La comparaison avec undefined renvoie donc true."
  },
  {
    "id": 312,
    "question": "Que affiche ce code ?\n\nconst obj = { x: 2, f() { return this.x; } };\nconst nested = { x: 5, f: obj.f };\nconsole.log(nested.f(), obj.f.call({ x: 9 }));",
    "options": [
      "2 9",
      "5 2",
      "2 5",
      "5 9"
    ],
    "correctIndex": 3,
    "explanation": "nested.f est appelée comme méthode de nested, donc this.x vaut 5. call fixe explicitement this à l'objet dont x vaut 9 pour le second résultat."
  },
  {
    "id": 313,
    "question": "Que affiche ce code ?\n\nlet x = 1;\nswitch (x) {\n  case 1: console.log(\"a\");\n  case 2: console.log(\"b\"); break;\n  default: console.log(\"c\");\n}",
    "options": [
      "a",
      "a b c",
      "a b",
      "b"
    ],
    "correctIndex": 2,
    "explanation": "Le cas 1 correspond et affiche a. Il n'y a pas de break avant le cas 2, donc l'exécution continue et affiche b avant le break."
  },
  {
    "id": 314,
    "question": "Que affiche ce code ?\n\nlet x = 3;\nswitch (x) {\n  case 1: console.log(\"a\"); break;\n  case 3: console.log(\"c\");\n  case 4: console.log(\"d\"); break;\n  default: console.log(\"z\");\n}",
    "options": [
      "c d",
      "c",
      "c d z",
      "z"
    ],
    "correctIndex": 0,
    "explanation": "Le cas 3 correspond et affiche c. Sans break, l'exécution continue dans le cas 4, affiche d, puis s'arrête au break."
  },
  {
    "id": 315,
    "question": "Que affiche ce code ?\n\nswitch (\"1\") {\n  case 1: console.log(\"number\"); break;\n  default: console.log(\"other\");\n}",
    "options": [
      "number",
      "other",
      "number other",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Les comparaisons de switch utilisent l'égalité stricte. La chaîne \"1\" ne correspond pas au nombre 1, donc la branche default s'exécute."
  },
  {
    "id": 316,
    "question": "Que affiche ce code ?\n\nconsole.log((1, 2, 3));",
    "options": [
      "1",
      "2",
      "123",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "L'opérateur virgule évalue chaque opérande et renvoie le dernier. L'expression entre parenthèses vaut donc 3."
  },
  {
    "id": 317,
    "question": "Que affiche ce code ?\n\nlet x = 0;\nconsole.log((x++, x + 1, x));",
    "options": [
      "0",
      "2",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "x++ incrémente x à 1 tout en renvoyant l'ancienne valeur, qui est ignorée ici. Le x + 1 intermédiaire est également ignoré, et le x final vaut 1."
  },
  {
    "id": 318,
    "question": "Que affiche ce code ?\n\nfor (let i = 0, j = 5; i < j; i++, j--) console.log(i + j);",
    "options": [
      "5 5 5",
      "5 5",
      "0 5 1 4",
      "4 4 4"
    ],
    "correctIndex": 0,
    "explanation": "La clause de mise à jour de for utilise l'opérateur virgule pour incrémenter i et décrémenter j en même temps. À partir de 0 et 5, leur somme reste 5 à chacune des trois itérations."
  },
  {
    "id": 319,
    "question": "Que affiche ce code ?\n\nconsole.log(2 + true, 2 + false, true + true);",
    "options": [
      "2 2 2",
      "3 2 2",
      "3 2 1",
      "true false 2"
    ],
    "correctIndex": 1,
    "explanation": "Quand un opérande de + est un booléen, celui-ci se convertit en nombre. Les sommes sont 3, 2 et 2."
  },
  {
    "id": 320,
    "question": "Que affiche ce code ?\n\nconsole.log(\"3\" * \"2\" + \"1\");",
    "options": [
      "6",
      "7",
      "61",
      "321"
    ],
    "correctIndex": 2,
    "explanation": "La multiplication convertit les deux chaînes en nombres, ce qui donne 6. L'ajout de la chaîne \"1\" concatène alors au lieu d'additionner numériquement."
  },
  {
    "id": 321,
    "question": "Que affiche ce code ?\n\nconsole.log(1 < 2 < 3, 3 < 2 < 1);",
    "options": [
      "true false",
      "false true",
      "false false",
      "true true"
    ],
    "correctIndex": 3,
    "explanation": "La première comparaison devient true < 3, soit 1 < 3. La seconde devient false < 1, soit 0 < 1 ; les deux résultats sont donc true."
  },
  {
    "id": 322,
    "question": "Que affiche ce code ?\n\nconsole.log(\"b\" > \"a\", \"10\" > \"9\", \"10\" > 9);",
    "options": [
      "true false true",
      "true true true",
      "false false true",
      "true false false"
    ],
    "correctIndex": 0,
    "explanation": "Quand les deux opérandes sont des chaînes, la comparaison est lexicographique, donc \"10\" est inférieur à \"9\". Quand un opérande est un nombre, la comparaison numérique rend \"10\" supérieur à 9."
  },
  {
    "id": 323,
    "question": "Que affiche ce code ?\n\nconsole.log({} + 1, 1 + {});",
    "options": [
      "1[object Object] [object Object]1",
      "[object Object]1 1[object Object]",
      "[object Object] [object Object]",
      "11"
    ],
    "correctIndex": 1,
    "explanation": "En position d'argument, {} est un littéral d'objet dont la chaîne primitive est \"[object Object]\". Ajouter 1 avant ou après ne change que la position de ce texte."
  },
  {
    "id": 324,
    "question": "Que affiche ce code ?\n\nconsole.log(typeof (function () {}), typeof (class C {}), typeof Symbol(\"x\"), typeof 1n);",
    "options": [
      "function object symbol bigint",
      "function function symbol number",
      "function function symbol bigint",
      "object function symbol bigint"
    ],
    "correctIndex": 2,
    "explanation": "Les expressions de fonction, les classes, les symboles et les valeurs BigInt donnent respectivement function, function, symbol et bigint pour typeof."
  },
  {
    "id": 325,
    "question": "Que affiche ce code ?\n\nconsole.log(typeof NaN, typeof Infinity, typeof -Infinity);",
    "options": [
      "string number number",
      "number string number",
      "number number string",
      "number number number"
    ],
    "correctIndex": 3,
    "explanation": "NaN, Infinity et -Infinity sont tous des valeurs de type Number. Leur typeof vaut \"number\" même si NaN signifie « pas un nombre »."
  },
  {
    "id": 326,
    "question": "Que affiche ce code ?\n\nconsole.log(void 0, void \"x\", typeof void 0);",
    "options": [
      "undefined undefined undefined",
      "undefined x undefined",
      "undefined undefined string",
      "0 x undefined"
    ],
    "correctIndex": 0,
    "explanation": "void évalue son opérande et produit toujours undefined. typeof void 0 vaut également undefined, donc les trois arguments affichent undefined."
  },
  {
    "id": 327,
    "question": "Que affiche ce code ?\n\nconsole.log(+[], +[1], +[1, 2], +\"\");",
    "options": [
      "0 1 0 NaN",
      "0 1 NaN 0",
      "NaN 1 NaN 0",
      "0 NaN NaN 0"
    ],
    "correctIndex": 1,
    "explanation": "Le plus unaire utilise la conversion numérique. Un tableau vide devient \"\" puis 0, [1] devient 1, [1, 2] devient \"1,2\" qui vaut NaN, et une chaîne vide devient 0."
  },
  {
    "id": 328,
    "question": "Que affiche ce code ?\n\nconsole.log(!\"\", !0, !1, ![], !!{});",
    "options": [
      "false false true true false",
      "true true false true false",
      "true true false false true",
      "true true false false false"
    ],
    "correctIndex": 2,
    "explanation": "NON logique renvoie un booléen selon l'équivalence booléenne. La chaîne vide et 0 sont équivalents à faux, tandis que 1, les tableaux et les objets sont équivalents à vrai ; un double NON sur un objet donne donc true."
  },
  {
    "id": 329,
    "question": "Que affiche ce code ?\n\nconsole.log((null ?? 0) || 5, (0 ?? 1) || 2);",
    "options": [
      "0 2",
      "5 1",
      "0 1",
      "5 2"
    ],
    "correctIndex": 3,
    "explanation": "La première fusion nulle transforme null en 0, puis l'OU remplace ce 0 par 5. Dans la seconde paire, 0 n'est pas nul, donc la fusion nulle conserve 0 et l'OU choisit ensuite 2."
  },
  {
    "id": 330,
    "question": "Que affiche ce code ?\n\nconsole.log(typeof (0, function () {}), (0, 1, 2));",
    "options": [
      "function 2",
      "function 0",
      "object 2",
      "function 1"
    ],
    "correctIndex": 0,
    "explanation": "typeof (0, function () {}) applique typeof au dernier opérande de la virgule, une fonction. La seconde expression entre parenthèses avec virgules renvoie elle aussi son dernier opérande, 2."
  },
  {
    "id": 331,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [1, , 3];\nconst r = a.map(x => x * 2);\nconsole.log(JSON.stringify(r));",
    "options": [
      "[2,NaN,6]",
      "[2,null,6]",
      "[2,undefined,6]",
      "[2,0,6]"
    ],
    "correctIndex": 1,
    "explanation": "map ignore le trou et le conserve dans le résultat : la fonction de rappel ne s'exécute que pour 1 et 3. JSON.stringify représente les trous creux par null, ce qui donne [2,null,6]."
  },
  {
    "id": 332,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify([NaN, 0, -1, 2].filter(Boolean)));",
    "options": [
      "[NaN,-1,2]",
      "[0,-1,2]",
      "[-1,2]",
      "[NaN,0,-1,2]"
    ],
    "correctIndex": 2,
    "explanation": "filter conserve les valeurs pour lesquelles le résultat de la fonction de rappel est vrai (équivalent booléen). Boolean convertit NaN et 0 en false, tandis que -1 et 2 sont vrais."
  },
  {
    "id": 333,
    "question": "Qu'est-ce qui est affiché ou levé ?\n\nconst r = [].reduce((a, b) => a + b);\nconsole.log(r);",
    "options": [
      "TypeError",
      "undefined",
      "0",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "reduce a besoin d'une valeur initiale quand le tableau est vide et qu'aucune fonction de rappel ne peut être appelée. Sans elle, une TypeError est levée avant l'exécution de console.log."
  },
  {
    "id": 334,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([].reduce((a, b) => a + b, 5));",
    "options": [
      "undefined",
      "5",
      "0",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Avec une valeur initiale, reduce peut traiter un tableau vide. La fonction de rappel ne s'exécute jamais, donc la valeur initiale 5 est renvoyée telle quelle."
  },
  {
    "id": 335,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify({ every: [].every(Boolean), some: [].some(Boolean) }));",
    "options": [
      "{\"every\":false,\"some\":false}",
      "{\"every\":false,\"some\":true}",
      "{\"every\":true,\"some\":false}",
      "{\"every\":true,\"some\":true}"
    ],
    "correctIndex": 2,
    "explanation": "every renvoie true pour un tableau vide, car aucun élément n'échoue au test. some renvoie false, car aucun élément ne le réussit."
  },
  {
    "id": 336,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([NaN].find(x => x === NaN));",
    "options": [
      "NaN",
      "0",
      "null",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "find renvoie le premier élément pour lequel la fonction de rappel est vraie. NaN n'est jamais strictement égal à lui-même : aucun élément ne correspond et find renvoie undefined."
  },
  {
    "id": 337,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([1, NaN, 3].findIndex(Number.isNaN));",
    "options": [
      "1",
      "-1",
      "0",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "findIndex passe la valeur, l'index et le tableau à la fonction de rappel. Number.isNaN n'utilise que le premier argument, trouve NaN à l'index 1 et renvoie cet index."
  },
  {
    "id": 338,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify([1, [2, [3]]].flat()));",
    "options": [
      "[1,2,3]",
      "[1,2,[3]]",
      "[1,[2,[3]]]",
      "[1,[2,3]]"
    ],
    "correctIndex": 1,
    "explanation": "flat sans argument de profondeur n'aplatit qu'un seul niveau. Le tableau interne [3] reste, car il se trouve à deux niveaux de profondeur."
  },
  {
    "id": 339,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify([1, [2, [3, [4]]]].flat(Infinity)));",
    "options": [
      "[1,2,[3,[4]]]",
      "[1,2,3,[4]]",
      "[1,2,3,4]",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "flat accepte Infinity comme profondeur et supprime récursivement tous les niveaux de tableaux imbriqués. Les valeurs aplaties sont 1, 2, 3 et 4."
  },
  {
    "id": 340,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify([10, 2, 1].sort()));",
    "options": [
      "[1,2,10]",
      "[10,1,2]",
      "[2,1,10]",
      "[1,10,2]"
    ],
    "correctIndex": 3,
    "explanation": "sort sans comparateur convertit les éléments en chaînes et les trie par ordre lexicographique. Dans l'ordre des chaînes, 10 se situe entre 1 et 2."
  },
  {
    "id": 341,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [3, 1, 2];\nconst r = a.sort((x, y) => x - y);\nconsole.log(JSON.stringify({ same: a === r, a }));",
    "options": [
      "{\"same\":true,\"a\":[1,2,3]}",
      "{\"same\":false,\"a\":[1,2,3]}",
      "{\"same\":true,\"a\":[3,1,2]}",
      "{\"same\":false,\"a\":[3,1,2]}"
    ],
    "correctIndex": 0,
    "explanation": "sort modifie le tableau et renvoie ce même objet tableau. Le comparateur numérique ordonne les valeurs en 1, 2, 3."
  },
  {
    "id": 342,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [1, 2, 3];\nconst b = a.slice(1);\nb.push(9);\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":[1,2,3,9],\"b\":[2,3,9]}",
      "{\"a\":[1,2,3],\"b\":[2,3,9]}",
      "{\"a\":[1,2,3],\"b\":[1,2,3,9]}",
      "{\"a\":[2,3,9],\"b\":[2,3,9]}"
    ],
    "correctIndex": 1,
    "explanation": "slice renvoie un nouveau tableau contenant les éléments à partir de l'index 1. Ajouter un élément à b ne modifie pas a."
  },
  {
    "id": 343,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [1, 2, 3, 4];\nconst r = a.splice(1, 2, 9);\nconsole.log(JSON.stringify({ a, r }));",
    "options": [
      "{\"a\":[1,9,4],\"r\":[1,2]}",
      "{\"a\":[1,2,9,4],\"r\":[2,3]}",
      "{\"a\":[1,9,4],\"r\":[2,3]}",
      "{\"a\":[1,2,3,4],\"r\":[9]}"
    ],
    "correctIndex": 2,
    "explanation": "splice supprime deux éléments à partir de l'index 1 et insère 9 à leur place. Il renvoie les éléments supprimés [2,3] et modifie a."
  },
  {
    "id": 344,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [1, 2, 3];\nconst r = a.splice(-1, 1);\nconsole.log(JSON.stringify({ a, r }));",
    "options": [
      "{\"a\":[1,2,3],\"r\":[3]}",
      "{\"a\":[1],\"r\":[2,3]}",
      "{\"a\":[1,2],\"r\":[2]}",
      "{\"a\":[1,2],\"r\":[3]}"
    ],
    "correctIndex": 3,
    "explanation": "Un index de départ négatif compte depuis la fin : -1 désigne donc le dernier élément. splice supprime 3, renvoie [3] et laisse a égal à [1,2]."
  },
  {
    "id": 345,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [1, 2, 3];\nconst r = a.reverse();\nconsole.log(JSON.stringify({ same: a === r, first: a[0] }));",
    "options": [
      "{\"same\":true,\"first\":3}",
      "{\"same\":false,\"first\":3}",
      "{\"same\":true,\"first\":1}",
      "{\"same\":false,\"first\":1}"
    ],
    "correctIndex": 0,
    "explanation": "reverse modifie le tableau et renvoie la même référence de tableau. Après inversion, le premier élément est 3."
  },
  {
    "id": 346,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [1];\nconst b = a.concat([2]);\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":[1,2],\"b\":[1,2]}",
      "{\"a\":[1],\"b\":[1,2]}",
      "{\"a\":[1],\"b\":[2]}",
      "{\"a\":[2],\"b\":[1,2]}"
    ],
    "correctIndex": 1,
    "explanation": "concat renvoie un nouveau tableau et ne modifie pas le tableau appelant. Le nouveau tableau contient les éléments de a suivis de 2."
  },
  {
    "id": 347,
    "question": "Qu'est-ce qui est affiché ?\n\nconst obj = { x: 0 };\nconst a = Array(3).fill(obj);\na[0].x = 1;\nconsole.log(JSON.stringify(a));",
    "options": [
      "[{\"x\":1},{\"x\":0},{\"x\":0}]",
      "[{\"x\":1},{\"x\":1},{\"x\":0}]",
      "[{\"x\":1},{\"x\":1},{\"x\":1}]",
      "[{\"x\":0},{\"x\":0},{\"x\":0}]"
    ],
    "correctIndex": 2,
    "explanation": "fill répète la même valeur, et cette valeur est une seule référence d'objet. La modification via a[0] est visible dans chaque case."
  },
  {
    "id": 348,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify(Array.from({ length: 3 }, (_, i) => i * 2)));",
    "options": [
      "[0,1,2]",
      "[1,2,3]",
      "[2,4,6]",
      "[0,2,4]"
    ],
    "correctIndex": 3,
    "explanation": "Array.from transforme l'objet semblable à un tableau en trois valeurs undefined et applique la fonction à chacune. Le paramètre d'index produit 0, 2 et 4."
  },
  {
    "id": 349,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify({ of: Array.of(3).length, ctor: Array(3).length }));",
    "options": [
      "{\"of\":1,\"ctor\":3}",
      "{\"of\":3,\"ctor\":3}",
      "{\"of\":1,\"ctor\":1}",
      "{\"of\":0,\"ctor\":3}"
    ],
    "correctIndex": 0,
    "explanation": "Array.of traite ses arguments comme des éléments : il crée donc un seul élément. Le constructeur Array avec un nombre unique l'utilise comme longueur."
  },
  {
    "id": 350,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify([1, 2, 3, 4, 5].copyWithin(0, 3)));",
    "options": [
      "[1,2,3,4,5]",
      "[4,5,3,4,5]",
      "[3,4,5,4,5]",
      "[4,5,1,2,3]"
    ],
    "correctIndex": 1,
    "explanation": "copyWithin copie les éléments de l'index 3 jusqu'à la fin vers la position 0. Les valeurs 4 et 5 écrasent les deux premières cases, et le tableau modifié est renvoyé."
  },
  {
    "id": 351,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([NaN].includes(NaN));",
    "options": [
      "false",
      "0",
      "true",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "includes utilise l'algorithme SameValueZero, qui considère NaN comme égal à NaN. La recherche trouve donc l'élément."
  },
  {
    "id": 352,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([NaN].indexOf(NaN));",
    "options": [
      "0",
      "1",
      "NaN",
      "-1"
    ],
    "correctIndex": 3,
    "explanation": "indexOf utilise l'égalité stricte, et NaN n'est pas strictement égal à lui-même. Aucune correspondance n'est trouvée : il renvoie -1."
  },
  {
    "id": 353,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [1];\nconst b = a;\nb.push(2);\nconsole.log(a.length);",
    "options": [
      "2",
      "1",
      "3",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "L'affectation copie la référence du tableau, et non son contenu. Les deux variables pointent vers le même tableau : push modifie donc ce que voit a."
  },
  {
    "id": 354,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [{ n: 1 }];\nconst b = [...a];\nb[0].n = 2;\nconsole.log(a[0].n);",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "La décomposition de tableau crée un nouveau tableau externe, mais copie les références imbriquées. L'objet à l'index 0 est partagé : modifier n est donc visible via a."
  },
  {
    "id": 355,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify([...\"abc\"]));",
    "options": [
      "[\"abc\"]",
      "[\"a,b,c\"]",
      "[\"a\",\"b\",\"c\"]",
      "[3]"
    ],
    "correctIndex": 2,
    "explanation": "Une chaîne est itérable : la décomposition de tableau la développe en caractères individuels. JSON.stringify affiche les trois chaînes d'un caractère."
  },
  {
    "id": 356,
    "question": "Qu'est-ce qui est affiché ?\n\nconst [first, ...rest] = [1, 2, 3];\nconsole.log(JSON.stringify({ first, rest }));",
    "options": [
      "{\"first\":1,\"rest\":[3]}",
      "{\"first\":[1],\"rest\":[2,3]}",
      "{\"first\":1,\"rest\":[]}",
      "{\"first\":1,\"rest\":[2,3]}"
    ],
    "correctIndex": 3,
    "explanation": "La décomposition de tableau assigne le premier élément à first. Le motif rest rassemble tous les éléments restants dans un nouveau tableau."
  },
  {
    "id": 357,
    "question": "Qu'est-ce qui est affiché ?\n\nconst { a = 1, b = 2 } = { a: undefined, b: null };\nconsole.log(JSON.stringify({ a, b }));",
    "options": [
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"b\":2}",
      "{\"a\":undefined,\"b\":null}",
      "{\"a\":undefined,\"b\":2}"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs par défaut de la décomposition ne s'appliquent que lorsque la propriété vaut undefined. La valeur null est conservée, car elle n'est pas undefined."
  },
  {
    "id": 358,
    "question": "Qu'est-ce qui est affiché ?\n\nconst { n: value } = { n: 7 };\nconsole.log(value);",
    "options": [
      "undefined",
      "7",
      "n",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Le motif de décomposition lit la propriété n, mais la lie au nom local value. La valeur affichée est 7."
  },
  {
    "id": 359,
    "question": "Qu'est-ce qui est affiché ?\n\nconst { user: { name = \"guest\" } = {} } = {};\nconsole.log(name);",
    "options": [
      "undefined",
      "null",
      "guest",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "La propriété user est absente : la valeur par défaut imbriquée {} est donc utilisée. La décomposition de name depuis cet objet vide applique ensuite la valeur par défaut guest."
  },
  {
    "id": 360,
    "question": "Qu'est-ce qui est affiché ?\n\nconst k = \"id\";\nconst o = { [k]: 1, k: 2 };\nconsole.log(JSON.stringify(o));",
    "options": [
      "{\"k\":1,\"k\":2}",
      "{\"id\":1,\"id\":2}",
      "{\"k\":2,\"id\":1}",
      "{\"id\":1,\"k\":2}"
    ],
    "correctIndex": 3,
    "explanation": "La clé entre crochets utilise la valeur de k comme nom de propriété, soit id. La propriété k sans crochets est nommée littéralement k."
  },
  {
    "id": 361,
    "question": "Qu'est-ce qui est affiché ?\n\nconst o = { b: 1, 2: \"two\", 1: \"one\", a: 3 };\nconsole.log(Object.keys(o).join(\",\"));",
    "options": [
      "1,2,b,a",
      "b,2,1,a",
      "2,1,b,a",
      "b,1,2,a"
    ],
    "correctIndex": 0,
    "explanation": "Les clés de type entier sont listées en premier, par ordre numérique croissant. Les clés chaînes suivent dans l'ordre d'insertion : b puis a."
  },
  {
    "id": 362,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(Object.values({ a: 1, b: 2 }).reduce((s, n) => s + n, 0));",
    "options": [
      "0",
      "3",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Object.values renvoie [1,2] dans le même ordre de propriétés que Object.keys. reduce ajoute ces nombres à la valeur initiale 0."
  },
  {
    "id": 363,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify(Object.entries({ a: 1, b: 2 })));",
    "options": [
      "{\"a\":1,\"b\":2}",
      "[\"a\",\"b\"]",
      "[[\"a\",1],[\"b\",2]]",
      "[1,2]"
    ],
    "correctIndex": 2,
    "explanation": "Object.entries renvoie un tableau de paires clé-valeur. Chaque paire est un tableau de deux éléments : JSON.stringify affiche donc des tableaux imbriqués."
  },
  {
    "id": 364,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify(Object.fromEntries([[\"a\", 1], [\"b\", 2]])));",
    "options": [
      "[[\"a\",1],[\"b\",2]]",
      "[\"a\",\"b\"]",
      "[1,2]",
      "{\"a\":1,\"b\":2}"
    ],
    "correctIndex": 3,
    "explanation": "Object.fromEntries construit un objet à partir de paires itérables. Chaque paire fournit le nom et la valeur de la propriété."
  },
  {
    "id": 365,
    "question": "Qu'est-ce qui est affiché ?\n\nconst src = { n: 1 };\nconst dst = Object.assign({}, src);\ndst.n = 2;\nconsole.log(JSON.stringify({ src, dst }));",
    "options": [
      "{\"src\":{\"n\":1},\"dst\":{\"n\":2}}",
      "{\"src\":{\"n\":2},\"dst\":{\"n\":2}}",
      "{\"src\":{\"n\":1},\"dst\":{\"n\":1}}",
      "{\"src\":{},\"dst\":{\"n\":2}}"
    ],
    "correctIndex": 0,
    "explanation": "Object.assign copie les propriétés énumérables propres dans un nouvel objet cible. Modifier la propriété primitive copiée n'affecte pas src."
  },
  {
    "id": 366,
    "question": "Qu'est-ce qui est affiché ?\n\nconst target = { a: 1 };\nconst r = Object.assign(target, { b: 2 });\nconsole.log(JSON.stringify({ same: r === target, target }));",
    "options": [
      "{\"same\":false,\"target\":{\"a\":1,\"b\":2}}",
      "{\"same\":true,\"target\":{\"a\":1,\"b\":2}}",
      "{\"same\":true,\"target\":{\"b\":2}}",
      "{\"same\":false,\"target\":{\"a\":1}}"
    ],
    "correctIndex": 1,
    "explanation": "Object.assign modifie et renvoie son objet cible. La propriété b de la source est ajoutée à target : target et r désignent donc le même objet."
  },
  {
    "id": 367,
    "question": "Qu'est-ce qui est affiché ?\n\nconst o = { a: { b: 1 } };\nconsole.log(o.x?.b);",
    "options": [
      "null",
      "0",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "L'enchaînement optionnel court-circuite lorsque o.x vaut undefined. L'expression donne undefined au lieu de lever une erreur lors de la lecture de b."
  },
  {
    "id": 368,
    "question": "Qu'est-ce qui est affiché ?\n\nconst o = {};\nconsole.log(o.fn?.());",
    "options": [
      "null",
      "TypeError",
      "0",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "La syntaxe d'appel optionnelle vérifie si o.fn est appelable. Comme il vaut undefined, l'appel est ignoré et l'expression donne undefined."
  },
  {
    "id": 369,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify([0 ?? 5, 0 || 5]));",
    "options": [
      "[0,5]",
      "[5,5]",
      "[0,0]",
      "[5,0]"
    ],
    "correctIndex": 0,
    "explanation": "La coalescence nulle ne prend le repli que pour null ou undefined : 0 est donc conservé. Le OU logique prend le repli pour toutes les valeurs fausses (équivalent booléen) : il renvoie 5."
  },
  {
    "id": 370,
    "question": "Qu'est-ce qui est affiché ?\n\nconst n = NaN;\nconsole.log(n ?? 1);",
    "options": [
      "1",
      "NaN",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "La coalescence nulle ne remplace que null ou undefined. NaN n'est ni l'un ni l'autre : l'opérande de gauche est donc renvoyé."
  },
  {
    "id": 371,
    "question": "Qu'est-ce qui est affiché ?\n\nconst o = { a: 1, b: undefined, c: function () {} };\nconsole.log(JSON.stringify(JSON.parse(JSON.stringify(o))));",
    "options": [
      "{\"a\":1,\"b\":null}",
      "{\"a\":1,\"c\":null}",
      "{\"a\":1}",
      "{\"a\":1,\"b\":undefined,\"c\":null}"
    ],
    "correctIndex": 2,
    "explanation": "JSON.stringify omet les propriétés d'objet dont la valeur est undefined ou une fonction. L'objet analysé ne contient que a : le sérialiser donne {\"a\":1}."
  },
  {
    "id": 372,
    "question": "Qu'est-ce qui est affiché ?\n\nconst o = { d: new Date(0) };\nconsole.log(JSON.stringify(JSON.parse(JSON.stringify(o))));",
    "options": [
      "{\"d\":{}}",
      "{\"d\":0}",
      "{\"d\":\"1970-01-01T00:00:00Z\"}",
      "{\"d\":\"1970-01-01T00:00:00.000Z\"}"
    ],
    "correctIndex": 3,
    "explanation": "Les objets Date possèdent une méthode toJSON qui renvoie une chaîne ISO. L'aller-retour laisse cette chaîne dans l'objet analysé."
  },
  {
    "id": 373,
    "question": "Qu'est-ce qui est affiché ?\n\nconst s = '{\"n\":2}';\nconsole.log(JSON.parse(s, (k, v) => k === \"n\" ? v * 2 : v).n);",
    "options": [
      "4",
      "2",
      "NaN",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "JSON.parse appelle la fonction de revivification pour chaque clé. Quand la clé est n, elle double la valeur numérique de 2 à 4."
  },
  {
    "id": 374,
    "question": "Qu'est-ce qui est affiché ?\n\nconst m = new Map();\nconst k = {};\nm.set(k, 1);\nconsole.log(m.get({}));",
    "options": [
      "1",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Map compare les clés objets par identité, et non par structure. L'objet passé à get est différent de k : aucune entrée n'est trouvée."
  },
  {
    "id": 375,
    "question": "Qu'est-ce qui est affiché ?\n\nconst m = new Map([[1, \"a\"], [1, \"b\"]]);\nconsole.log(JSON.stringify({ size: m.size, value: m.get(1) }));",
    "options": [
      "{\"size\":2,\"value\":\"a\"}",
      "{\"size\":2,\"value\":\"b\"}",
      "{\"size\":1,\"value\":\"b\"}",
      "{\"size\":1,\"value\":\"a\"}"
    ],
    "correctIndex": 2,
    "explanation": "Les clés d'une Map doivent être uniques selon ses règles d'égalité. Définir deux fois la clé 1 conserve une seule entrée et remplace la valeur par b."
  },
  {
    "id": 376,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify([...new Map([[\"a\", 1], [\"b\", 2]])]));",
    "options": [
      "[\"a\",\"b\"]",
      "[1,2]",
      "{\"a\":1,\"b\":2}",
      "[[\"a\",1],[\"b\",2]]"
    ],
    "correctIndex": 3,
    "explanation": "Décomposer une Map donne ses entrées dans l'ordre d'insertion. Chaque entrée est un tableau de deux éléments contenant la clé et la valeur."
  },
  {
    "id": 377,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(new Set([1, 2, 2, NaN, NaN]).size);",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correctIndex": 0,
    "explanation": "Un Set ne conserve que les valeurs uniques. Les 2 en double fusionnent en un seul, tout comme les NaN en double."
  },
  {
    "id": 378,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(new Set([NaN]).has(NaN));",
    "options": [
      "false",
      "true",
      "0",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Set utilise l'égalité SameValueZero pour tester l'appartenance. Cet algorithme considère NaN comme égal à lui-même."
  },
  {
    "id": 379,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = new Set([1, 2]);\nconst b = new Set([2, 3]);\nconsole.log([...a].filter(x => !b.has(x)).join(\",\"));",
    "options": [
      "2",
      "1,2",
      "1",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "Décomposer a donne [1,2], et filter supprime toute valeur contenue dans b. Il ne reste que 1, et join produit la chaîne 1."
  },
  {
    "id": 380,
    "question": "Qu'est-ce qui est affiché ?\n\nconst groups = [1, 2, 3, 4].reduce((g, n) => (g[n % 2 ? \"odd\" : \"even\"].push(n), g), { odd: [], even: [] });\nconsole.log(JSON.stringify(groups));",
    "options": [
      "{\"odd\":[2,4],\"even\":[1,3]}",
      "{\"odd\":[1,2,3,4],\"even\":[]}",
      "{\"odd\":[],\"even\":[1,2,3,4]}",
      "{\"odd\":[1,3],\"even\":[2,4]}"
    ],
    "correctIndex": 3,
    "explanation": "La fonction de réduction place chaque nombre dans odd ou even selon le reste de la division. L'expression avec virgule renvoie le même objet accumulateur après chaque ajout."
  },
  {
    "id": 381,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A D C B",
      "A D B C",
      "D A C B"
    ],
    "correctIndex": 1,
    "explanation": "Les appels synchrones s'exécutent d'abord : A et D sont affichés immédiatement. Les fonctions de rappel de promesse sont des microtâches et s'exécutent avant les tâches de minuterie, donc C est affiché avant B."
  },
  {
    "id": 382,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.resolve(2)\n  .then(v => v + 1)\n  .then(v => console.log(v));",
    "options": [
      "2",
      "4",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Le premier then reçoit 2 et renvoie 3. Le then suivant reçoit cette valeur renvoyée et affiche 3."
  },
  {
    "id": 383,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.resolve(1)\n  .then(v => Promise.resolve(v + 4))\n  .then(v => console.log(v));",
    "options": [
      "5",
      "1",
      "Promise { 5 }",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Une fonction de rappel de then qui renvoie une promesse fait attendre la chaîne cette promesse. La valeur résolue 5 est transmise au then suivant."
  },
  {
    "id": 384,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.resolve()\n  .then(() => { throw new Error(\"x\"); })\n  .catch(e => console.log(e.message));",
    "options": [
      "rien",
      "Error: x",
      "x1",
      "x"
    ],
    "correctIndex": 3,
    "explanation": "Lever une erreur dans then rejette la promesse dérivée. catch reçoit l'erreur et affiche son message x."
  },
  {
    "id": 385,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.reject(\"bad\")\n  .then(v => console.log(\"ok\", v))\n  .catch(e => console.log(\"caught\", e));",
    "options": [
      "ok bad",
      "caught bad",
      "bad",
      "caught undefined"
    ],
    "correctIndex": 1,
    "explanation": "Une promesse rejetée ignore le gestionnaire de succès dans then. Le rejet atteint catch, qui affiche caught et la raison bad."
  },
  {
    "id": 386,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nPromise.resolve(7)\n  .finally(() => console.log(\"cleanup\"))\n  .then(v => console.log(v));",
    "options": [
      "7",
      "cleanup",
      "cleanup 7",
      "7 cleanup"
    ],
    "correctIndex": 2,
    "explanation": "finally s'exécute avant le then suivant. Il ne modifie pas la valeur de succès, donc 7 atteint le then suivant."
  },
  {
    "id": 387,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.resolve(1)\n  .finally(() => 99)\n  .then(v => console.log(v));",
    "options": [
      "1",
      "99",
      "undefined",
      "1 99"
    ],
    "correctIndex": 0,
    "explanation": "Une valeur de retour ordinaire de finally est ignorée pour la valeur de succès. La valeur d'origine 1 continue dans la chaîne."
  },
  {
    "id": 388,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.resolve(1)\n  .finally(() => Promise.reject(\"oops\"))\n  .catch(e => console.log(e));",
    "options": [
      "1",
      "oops",
      "cleanup",
      "rien"
    ],
    "correctIndex": 1,
    "explanation": "Si la fonction de rappel de finally renvoie une promesse rejetée, la chaîne adopte ce rejet. catch affiche alors oops."
  },
  {
    "id": 389,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.all([Promise.resolve(1), 2, Promise.resolve(3)])\n  .then(v => console.log(v));",
    "options": [
      "[1,3]",
      "[1,2,3]",
      "[3,2,1]",
      "1,2,3"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all convertit les valeurs non-promesses avec Promise.resolve et attend chaque élément. Le tableau de résultat conserve l'ordre d'entrée."
  },
  {
    "id": 390,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.all([Promise.resolve(1), Promise.reject(\"x\"), Promise.resolve(3)])\n  .catch(e => console.log(e));",
    "options": [
      "1",
      "undefined",
      "x",
      "Error: x"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all est rejetée dès qu'une entrée est rejetée. catch reçoit la première raison de rejet x."
  },
  {
    "id": 391,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.race([\n  new Promise(r => setTimeout(() => r(\"timer\"), 0)),\n  Promise.resolve(\"now\")\n]).then(v => console.log(v));",
    "options": [
      "now",
      "timer",
      "now timer",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Promise.resolve est déjà résolue lorsque race est appelée. Sa résolution en microtâche a lieu avant la tâche de minuterie, donc elle l'emporte."
  },
  {
    "id": 392,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.race([\n  new Promise((_, rej) => setTimeout(() => rej(\"late\"), 50)),\n  Promise.reject(\"early\")\n]).catch(e => console.log(e));",
    "options": [
      "late",
      "late early",
      "undefined",
      "early"
    ],
    "correctIndex": 3,
    "explanation": "Promise.reject est réglée immédiatement, alors que la minuterie est encore en attente. race est rejetée avec early et le rejet ultérieur est sans importance."
  },
  {
    "id": 393,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.allSettled([Promise.resolve(1), Promise.reject(\"x\")])\n  .then(r => console.log(r.map(x => x.status).join(\",\")));",
    "options": [
      "fulfilled,fulfilled",
      "fulfilled,rejected",
      "rejected,fulfilled",
      "rejected,rejected"
    ],
    "correctIndex": 1,
    "explanation": "allSettled attend chaque promesse et ne s'arrête pas sur un rejet. Chaque objet de résultat possède un statut dans l'ordre d'entrée."
  },
  {
    "id": 394,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.allSettled([Promise.reject(\"x\"), Promise.resolve(4)])\n  .then(r => console.log(r[0].reason, r[1].value));",
    "options": [
      "undefined 4",
      "x undefined",
      "x 4",
      "4 x"
    ],
    "correctIndex": 2,
    "explanation": "Un résultat réussi expose value, tandis qu'un résultat rejeté expose reason. La première entrée a pour reason x et la seconde pour value 4."
  },
  {
    "id": 395,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.any([\n  Promise.reject(\"a\"),\n  Promise.resolve(\"b\"),\n  Promise.resolve(\"c\")\n]).then(v => console.log(v));",
    "options": [
      "b",
      "c",
      "a",
      "AggregateError"
    ],
    "correctIndex": 0,
    "explanation": "Promise.any ignore les rejets et se résout avec la première valeur tenue. La promesse b est tenue avant c."
  },
  {
    "id": 396,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.any([Promise.reject(\"a\"), Promise.reject(\"b\")])\n  .catch(e => console.log(e.constructor.name));",
    "options": [
      "a",
      "b",
      "Error",
      "AggregateError"
    ],
    "correctIndex": 3,
    "explanation": "Promise.any n'est rejetée que si toutes les entrées sont rejetées. La raison du rejet est un AggregateError contenant ces erreurs."
  },
  {
    "id": 397,
    "question": "Qu'est-ce qui est affiché ?\n\nasync function f() {\n  const v = await Promise.resolve(3);\n  return v + 1;\n}\nf().then(console.log);",
    "options": [
      "3",
      "4",
      "undefined",
      "Promise { 4 }"
    ],
    "correctIndex": 1,
    "explanation": "await extrait la valeur 3 de la promesse résolue, et la fonction async renvoie 4. Appeler then sur cette promesse renvoyée affiche 4."
  },
  {
    "id": 398,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nconsole.log(\"A\");\nasync function f() {\n  console.log(\"B\");\n  await 0;\n  console.log(\"C\");\n}\nf();\nconsole.log(\"D\");",
    "options": [
      "A B C D",
      "A D B C",
      "A B D C",
      "A D C B"
    ],
    "correctIndex": 2,
    "explanation": "La fonction async s'exécute de façon synchrone jusqu'à await, donc B est affiché avant D. La suite après await est une microtâche, donc C est affiché après D."
  },
  {
    "id": 399,
    "question": "Qu'est-ce qui est affiché ?\n\nasync function f() {\n  throw new Error(\"boom\");\n}\nf().catch(e => console.log(e.message));",
    "options": [
      "boom",
      "Error",
      "rien",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Lever une erreur dans une fonction async rejette sa promesse renvoyée. catch reçoit l'erreur et affiche son message."
  },
  {
    "id": 400,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nasync function f() {\n  try { await Promise.reject(\"bad\"); }\n  catch (e) { console.log(\"caught\", e); }\n  return \"done\";\n}\nf().then(v => console.log(v));",
    "options": [
      "done caught bad",
      "caught done bad",
      "bad done",
      "caught bad done"
    ],
    "correctIndex": 3,
    "explanation": "Le rejet de l'attente est intercepté localement, donc caught bad est affiché en premier. La fonction est ensuite tenue avec done, que le then final affiche."
  },
  {
    "id": 401,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nasync function f() {\n  try { await Promise.reject(\"bad\"); }\n  finally { console.log(\"finally\"); }\n}\nf().catch(e => console.log(e));",
    "options": [
      "bad finally",
      "finally bad",
      "finally",
      "bad"
    ],
    "correctIndex": 1,
    "explanation": "finally s'exécute même lorsque la promesse attendue est rejetée. Il affiche avant que le catch de l'appelant ne reçoive la raison de rejet bad."
  },
  {
    "id": 402,
    "question": "Qu'est-ce qui est affiché ?\n\nasync function inner() { await null; return 1; }\nasync function outer() {\n  const v = await inner();\n  console.log(v + 1);\n}\nouter();",
    "options": [
      "1",
      "undefined",
      "2",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "Attendre inner attend sa promesse renvoyée et en extrait 1. Ajouter 1 donne la valeur affichée 2."
  },
  {
    "id": 403,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => { console.log(v); r(v); }, ms));\nasync function f() {\n  const a = d(\"A\", 20);\n  const b = d(\"B\", 1);\n  await Promise.all([a, b]);\n}\nf();",
    "options": [
      "B A",
      "A B",
      "A B B A",
      "rien"
    ],
    "correctIndex": 0,
    "explanation": "Les deux délais démarrent avant l'attente, donc ils s'exécutent en parallèle. La minuterie de 1 ms affiche B avant celle de 20 ms qui affiche A."
  },
  {
    "id": 404,
    "question": "Qu'est-ce qui est affiché ?\n\nconst d = v => new Promise(r => setTimeout(() => r(v), 10));\nasync function seq() {\n  const a = await d(\"A\");\n  const b = await d(\"B\");\n  return a + b;\n}\nseq().then(console.log);",
    "options": [
      "BA",
      "A",
      "B",
      "AB"
    ],
    "correctIndex": 3,
    "explanation": "Le second await ne démarre qu'après la résolution de la première promesse, donc les appels sont séquentiels. Les chaînes renvoyées sont concaténées en AB."
  },
  {
    "id": 405,
    "question": "Qu'est-ce qui est affiché ?\n\n(async () => {\n  const v = await Promise.resolve(2);\n  console.log(v * 3);\n})();",
    "options": [
      "2",
      "6",
      "undefined",
      "Promise { 6 }"
    ],
    "correctIndex": 1,
    "explanation": "L'IIFE async démarre immédiatement. await extrait 2, et la multiplication par 3 affiche 6."
  },
  {
    "id": 406,
    "question": "Qu'est-ce qui est affiché ?\n\nconst thenable = { then(resolve) { resolve(\"thenable\"); } };\n(async () => {\n  console.log(await thenable);\n})();",
    "options": [
      "undefined",
      "[object Object]",
      "thenable",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "await accepte les thenables, pas seulement les vraies promesses. Il appelle then et reprend avec la valeur transmise à resolve."
  },
  {
    "id": 407,
    "question": "Qu'est-ce qui est affiché ?\n\nasync function f() { return 5; }\nPromise.resolve(1)\n  .then(() => f())\n  .then(v => console.log(v));",
    "options": [
      "5",
      "1",
      "undefined",
      "Promise { 5 }"
    ],
    "correctIndex": 0,
    "explanation": "La fonction de rappel de then renvoie la promesse de f. Le then suivant l'attend et reçoit la valeur tenue 5."
  },
  {
    "id": 408,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nPromise.resolve()\n  .then(() => { throw \"one\"; })\n  .catch(e => { console.log(e); return \"fallback\"; })\n  .then(v => console.log(v));",
    "options": [
      "fallback",
      "one",
      "one one",
      "one fallback"
    ],
    "correctIndex": 3,
    "explanation": "La chaîne de caractères levée rejette la chaîne de promesses et catch affiche one. Renvoyer fallback depuis catch résout la promesse dérivée pour le then suivant."
  },
  {
    "id": 409,
    "question": "Qu'est-ce qui est affiché ?\n\nconst p = new Promise(() => { throw new Error(\"bad\"); });\np.catch(e => console.log(e.message));",
    "options": [
      "rien",
      "bad",
      "Error: bad",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Une erreur levée dans l'exécuteur rejette automatiquement la nouvelle promesse. catch reçoit l'erreur et affiche bad."
  },
  {
    "id": 410,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.resolve(Promise.reject(\"x\"))\n  .catch(e => console.log(e));",
    "options": [
      "Promise { x }",
      "undefined",
      "x",
      "resolve"
    ],
    "correctIndex": 2,
    "explanation": "Promise.resolve adopte une promesse qu'on lui passe au lieu de l'envelopper. La raison de rejet x atteint catch."
  },
  {
    "id": 411,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.reject(\"x\")\n  .then(null, e => e + \"!\")\n  .then(v => console.log(v));",
    "options": [
      "x!",
      "x",
      "undefined",
      "x1"
    ],
    "correctIndex": 0,
    "explanation": "Le second argument de then gère le rejet. Renvoyer e plus un point d'exclamation tient la promesse dérivée avec x!."
  },
  {
    "id": 412,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.reject(\"x\")\n  .then(null, e => { throw e + \"1\"; })\n  .catch(e => console.log(e));",
    "options": [
      "x",
      "x!",
      "undefined",
      "x1"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire de rejet lève x1, ce qui rejette la promesse dérivée. Le catch suivant affiche cette nouvelle raison de rejet."
  },
  {
    "id": 413,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nconsole.log(\"1\");\nPromise.resolve().then(() => console.log(\"2\"));\nasync function f() { await null; console.log(\"3\"); }\nf();\nconsole.log(\"4\");",
    "options": [
      "1 2 3 4",
      "1 4 2 3",
      "1 4 3 2",
      "1 2 4 3"
    ],
    "correctIndex": 1,
    "explanation": "Le code synchrone affiche 1 et 4 d'abord. Les microtâches s'exécutent ensuite dans l'ordre de la file, et la tâche then avait été mise en file avant la suite de l'await."
  },
  {
    "id": 414,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nsetTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve()\n  .then(() => Promise.resolve())\n  .then(() => console.log(\"micro\"));",
    "options": [
      "timer micro",
      "timer",
      "micro timer",
      "rien"
    ],
    "correctIndex": 2,
    "explanation": "Les fonctions de rappel then chaînées sont des microtâches, y compris celle planifiée après l'adoption d'une promesse résolue. Les microtâches sont épuisées avant les tâches de minuterie."
  },
  {
    "id": 415,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nsetTimeout(() => {\n  console.log(\"timer\");\n  Promise.resolve().then(() => console.log(\"inner\"));\n}, 0);\nPromise.resolve().then(() => console.log(\"outer\"));",
    "options": [
      "outer timer inner",
      "timer outer inner",
      "outer inner timer",
      "timer inner outer"
    ],
    "correctIndex": 0,
    "explanation": "La microtâche de la promesse externe s'exécute avant la fonction de rappel de la minuterie. La microtâche interne est mise en file dans la minuterie et s'exécute après la fin de cette fonction de rappel."
  },
  {
    "id": 416,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nconsole.log(\"A\");\nqueueMicrotask(() => console.log(\"B\"));\nPromise.resolve().then(() => console.log(\"C\"));\nsetTimeout(() => console.log(\"D\"), 0);\nconsole.log(\"E\");",
    "options": [
      "A B C D E",
      "A E C B D",
      "A E B D C",
      "A E B C D"
    ],
    "correctIndex": 3,
    "explanation": "A et E sont synchrones. queueMicrotask et le then de promesse sont des microtâches dans l'ordre de planification, et la minuterie s'exécute après elles."
  },
  {
    "id": 417,
    "question": "Qu'est-ce qui est affiché ?\n\nasync function a() { return Promise.reject(\"x\"); }\nasync function b() {\n  try { await a(); }\n  catch (e) { console.log(e); }\n}\nb();",
    "options": [
      "rien",
      "x",
      "Error: x",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Une fonction async adopte une promesse rejetée qu'elle renvoie. L'attente de a rejette à l'intérieur de b, donc catch affiche x."
  },
  {
    "id": 418,
    "question": "Qu'est-ce qui est affiché ?\n\nasync function f() {\n  return { then(resolve) { resolve(42); } };\n}\nf().then(v => console.log(v));",
    "options": [
      "undefined",
      "[object Object]",
      "42",
      "Promise { 42 }"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs renvoyées par une fonction async sont résolues comme des promesses, ce qui assimile les thenables. Le thenable appelle resolve avec 42, donc la chaîne affiche 42."
  },
  {
    "id": 419,
    "question": "Qu'est-ce qui est affiché ?\n\nconst p = Promise.reject(\"x\");\nPromise.resolve().then(() => p.catch(e => console.log(e)));",
    "options": [
      "x",
      "rien",
      "undefined",
      "Error: x"
    ],
    "correctIndex": 0,
    "explanation": "Le gestionnaire catch est attaché dans une microtâche pendant le même tour. Il traite le rejet avant que l'environnement ne le considère comme non géré."
  },
  {
    "id": 420,
    "question": "Qu'est-ce qui est affiché ?\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.all([d(\"A\", 30), d(\"B\", 5)])\n  .then(v => console.log(v.join(\" \")));",
    "options": [
      "B A",
      "A",
      "B",
      "A B"
    ],
    "correctIndex": 3,
    "explanation": "La seconde minuterie se termine en premier, mais Promise.all conserve l'ordre d'entrée. Les valeurs du tableau affiché sont A puis B."
  },
  {
    "id": 421,
    "question": "Qu'est-ce qui est affiché ?\n\nconst d = (v, ms) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.race([d(\"slow\", 50), d(\"fast\", 5)])\n  .then(v => console.log(v));",
    "options": [
      "slow",
      "fast",
      "slow fast",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Promise.race se règle avec la première promesse à se régler. La minuterie de 5 ms est tenue avant celle de 50 ms."
  },
  {
    "id": 422,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.allSettled([\n  Promise.reject(\"x\"),\n  new Promise(r => setTimeout(() => r(9), 0))\n]).then(r => console.log(r[1].value));",
    "options": [
      "undefined",
      "x",
      "9",
      "fulfilled"
    ],
    "correctIndex": 2,
    "explanation": "allSettled ne s'arrête pas après un rejet. Il attend la promesse de la minuterie, dont le résultat tenu a pour valeur 9."
  },
  {
    "id": 423,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nasync function f() {\n  for (const n of [1, 2]) {\n    const v = await Promise.resolve(n);\n    console.log(v);\n  }\n}\nf();",
    "options": [
      "1 2",
      "2 1",
      "1",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Chaque itération de la boucle s'arrête à await avant de continuer. Les valeurs sont donc affichées dans l'ordre, 1 puis 2."
  },
  {
    "id": 424,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nPromise.resolve(1)\n  .then(v => { console.log(v); })\n  .then(v => console.log(v));",
    "options": [
      "1 1",
      "undefined undefined",
      "1",
      "1 undefined"
    ],
    "correctIndex": 3,
    "explanation": "Le premier then affiche 1 mais n'a pas d'instruction return. Une fonction de rappel then sans return tient la promesse dérivée avec undefined."
  },
  {
    "id": 425,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nPromise.reject(\"x\")\n  .catch(e => \"recovered\")\n  .finally(() => console.log(\"done\"))\n  .then(v => console.log(v));",
    "options": [
      "recovered",
      "done recovered",
      "done x",
      "x done"
    ],
    "correctIndex": 1,
    "explanation": "catch transforme le rejet en recovered. finally affiche done sans modifier la valeur, donc recovered atteint le then final."
  },
  {
    "id": 426,
    "question": "Qu'est-ce qui est affiché ?\n\nPromise.resolve(1)\n  .then(() => Promise.reject(\"x\"))\n  .then(() => console.log(\"success\"))\n  .catch(e => console.log(e));",
    "options": [
      "success",
      "success x",
      "x",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Renvoyer une promesse rejetée depuis then rejette la promesse dérivée. Le gestionnaire de succès suivant est ignoré et catch affiche x."
  },
  {
    "id": 427,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nPromise.reject(\"a\")\n  .catch(e => { console.log(e); return Promise.reject(\"b\"); })\n  .catch(e => console.log(e));",
    "options": [
      "a b",
      "b a",
      "a",
      "b"
    ],
    "correctIndex": 0,
    "explanation": "Le premier catch affiche a et renvoie une promesse rejetée. Ce nouveau rejet est géré par le second catch, qui affiche b."
  },
  {
    "id": 428,
    "question": "Qu'est-ce qui est affiché ?\n\nasync function f() {\n  try {\n    const v = await Promise.reject(\"x\");\n    console.log(v);\n  } catch (e) { console.log(\"caught\", e); }\n}\nf();",
    "options": [
      "x",
      "caught",
      "x caught",
      "caught x"
    ],
    "correctIndex": 3,
    "explanation": "Attendre une promesse rejetée lève la raison de rejet dans la fonction async. catch la gère et affiche caught et x."
  },
  {
    "id": 429,
    "question": "Qu'est-ce qui est affiché, dans quel ordre ?\n\nsetTimeout(() => console.log(\"timer\"), 0);\nnew Promise((res, rej) => rej(\"x\"))\n  .catch(e => console.log(e));",
    "options": [
      "timer x",
      "x timer",
      "timer",
      "x"
    ],
    "correctIndex": 1,
    "explanation": "L'exécuteur rejette de façon synchrone, mais les fonctions de rappel de promesse s'exécutent comme microtâches. La fonction de rappel catch affiche x avant la tâche de minuterie."
  },
  {
    "id": 430,
    "question": "Qu'est-ce qui est affiché ?\n\nconst t = v => new Promise(r => setTimeout(() => r(v), 0));\n(async () => {\n  const [a, b] = await Promise.all([t(1), t(2)]);\n  console.log(a + b);\n})();",
    "options": [
      "0",
      "1 2",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all attend les deux minuteries et renvoie [1, 2]. La déstructuration donne a et b, et leur somme vaut 3."
  },
  {
    "id": 431,
    "question": "Qu'est-ce qui est affiché ?\nfunction make() {\n  let n = 1;\n  return { inc: () => ++n, value: () => n };\n}\nconst x = make();\nx.inc();\nconsole.log(x.value());",
    "options": [
      "0",
      "1",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "Les deux méthodes capturent la même liaison n. inc la fait passer de 1 à 2, et value lit cette valeur mise à jour."
  },
  {
    "id": 432,
    "question": "Qu'est-ce qui est affiché ?\nconst fns = [];\nfor (var i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns[1]());",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "var crée une seule liaison i de portée fonctionnelle. Une fois la boucle terminée, i vaut 3, donc chaque fonction fléchée lit 3."
  },
  {
    "id": 433,
    "question": "Qu'est-ce qui est affiché ?\nconst fns = [];\nfor (let i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns[1]());",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "let crée une nouvelle liaison à chaque itération de la boucle. La fonction fléchée stockée lors de la deuxième itération conserve la valeur de cette itération, soit 1."
  },
  {
    "id": 434,
    "question": "Qu'est-ce qui est affiché ?\nconst obj = { x: 2, f: function (a) { return this.x + a; } };\nconsole.log(obj.f.call({ x: 5 }, 3));",
    "options": [
      "5",
      "8",
      "10",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "call fixe this au premier argument et passe 3 comme a. L'expression est donc 5 + 3."
  },
  {
    "id": 435,
    "question": "Qu'est-ce qui est affiché ?\nconst obj = { x: 10 };\nfunction f(a, b) { return this.x + a + b; }\nconsole.log(f.apply(obj, [1, 2]));",
    "options": [
      "3",
      "11",
      "12",
      "13"
    ],
    "correctIndex": 3,
    "explanation": "apply appelle f avec this défini sur obj et étale le tableau en arguments. Le résultat est 10 + 1 + 2."
  },
  {
    "id": 436,
    "question": "Qu'est-ce qui est affiché ?\nfunction f() { return this.n; }\nconst g = f.bind({ n: 4 });\nconsole.log(g.call({ n: 9 }));",
    "options": [
      "4",
      "9",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "bind fixe définitivement this pour g. Un appel ultérieur ne peut pas remplacer l'objet lié, donc this.n vaut 4."
  },
  {
    "id": 437,
    "question": "Qu'est-ce qui est affiché ?\nfunction F(n) { this.n = n; }\nconst B = F.bind(null, 7);\nconsole.log(new B().n);",
    "options": [
      "7",
      "null",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Lorsqu'une fonction liée est utilisée avec new, le this lié est ignoré et une nouvelle instance est utilisée. L'argument lié 7 est tout de même ajouté en tête."
  },
  {
    "id": 438,
    "question": "Qu'est-ce qui est affiché ou levé ?\n\"use strict\";\nfunction run(cb) { return cb(); }\nconst o = { v: 4, f() { return this.v; } };\nconsole.log(run(o.f));",
    "options": [
      "4",
      "undefined",
      "null",
      "TypeError"
    ],
    "correctIndex": 3,
    "explanation": "La méthode extraite perd son récepteur. En mode strict, l'appel simple fixe this à undefined, donc la lecture de this.v lève une TypeError."
  },
  {
    "id": 439,
    "question": "Qu'est-ce qui est affiché ?\nconst o = { v: 5, f() { return [1].map(() => this.v); } };\nconsole.log(o.f()[0]);",
    "options": [
      "0",
      "1",
      "5",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "La fonction de rappel fléchée capture this depuis la méthode f environnante, où this vaut o. map renvoie [5], donc le premier élément est 5."
  },
  {
    "id": 440,
    "question": "Qu'est-ce qui est affiché ?\nconst o = { v: 5, f() { return [1].map(function () { return this.v; }, this); } };\nconsole.log(o.f()[0]);",
    "options": [
      "undefined",
      "1",
      "5",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Le deuxième argument de map devient this pour la fonction de rappel classique. Comme f est appelée sur o, this.v vaut 5."
  },
  {
    "id": 441,
    "question": "Qu'est-ce qui est affiché ?\nfunction P(n) { this.n = n; return { n: 9 }; }\nconsole.log(new P(2).n);",
    "options": [
      "2",
      "9",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Un constructeur qui renvoie un objet remplace l'instance nouvellement créée. L'objet renvoyé a n égal à 9."
  },
  {
    "id": 442,
    "question": "Qu'est-ce qui est affiché ?\nfunction P(n) { this.n = n; return 7; }\nconsole.log(new P(2).n);",
    "options": [
      "2",
      "7",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Une valeur de retour primitive d'un constructeur est ignorée. La nouvelle instance conserve la propriété n assignée dans le corps de la fonction."
  },
  {
    "id": 443,
    "question": "Qu'est-ce qui est affiché ?\nfunction A() {}\nA.prototype.x = 1;\nconst a = new A();\nA.prototype.x = 2;\nconsole.log(a.x);",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "L'instance n'a pas de propriété x propre. La recherche de propriété suit la chaîne de prototypes au moment de l'accès et trouve la valeur de prototype mise à jour, 2."
  },
  {
    "id": 444,
    "question": "Qu'est-ce qui est affiché ?\nfunction A() {}\nA.prototype.x = 1;\nconst a = new A();\na.x = 3;\ndelete a.x;\nconsole.log(a.x);",
    "options": [
      "1",
      "3",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "L'affectation crée une propriété x propre sur a. Sa suppression révèle à nouveau la propriété du prototype, donc la recherche renvoie 1."
  },
  {
    "id": 445,
    "question": "Qu'est-ce qui est affiché ?\nconst proto = { x: 1 };\nconst o = Object.create(proto);\no.x = 2;\nconsole.log([proto.x, o.x].join(\"-\"));",
    "options": [
      "1-1",
      "1-2",
      "2-2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "o délègue à proto, mais l'affectation de o.x crée une propriété propre. La valeur propre 2 masque la valeur du prototype 1."
  },
  {
    "id": 446,
    "question": "Qu'est-ce qui est affiché ?\nconst o = Object.create(null);\nconsole.log(o.toString);",
    "options": [
      "Object",
      "[object Object]",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Object.create(null) produit un objet sans prototype. Il n'hérite pas de Object.prototype.toString, donc la recherche renvoie undefined."
  },
  {
    "id": 447,
    "question": "Qu'est-ce qui est affiché ?\nfunction A() {}\nconst a = new A();\nA.prototype = {};\nconsole.log(a instanceof A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "a conserve son lien de prototype interne d'origine. Réassigner A.prototype modifie ce que les futures instances utiliseront, donc instanceof ne correspond plus."
  },
  {
    "id": 448,
    "question": "Qu'est-ce qui est affiché ?\nclass A { f() { return 1; } }\nconst a = new A();\nconsole.log(a.hasOwnProperty(\"f\"));",
    "options": [
      "true",
      "false",
      "1",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Les méthodes de classe sont placées sur A.prototype, et non sur chaque instance. L'instance atteint f par délégation de prototype, donc hasOwnProperty est false."
  },
  {
    "id": 449,
    "question": "Qu'est-ce qui est affiché ?\nclass A { static f() { return this.n; } }\nA.n = 3;\nconst B = class extends A {};\nB.n = 4;\nconsole.log(B.f());",
    "options": [
      "3",
      "4",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Les méthodes statiques sont héritées par les sous-classes. L'appel de B.f fait de this le constructeur B, donc la méthode lit B.n, qui vaut 4."
  },
  {
    "id": 450,
    "question": "Qu'est-ce qui est affiché ?\nclass A { static n = 2; static f() { return this.n; } }\nclass B extends A {}\nB.n = 6;\nconsole.log(B.f());",
    "options": [
      "2",
      "4",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "B hérite à la fois du champ statique et de la méthode statique. La méthode héritée utilise this, qui vaut B, et B.n a été modifié pour valoir 6."
  },
  {
    "id": 451,
    "question": "Qu'est-ce qui est affiché ?\nclass A {\n  #x = 1;\n  get x() { return this.#x; }\n  inc() { return ++this.#x; }\n}\nconst a = new A();\na.inc();\nconsole.log(a.x);",
    "options": [
      "0",
      "1",
      "2",
      "SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "Le champ privé n'est accessible qu'à l'intérieur de la classe. inc l'incrémente de 1 à 2 et le getter renvoie cette valeur."
  },
  {
    "id": 452,
    "question": "Qu'est-ce qui est affiché ?\nclass A {\n  #x = 1;\n  has(o) { return #x in o; }\n}\nconst a = new A();\nconsole.log(a.has(a));",
    "options": [
      "true",
      "false",
      "undefined",
      "SyntaxError"
    ],
    "correctIndex": 0,
    "explanation": "La vérification private-in demande si o porte la marque du champ privé pour #x. L'instance a la porte, donc le résultat est true."
  },
  {
    "id": 453,
    "question": "Qu'est-ce qui est affiché ?\nconst o = { _v: 1, get v() { return this._v * 2; }, set v(x) { this._v = x + 1; } };\no.v = 4;\nconsole.log(o.v);",
    "options": [
      "4",
      "5",
      "8",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "Le setter change _v en 5. La lecture de v exécute ensuite le getter, qui double 5 pour donner 10."
  },
  {
    "id": 454,
    "question": "Qu'est-ce qui est affiché ?\nconst p = { set v(x) { this._v = x; }, get v() { return this._v + 1; } };\nconst o = Object.create(p);\no.v = 4;\nconsole.log(o.v);",
    "options": [
      "4",
      "5",
      "NaN",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le setter hérité s'exécute avec this défini sur o et crée o._v. Le getter hérité lit ensuite cette valeur et ajoute 1."
  },
  {
    "id": 455,
    "question": "Qu'est-ce qui est affiché ?\nclass A { f() { return 1; } }\nclass B extends A { f() { return super.f() + 2; } }\nconsole.log(new B().f());",
    "options": [
      "1",
      "2",
      "3",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "super.f appelle la méthode de A.prototype avec l'instance B comme this. Elle renvoie 1, et B ajoute 2."
  },
  {
    "id": 456,
    "question": "Qu'est-ce qui est affiché ?\nclass A { constructor() { this.x = 1; } }\nclass B extends A { constructor() { super(); this.y = 2; } }\nconsole.log(Object.keys(new B()).join(\"-\"));",
    "options": [
      "x-y",
      "y-x",
      "x,y",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "super exécute d'abord le constructeur parent, qui ajoute x. Le constructeur enfant ajoute ensuite y, donc l'ordre d'insertion est x puis y."
  },
  {
    "id": 457,
    "question": "Qu'est-ce qui est affiché ?\nclass A { x = 1; f() { return this.x; } }\nclass B extends A { x = 2; }\nconsole.log(new B().f());",
    "options": [
      "1",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "La méthode est héritée, mais this est l'instance B. Le champ de classe de B fixe son propre x à 2, écrasant la valeur de A."
  },
  {
    "id": 458,
    "question": "Qu'est-ce qui est affiché ?\nclass A { f() { return \"A\"; } }\nclass B extends A { f() { return super.f() + \"B\"; } }\nclass C extends B { f() { return super.f() + \"C\"; } }\nconsole.log(new C().f());",
    "options": [
      "A",
      "ABC",
      "CBA",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "C appelle B via super, et B appelle A via super. Les chaînes se concaténent dans l'ordre A, B, C."
  },
  {
    "id": 459,
    "question": "Qu'est-ce qui est affiché ?\nfunction once(fn) {\n  let done = false, value;\n  return () => {\n    if (!done) { done = true; value = fn(); }\n    return value;\n  };\n}\nlet n = 0;\nconst f = once(() => ++n);\nf(); f();\nconsole.log(n);",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "La fonction renvoyée capture done et value. Seul le premier appel exécute fn, donc n est incrémenté une seule fois."
  },
  {
    "id": 460,
    "question": "Qu'est-ce qui est affiché ?\nconst memo = new Map();\nfunction fib(n) {\n  if (n < 2) return n;\n  if (memo.has(n)) return memo.get(n);\n  const v = fib(n - 1) + fib(n - 2);\n  memo.set(n, v);\n  return v;\n}\nconsole.log(fib(5));",
    "options": [
      "3",
      "5",
      "8",
      "RangeError"
    ],
    "correctIndex": 1,
    "explanation": "La Map met en cache chaque valeur de Fibonacci calculée. fib(5) vaut fib(4) plus fib(3), soit 3 plus 2."
  },
  {
    "id": 461,
    "question": "Qu'est-ce qui est affiché ?\nconst f = function g(n) { return n === 0 ? 1 : n * g(n - 1); };\nconst alias = f;\nconsole.log(alias(3));",
    "options": [
      "1",
      "3",
      "6",
      "ReferenceError"
    ],
    "correctIndex": 2,
    "explanation": "Une expression de fonction nommée possède son propre nom interne g. La récursion fonctionne toujours via alias, en calculant 3 fois 2 fois 1."
  },
  {
    "id": 462,
    "question": "Qu'est-ce qui est affiché ?\nconst o = (function () {\n  let n = 0;\n  return { inc() { return ++n; }, dec() { return --n; } };\n})();\no.inc();\nconsole.log(o.dec());",
    "options": [
      "0",
      "1",
      "2",
      "ReferenceError"
    ],
    "correctIndex": 0,
    "explanation": "L'IIFE crée un n privé unique partagé par les deux méthodes. inc rend n égal à 1, puis dec le décrémente à nouveau à 0."
  },
  {
    "id": 463,
    "question": "Qu'est-ce qui est affiché ?\nfunction add(a, b, c) { return a + b + c; }\nconst add5 = add.bind(null, 5);\nconsole.log(add5(2, 3));",
    "options": [
      "5",
      "7",
      "10",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "bind ajoute 5 en tête des arguments futurs. Les arguments suivants 2 et 3 remplissent b et c, donc la somme vaut 10."
  },
  {
    "id": 464,
    "question": "Qu'est-ce qui est affiché ?\nfunction sum() { return Array.prototype.reduce.call(arguments, (a, b) => a + b, 0); }\nconsole.log(sum(1, 2, 3));",
    "options": [
      "0",
      "3",
      "6",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "arguments est semblable à un tableau, donc reduce a besoin d'une longueur et d'éléments indexés. call fournit arguments comme this et reduce additionne 1, 2 et 3."
  },
  {
    "id": 465,
    "question": "Qu'est-ce qui est affiché ?\nclass A { constructor() { this.n = 2; this.f = () => this.n; } }\nconst g = new A().f;\nconsole.log(g());",
    "options": [
      "0",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "La fonction fléchée assignée dans le constructeur capture this depuis cet appel de constructeur. L'extraire ne modifie pas le this capturé."
  },
  {
    "id": 466,
    "question": "Qu'est-ce qui est affiché ou levé ?\nclass A { constructor() { this.n = 2; } f() { return this.n; } }\nconst g = new A().f;\nconsole.log(g());",
    "options": [
      "0",
      "2",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 3,
    "explanation": "Les méthodes de classe sont strictes et ne capturent pas this. L'appel détaché laisse this à undefined, donc la lecture de this.n lève une TypeError."
  },
  {
    "id": 467,
    "question": "Qu'est-ce qui est affiché ?\nfunction A(n) { this.n = n; }\nA.prototype.f = function () { return this.n; };\nconst o = { n: 9 };\nconsole.log(A.prototype.f.call(o));",
    "options": [
      "0",
      "2",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "call fournit o comme this même si la fonction provient de A.prototype. L'expression renvoie o.n, qui vaut 9."
  },
  {
    "id": 468,
    "question": "Qu'est-ce qui est affiché ?\nfunction A() {}\nA.prototype.arr = [];\nconst a = new A(), b = new A();\na.arr.push(1);\nconsole.log(b.arr.length);",
    "options": [
      "0",
      "1",
      "2",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Aucune instance n'a son propre arr, donc toutes deux délèguent au même tableau sur A.prototype. Le push via a modifie ce tableau partagé."
  },
  {
    "id": 469,
    "question": "Qu'est-ce qui est affiché ?\nclass A {\n  static [Symbol.hasInstance](x) { return x && x.tag === \"A\"; }\n}\nconsole.log({ tag: \"A\" } instanceof A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "instanceof appelle la méthode personnalisée Symbol.hasInstance sur A. L'objet a tag défini sur A, donc la méthode renvoie true."
  },
  {
    "id": 470,
    "question": "Qu'est-ce qui est affiché ?\nconst o = Object.create(null);\nconsole.log(o instanceof Object);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "instanceof parcourt la chaîne de prototypes de l'opérande gauche à la recherche de Object.prototype. Un objet à prototype nul n'a pas un tel lien."
  },
  {
    "id": 471,
    "question": "Qu'est-ce qui est affiché ?\nconst o = { get x() { throw new Error(\"boom\"); } };\ntry { o.x; } catch (e) { console.log(e.message); }",
    "options": [
      "boom",
      "Error",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "La lecture de x invoque le getter. Celui-ci lève une Error dont le message est boom, et le bloc catch affiche ce message."
  },
  {
    "id": 472,
    "question": "Qu'est-ce qui est affiché ?\nconst o = { set x(v) { this.y = v + 1; } };\no.x = 4;\nconsole.log(o.x);",
    "options": [
      "4",
      "5",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 2,
    "explanation": "L'affectation exécute le setter et fixe y à 5. Il n'y a pas de getter pour x, donc la lecture de x renvoie undefined."
  },
  {
    "id": 473,
    "question": "Qu'est-ce qui est affiché ?\nclass A {\n  #double(x) { return x * 2; }\n  value(x) { return this.#double(x); }\n}\nconsole.log(new A().value(3));",
    "options": [
      "3",
      "6",
      "undefined",
      "SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "Les méthodes privées ne sont appelables qu'à l'intérieur de la classe qui les déclare. value passe 3 à #double, qui renvoie 6."
  },
  {
    "id": 474,
    "question": "Qu'est-ce qui est affiché ?\nclass A {\n  static #n = 1;\n  static get n() { return this.#n; }\n  static inc() { return ++this.#n; }\n}\nA.inc();\nconsole.log(A.n);",
    "options": [
      "1",
      "2",
      "3",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Un champ privé statique stocke un état au niveau de la classe. inc le fait passer de 1 à 2, et le getter statique lit 2."
  },
  {
    "id": 475,
    "question": "Qu'est-ce qui est affiché ?\nfunction method(name) { return function () { return this[name]; }; }\nconst o = { x: 7, getX: method(\"x\") };\nconsole.log(o.getX());",
    "options": [
      "7",
      "\"x\"",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "La fabrique renvoie une fonction classique avec un this dynamique. L'appeler comme o.getX fixe this à o, donc this[name] vaut 7."
  },
  {
    "id": 476,
    "question": "Qu'est-ce qui est affiché ?\nfunction make() { let n = 0; return { inc: () => ++n, value: () => n }; }\nconst a = make(), b = make();\na.inc();\nconsole.log([a.value(), b.value()].join(\"-\"));",
    "options": [
      "1-0",
      "1-1",
      "0-0",
      "2-0"
    ],
    "correctIndex": 0,
    "explanation": "Chaque appel à make crée une liaison n distincte. Seul a a été incrémenté, donc a voit 1 et b voit toujours 0."
  },
  {
    "id": 477,
    "question": "Qu'est-ce qui est affiché ?\nfunction A() {}\nconst a = new A();\nconsole.log(a.constructor === A);",
    "options": [
      "true",
      "false",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "L'objet A.prototype par défaut possède une propriété constructor qui renvoie à A. L'instance la trouve via la chaîne de prototypes."
  },
  {
    "id": 478,
    "question": "Qu'est-ce qui est affiché ?\nclass A { get label() { return \"A\"; } }\nclass B extends A { get label() { return super.label + \"B\"; } }\nconsole.log(new B().label);",
    "options": [
      "A",
      "AB",
      "B",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Le getter de la sous-classe remplace celui du parent, mais l'appelle avec super. Le parent renvoie A, puis la sous-classe ajoute B."
  },
  {
    "id": 479,
    "question": "Qu'est-ce qui est affiché ?\nfunction memoize(f) {\n  const cache = new Map();\n  return n => cache.has(n) ? cache.get(n) : (cache.set(n, f(n)), cache.get(n));\n}\nlet calls = 0;\nconst sq = memoize(n => { calls++; return n * n; });\nsq(4);\nsq(4);\nconsole.log(calls);",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "La fonction renvoyée capture un cache indexé par l'argument. Le deuxième appel avec 4 trouve la valeur en cache et n'invoque pas f."
  },
  {
    "id": 480,
    "question": "Qu'est-ce qui est affiché ?\nfunction A(n) { this.n = n; }\nA.prototype.f = function () { return this.n * 2; };\nconst o = Object.create(A.prototype);\no.n = 5;\nconsole.log(o.f());",
    "options": [
      "5",
      "10",
      "NaN",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Object.create donne à o accès à A.prototype sans appeler A. La méthode déléguée lit la propriété n propre de o et la double."
  },
  {
    "id": 481,
    "question": "Qu'est-ce qui est affiché ?\n\ntry {\n  throw new TypeError(\"bad\");\n} catch (e) {\n  console.log(e.name);\n} finally {\n  console.log(\"done\");\n}",
    "options": [
      "TypeError uniquement",
      "TypeError\ndone",
      "done",
      "ReferenceError\ndone"
    ],
    "correctIndex": 1,
    "explanation": "L'erreur TypeError levée est interceptée, donc son nom est affiché en premier. Le bloc finally s'exécute toujours ensuite, donc done est affiché après."
  },
  {
    "id": 482,
    "question": "Qu'est-ce qui est affiché ?\n\nfunction f() {\n  try {\n    return 1;\n  } finally {\n    return 2;\n  }\n}\nconsole.log(f());",
    "options": [
      "1",
      "2 puis 1",
      "undefined",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Le bloc try commence à renvoyer 1, mais le bloc finally s'exécute avant la sortie réelle de la fonction. Un return dans finally remplace la valeur de retour en attente par 2."
  },
  {
    "id": 483,
    "question": "Qu'est-ce qui est affiché ?\n\ntry {\n  try {\n    throw new Error(\"x\");\n  } catch {\n    throw new RangeError(\"y\");\n  }\n} catch (e) {\n  console.log(e instanceof RangeError, e.message);\n}",
    "options": [
      "true y",
      "false y",
      "RangeError y",
      "Error x"
    ],
    "correctIndex": 0,
    "explanation": "Le catch interne intercepte la première erreur et lève une RangeError. Le catch externe reçoit cette nouvelle erreur, donc le test instanceof est vrai et le message est y."
  },
  {
    "id": 484,
    "question": "Qu'est-ce qui est affiché ?\n\nclass HttpError extends Error {\n  constructor(status) {\n    super(\"HTTP \" + status);\n    this.name = \"HttpError\";\n  }\n}\ntry { throw new HttpError(404); } catch (e) { console.log(e.name + \":\" + e.message); }",
    "options": [
      "Error:HTTP 404",
      "HttpError:404",
      "HttpError:HTTP 404",
      "TypeError:HTTP 404"
    ],
    "correctIndex": 2,
    "explanation": "super définit le message sur HTTP 404. L'affectation de this.name change le nom de l'erreur en HttpError, donc la sortie concaténée est HttpError:HTTP 404."
  },
  {
    "id": 485,
    "question": "Qu'est-ce qui est affiché ?\n\ntry {\n  throw 0;\n} catch (e) {\n  console.log(e, typeof e);\n}",
    "options": [
      "0 object",
      "0 number",
      "undefined number",
      "0 undefined"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript peut lever n'importe quelle valeur, pas seulement des objets Error. La valeur interceptée est le nombre 0, donc typeof e vaut number."
  },
  {
    "id": 486,
    "question": "Qu'est-ce qui est affiché ?\n\nconst s = '{\"a\":1,\"b\":2}';\nconst o = JSON.parse(s, (k, v) => k === \"b\" ? v * 10 : v);\nconsole.log(o.b);",
    "options": [
      "1",
      "2",
      "10",
      "20"
    ],
    "correctIndex": 3,
    "explanation": "JSON.parse appelle la fonction de rappel (reviver) pour chaque propriété. Quand la clé est b, la valeur 2 est multipliée par 10, ce qui donne 20."
  },
  {
    "id": 487,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify({\n  a: undefined,\n  b: () => 1,\n  c: null\n}));",
    "options": [
      "{\"c\":null}",
      "{\"a\":null,\"b\":null,\"c\":null}",
      "{}",
      "{\"c\":null,\"a\":undefined}"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify omet les propriétés d'objet dont la valeur est undefined ou une fonction. La valeur null est un JSON valide, donc seule c reste."
  },
  {
    "id": 488,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(JSON.stringify([\n  undefined,\n  function () {},\n  null,\n  NaN\n]));",
    "options": [
      "[undefined,null,null,NaN]",
      "[null,null,null,NaN]",
      "[null,null,null,null]",
      "[]"
    ],
    "correctIndex": 2,
    "explanation": "Dans les tableaux, JSON.stringify convertit undefined, les fonctions et NaN en null. Le null existant reste null, donc les quatre éléments deviennent null."
  },
  {
    "id": 489,
    "question": "Qu'est-ce qui est affiché ?\n\ntry {\n  JSON.parse('{bad}');\n} catch (e) {\n  console.log(e.name);\n}",
    "options": [
      "TypeError",
      "SyntaxError",
      "JSONError",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le texte n'est pas un JSON valide, donc JSON.parse lève une SyntaxError. Le bloc catch affiche le nom de l'erreur."
  },
  {
    "id": 490,
    "question": "Qu'est-ce qui est affiché ?\n\nconst o = { a: 1, b: 2, c: 3 };\nconsole.log(JSON.stringify(o, [\"b\", \"c\"]));",
    "options": [
      "{\"a\":1,\"b\":2,\"c\":3}",
      "{\"a\":1}",
      "{}",
      "{\"b\":2,\"c\":3}"
    ],
    "correctIndex": 3,
    "explanation": "Un tableau de remplacement agit comme une liste blanche de noms de propriétés. Seuls b et c sont inclus dans la chaîne JSON résultante."
  },
  {
    "id": 491,
    "question": "Qu'est-ce qui est affiché ?\n\nconst o = {\n  t: 1,\n  toJSON() { return { t: this.t + 1 }; }\n};\nconsole.log(JSON.stringify(o));",
    "options": [
      "{\"t\":2}",
      "{\"t\":1}",
      "{\"toJSON\":2}",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "JSON.stringify appelle toJSON sur un objet avant de le sérialiser. L'objet renvoyé a t à 2, donc c'est cela qui est sérialisé."
  },
  {
    "id": 492,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(\n  parseInt(\"0x10\"),\n  parseInt(\"0x10\", 10),\n  parseInt(\"11\", 2)\n);",
    "options": [
      "16 16 3",
      "0 16 3",
      "16 0 3",
      "16 10 3"
    ],
    "correctIndex": 2,
    "explanation": "Sans base (radix), parseInt reconnaît le préfixe 0x et renvoie 16. Avec la base 10, l'analyse s'arrête à x, donc le résultat est 0, et 11 en binaire vaut 3."
  },
  {
    "id": 493,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(\n  Number(\"\"),\n  Number(\"   \"),\n  Number(\"12px\")\n);",
    "options": [
      "NaN NaN NaN",
      "0 0 NaN",
      "0 0 0",
      "undefined undefined NaN"
    ],
    "correctIndex": 1,
    "explanation": "Number convertit une chaîne vide ou ne contenant que des espaces en 0. Une chaîne avec des caractères non numériques à la fin n'est pas un nombre valide, donc elle devient NaN."
  },
  {
    "id": 494,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(\n  Number(true),\n  Number(false),\n  Number(null),\n  Number([2])\n);",
    "options": [
      "1 0 undefined 2",
      "true false NaN 2",
      "1 0 NaN 2",
      "1 0 0 2"
    ],
    "correctIndex": 3,
    "explanation": "Number convertit true en 1, false en 0 et null en 0. Un tableau à un élément est converti en sa chaîne, donc [2] devient le nombre 2."
  },
  {
    "id": 495,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(\"a-a-a\".replace(\"a\", \"x\"));",
    "options": [
      "x-a-a",
      "x-x-x",
      "a-a-a",
      "x"
    ],
    "correctIndex": 0,
    "explanation": "replace avec un motif de chaîne ne remplace que la première correspondance. Le premier a devient x et le reste de la chaîne est inchangé."
  },
  {
    "id": 496,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(\"a-a-a\".replaceAll(\"a\", \"x\"));",
    "options": [
      "x-a-a",
      "a-a-a",
      "x-x-x",
      "xxx"
    ],
    "correctIndex": 2,
    "explanation": "replaceAll remplace toutes les occurrences correspondantes de la sous-chaîne. Les trois caractères a sont remplacés par x, tandis que les tirets restent."
  },
  {
    "id": 497,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(\"a,b,c,\".split(\",\").join(\"|\"));",
    "options": [
      "a|b|c",
      "a|b|c|",
      "a,b,c,",
      "a||b||c||"
    ],
    "correctIndex": 1,
    "explanation": "split conserve un champ vide final pour la dernière virgule, ce qui donne quatre parties. Les joindre avec un pipe donne a|b|c|."
  },
  {
    "id": 498,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(\"abcdef\".slice(-3, -1));",
    "options": [
      "cde",
      "cd",
      "def",
      "de"
    ],
    "correctIndex": 3,
    "explanation": "Les index négatifs de slice comptent depuis la fin. L'intervalle commence à d et se termine avant le dernier caractère, donc le résultat est de."
  },
  {
    "id": 499,
    "question": "Qu'est-ce qui est affiché ?\n\nconst s = \"abcabc\";\nconsole.log(s.indexOf(\"bc\", 2));",
    "options": [
      "4",
      "2",
      "5",
      "-1"
    ],
    "correctIndex": 0,
    "explanation": "indexOf commence la recherche à l'index 2, donc la correspondance précédente à l'index 1 est ignorée. La suivante, bc, commence à l'index 4."
  },
  {
    "id": 500,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(\"abcabc\".includes(\"bc\", 3));",
    "options": [
      "false",
      "undefined",
      "true",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "includes commence la vérification à l'index 3. La sous-chaîne bc apparaît à l'index 4, donc la méthode renvoie true."
  },
  {
    "id": 501,
    "question": "Qu'est-ce qui est affiché ?\n\nconst s = \"Level\";\nconst r = s.split(\"\").reverse().join(\"\");\nconsole.log(s.toLowerCase() === r.toLowerCase());",
    "options": [
      "false",
      "true",
      "throw",
      "Level"
    ],
    "correctIndex": 1,
    "explanation": "La chaîne inversée est leveL. En passant les deux côtés en minuscules, on obtient level et level, donc le test d'égalité stricte est vrai."
  },
  {
    "id": 502,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [3, 1, 3, 2, 1];\nconsole.log([...new Set(a)].sort((x, y) => x - y).join(\"\"));",
    "options": [
      "1323",
      "1123",
      "1233",
      "123"
    ],
    "correctIndex": 3,
    "explanation": "Set ne conserve que les valeurs uniques, soit 3, 1 et 2. Le tri numérique les ordonne en 1, 2, 3 et join produit 123."
  },
  {
    "id": 503,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = [1, 2, 3, 4, 5];\nconsole.log(a.filter(n => n % 2 === 0).length);",
    "options": [
      "2",
      "3",
      "5",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "filter conserve les valeurs divisibles par 2, soit 2 et 4. Le tableau résultant a une longueur de 2."
  },
  {
    "id": 504,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([1, [2, [3]]].flat(2).join(\"-\"));",
    "options": [
      "1-2",
      "1-2-3-4",
      "1-2-3",
      "4-3-2-1"
    ],
    "correctIndex": 2,
    "explanation": "flat avec une profondeur de 2 aplatit les deux niveaux de tableaux imbriqués. Joindre les valeurs aplaties avec un tiret donne 1-2-3."
  },
  {
    "id": 505,
    "question": "Qu'est-ce qui est affiché ?\n\nconst users = [\n  { n: \"A\", active: false },\n  { n: \"B\", active: true }\n];\nconsole.log(users.find(u => u.active).n);",
    "options": [
      "A",
      "B",
      "undefined",
      "active"
    ],
    "correctIndex": 1,
    "explanation": "find renvoie le premier objet dont la propriété active est true. Cet objet a n égal à B."
  },
  {
    "id": 506,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([].every(Boolean), [].some(Boolean));",
    "options": [
      "false false",
      "true true",
      "false true",
      "true false"
    ],
    "correctIndex": 3,
    "explanation": "every renvoie true pour un tableau vide car aucun élément ne manque au test. some renvoie false car aucun élément ne satisfait le test."
  },
  {
    "id": 507,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([10, 2, 1].sort().join(\",\"));",
    "options": [
      "1,10,2",
      "1,2,10",
      "10,2,1",
      "2,10,1"
    ],
    "correctIndex": 0,
    "explanation": "Sans fonction de comparaison, sort convertit les éléments en chaînes et les ordonne lexicalement. Dans cet ordre, 10 vient avant 2."
  },
  {
    "id": 508,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([10, 2, 1].sort((a, b) => a - b).join(\",\"));",
    "options": [
      "1,10,2",
      "10,2,1",
      "1,2,10",
      "2,1,10"
    ],
    "correctIndex": 2,
    "explanation": "La fonction de comparaison renvoie une différence numérique, donc le tableau est trié par valeurs numériques croissantes. La jointure produit 1,2,10."
  },
  {
    "id": 509,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log(Array.from(\"abc\", c => c.charCodeAt(0)).join(\"-\"));",
    "options": [
      "a-b-c",
      "97-98-99",
      "0-1-2",
      "97,98,99"
    ],
    "correctIndex": 1,
    "explanation": "Array.from traite la chaîne comme un itérable et applique la fonction de rappel à chaque caractère. Les codes de caractères sont 97, 98 et 99."
  },
  {
    "id": 510,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([1, 2, 3, 4].reduce((a, b) => a + b, 0));",
    "options": [
      "0",
      "9",
      "undefined",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "L'accumulateur initial est 0 et chaque élément y est ajouté. La valeur accumulée finale est 10."
  },
  {
    "id": 511,
    "question": "Qu'est-ce qui est affiché ?\n\nconst counts = [\"a\", \"b\", \"a\"].reduce(\n  (acc, x) => (acc[x] = (acc[x] || 0) + 1, acc),\n  {}\n);\nconsole.log(counts.a, counts.b);",
    "options": [
      "2 1",
      "1 2",
      "2 2",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "L'accumulateur commence comme un objet vide et est modifié à chaque appel. L'opérateur virgule renvoie acc pour que la réduction continue, donnant des comptes de 2 et 1."
  },
  {
    "id": 512,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([\"a\", \"b\", \"c\"].reduceRight((acc, x) => acc + x));",
    "options": [
      "abc",
      "acb",
      "cba",
      "bac"
    ],
    "correctIndex": 2,
    "explanation": "reduceRight parcourt les éléments de droite à gauche. Sans valeur initiale, c commence l'accumulateur et a et b sont ajoutés, ce qui donne cba."
  },
  {
    "id": 513,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([4, 9, 2].reduce(\n  (m, n) => n > m ? n : m,\n  -Infinity\n));",
    "options": [
      "2",
      "9",
      "-Infinity",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "La fonction de rappel conserve le plus grand entre l'accumulateur et l'élément courant. En partant de l'infini négatif, 9 devient le maximum final."
  },
  {
    "id": 514,
    "question": "Qu'est-ce qui est affiché ?\n\nconsole.log([1, 2, 3].reduce((s, n) => s + \":\" + n, \"v\"));",
    "options": [
      "1:2:3",
      "v1:2:3",
      "v:1:2",
      "v:1:2:3"
    ],
    "correctIndex": 3,
    "explanation": "La chaîne v est l'accumulateur initial. Chaque nombre est ajouté avec deux points devant, ce qui produit v:1:2:3."
  },
  {
    "id": 515,
    "question": "Qu'est-ce qui est affiché ?\n\nfunction f(n) {\n  return n <= 1 ? 1 : n * f(n - 1);\n}\nconsole.log(f(5));",
    "options": [
      "120",
      "24",
      "125",
      "15"
    ],
    "correctIndex": 0,
    "explanation": "Cette fonction récursive calcule une factorielle. La chaîne est 5 * 4 * 3 * 2 * 1, soit 120."
  },
  {
    "id": 516,
    "question": "Qu'est-ce qui est affiché ?\n\nfunction fib(n) {\n  return n < 2 ? n : fib(n - 1) + fib(n - 2);\n}\nconsole.log(fib(6));",
    "options": [
      "5",
      "6",
      "8",
      "13"
    ],
    "correctIndex": 2,
    "explanation": "La définition récursive renvoie n pour 0 et 1, puis additionne les deux termes précédents. fib(6) vaut 8."
  },
  {
    "id": 517,
    "question": "Qu'est-ce qui est affiché ?\n\nfunction c(n) {\n  console.log(n);\n  return n === 0 ? \"end\" : c(n - 1);\n}\nconsole.log(c(2));",
    "options": [
      "2\n1\n0",
      "2\n1\n0\nend",
      "0\n1\n2\nend",
      "end"
    ],
    "correctIndex": 1,
    "explanation": "Chaque appel récursif affiche n avant d'appeler la valeur inférieure suivante. Quand n atteint 0, la fonction renvoie end, que le console.log extérieur affiche ensuite."
  },
  {
    "id": 518,
    "question": "Qu'est-ce qui est affiché ?\n\nfunction sum(a, i = 0) {\n  return i === a.length ? 0 : a[i] + sum(a, i + 1);\n}\nconsole.log(sum([1, 2, 3]));",
    "options": [
      "0",
      "3",
      "5",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Le cas de base renvoie 0 après le dernier index. Le déroulement ajoute 3, puis 2, puis 1, pour un total de 6."
  },
  {
    "id": 519,
    "question": "Qu'est-ce qui est affiché ?\n\nfunction rev(s) {\n  return s ? rev(s.slice(1)) + s[0] : \"\";\n}\nconsole.log(rev(\"abc\"));",
    "options": [
      "cba",
      "abc",
      "acb",
      "bca"
    ],
    "correctIndex": 0,
    "explanation": "La fonction retire le premier caractère, inverse le reste, puis ajoute ce premier caractère à la fin. Inverser abc donne cba."
  },
  {
    "id": 520,
    "question": "Qu'est-ce qui est affiché ?\n\nfunction once(fn) {\n  let done = false;\n  return (...args) => done ? undefined : (done = true, fn(...args));\n}\nconst f = once(x => x * 2);\nconsole.log(f(3), f(4));",
    "options": [
      "6 8",
      "6 6",
      "6 undefined",
      "undefined undefined"
    ],
    "correctIndex": 2,
    "explanation": "La fermeture (closure) conserve done entre les appels. Le premier appel exécute fn et renvoie 6, tandis que le second renvoie undefined sans appeler fn."
  },
  {
    "id": 521,
    "question": "Qu'est-ce qui est affiché ?\n\nfunction throttle(fn) {\n  let last = 0;\n  return x => x - last >= 2 ? (last = x, fn(x)) : undefined;\n}\nconst f = throttle(x => x * 10);\nconsole.log(f(1), f(2), f(3));",
    "options": [
      "10 20 30",
      "undefined 20 undefined",
      "10 undefined 20",
      "undefined 20 20"
    ],
    "correctIndex": 1,
    "explanation": "L'appel avec 1 est trop proche de last valant 0, donc il renvoie undefined. L'appel avec 2 passe et met last à 2, ce qui rend l'appel avec 3 trop proche."
  },
  {
    "id": 522,
    "question": "Qu'est-ce qui est affiché ?\n\nfunction debounce(fn) {\n  let timer, last;\n  return {\n    call(x) { last = x; clearTimeout(timer); timer = setTimeout(() => fn(last), 0); },\n    flush() { clearTimeout(timer); fn(last); }\n  };\n}\nlet out = \"\";\nconst d = debounce(x => out += x);\nd.call(\"a\"); d.call(\"b\"); d.flush(); console.log(out);",
    "options": [
      "ab",
      "a",
      "chaîne vide",
      "b"
    ],
    "correctIndex": 3,
    "explanation": "Chaque appel annule le minuteur en attente et stocke la valeur la plus récente. flush annule le minuteur et exécute fn uniquement avec la dernière valeur, b."
  },
  {
    "id": 523,
    "question": "Qu'est-ce qui est affiché ?\n\nfunction memo(fn) {\n  const cache = {};\n  return x => x in cache ? cache[x] : (cache[x] = fn(x));\n}\nconst f = memo(x => x * x);\nconsole.log(f(3), f(3));",
    "options": [
      "9 9",
      "9 undefined",
      "undefined 9",
      "3 3"
    ],
    "correctIndex": 0,
    "explanation": "Le premier appel stocke le résultat pour la clé 3 dans le cache de la fermeture. Le second appel trouve cette clé et renvoie la valeur mise en cache 9 sans recalculer."
  },
  {
    "id": 524,
    "question": "Qu'est-ce qui est affiché ?\n\nconst features = { structuredClone: undefined };\nconsole.log(\"structuredClone\" in features ? \"listed\" : \"missing\");",
    "options": [
      "missing",
      "undefined",
      "listed",
      "throw"
    ],
    "correctIndex": 2,
    "explanation": "L'opérateur in vérifie si une clé de propriété existe sur l'objet. Une propriété définie à undefined existe toujours, donc le résultat est listed."
  },
  {
    "id": 525,
    "question": "Qu'est-ce qui est affiché ?\n\ndocument.querySelector(\"#btn\").addEventListener(\"click\", e => {\n  console.log(e.target.id, e.currentTarget.id);\n});\n// click #btn",
    "options": [
      "btn undefined",
      "btn btn",
      "#btn #btn",
      "undefined btn"
    ],
    "correctIndex": 1,
    "explanation": "Quand le bouton lui-même est cliqué, event.target et event.currentTarget désignent tous deux ce bouton. Son id est btn."
  },
  {
    "id": 526,
    "question": "Qu'est-ce qui est affiché ?\n\ndocument.querySelector(\"#child\").addEventListener(\"click\", () => console.log(\"child\"));\ndocument.querySelector(\"#parent\").addEventListener(\"click\", () => console.log(\"parent\"));\n// click #child",
    "options": [
      "parent",
      "child",
      "parent\nchild",
      "child\nparent"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire de l'enfant s'exécute pendant la phase cible. Le clic remonte ensuite vers le parent, donc parent est affiché en second."
  },
  {
    "id": 527,
    "question": "Qu'est-ce qui est affiché ?\n\nlocalStorage.setItem(\"count\", 2);\nconsole.log(localStorage.getItem(\"count\"), typeof localStorage.getItem(\"count\"));",
    "options": [
      "2 string",
      "2 number",
      "null string",
      "\"2\" object"
    ],
    "correctIndex": 0,
    "explanation": "Web Storage stocke les valeurs sous forme de chaînes. getItem renvoie la chaîne 2, donc typeof vaut string."
  },
  {
    "id": 528,
    "question": "Qu'est-ce qui est affiché ?\n\nconst response = {\n  ok: true,\n  json: () => Promise.resolve({ items: [1, 2] })\n};\nresponse.json().then(data => console.log(data.items.length));",
    "options": [
      "0",
      "undefined",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "response.json résout l'objet contenant le tableau items. Ce tableau a deux éléments, donc sa longueur est 2."
  },
  {
    "id": 529,
    "question": "Qu'est-ce qui est affiché ?\n\n// lib.js\nexport const step = 2;\nexport default 10;\n// main.js\nimport base, { step as delta } from \"./lib.js\";\nconsole.log(base + delta);",
    "options": [
      "10",
      "12",
      "2",
      "102"
    ],
    "correctIndex": 1,
    "explanation": "L'export par défaut est importé sous le nom base, et l'export nommé step est renommé en delta. Additionner 10 et 2 donne 12."
  },
  {
    "id": 530,
    "question": "Qu'est-ce qui est affiché ?\n\nconst a = { n: 1, nested: { ok: true } };\nconst b = structuredClone(a);\nb.nested.ok = false;\nconsole.log(a.nested.ok, b.nested.ok, a === b);",
    "options": [
      "true true false",
      "false false true",
      "true false true",
      "true false false"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone copie l'objet en profondeur, y compris les objets imbriqués. Modifier b.nested.ok n'affecte pas a, et les deux objets racines sont des références différentes."
  }
];
