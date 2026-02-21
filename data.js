const inequalitiesData = [
    {
        category: "Concentration Inequalities",
        id: "concentration",
        items: [
            {
                name: "Markov's Inequality",
                id: "markov",
                statement: "If $X$ is a nonnegative random variable and $a > 0$, then\n\n$$\\mathbb{P}(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}$$",
                proof: "Since $X \\ge 0$, we have $X \\ge a \\cdot I(X \\ge a)$, where $I$ is the indicator function. Taking the expectation of both sides yields:\n\n$$\\mathbb{E}[X] \\ge \\mathbb{E}[a \\cdot I(X \\ge a)] = a \\cdot \\mathbb{P}(X \\ge a)$$\n\nDividing by $a > 0$ gives the result."
            },
            {
                name: "Chebyshev's Inequality",
                id: "chebyshev",
                statement: "If $X$ is a random variable with finite expected value $\\mu$ and finite non-zero variance $\\sigma^2$, then for any real number $k > 0$,\n\n$$\\mathbb{P}(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}$$",
                proof: "Apply Markov's inequality to the nonnegative random variable $Y = (X - \\mu)^2$ with $a = (k\\sigma)^2$:\n\n$$\\mathbb{P}((X - \\mu)^2 \\ge (k\\sigma)^2) \\le \\frac{\\mathbb{E}[(X - \\mu)^2]}{(k\\sigma)^2} = \\frac{\\sigma^2}{k^2\\sigma^2} = \\frac{1}{k^2}$$\n\nSince $(X - \\mu)^2 \\ge (k\\sigma)^2$ if and only if $|X - \\mu| \\ge k\\sigma$, the result follows."
            },
            {
                name: "Chernoff Bound",
                id: "chernoff",
                statement: "For any generic random variable $X$ and $t > 0$, the upper tail probability is bounded by:\n\n$$\\mathbb{P}(X \\ge a) \\le \\min_{t > 0} e^{-ta} \\mathbb{E}[e^{tX}]$$",
                proof: "For any $t > 0$, observe that the event $\\{X \\ge a\\}$ is identical to the event $\\{e^{tX} \\ge e^{ta}\\}$. Apply Markov's inequality to the nonnegative random variable $e^{tX}$ with threshold $e^{ta}$:\n\n$$\\mathbb{P}(X \\ge a) = \\mathbb{P}(e^{tX} \\ge e^{ta}) \\le \\frac{\\mathbb{E}[e^{tX}]}{e^{ta}} = e^{-ta}\\mathbb{E}[e^{tX}]$$\n\nSince this holds for any $t > 0$, we can take the infimum over $t > 0$ to get the tightest bound."
            },
            {
                name: "Hoeffding's Inequality",
                id: "hoeffding",
                statement: "Let $X_1, \\dots, X_n$ be independent random variables bounded by the intervals $[a_i, b_i]$. Let $S_n = \\sum_{i=1}^n X_i$. Then for any $t > 0$,\n\n$$\\mathbb{P}(S_n - \\mathbb{E}[S_n] \\ge t) \\le \\exp\\left(-\\frac{2t^2}{\\sum_{i=1}^n (b_i - a_i)^2}\\right)$$",
                proof: "By applying the Chernoff bounding technique to $S_n$ and using Hoeffding's Lemma, which states that for a random variable $X$ with mean zero bounded in $[a, b]$, $\\mathbb{E}[e^{\\lambda X}] \\le \\exp(\\frac{\\lambda^2 (b-a)^2}{8})$. \n\nWe have $\\mathbb{P}(S_n - \\mathbb{E}[S_n] \\ge t) \\le e^{-\\lambda t} \\mathbb{E}[e^{\\lambda(S_n - \\mathbb{E}[S_n])}]$. By independence, the expectation of the product is the product of expectations. Applying Hoeffding's Lemma to each term bounded by $[a_i, b_i]$ gives:\n\n$$\\prod_{i=1}^n \\mathbb{E}[e^{\\lambda (X_i - \\mathbb{E}[X_i])}] \\le \\exp\\left( \\lambda^2 \\sum_{i=1}^n \\frac{(b_i - a_i)^2}{8} \\right)$$\n\nPlugging this back in and optimizing over $\\lambda > 0$, we choose $\\lambda = \\frac{4t}{\\sum (b_i - a_i)^2}$, which yields the bound."
            }
        ]
    },
    {
        category: "Norms",
        id: "norms",
        items: [
            {
                name: "Triangle Inequality",
                id: "triangle",
                statement: "For any vector space $V$ with a norm $\\|\\cdot\\|$, and any vectors $x, y \\in V$,\n\n$$\\|x + y\\| \\le \\|x\\| + \\|y\\|$$",
                proof: "This is a fundamental axiom for any proper norm. For the Euclidean norm in $\\mathbb{R}^n$, we can square both sides:\n\n$$\\|x + y\\|^2 = \\langle x+y, x+y \\rangle = \\|x\\|^2 + 2\\langle x, y \\rangle + \\|y\\|^2$$\n\nBy Cauchy-Schwarz, $2\\langle x, y \\rangle \\le 2\\|x\\|\\|y\\|$. Thus,\n\n$$\\|x + y\\|^2 \\le \\|x\\|^2 + 2\\|x\\|\\|y\\| + \\|y\\|^2 = (\\|x\\| + \\|y\\|)^2$$\n\nTaking the square root proves the inequality."
            },
            {
                name: "Cauchy-Schwarz Inequality",
                id: "cauchy-schwarz",
                statement: "For all vectors $u$ and $v$ of an inner product space, it is true that\n\n$$|\\langle u, v\\rangle|^2 \\le \\langle u, u\\rangle \\cdot \\langle v, v\\rangle$$\n\nOr equivalently:\n\n$$|\\langle u, v\\rangle| \\le \\|u\\| \\|v\\|$$",
                proof: "If $v = 0$, it is trivial. Assume $v \\neq 0$. Let $\\lambda = \\frac{\\langle u, v\\rangle}{\\|v\\|^2}$. Consider the orthogonal projection of $u$ onto $v$, and the residual vector $w = u - \\lambda v$.\n\nSince $w$ is a vector, its norm squared is non-negative: $\\|w\\|^2 = \\langle u - \\lambda v, u - \\lambda v \\rangle \\ge 0$.\n\nExpanding the inner product:\n$$\\|u\\|^2 - \\lambda\\langle v, u\\rangle - \\bar{\\lambda}\\langle u, v\\rangle + |\\lambda|^2\\|v\\|^2 \\ge 0$$\n\nSubstitute $\\lambda = \\frac{\\langle u, v\\rangle}{\\|v\\|^2}$:\n$$\\|u\\|^2 - \\frac{|\\langle u, v\\rangle|^2}{\\|v\\|^2} - \\frac{|\\langle u, v\\rangle|^2}{\\|v\\|^2} + \\frac{|\\langle u, v\\rangle|^2}{\\|v\\|^2} = \\|u\\|^2 - \\frac{|\\langle u, v\\rangle|^2}{\\|v\\|^2} \\ge 0$$\n\nRearranging gives $|\\langle u, v\\rangle|^2 \\le \\|u\\|^2\\|v\\|^2$."
            },
            {
                name: "Hölder's Inequality",
                id: "holder",
                statement: "Let $S$ be a measurable space with measure $\\mu$. Then for all measurable real- or complex-valued functions $f$ and $g$ on $S$,\n\n$$\\|fg\\|_1 \\le \\|f\\|_p \\|g\\|_q$$\n\nwhere $1 \\le p, q \\le \\infty$ with $1/p + 1/q = 1$.",
                proof: "Assume $\\|f\\|_p > 0$ and $\\|g\\|_q > 0$. Let $u = \\frac{|f|^p}{\\|f\\|_p^p}$ and $v = \\frac{|g|^q}{\\|g\\|_q^q}$. By Young's inequality for products, $ab \\le \\frac{a^p}{p} + \\frac{b^q}{q}$ for $a,b \\ge 0$.\n\nLetting $a = \\frac{|f(x)|}{\\|f\\|_p}$ and $b = \\frac{|g(x)|}{\\|g\\|_q}$, we have:\n\n$$\\frac{|f(x)g(x)|}{\\|f\\|_p\\|g\\|_q} \\le \\frac{1}{p}\\frac{|f(x)|^p}{\\|f\\|_p^p} + \\frac{1}{q}\\frac{|g(x)|^q}{\\|g\\|_q^q}$$\n\nIntegrating both sides over $S$ w.r.t measure $\\mu$:\n\n$$\\int_S \\frac{|f(x)g(x)|}{\\|f\\|_p\\|g\\|_q} d\\mu \\le \\frac{1}{p} \\frac{\\int_S |f(x)|^p d\\mu}{\\|f\\|_p^p} + \\frac{1}{q} \\frac{\\int_S |g(x)|^q d\\mu}{\\|g\\|_q^q}$$\n\nSince $\\int_S |f(x)|^p d\\mu = \\|f\\|_p^p$, the right hand side becomes $\\frac{1}{p}(1) + \\frac{1}{q}(1) = 1$.\n\nThus, $\\frac{\\|fg\\|_1}{\\|f\\|_p\\|g\\|_q} \\le 1$, yielding $\\|fg\\|_1 \\le \\|f\\|_p\\|g\\|_q$."
            }
        ]
    },
    {
        category: "Matrices",
        id: "matrices",
        items: [
            {
                name: "Weyl's Inequality",
                id: "weyl",
                statement: "Let $A$ and $B$ be $n \\times n$ Hermitian matrices. Let $C = A + B$. If we sort the eigenvalues of $A, B$, and $C$ in ascending order (e.g., $\\lambda_1(A) \\le \\dots \\le \\lambda_n(A)$), then for any $i, j \\ge 1$ with $i + j - 1 \\le n$,\n\n$$\\lambda_{i+j-1}(C) \\ge \\lambda_i(A) + \\lambda_j(B)$$\n\nand for $i + j - 1 \\ge n$,\n\n$$\\lambda_{i+j-n}(C) \\le \\lambda_i(A) + \\lambda_j(B)$$",
                proof: "By the Courant-Fischer min-max theorem, $\\lambda_k(M) = \\max_{\\dim(U)=k} \\min_{x \\in U, \\|x\\|=1} x^*Mx$ and $\\lambda_k(M) = \\min_{\\dim(V)=n-k+1} \\max_{x \\in V, \\|x\\|=1} x^*Mx$.\n\nLet $U_A$ be the subspace spanned by eigenvectors of $A$ for eigenvalues $\\lambda_i, \\dots, \\lambda_n$. Let $U_B$ be the subspace for $B$ for $\\lambda_j, \\dots, \\lambda_n$. Let $V_C$ be the subspace for $C$ for $\\lambda_1, \\dots, \\lambda_{i+j-1}$.\n\nThe dimensions are $\\dim U_A = n-i+1$, $\\dim U_B = n-j+1$, $\\dim V_C = i+j-1$.\n\nThe sum of dimensions is $\\dim U_A + \\dim U_B + \\dim V_C = 2n + 1$. By dimension counting, the intersection $U_A \\cap U_B \\cap V_C$ has dimension at least $1$. Thus there is a non-zero vector $v$ in this intersection. Normalizing gives an $x$ with unit norm.\n\nThen $x^*Cx = x^*Ax + x^*Bx$. Since $x \\in U_A$, $x^*Ax \\ge \\lambda_i(A)$. Since $x \\in U_B$, $x^*Bx \\ge \\lambda_j(B)$. Since $x \\in V_C$, $x^*Cx \\le \\lambda_{i+j-1}(C)$.\n\nTherefore, $\\lambda_{i+j-1}(C) \\ge \\lambda_i(A) + \\lambda_j(B)$."
            },
            {
                name: "Golden-Thompson Inequality",
                id: "golden-thompson",
                statement: "For two Hermitian matrices $A$ and $B$,\n\n$$\\text{Tr}(e^{A+B}) \\le \\text{Tr}(e^A e^B)$$",
                proof: "The proof relies on the Lie product formula: $e^{A+B} = \\lim_{n \\to \\infty} (e^{A/n} e^{B/n})^n$. Therefore,\n\n$$\\text{Tr}(e^{A+B}) = \\lim_{n \\to \\infty} \\text{Tr}\\left( (e^{A/n} e^{B/n})^n \\right)$$\n\nUsing the fact that for any non-negative matrix $X$ and $p \\ge 1$, $\\text{Tr}(X^p) \\le \\text{Tr}(X)^p$ fails in general, but for matrices we use the property $\\text{Tr}((X^*X)^{n/2}) \\le \\text{Tr}(X^n)$, extended to symmetric products.\n\nMore precisely, one applies the inequality $\\text{Tr}( (X^2 Y^2)^{m} ) \\le \\text{Tr}( (XYX)^{2m} )$ inductively. Let $X = e^{A/2^k}$ and $Y = e^{B/2^k}$. Then by Araki-Lieb-Thirring inequality, $\\text{Tr}( (e^{A/n}e^{B/n})^n ) \\le \\text{Tr}( e^A e^B )$. Taking the limit as $n \\to \\infty$ gives the result."
            },
            {
                name: "Von Neumann Trace Inequality",
                id: "von-neumann",
                statement: "For any $n \\times n$ complex matrices $A$ and $B$ with singular values $\\alpha_1 \\ge ... \\ge \\alpha_n$ and $\\beta_1 \\ge ... \\ge \\beta_n$ respectively,\n\n$$|\\text{Tr}(AB)| \\le \\sum_{i=1}^n \\alpha_i \\beta_i$$",
                proof: "By the Singular Value Decomposition (SVD), $A = U \\Sigma V^*$ and $B = X \\Lambda Y^*$, where $U, V, X, Y$ are unitary and $\\Sigma, \\Lambda$ are diagonal with singular values.\n\nThen $\\text{Tr}(AB) = \\text{Tr}(U \\Sigma V^* X \\Lambda Y^*) = \\text{Tr}(\\Sigma W \\Lambda Z)$ where $W = V^* X$ and $Z = Y^* U$ are unitary.\n\nThe maximal possible value over all unitary $W$ and $Z$ occurs when $W Z$ acts as a permutation matrix matching the ordered singular values (by Birkhoff-von Neumann theorem, the magnitudes of entries of unitary matrices squared form doubly stochastic matrices).\n\nThus, $|\\text{Tr}(AB)| \\le \\max_{P} \\sum_i \\alpha_i (P\\beta)_i$, where $P$ is a permutation. By the rearrangement inequality, the sum of products of sequences of positive numbers is maximized when both sequences are sorted in the same order. Thus $|\\text{Tr}(AB)| \\le \\sum_i \\alpha_i \\beta_i$."
            }
        ]
    },
    {
        category: "Divergence",
        id: "divergence",
        items: [
            {
                name: "Pinsker's Inequality",
                id: "pinsker",
                statement: "If $P$ and $Q$ are two probability distributions on a measurable space $(X, \\Sigma)$, then the total variation distance is bounded by the Kullback-Leibler divergence:\n\n$$\\delta(P, Q) \\le \\sqrt{\\frac{1}{2} D_{KL}(P \\parallel Q)}$$\nwhere $\\delta(P, Q) = \\sup_{A \\in \\Sigma} |P(A) - Q(A)|$.",
                proof: "Let $p$ and $q$ be the densities of $P$ and $Q$. The KL divergence is $D_{KL}(P \\parallel Q) = \\int p \\log(p/q)$.\n\nThe total variation distance is $\\delta(P, Q) = \\frac{1}{2} \\int |p - q|$.\n\nDefine the function $f(x) = x\\log x - x + 1$. Its second derivative is $1/x$. By Taylor expansion around $1$, $f(x) \\ge \\frac{3}{2 + 4x}(x-1)^2$ (or an alternative tighter bound).\n\nA simpler proof uses the inequality $(x-1)^2 \\le (x+1) (x\\log x - x + 1)$ for $x > 0$. Let $x = p/q$. Then:\n$$\\left(\\frac{p}{q} - 1\\right)^2 \\le \\left(\\frac{p}{q} + 1\\right) \\left(\\frac{p}{q} \\log\\left(\\frac{p}{q}\\right) - \\frac{p}{q} + 1\\right)$$\nMultiplying by $q$:\n$$(p - q)^2 / q \\le (p + q) \\left(p \\log\\left(\\frac{p}{q}\\right) - p + q\\right)$$\nApply Cauchy-Schwarz to $\\int |p-q| = \\int \\sqrt{p+q} \\frac{|p-q|}{\\sqrt{p+q}}$ and integrating shows $2 \\delta(P,Q)^2 \\le D_{KL}(P \\parallel Q)$."
            },
            {
                name: "Data Processing Inequality",
                id: "data-processing",
                statement: "If random variables $X, Y, Z$ form a Markov chain $X \\rightarrow Y \\rightarrow Z$, then the mutual information satisfies:\n\n$$I(X; Z) \\le I(X; Y)$$",
                proof: "The mutual information between $X$ and $(Y, Z)$ can be expanded using the Chain Rule of Mutual Information in two ways:\n\n$I(X; Y, Z) = I(X; Z) + I(X; Y | Z)$\n$I(X; Y, Z) = I(X; Y) + I(X; Z | Y)$\n\nSince $X, Y, Z$ form a Markov chain, $X$ and $Z$ are conditionally independent given $Y$. Thus, $I(X; Z | Y) = 0$.\n\nEquating both sides:\n$I(X; Z) + I(X; Y | Z) = I(X; Y) + 0$\n\nSince mutual information is always non-negative, $I(X; Y | Z) \\ge 0$, which implies $I(X; Z) \\le I(X; Y)$."
            }
        ]
    },
    {
        category: "Distributional Properties",
        id: "distributional",
        items: [
            {
                name: "Jensen's Inequality",
                id: "jensen",
                statement: "If $f$ is a convex function and $X$ is a random variable, then\n\n$$f(\\mathbb{E}[X]) \\le \\mathbb{E}[f(X)]$$",
                proof: "Let $\\mu = \\mathbb{E}[X]$. Since $f(x)$ is convex, it has a subgradient at $\\mu$, which corresponds to a linear lower bound. That is, there exists a constant $c$ such that for all $x$,\n\n$$f(x) \\ge f(\\mu) + c(x - \\mu)$$\n\nSubstituting the random variable $X$ for $x$, we have the inequality of random variables:\n\n$$f(X) \\ge f(\\mu) + c(X - \\mu)$$\n\nTaking the expectation of both sides:\n\n$$\\mathbb{E}[f(X)] \\ge \\mathbb{E}[f(\\mu) + c(X - \\mu)] = f(\\mu) + c(\\mathbb{E}[X] - \\mu)$$\n\nSince $\\mathbb{E}[X] = \\mu$, the term $c(\\mathbb{E}[X] - \\mu)$ evaluates to zero. Thus, $\\mathbb{E}[f(X)] \\ge f(\\mu) = f(\\mathbb{E}[X])$."
            },
            {
                name: "FKG Inequality",
                id: "fkg",
                statement: "Let $L$ be a finite distributive lattice and $\\mu$ a probability measure on $L$ satisfying the log-supermodular condition (FKG condition): $\\mu(x \\land y)\\mu(x \\lor y) \\ge \\mu(x)\\mu(y)$. If $f$ and $g$ are monotonically increasing functions on $L$, then\n\n$$\\mathbb{E}_\\mu[fg] \\ge \\mathbb{E}_\\mu[f] \\mathbb{E}_\\mu[g]$$",
                proof: "The proof for arbitrary lattices can be done by induction on the size of the lattice utilizing properties of distributive lattices. For the simpler but related version (Harris' inequality or Chebyshev's sum inequality on the real line):\n\nIf $f, g$ are increasing, then for any $x, y \\in \\mathbb{R}$, $(f(x) - f(y))(g(x) - g(y)) \\ge 0$.\n\nLet $X$ and $Y$ be independent samples from $\\mu$. Then\n\n$$\\mathbb{E}[(f(X) - f(Y))(g(X) - g(Y))] \\ge 0$$\n\nExpanding this:\n\n$$\\mathbb{E}[f(X)g(X)] - \\mathbb{E}[f(X)g(Y)] - \\mathbb{E}[f(Y)g(X)] + \\mathbb{E}[f(Y)g(Y)] \\ge 0$$\n\nBecause $X, Y$ are identically distributed and independent,\n$2\\mathbb{E}[f(X)g(X)] - 2\\mathbb{E}[f(X)]\\mathbb{E}[g(X)] \\ge 0$, which yields the result."
            }
        ]
    },
    {
        category: "Eigenvalues",
        id: "eigenvalues",
        items: [
            {
                name: "Courant-Fischer Min-Max Theorem",
                id: "courant-fischer",
                statement: "Let $A$ be an $n \\times n$ Hermitian matrix with eigenvalues $\\lambda_1 \\le \\lambda_2 \\le \\dots \\le \\lambda_n$. Then the $k$-th eigenvalue is given by:\n\n$$\\lambda_k = \\min_{U: \\dim(U)=k} \\max_{x \\in U, x \\neq 0} \\frac{x^* Ax}{x^* x}$$",
                proof: "Let $v_1, \\dots, v_n$ be an orthonormal basis of eigenvectors corresponding to $\\lambda_1, \\dots, \\lambda_n$.\n\nLet $V_{k-1}$ be the space spanned by $v_1, \\dots, v_{k-1}$. For any dimension-$k$ subspace $U$, $U \\cap V_{k-1}^\\perp \\neq \\{0\\}$ (by applying dimension counting: $\\dim U + \\dim V_{k-1}^\\perp = k + n - (k-1) = n+1 > n$). Let $x$ be a unit vector in $U \\cap V_{k-1}^\\perp$. Since $x \\in V_{k-1}^\\perp$, $x = \\sum_{i=k}^n c_i v_i$.\n\nThen $x^*Ax = \\sum_{i=k}^n \\lambda_i |c_i|^2 \\ge \\lambda_k \\sum_{i=k}^n |c_i|^2 = \\lambda_k$. Thus $\\max_{x \\in U} x^*Ax \\ge \\lambda_k$.\n\nConversely, choose $U = \\text{span}(v_1, \\dots, v_k)$. For any $y \\in U$, $y = \\sum_{i=1}^k d_i v_i$, then $y^*Ay = \\sum_{i=1}^k \\lambda_i |d_i|^2 \\le \\lambda_k \\sum_{i=1}^k |d_i|^2 = \\lambda_k$. Thus $\\max_{x \\in U} x^*Ax = \\lambda_k$.\n\nHence, the minimum over all $U$ of dimension $k$ equals $\\lambda_k$."
            }
        ]
    },
    {
        category: "Kantorovich Inequalities",
        id: "kantorovich",
        items: [
            {
                name: "Kantorovich Inequality",
                id: "kantorovich-ineq",
                statement: "Let $A$ be an $n \\times n$ Hermitian positive definite matrix. Let $\\lambda_1 \\le ... \\le \\lambda_n$ be the eigenvalues of $A$. Then for any non-zero vector $x \\in \\mathbb{C}^n$,\n\n$$(x^*Ax)(x^*A^{-1}x) \\le \\frac{(\\lambda_1 + \\lambda_n)^2}{4\\lambda_1\\lambda_n} (x^*x)^2$$",
                proof: "Without loss of generality, let $x$ be a unit vector, $x^*x = 1$. The matrix $A$ can be unitarily diagonalized, so we can write $(x^*Ax) = \\sum_{i=1}^n \\lambda_i c_i$ and $(x^*A^{-1}x) = \\sum_{i=1}^n \\frac{1}{\\lambda_i} c_i$ where $c_i = |x_i|^2$ and $\\sum c_i = 1$.\n\nWe thus need to maximize $f(c) = (\\sum \\lambda_i c_i)(\\sum \\frac{1}{\\lambda_i} c_i)$ subject to $\\sum c_i = 1$ and $c_i \\ge 0$.\n\nThe function $f$ evaluates a point in the convex hull of $(\\lambda_i, \\frac{1}{\\lambda_i})$. The convex hull is a polygon with vertices $(\\lambda_i, \\frac{1}{\\lambda_i})$. By convexity of $g(y) = 1/y$, the chord connecting $(\\lambda_1, 1/\\lambda_1)$ to $(\\lambda_n, 1/\\lambda_n)$ lies above the curve $1/y$. Thus for any point $(y, z)$ in the hull, $z \\le \\frac{1}{\\lambda_1} + \\frac{1/\\lambda_n - 1/\\lambda_1}{\\lambda_n - \\lambda_1}(y - \\lambda_1)$.\n\nSubstituting the linear bound, $yz \\le y \\left[ \\frac{1}{\\lambda_1} + \\frac{1/\\lambda_n - 1/\\lambda_1}{\\lambda_n - \\lambda_1}(y - \\lambda_1) \\right]$. The maximum of this quadratic function in $y$ occurs at $y = \\frac{\\lambda_1 + \\lambda_n}{2}$.\n\nPlugging this in yields $(x^*Ax)(x^*A^{-1}x) \le \\frac{(\\lambda_1 + \\lambda_n)^2}{4\\lambda_1\\lambda_n}$."
            }
        ]
    },
    {
        category: "Yashgorin / Gershgorin Circle Inequalities",
        id: "gershgorin",
        items: [
            {
                name: "Gershgorin Circle Theorem",
                id: "gershgorin-circle",
                statement: "Let $A$ be a complex $n \\times n$ matrix, with entries $a_{ij}$. For $i \\in \\{1, \\dots, n\\}$ let $R_i = \\sum_{j \\neq i} |a_{ij}|$ be the sum of the absolute values of the non-diagonal entries in the $i$-th row. Let $D_i$ be the closed disc $D(a_{ii}, R_i) \\subseteq \\mathbb{C}$. Then every eigenvalue of $A$ lies within at least one of the Gershgorin discs $D_i$.",
                proof: "Let $\\lambda$ be an eigenvalue of $A$. Choose a corresponding eigenvector $x = (x_1, \\dots, x_n)^T$ such that $\\|x\\|_\\infty = 1$. Let $i$ be the index where $|x_i| = 1$.\n\nSince $Ax = \\lambda x$, the $i$-th component yields:\n\n$$\\sum_{j=1}^n a_{ij} x_j = \\lambda x_i$$\n\nIsolating the diagonal term:\n\n$$(\\lambda - a_{ii}) x_i = \\sum_{j \\neq i} a_{ij} x_j$$\n\nTaking the absolute value on both sides:\n\n$$|\\lambda - a_{ii}| |x_i| = \\left| \\sum_{j \\neq i} a_{ij} x_j \\right| \\le \\sum_{j \\neq i} |a_{ij}| |x_j|$$\n\nSince $|x_i| = 1$ and $|x_j| \\le 1$ for all $j$, we get:\n\n$$|\\lambda - a_{ii}| \\le \\sum_{j \\neq i} |a_{ij}| = R_i$$\n\nThus, $\\lambda$ resides within the disc $D_i$."
            }
        ]
    },
    {
        category: "AM-GM & Allied Inequalities",
        id: "am-gm-allied",
        items: [
            {
                name: "AM-GM Inequality",
                id: "am-gm",
                statement: "For any list of $n$ non-negative real numbers $x_1, x_2, \\dots, x_n$, the arithmetic mean is greater than or equal to the geometric mean:\n\n$$\\frac{x_1 + x_2 + \\dots + x_n}{n} \\ge \\sqrt[n]{x_1 x_2 \\dots x_n}$$",
                proof: "We use Cauchy's standard forward-backward induction.\nBase case ($n=2$): $(\\sqrt{x_1} - \\sqrt{x_2})^2 \\ge 0 \\implies x_1 - 2\\sqrt{x_1x_2} + x_2 \\ge 0 \\implies \\frac{x_1+x_2}{2} \\ge \\sqrt{x_1x_2}$.\n\nForward step: if the inequality holds for $n$, it holds for $2n$. Let group $G_1 = (x_1,\\dots,x_n)$ and $G_2 = (x_{n+1},\\dots,x_{2n})$. Under AM-GM for $n$, $A_1 \\ge G_1$ and $A_2 \\ge G_2$. Then AM of all $2n$ is $\\frac{A_1+A_2}{2} \\ge \\sqrt{A_1A_2} \\ge \\sqrt{G_1G_2} = \\sqrt[2n]{x_1 \\dots x_{2n}}$.\n\nBackward step: if the inequality holds for $n$, it holds for $n-1$. Let $A = \\frac{1}{n-1} \\sum_{i=1}^{n-1} x_i$. Apply AM-GM for $n$ terms to $(x_1, \\dots, x_{n-1}, A)$:\n\n$$\\frac{x_1 + \\dots + x_{n-1} + A}{n} \\ge \\sqrt[n]{x_1 \\dots x_{n-1} A}$$\n\nThe left side is $\\frac{(n-1)A + A}{n} = A$. Therefore $A \\ge \\sqrt[n]{G^{n-1} A}$, which simplifies to $A^n \\ge G^{n-1} A$, or $A^{n-1} \\ge G^{n-1}$. Thus $A \\ge G$ for $n-1$.\n\nBy mathematical induction, AM-GM holds for all $n$."
            },
            {
                name: "Young's Inequality for Products",
                id: "youngs",
                statement: "If $a, b \\ge 0$ and $p, q > 1$ such that $\\frac{1}{p} + \\frac{1}{q} = 1$, then\n\n$$ab \\le \\frac{a^p}{p} + \\frac{b^q}{q}$$",
                proof: "If $a = 0$ or $b = 0$, the inequality is trivially $0 \\le 0$. Assume $a, b > 0$.\n\nSince the exponential function $f(x) = e^x$ is strictly convex, or alternatively $f(x) = -\\ln(x)$ is strictly convex on $(0, \\infty)$, we can apply Jensen's inequality or the definition of convexity.\n\n$$\\ln\\left(\\frac{1}{p} a^p + \\frac{1}{q} b^q\\right) \\ge \\frac{1}{p} \\ln(a^p) + \\frac{1}{q} \\ln(b^q)$$\n\nThe right side simplifies to $\\frac{1}{p}(p \\ln a) + \\frac{1}{q}(q \\ln b) = \\ln a + \\ln b = \\ln(ab)$.\n\nTherefore,\n\n$$\\ln\\left(\\frac{a^p}{p} + \\frac{b^q}{q}\\right) \\ge \\ln(ab)$$\n\nExponentiating both sides (which preserves the inequality since $e^x$ is strictly increasing) gives:\n\n$$\\frac{a^p}{p} + \\frac{b^q}{q} \\ge ab$$\n\nEquality holds if and only if $a^p = b^q$."
            }
        ]
    }
];

export default inequalitiesData;
