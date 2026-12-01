// the frequency function counts how many times each number appears in an array.

// it creates an empty object freq, iterates through the array,
// and the either increment the count for existing number or adds new number with a count of 1.
//  finally ,it returns the freq object with the counts.

const num = [1, 1, 2, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 9];

const countFreq = (num) => {
  let count = {};

  for (let n of num) {
    if (count[n]) {
      count[n] = count[n] + 1;
    } else {
      count[n] = 1;
    }
  }

  console.log("count", count);
};

countFreq(num);

// using for loop

const countFrequency = (num) => {
  let count = {};

  for (let i = 0; i < num.length; i++) {
    let val = num[i];

    if (count[val]) {
      count[val] += 1;
    } else {
      count[val] = 1;
    }
  }

  console.log("count using loop", count);
};

countFrequency(num);
