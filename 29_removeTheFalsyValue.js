// remove falsy value from the array

const num = [1, 2, 3, 4, 56, "", 0, NaN, 1, 2];

const TruthyVal = (num) => {
  let answer = [];

  for (let i = 0; i < num.length; i++) {
    if (num[i]) {
      answer.push(num[i]);
    }
  }

  console.log(answer);
};

TruthyVal(num);

// using methods

const truthyValArr = num.filter(Boolean);

console.log("truthyval arr", truthyValArr);
