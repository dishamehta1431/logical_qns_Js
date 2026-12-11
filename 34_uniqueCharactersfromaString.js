const str = "hi there how ae you??";

const getUniquechar = (str) => {
  const uniqueChar = [];

  for (let i = 0; i < str.length; i++) {
    if (!uniqueChar.includes(str[i])) {
      uniqueChar.push(str[i]);
    }
  }
  return uniqueChar.join(" ");
};

console.log(getUniquechar(str));
