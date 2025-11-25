let n = 1;
let S = 0;

for (let i = 1; i <= n; i++) {
  S = S + Math.pow(-1, i - 1) * (Math.sin(i) / Math.pow(2, i));
}

console.log(Math.abs(S));
