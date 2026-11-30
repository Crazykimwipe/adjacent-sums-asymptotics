# The excess of adjacent-sum partitions

Choose a weakly increasing list of positive integers, replace each consecutive pair by its sum, and add up the entries of this new list. Let $a(n)$ count the **different output lists** of total $n$. For example, $(1,3,3,5)$ and $(2,2,4,4)$ both give $(4,6,8)$ and contribute just once to $a(18)$. Let $Q(n)$ count partitions of $n$ into distinct parts.

We obtain the rate and direction of convergence

$$
\frac{a(n)}{Q(n)}=1+\frac{\pi}{2\sqrt{3n}}+\frac{5\pi^2/24-3/4}{n}+O(n^{-3/2}).
$$

In particular $a(n)>Q(n)$ for every sufficiently large $n$. The proof also gives an approximation to any fixed power of $1/\sqrt n$ using finitely many values of $Q$. [Proof](proof.md)

Gus Wiseman introduced the sequence in 2025. Vladeta Jovovic recorded its exact generating function on November 19, 2026. Vaclav Kotesovec proposed $a(n)\sim Q(n)$ on November 20. On November 29, 2026, `alireza-karimi` published a Lean proof of this leading equivalence. This note gives the higher-order expansion and a bound on the number of excess preimages. These refinements have a written proof and computational checks. The linked Lean proof covers the earlier equivalence. [OEIS entry](https://oeis.org/A390446) · [OEIS revision](https://github.com/oeis/oeisdata/blob/68da2221a4b58e5334cd46892c412e33ec12effa/seq/A390/A390446.seq) · [Earlier Lean proof](https://github.com/lefttosolve2/open-math-agents/pull/61589)

## 日本語で読む

正の整数を小さい順に並べ、隣り合う２項を足します。例えば $(1,3,3,5)$ からも $(2,2,4,4)$ からも $(4,6,8)$ が得られます。こうしてできる和の列のうち、総和が $n$ になるものを、重複を除いて数えた値が $a(n)$ です。

相異なる正整数の和として $n$ を表す方法の数を $Q(n)$ とします。先行研究で $a(n)/Q(n)$ が１に近づくことが証明されました。今回の式は、その差の先頭２項を与えます。第１項が正なので、十分大きなすべての $n$ で $a(n)>Q(n)$ が成り立ちます。一般式から、さらに高次の項も順に求められます。[証明](proof.md)

## Reproduce the checks

Run from this directory with Node.js 18 or later. No install, internet connection, or GPU is needed.

```sh
node verify.mjs
```

The script enumerates source lists directly up to total 34, detects collisions by comparing the full output lists, and checks the generating function against those results. Then it computes exact integer counts up to 5000, checks their SHA-256 digest against Jovovic's published table, and prints the scaled errors. The last two columns approach $\pi/(2\sqrt3)\approx0.906900$ and $5\pi^2/24-3/4\approx1.306168$, respectively. The bounds in the proof establish the limits. [OEIS table for $1\le n\le5000$](https://oeis.org/A390446/b390446.txt)

Crazykimwipe directed and published this project. OpenAI Codex derived the refinement, drafted the proof and implemented the checks.
