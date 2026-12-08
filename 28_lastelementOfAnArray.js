const num = [1, 12, 14, 31, 24, 34, 45, 67];

const lastElementArray = (num) => {
  return num[num.length - 1];
};

console.log(lastElementArray(num));

const lasteleArr = (num) => {
  let reversArray = [];

  for (let i = num.length - 1; i >= 0; i--) {
    reversArray.push(num[i]);
  }

  let lastElement = reversArray[0];

  console.log("last element ", lastElement);
};

lasteleArr(num);
