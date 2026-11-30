# Proof of the asymptotic expansion

Let $A(x)=\sum_{n\ge1}a(n)x^n$, and put $Q(x)=\prod_{j\ge1}(1+x^j)=\prod_{j\ge1}(1-x^{2j-1})^{-1}$. Write $Q(n)=[x^n]Q(x)$, with negative-index coefficients zero. We use indeterminates for the counting identities and positive real arguments only for the exponential bound.

## Count preimages and bound collisions

An input of length $k+1$, $k\ge1$, is specified by its first term $s\ge1$ and gaps $d_i=b_i-b_{i-1}\ge0$, $1\le i\le k$. Its output weight is

$$ n=2ks+\sum_{i=1}^k(2k-2i+1)d_i. $$

Let $D_k=\prod_{j=1}^k(1-x^{2j-1})^{-1}$, $D_0=1$. All preimages have generating function $B(x)=\sum_{s,k\ge1}x^{2ks}D_k$. Within a given output, specifying $s$ determines the preimage by $b_i=y_i-b_{i-1}$. Lowering $s$ by one alternately subtracts and adds one to the input entries, starting by subtracting one. This preserves the weak ordering and positivity precisely when $s\ge2$ and every even-indexed gap $d_i$ is at least two. If a smaller starting term works at all, these requirements hold, so lowering by one already works. Thus each output has exactly one preimage which cannot be lowered.

The generating function for the preimages which can be lowered, for fixed $k$, is the unrestricted one times $x^{k(k+1)}$. Indeed the extra minimum weight is $2k+2\sum_{2\mid i,\,1\le i\le k}(2k-2i+1)=k(k+1)$ (sum the arithmetic progression separately for either parity of $k$). This recovers Jovovic's generating function

$$ A(x)=\sum_{k\ge1}\frac{x^{2k}(1-x^{k(k+1)})D_k}{1-x^{2k}}. $$

Let $E(n)=[x^n](B-A)$. A preimage counted here has $k\le\sqrt n$. For each $k$ and $s$ its gaps give an odd partition of a *fixed* weight at most $n$, with parts at most $2\sqrt n$. Appending ones up to total $n$ injects this set into the odd partitions of $n$ with that bound on their parts (the number of appended ones is fixed once $k,s,n$ are fixed). There are at most $n^2$ pairs $k,s$.

Take $t=\pi/\sqrt{12n}$ and $L=2\sqrt n$. Positivity and the product for odd partitions give

$$ E(n)\le n^2 e^{nt}Q(e^{-t})\prod_{j>L,\ j\text{ odd}}(1-e^{-tj}). $$

By integral comparison, $\log Q(e^{-t})\le t^{-1}\int_0^\infty\log(1+e^{-u})\,du=\pi^2/(12t)$ (integrate the alternating power series). The logarithm of the tail product is at most $-\sum_{j>L,\ j\text{ odd}}e^{-tj}\le-e^{-t(L+2)}/(1-e^{-2t})$. The last quantity is at most $-c\sqrt n$ for an absolute $c>0$ and all large $n$. Using $Q(n)\sim e^{\pi\sqrt{n/3}}/(4\,3^{1/4}n^{3/4})$, and absorbing the polynomial factor into the exponential, gives for some $c'>0$

$$ 0\le E(n)\le Q(n)e^{-c'\sqrt n}\qquad(n\text{ sufficiently large}). $$

## A finite approximation at every order

Put $H_s(x)=\sum_{k\ge1}x^{s(2k-1)}D_k$ and write $h_s(m)=[x^m]H_s(x)$. This counts odd partitions of $m$ whose largest part occurs at least $s$ times. For largest part $2k-1$, remove $s$ copies and use $D_k$ to count what remains. In particular $H_1=Q-1$, and $B=\sum_{s\ge1}x^s H_s$. Since $D_k-D_{k-1}=x^{2k-1}D_k$, a shift of index yields

$$ H_{s+1}=(1-x^{2s})H_s-x^s\qquad(s\ge1). $$

Iterating, $H_s=Q\prod_{j=1}^{s-1}(1-x^{2j})+P_s(x)$ for a polynomial $P_s$. For each fixed $s$ and integer $d$ we have

$$ h_s(n-d)=O\!\left(Q(n)n^{-(s-1)/2}\right).\tag{1} $$

Here are the details underlying the order estimate. The standard full expansion of the distinct-partition function has the form $Q(n)=C e^{\kappa\sqrt n}n^{-3/4}(1+\sum_{j=1}^M c_j n^{-j/2}+O(n^{-(M+1)/2}))$ for every fixed $M$, with $\kappa=\pi/\sqrt3$. One source is Mukherjee, Zhang and Zhong's expansion with shift zero. Substituting $n-d$ and expanding with $u=n^{-1/2}$ gives $Q(n-d)/Q(n)$ to order $u^M$ with coefficients at $u^r$ polynomial in $d$ of degree at most $r$. Indeed the exponential becomes $\exp(\kappa((1-du^2)^{1/2}-1)/u)$, whose exponent has terms $d^j u^{2j-1}$, and all remaining binomial factors have terms $d^j u^{2j}$ multiplied by nonnegative powers of $u$. The $s-1$ differences with steps $2,4,\ldots,2s-2$ annihilate all polynomials of degree below $s-1$. This proves (1). [Mukherjee, Zhang and Zhong, *Asymptotics and inequalities for the distinct partition function*](https://arxiv.org/abs/2512.21205)

For fixed $J\ge1$ separate the $s=J+1$ term of the tail of $B$. By inclusion of sets of odd partitions,

$$ 0\le\sum_{s\ge J+1}h_s(n-s)
\le h_{J+1}(n-J-1)+\sum_{m=0}^n h_{J+2}(m). $$

Summing the recurrence for $H_{J+2}$ shows that the last sum is at most $\sum_{r=0}^{2(J+1)-1}h_{J+1}(n-r)$. Thus (1) bounds the whole tail by $O(Q(n)n^{-J/2})$. Together with the collision bound and the polynomial remainders, this gives, for every fixed $J\ge1$,

$$ a(n)=[x^n]Q(x)\sum_{s=1}^J x^s\prod_{j=1}^{s-1}(1-x^{2j})
+O\!\left(Q(n)n^{-J/2}\right).\tag{2} $$

## The first two corrections

For $J=3$ the multiplier is $x+x^2-x^4+x^3-x^5-x^7+x^9$. Its coefficients $w_d$ have moments $\sum w_d=1$, $\sum dw_d=-1$, and $\sum d^2w_d=5$. Writing $\beta=\pi/(2\sqrt3)$, the preceding shift expansion to order two is

$$ \frac{Q(n-d)}{Q(n)}=1-\beta d\,n^{-1/2}+
\left(\tfrac34d+\tfrac12\beta^2d^2\right)n^{-1}+O(n^{-3/2}). $$

Substitution into (2) proves $a(n)/Q(n)=1+\beta n^{-1/2}+(5\pi^2/24-3/4)n^{-1}+O(n^{-3/2})$. In particular the excess is eventually positive. Increasing $J$ in (2) gives every subsequent coefficient by finite arithmetic with the standard distinct-partition expansion.
