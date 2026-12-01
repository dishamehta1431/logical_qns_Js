const countChar = (str, char) => {
  const arrOfstr = str.split(char);

  console.log("arrofstr", arrOfstr);

  const repeatChar = arrOfstr.length - 1;

  console.log("repeatChar", repeatChar);

  console.log(repeatChar);
};

countChar("nayan", "a");

