// / capitalize the first letter of each word

const str = "hi good evening";

const capitalize = (str) => {
  const word = str.split("");

  for (let i = 0; i < word.length; i++) {
    word[i] = word[i].charAt(0).toUpperCase() + word[i].slice(1);
  }

  console.log("capital first word", word.join());
};

capitalize(str);
