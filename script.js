// Create a site that can do the Magic 8 Ball

// Need to be able to input questions for the "Magic 8 Ball" to answer

// Need to have random answers generated once question has been asked

/* let fortune1 = "Yes definitely.";
let fortune2 = "Without a doubt";
let fortune3 = "As I see it Yes";
let fortune4 = "Outlook good";
let fortune5 = "Yes";
let forutne6 = "Don't count on it";
let fortune7 = "My sources say no";
let fortune8 = "Very doubtful";
let fortune9 = "Ask again later";
let fortune10 = "Cannot predict now";
let fortune11 = "It is certain";
let fortune12 = "You may rely on it";
let fortune13 = "Signs point to yes";
let fortune14 = "Definitely";
let fortune15 = "Outlook not so good";
let fortune16 = "Reply hazy try again";
let fortune17 = "Better not tell you now";
let fortune18 = "Concentrate and ask again";

let randomNumber = Math.round(Math.random() * 18 +1);
let selectedFortune = randomNumber;
console.log(randomNumber);

if (randomNumber == 1) {
  selectedFortune = fortune1;
} else if (randomNumber == 2) {
  selectedFortune = fortune2;
} else if (randomNumber == 3) {
  selectedFortune = fortune3;
} else if (randomNumber == 4) {
  selectedFortune = fortune4;
} else if (randomNumber == 5) {
  selectedFortune = fortune5;
} else if (randomNumber == 6) {
  selectedFortune = forutne6;
} else if (randomNumber == 7) {
  selectedFortune = fortune7;
} else if (randomNumber == 8) {
  selectedFortune = fortune8;
} else if (randomNumber == 9) {
  selectedFortune = fortune9;
} else if (randomNumber == 10) {
  selectedFortune = fortune10;
} else if (randomNumber == 11) {
  selectedFortune = fortune11;
} else if (randomNumber == 12) {
  selectedFortune = fortune12;
} else if (randomNumber == 13) {
  selectedFortune = fortune13;
} else if (randomNumber == 14) {
  selectedFortune = fortune14;
} else if (randomNumber == 15) {
  selectedFortune = fortune15;
} else if (randomNumber == 16) {
  selectedFortune = fortune16;
} else if (randomNumber == 17) {
  selectedFortune = fortune17;
} else {
  selectedFortune == fortune18;
}

console.log(selectedFortune); */

let fortunes = [
  "Yes definitely.",
  "Without a doubt",
  "As I see it Yes",
  "Outlook good",
  "Yes",
  "Don't count on it",
  "My sources say no",
  "Very doubtful",
  "Ask again later",
  "Cannot predict now",
  "It is certain",
  "You may rely on it",
  "Signs point to yes",
  "Definitely",
  "Outlook not so good",
  "Reply hazy try again",
  "Better not tell you now",
  "Concentrate and ask again",
];

let randomNumber = Math.round(Math.random() * 18 +1);
let selectedFortune = randomNumber;

//for (let i = 0; i < fortunes.length; i++) {
  selectedFortune = fortunes[randomNumber];
  
//}

console.log(selectedFortune);

/* const library = [
    "Lord of the Rings",
    "Catcher in the Rye",
    "Wuthering Heights",
    "The Divine comedy",
    "To Kill A Mockingbird",
    "Animal Farm",
    "Slatterhouse 5",
    "Pride and Prejudice"
];

let text = "";

for (let i=0; i < library.length; i++) {
    text = text + library[i] + "<br>";
} */
