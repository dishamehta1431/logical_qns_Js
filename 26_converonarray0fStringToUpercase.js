const arrOfstr = ["a", "b", "c", "d"];

// using method

const upperCaseStr = (arrOfstr) => {
  const str = arrOfstr.join("");

  console.log(str);

  const capitalize = str.toUpperCase();

  console.log(capitalize);

  const strOfarr = capitalize.split("");

  console.log("capitalize array of string", strOfarr);
};

upperCaseStr(arrOfstr);

// / using for loop

const upperCase = (arrOfstr) => {
  const capital = [];

  for (let i = 0; i < arrOfstr.length; i++) {
    capital.push(arrOfstr[i].toUpperCase());
  }

  console.log("capital", capital);
};

upperCase(arrOfstr)
