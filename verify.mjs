// Node.js 18+, no dependencies. BigInt is used for all counts.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

const bound = 5000;
const small = 34;
const zeros = n => Array(n + 1).fill(0n);

function enumerateInputs(limit) {
  const outputs = Array.from({ length: limit + 1 }, () => new Set());
  const preimages = zeros(limit);
  function extend(previous, total, sums) {
    for (let next = previous; total + previous + next <= limit; ++next) {
      const value = previous + next;
      const weight = total + value;
      sums.push(value);
      outputs[weight].add(sums.join(","));
      ++preimages[weight];
      extend(next, weight, sums);
      sums.pop();
    }
  }
  for (let start = 1; 2 * start <= limit; ++start) extend(start, 0, []);
  return { distinct: outputs.map(set => BigInt(set.size)), preimages };
}

function generatingFunctions(limit) {
  const images = zeros(limit);
  const all = zeros(limit);
  const odd = zeros(limit);
  odd[0] = 1n;
  for (let k = 1; 2 * k - 1 <= limit; ++k) {
    const part = 2 * k - 1;
    for (let n = part; n <= limit; ++n) odd[n] += odd[n - part];
    const step = 2 * k;
    const duplicatesShift = k * (k + 1);
    const row = zeros(limit);
    for (let n = step; n <= limit; ++n) {
      row[n] = odd[n - step] + row[n - step];
      all[n] += row[n];
      images[n] += row[n] - (n >= duplicatesShift ? row[n - duplicatesShift] : 0n);
    }
  }
  return { images, all, odd };
}

const brute = enumerateInputs(small);
const { images, all, odd } = generatingFunctions(bound);
assert.deepEqual(images.slice(0, small + 1), brute.distinct);
assert.deepEqual(all.slice(0, small + 1), brute.preimages);
// Jovovic's OEIS b-file, normalized to "index value" and one LF per row.
const digest = createHash("sha256");
for (let n = 1; n <= bound; ++n) digest.update(`${n} ${images[n]}\n`);
assert.equal(digest.digest("hex"), "c96369b6940b38395928706cd26808890b59c04110ea25779a91eb4b94b79c90");
// Independent distinct-partition product, taking each part at most once.
const distinct = zeros(bound);
distinct[0] = 1n;
for (let part = 1; part <= bound; ++part) {
  for (let n = bound; n >= part; --n) distinct[n] += distinct[n - part];
}
assert.deepEqual(odd, distinct);

// H_s counts odd partitions with largest part occurring at least s times.
// Check the sum of all preimages by this independent recurrence as well.
let h = odd.slice();
h[0] = 0n;
const byMultiplicity = zeros(bound);
for (let s = 1; 2 * s <= bound; ++s) {
  // Minimum index in H_s is s (s copies of 1).
  for (let m = s; m + s <= bound; ++m) byMultiplicity[m + s] += h[m];
  for (let m = bound; m >= 2 * s; --m) h[m] -= h[m - 2 * s];
  --h[s];
}
assert.deepEqual(byMultiplicity, all);
for (let n = 2; n <= bound; ++n) {
  assert.ok(images[n] >= odd[n - 1] && images[n] <= all[n]);
}

const beta = Math.PI / (2 * Math.sqrt(3));
const second = 5 * Math.PI ** 2 / 24 - 0.75;
console.log(`PASS  direct enumeration through ${small}, product/recurrence checks and OEIS table through ${bound}.`);
console.log("n     a(n)/Q(n)    sqrt(n)*(ratio-1)   n*(ratio-1-beta/sqrt(n))");
for (const n of [100, 500, 1000, 2500, 5000]) {
  const ratio = Number(images[n]) / Number(odd[n]);
  const firstError = Math.sqrt(n) * (ratio - 1);
  const secondError = n * (ratio - 1 - beta / Math.sqrt(n));
  console.log(`${String(n).padEnd(5)} ${ratio.toFixed(8)}   ${firstError.toFixed(8)}          ${secondError.toFixed(8)}`);
}
console.log(`Limits:                 ${beta.toFixed(8)}          ${second.toFixed(8)}`);
