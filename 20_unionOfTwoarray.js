// In the given code set is used to store a unique values from arr2 then filter checks each element in arr1 to see if it is also exist in the set and keeping only those that matches. The output is an array of common elements from both arr1 and arr2.

const num1 = [1, 2, 3, 4, 5, 6, 6, 7];

const num2 = [2, 3, 5, 6, 2, 5, 8];

// using array method

const interSection = (num1, num2) => {
  const uniqueval = new Set(num2);

  const matched = num1.filter((value) => uniqueval.has(value));

  console.log("matched value", matched);
};

interSection(num1, num2);

// using loop

const interSectionval = (num1, num2) => {
  let matchedNum = [];

  for (let i = 0; i < num1.length; i++) {
    for (let j = 0; j < num2.length; j++) {
      if (num1[i] === num2[j]) {
        matchedNum.push(num1[i]);
        break;
      }
    }
  }
  console.log("matched num", matchedNum);
};

interSectionval(num1, num2);

// using another method

const interSectionNum = (num1, num2) => {
  const matchedVal = num1.filter((val) => num2.includes(val));
  console.log("matched val", matchedVal);
};

interSectionNum(num1, num2);
