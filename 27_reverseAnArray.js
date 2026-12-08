const num = [12, 34, 45, 67, 79, 14, 31, 24];

const reversArray = (num) => {
  let reverse = [];

  for (let i = num.length - 1; i >= 0; i--) {
    reverse.push(num[i]);
  }

  console.log("reverse array", reverse);
};

reversArray(num);
