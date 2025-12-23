const fib = (n) => {
  if (n === 0) return 0;
  if (n === 1) return 1;
  let prev = 0;
  let current = 1;
  let next;

  for (let i = 2; i <= n; i++) {
    next = prev + current;
    prev = current;
    current = next;
  }

  return current;
};

console.log(fib(3));
console.log(fib(5));
console.log(fib(10));
console.log(fib(0));
console.log(fib(1));
console.log(fib(7));
