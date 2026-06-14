// ================================================================
//  PRISE DE DÉCISION ET RÉCURSIVITÉ
// ================================================================


function section(title) {
  console.log(`\n${"=".repeat(55)}`);
  console.log(`  ${title}`);
  console.log("=".repeat(55));
}

function test(label, result) {
  console.log(`  ${label.padEnd(40)} =>  ${result}`);
}


// ================================================================
//  PARTIE 1 — PRISE DE DÉCISION (if-else / switch)
// ================================================================


// ---------------------------------------------------------------
//  1A. VÉRIFICATEUR D'ANNÉE BISSEXTILE
//  Règle :
//    - divisible par 4         => bissextile
//    - SAUF si divisible par 100  => pas bissextile
//    - SAUF si divisible par 400  => bissextile quand même
// ---------------------------------------------------------------

function isLeapYear(year) {
  if (year % 400 === 0) return `${year} est une annee bissextile (divisible par 400)`;
  if (year % 100 === 0) return `${year} n'est pas une annee bissextile (divisible par 100)`;
  if (year % 4   === 0) return `${year} est une annee bissextile (divisible par 4)`;
  return `${year} n'est pas une annee bissextile`;
}

section("1A — VÉRIFICATEUR D'ANNÉE BISSEXTILE");
console.log();
test("Annee 2000", isLeapYear(2000));
test("Annee 1900", isLeapYear(1900));
test("Annee 2024", isLeapYear(2024));
test("Annee 2023", isLeapYear(2023));
test("Annee 1600", isLeapYear(1600));


// ---------------------------------------------------------------
//  1B. TARIFICATION DES BILLETS DE CINÉMA
//  Enfants (<=12) : 10$  |  Ados (13-17) : 15$  |  Adultes (18+) : 20$
// ---------------------------------------------------------------

function ticketPrice(age) {
  if (age < 0)   return "Age invalide.";
  if (age <= 12) return `Age ${age} ans  =>  Tarif enfant : 10$`;
  if (age <= 17) return `Age ${age} ans  =>  Tarif adolescent : 15$`;
  return             `Age ${age} ans  =>  Tarif adulte : 20$`;
}

section("1B — TARIFICATION DES BILLETS DE CINÉMA");
console.log();
test("Age 5 ans",  ticketPrice(5));
test("Age 12 ans", ticketPrice(12));
test("Age 13 ans", ticketPrice(13));
test("Age 17 ans", ticketPrice(17));
test("Age 18 ans", ticketPrice(18));
test("Age 65 ans", ticketPrice(65));
test("Age -1 ans", ticketPrice(-1));


// ---------------------------------------------------------------
//  1C. CONSEILLER VESTIMENTAIRE MÉTÉO
//  Température + pluie => conseil vestimentaire
// ---------------------------------------------------------------

function clothingAdvice(temp, isRaining) {
  let advice;

  if (temp <= 0) {
    advice = "Manteau d'hiver, bonnet et gants.";
  } else if (temp <= 10) {
    advice = "Veste chaude et pull.";
  } else if (temp <= 18) {
    advice = "Veste legere ou cardigan.";
  } else if (temp <= 25) {
    advice = "T-shirt et pantalon leger.";
  } else {
    advice = "Short et t-shirt, il fait chaud !";
  }

  if (isRaining) advice += " N'oublie pas ton parapluie !";

  return `${temp}°C, pluie: ${isRaining ? "oui" : "non"}  =>  ${advice}`;
}

section("1C — CONSEILLER VESTIMENTAIRE MÉTÉO");
console.log();
test("Tres froid sans pluie",  clothingAdvice(-5,  false));
test("Froid avec pluie",       clothingAdvice(8,   true));
test("Frais sans pluie",       clothingAdvice(15,  false));
test("Doux avec pluie",        clothingAdvice(22,  true));
test("Chaud sans pluie",       clothingAdvice(30,  false));


// ================================================================
//  PARTIE 2 — RÉCURSIVITÉ
// ================================================================


// ---------------------------------------------------------------
//  2A. SUITE DE FIBONACCI
//  fib(0) = 0, fib(1) = 1, fib(n) = fib(n-1) + fib(n-2)
//
//  Complexité : O(2^n) naïf  =>  optimisé avec mémoïsation O(n)
// ---------------------------------------------------------------

function fibonacci(n, memo = {}) {
  if (n < 0)  return "Erreur : n doit etre positif.";
  if (n === 0) return 0;
  if (n === 1) return 1;
  if (memo[n] !== undefined) return memo[n];

  memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
  return memo[n];
}

section("2A — SUITE DE FIBONACCI (avec mémoïsation)");
console.log();
test("fib(0)",  fibonacci(0));
test("fib(1)",  fibonacci(1));
test("fib(5)",  fibonacci(5));
test("fib(10)", fibonacci(10));
test("fib(20)", fibonacci(20));
test("fib(50)", fibonacci(50));

console.log("\n  Sequence fib(0) a fib(10) :");
const seq = Array.from({ length: 11 }, (_, i) => fibonacci(i));
console.log("  " + seq.join(", "));


// ---------------------------------------------------------------
//  2B. VÉRIFICATEUR DE PALINDROMES
//  Ignore espaces, ponctuation et majuscules
//  Comparaison : premier caractère == dernier caractère, récursion
// ---------------------------------------------------------------

function isPalindrome(str) {
  // Nettoyage : minuscules, uniquement les lettres et chiffres
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return _checkPalindrome(clean, 0, clean.length - 1);
}

function _checkPalindrome(str, left, right) {
  if (left >= right) return true;                        // cas de base
  if (str[left] !== str[right]) return false;            // mismatch
  return _checkPalindrome(str, left + 1, right - 1);    // récursion
}

section("2B — VÉRIFICATEUR DE PALINDROMES");
console.log();
test('"radar"',            isPalindrome("radar")            ? "Palindrome" : "Pas un palindrome");
test('"hello"',            isPalindrome("hello")            ? "Palindrome" : "Pas un palindrome");
test('"A man a plan a canal Panama"', isPalindrome("A man a plan a canal Panama") ? "Palindrome" : "Pas un palindrome");
test('"Was it a car or a cat I saw"', isPalindrome("Was it a car or a cat I saw") ? "Palindrome" : "Pas un palindrome");
test('"Kayak"',            isPalindrome("Kayak")            ? "Palindrome" : "Pas un palindrome");
test('"Javascript"',       isPalindrome("Javascript")       ? "Palindrome" : "Pas un palindrome");
test('"1221"',             isPalindrome("1221")             ? "Palindrome" : "Pas un palindrome");


// ---------------------------------------------------------------
//  2C. FONCTION PUISSANCE
//  power(base, exp) = base * power(base, exp - 1)
//  Gère les exposants négatifs et zéro
//  Optimisé : exponentiation rapide O(log n)
// ---------------------------------------------------------------

function power(base, exp) {
  if (exp === 0)  return 1;                          // tout^0 = 1
  if (exp < 0)    return 1 / power(base, -exp);      // exposant négatif
  if (exp % 2 === 0) {
    const half = power(base, exp / 2);               // exponentiation rapide
    return half * half;
  }
  return base * power(base, exp - 1);
}

section("2C — FONCTION PUISSANCE (exponentiation rapide)");
console.log();
test("power(2, 0)",   power(2,  0));
test("power(2, 1)",   power(2,  1));
test("power(2, 8)",   power(2,  8));
test("power(3, 4)",   power(3,  4));
test("power(5, 3)",   power(5,  3));
test("power(2, -3)",  power(2, -3));
test("power(10, 6)",  power(10, 6));

console.log();
