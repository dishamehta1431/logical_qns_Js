// what is fibonacci sequence?

// the fibonacii sequence is a seriese of number where:

// every next term is the sum  of the previousterms

// example for n=7;

// copy
// edit
//  0,1,1,2,3,4

const printfibonacci = (num) => {
  let num1 = 0;
  let num2 = 1;

  let nextTerm;

  for (let i = 0; i < num; i++) {
    console.log("current num", num);
  }

  nextTerm = num1 + num2;

  num1 = num2;
  num2 = nextTerm;
};
printfibonacci(3);
