// solve.js
// Reads data.json, converts roots to base 10, solves for polynomial coefficients
// Requires math.js: npm install mathjs

const fs = require('fs');
const math = require('mathjs');

// Read and parse JSON
data = JSON.parse(fs.readFileSync('data.json', 'utf8'));

const n = data.keys.n;
const k = data.keys.k;
const m = k - 1;

// Collect first k roots (x, y)
let roots = [];
for (let i = 1; i <= k; i++) {
    const entry = data[i.toString()];
    if (!entry) continue;
    const x = i;
    const y = parseInt(entry.value, parseInt(entry.base));
    roots.push([x, y]);
}

// Build matrix A and vector b for Ax = b
let A = [];
let b = [];
for (let i = 0; i < roots.length; i++) {
    let row = [];
    for (let j = 0; j <= m; j++) {
        row.push(Math.pow(roots[i][0], j));
    }
    A.push(row);
    b.push(roots[i][1]);
}

// Solve for coefficients
const coeffs = math.lusolve(A, b).map(arr => arr[0]);

console.log('Polynomial coefficients (from constant term to degree ' + m + '):');
console.log(coeffs);
console.log('Constant term (c value):', coeffs[0]);
