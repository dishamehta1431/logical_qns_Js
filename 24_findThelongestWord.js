const word = "hi there how are you?";

const findThelongestWord = (word) => {
  const str = word.toLowerCase();

  const Arrofstr = str.split("");

  let longestWord = "";

  for (let word of Arrofstr) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  console.log("Longest word is: ", longestWord);
};

findThelongestWord(word);
