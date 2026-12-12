// On récupère l'écran UNE SEULE fois : chercher dans le DOM est coûteux, et le faire à chaque clic ralentirait inutilement
const display = document.getElementById("display");
// On récupère aussi la zone de message une seule fois, pour la même raison
const message = document.getElementById("message");

// Affiche un message sous l'écran ; centraliser ce code évite de le répéter dans chaque fonction
function showMessage(text){
  // textContent est plus sûr qu'innerHTML : le texte n'est jamais interprété comme du code HTML
  message.textContent = text;
}

// Ajoute un caractère à la fin de l'écran (chiffre, point ou opérateur)
function insert(input){
  // On efface l'ancien message d'erreur dès que l'utilisateur recommence à saisir
  showMessage("");
  // += ajoute à la suite sans écraser ce qui est déjà saisi
  display.value += input;
}

// Remet l'écran à zéro (bouton C)
function clearDisplay(){
  // Une chaîne vide est plus propre que "0" : l'utilisateur repart d'une saisie vierge
  display.value = "";
  // On efface aussi le message, sinon une ancienne erreur resterait affichée
  showMessage("");
}

// Inverse le signe du nombre affiché (bouton +/-)
function toggleSign(){
  // Si l'écran est vide, il n'y a rien à inverser ; sans ce test "-" de vide afficherait un "0" parasite
  if (display.value === "") return;
  // Le moins unaire convertit le texte en nombre puis change son signe
  display.value = -display.value;
}

// Supprime le dernier caractère (bouton Del)
function Del(){
  // slice(0, -1) garde tout sauf le dernier caractère, ce qui corrige une faute sans tout effacer
  display.value = display.value.slice(0, -1);
}

// Calcule l'expression affichée (bouton =)
function calculate(){
  // On lit l'expression une fois dans une variable pour ne pas relire le DOM plusieurs fois
  const expression = display.value;
  // Rien à calculer : on sort pour éviter que eval("") renvoie undefined
  if (expression === "") return;
  // Liste blanche : seuls chiffres, point, + - * / et parenthèses sont acceptés, ce qui limite le risque d'injection de code via eval()
  if (!/^[0-9+\-*/().\s]+$/.test(expression)){
    // On informe l'utilisateur au lieu d'échouer en silence
    showMessage("Expression non valide.");
    // On renvoie sans appeler eval() car l'entrée n'est pas de confiance
    return;
  }
  // try/catch : une expression incomplète comme "5+*" ferait planter le script sans cette protection
  try{
    // eval() est conservé car l'énoncé le demande ; la validation ci-dessus réduit son danger
    const result = eval(expression);
    // Division par zéro : JS renvoie Infinity (pas d'erreur), ce qui serait un résultat absurde pour l'utilisateur
    if (!isFinite(result)){
      // On lève volontairement une erreur pour passer par le même traitement que les autres erreurs
      throw new Error("Résultat infini");
    }
    // On affiche le résultat dans l'écran pour pouvoir enchaîner un nouveau calcul
    display.value = result;
    // Le calcul a réussi : on s'assure qu'aucun ancien message ne reste
    showMessage("");
  }
  catch(error){
    // Message court dans l'écran (signal immédiat et visible)
    display.value = "Erreur";
    // Message explicatif en dessous : dire quoi faire est plus utile que dire "erreur"
    showMessage("Calcul impossible (ex. division par 0 ou expression incomplète).");
    // On efface après 1,5 s pour que l'utilisateur puisse repartir sans appuyer sur C
    setTimeout(clearDisplay, 1500);
  }
}

// Nouvelle fonction : racine carrée (bouton RC)
function squareRoot(){
  // Si l'écran est vide, il n'y a pas de nombre : on explique plutôt que de calculer sur du vide
  if (display.value === ""){
    showMessage("Saisissez un nombre avant d'appuyer sur RC.");
    return;
  }
  // Number() convertit le texte en nombre ; contrairement à eval(), il ne peut pas exécuter de code
  const value = Number(display.value);
  // NaN signifie que l'écran contient une expression (ex. "3+4") et non un simple nombre
  if (Number.isNaN(value)){
    showMessage("Appuyez d'abord sur = pour obtenir un nombre, puis sur RC.");
    return;
  }
  // Math.sqrt d'un nombre négatif renvoie NaN : on l'intercepte pour donner un message clair (question de réflexion n°1)
  if (value < 0){
    showMessage("La racine carrée d'un nombre négatif n'existe pas dans les réels.");
    return;
  }
  // Math.sqrt est la méthode native, plus fiable et lisible que value ** 0.5
  display.value = Math.sqrt(value);
  // Le calcul a réussi : on supprime tout message précédent
  showMessage("");
}
