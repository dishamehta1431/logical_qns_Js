// sort array in ascending order

const num = [1, 2, 4, 567, 78, 56, 7];

const arraySortAscending = (num) => {
  const sortedArray = num.sort((a, b) => a - b);

  console.log("sorttedArray", sortedArray);
};

arraySortAscending(num);

// noq using method loop

function sortArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      console.log(`comparing array[${i}]=${arr[i]}and ${arr[j]}=${arr[j]}`);
      if (arr[i] > arr[j]) {
        console.log(`Swapping ${arr[i]} and ${arr[j]}`);
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        console.log(`Array now: ${arr}`);
      }
    }
  }
  return arr;
}

console.log("final sorted array",sortArray([5,6,7,8,3,56,78]))
