const num = [1, 2, 3, 2, 56, 7, 4, 4, 6, 4, 567, 78, 89, 90, 67, 89];

const removeDuplicate = (num) => {
  return { ...new Set(num) };
};

console.log(removeDuplicate(num));

// another method

const uniqueArr = (num) => {
  let uniqueVal = [];

  for (let i = 0; i < num.length; i++) {
    if (!uniqueVal.includes(num[i])) {
      uniqueVal.push(num[i]);
    }
  }

  console.log("unique val ", uniqueVal);
};

uniqueArr(num);

// now using loop

const uniqueValArr = (arr) => {
  const seen = {};

  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (!seen[arr[i]]) {
      seen[arr[i]] = true;
      result.push(arr[i]);
    }
  }

  return result;
};

console.log(uniqueValArr(num));
