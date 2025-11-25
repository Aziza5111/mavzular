let n = 2;
let S = 0;

function fact(n) {
  let res = 1;
  for (let i = 1; i <= n; i++) {
    res *= i;
  }
  return res;
}

for (let i = 1; i <= n; i++) {
  S = S + Math.pow(-1, i - 1) * (1 / fact(2 * i - 1));
}
console.log(S);
