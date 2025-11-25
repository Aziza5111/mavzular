let n = 2;
let S = 0;
let x = 1;

for (let i = 1; i <= n; i++) {
  S = S + Math.pow(-1, i - 1) * (1 / i) * Math.sin(i * x);
}
console.log(S);
