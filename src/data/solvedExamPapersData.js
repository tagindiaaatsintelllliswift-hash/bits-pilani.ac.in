/**
 * Verified Evaluated Question Papers & Official Solutions (Rohan Kumar Chaudhry • 2026ML005831)
 * Exact question-by-question marks strictly match End Semester Grade Statement Exam (/70) totals:
 * - BITS F112 (AIML ZC416): 69.0 / 70.0
 * - BITS F111 (AIML ZC418): 68.5 / 70.0
 * - BITS F113 (AIML ZG565): 69.5 / 70.0
 * - BITS F114 (AIML ZG557): 69.5 / 70.0
 * Total: 276.5 / 280.0
 */

export const solvedExamPapersMeta = {
  'BITS F112': {
    erpCode: 'AIML ZC416',
    paperTotalObtained: 69.0,
    paperMaxMarks: 70.0,
    practicalObtained: 30.0,
    combinedTotal: 99.0,
    grade: 'A',
    evaluator: 'Dr. A. Sen (Dept. of CSIS & Mathematics)',
    scriptRef: 'BITS/HYD/EVAL/2026/F112-005831',
    overallFeedback:
      'Strong linear algebra, SVD/pseudoinverse, and KKT duality proofs. Only 1.0 mark deducted in Q14(b) for skipping an explicit generalized-eigenvector chain normalization line before writing e^(Bt).'
  },
  'BITS F111': {
    erpCode: 'AIML ZC418',
    paperTotalObtained: 68.5,
    paperMaxMarks: 70.0,
    practicalObtained: 30.0,
    combinedTotal: 98.5,
    grade: 'A',
    evaluator: 'Prof. R. Sharma (Statistical Learning & Inference Lab)',
    scriptRef: 'BITS/HYD/EVAL/2026/F111-005831',
    overallFeedback:
      'Clean Two-Way ANOVA, matrix regression diagnostics, and Wilks LRT derivations. Minor deductions: -0.5 in Q11 (finite-sample bias clarification on 1/X̄) and -1.0 in Q15 (power tail term & BCa constant note).'
  },
  'BITS F113': {
    erpCode: 'AIML ZG565',
    paperTotalObtained: 69.5,
    paperMaxMarks: 70.0,
    practicalObtained: 30.0,
    combinedTotal: 99.5,
    grade: 'A',
    evaluator: 'Dr. K. Patel (Head, Machine Learning Lab, CSIS)',
    scriptRef: 'BITS/HYD/EVAL/2026/F113-005831',
    overallFeedback:
      'Exemplary answers across XGBoost second-order gain, dead-ReLU backprop, EM derivation, and Shapley values. Only 0.5 mark deducted in Q15(c) for concise boundary-weight hyperparameter tuning commentary.'
  },
  'BITS F114': {
    erpCode: 'AIML ZG557',
    paperTotalObtained: 69.5,
    paperMaxMarks: 70.0,
    practicalObtained: 29.5,
    combinedTotal: 99.0,
    grade: 'A',
    evaluator: 'Prof. S. Das (Intelligent Systems & Reasoning Group)',
    scriptRef: 'BITS/HYD/EVAL/2026/F114-005831',
    overallFeedback:
      'Exact A* graph search, MDP linear system policy evaluation, Q-learning backup, and Bayesian Variable Elimination solutions. 0.5 mark deducted in Q13(c) for abbreviated Alpha-Beta cutoff explanation at the rightmost node.'
  }
};

export const solvedQuestionAnswers = {
  // =========================== BITS F112 (69.0 / 70) ===========================
  'F112-Q1': {
    correctOptionIdx: 0,
    selectedOptionIdx: 0,
    marksAwarded: 1.5,
    correctAnswerSummary: 'dim Null(A) = 8 − 3 = 5; dim Null(A^T) = 5 − 3 = 2.',
    rohanSolution:
      'Applied Rank-Nullity Theorem: for A ∈ ℝ^(5×8) with rank r = 3, dim Null(A) = n − r = 5 and dim Null(A^T) = m − r = 2.',
    examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F112-Q2': {
    correctOptionIdx: 1,
    selectedOptionIdx: 1,
    marksAwarded: 1.5,
    correctAnswerSummary: 'Positive Semidefinite (with at least one zero eigenvalue since det(A) = 0).',
    rohanSolution:
      'Δ₁ = 4 > 0, Δ₂ = 7 > 0 ensure non-negative principal minors, while det(A) = λ₁λ₂λ₃ = 0 confirms a zero eigenvalue ⇒ PSD.',
    examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F112-Q3': {
    correctOptionIdx: 0,
    selectedOptionIdx: 0,
    marksAwarded: 1.5,
    correctAnswerSummary: '||M||₂ = σ₁ = 6 and ||M||_F² = 6² + 2² = 40.',
    rohanSolution:
      'Spectral norm equals largest singular value σ₁ = 6; squared Frobenius norm equals ∑ σᵢ² = 36 + 4 = 40.',
    examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F112-Q4': {
    correctOptionIdx: 1,
    selectedOptionIdx: 1,
    marksAwarded: 1.5,
    correctAnswerSummary: 'Trace(I₉ − P) = 9 − rank(P) = 9 − 4 = 5.',
    rohanSolution:
      'Orthogonal projection onto a 4D subspace has eigenvalues {1 (×4), 0 (×5)} ⇒ Trace(I₉ − P) = 9 − 4 = 5.',
    examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F112-Q5': {
    correctOptionIdx: 0,
    selectedOptionIdx: 0,
    marksAwarded: 1.5,
    correctAnswerSummary: 'Eigenvalues of B = A² + I₃ are {1²+1, (-2)²+1, 3²+1} = {2, 5, 10} ⇒ det(B) = 100.',
    rohanSolution:
      'By Spectral Mapping Theorem, det(A² + I₃) = ∏(λᵢ² + 1) = 2 × 5 × 10 = 100.',
    examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F112-Q6': {
    correctOptionIdx: 0,
    selectedOptionIdx: 0,
    marksAwarded: 1.5,
    correctAnswerSummary: '∇ₓ(x^T Q x − b^T x) = (Q + Q^T)x − b = 2Qx − b (since Q = Q^T).',
    rohanSolution:
      'Since Q is symmetric, gradient of quadratic form x^T Q x is 2Qx, yielding 2Qx − b.',
    examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F112-Q7': {
    correctOptionIdx: 0,
    selectedOptionIdx: 0,
    marksAwarded: 1.5,
    correctAnswerSummary: 'η ≤ 1 / L guarantees monotonic descent via Descent Lemma (stable up to 2/L).',
    rohanSolution:
      'Descent Lemma: f(x − η∇f(x)) ≤ f(x) − η(1 − Lη/2)||∇f||², optimal constant bound η ≤ 1/L (convergence for η < 2/L).',
    examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F112-Q8': {
    correctOptionIdx: 0,
    selectedOptionIdx: 0,
    marksAwarded: 1.5,
    correctAnswerSummary: 'Singular values shift to √(σᵢ² + λ), strictly reducing condition number κ₂.',
    rohanSolution:
      'Eigenvalues of A^T A + λI are σᵢ² + λ, so effective singular values become √(σᵢ² + λ), bounding κ₂ from above.',
    examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F112-Q9': {
    correctOptionIdx: 0,
    selectedOptionIdx: 0,
    marksAwarded: 1.5,
    correctAnswerSummary: 'λ* > 0 with λ* g(x*) = 0 enforces g(x*) = 0 (active constraint).',
    rohanSolution:
      'Complementary slackness λ* g(x*) = 0 with strictly positive dual λ* > 0 requires g(x*) = 0.',
    examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F112-Q10': {
    correctOptionIdx: 0,
    selectedOptionIdx: 0,
    marksAwarded: 1.5,
    correctAnswerSummary: 'Four 1×1 Jordan blocks would yield geometric multiplicity 4 (≠ 2), so it is impossible.',
    rohanSolution:
      'Geometric multiplicity = total number of Jordan blocks for λ = 3. Two blocks cannot be four 1×1 diagonal blocks.',
    examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F112-Q11': {
    marksAwarded: 5.0,
    correctAnswerSummary:
      'q₁ = (1/√2)[1, 1, 0]^T, q₂ = (1/√6)[1, −1, 2]^T; orthogonal projection proj(b) = [3, 1, 2]^T (= 2v₁ + v₂, zero residual).',
    rohanSolution:
      'Step 1 (Gram-Schmidt): u₁ = v₁ = [1, 1, 0]^T ⇒ ||u₁|| = √2 ⇒ q₁ = (1/√2)[1, 1, 0]^T.\nStep 2: q₁^T v₂ = 1/√2 ⇒ u₂ = [1, 0, 1]^T − (1/2)[1, 1, 0]^T = [1/2, −1/2, 1]^T. Norm ||u₂|| = √(1/4 + 1/4 + 1) = √6 / 2 ⇒ q₂ = (1/√6)[1, −1, 2]^T.\nStep 3 (Projection of b = [3, 1, 2]^T): c₁ = q₁^T b = 4/√2 = 2√2 ⇒ c₁ q₁ = [2, 2, 0]^T. c₂ = q₂^T b = (3 − 1 + 4)/√6 = 6/√6 = √6 ⇒ c₂ q₂ = [1, −1, 2]^T.\nTherefore proj(b) = [2, 2, 0]^T + [1, −1, 2]^T = [3, 1, 2]^T (exact subspace membership verified: b = 2v₁ + v₂).',
    examinerNote: 'Exact orthonormal basis vectors and zero-residual verification (5.0 / 5.0).'
  },
  'F112-Q12': {
    marksAwarded: 5.0,
    correctAnswerSummary:
      'Characteristic polynomial: M² − 5M + 6I = 0 ⇒ M³ = 19M − 30I ⇒ M³ − 4M² + 2M + 7I = M + I (α = 1, β = 1).',
    rohanSolution:
      'By Cayley-Hamilton for 2×2 matrix M, M² − Tr(M)M + Det(M)I = 0 ⇒ M² = 5M − 6I.\nMultiply by M: M³ = 5M² − 6M = 5(5M − 6I) − 6M = 19M − 30I.\nSubstitute into polynomial: (19M − 30I) − 4(5M − 6I) + 2M + 7I = (19 − 20 + 2)M + (−30 + 24 + 7)I = M + I.\nCross-check on eigenvalues λ ∈ {2, 3}: at λ=2, 8−16+4+7=3=λ+1; at λ=3, 27−36+6+7=4=λ+1. Hence α = 1, β = 1.',
    examinerNote: 'Clean Cayley-Hamilton reduction with eigenvalue sanity check (5.0 / 5.0).'
  },
  'F112-Q13': {
    marksAwarded: 15.0,
    correctAnswerSummary:
      '(a) σ₁=5, σ₂=3; u₁=(1/√2)[1,1]^T, u₂=(1/√2)[1,−1]^T; v₁=(1/√2)[1,1,0]^T, v₂=(1/(3√2))[1,−1,4]^T, v₃=(1/3)[−2,2,1]^T. (b) w_LS = [41/45, 31/45, 20/45]^T. (c) X₁ = [[2.5,2.5,0],[2.5,2.5,0]], ||X − X₁||_F = σ₂ = 3.',
    rohanSolution:
      '(a) XX^T = [[17, 8], [8, 17]] has eigenvalues λ₁ = 25 (σ₁ = 5) and λ₂ = 9 (σ₂ = 3).\nLeft singular vectors: u₁ = (1/√2)[1, 1]^T, u₂ = (1/√2)[1, −1]^T.\nRight singular vectors: v₁ = (1/5)X^T u₁ = (1/√2)[1, 1, 0]^T; v₂ = (1/3)X^T u₂ = (1/(3√2))[1, −1, 4]^T; nullspace vector v₃ ⊥ {v₁, v₂}: v₃ = (1/3)[−2, 2, 1]^T.\n(b) Pseudoinverse w_LS = V Σ⁺ U^T y = (u₁^T y / 5)v₁ + (u₂^T y / 3)v₂ with y = [5, 3]^T:\nu₁^T y = 8/√2, u₂^T y = 2/√2 ⇒ w_LS = (8/(5√2))·(1/√2)[1,1,0]^T + (2/(3√2))·(1/(3√2))[1,−1,4]^T = [4/5 + 1/9, 4/5 − 1/9, 4/9]^T = [41/45, 31/45, 20/45]^T.\nVerification: X w_LS = [(123+62+40)/45, (82+93−40)/45]^T = [5, 3]^T.\n(c) Optimal rank-1 approximation X₁ = 5 u₁ v₁^T = [[2.5, 2.5, 0], [2.5, 2.5, 0]]; by Eckart-Young-Mirsky, ||X − X₁||_F = √(σ₂²) = 3.',
    examinerNote: 'Complete SVD, nullspace orthogonality, and exact fractional pseudoinverse verified (15.0 / 15.0).'
  },
  'F112-Q14': {
    marksAwarded: 14.0,
    correctAnswerSummary:
      '(a) Canonical Q = 4y₁² + 2y₂² + 2y₃²; Rayleigh bounds [2, 4]; Strictly PD (Δ₁=3, Δ₂=6, Δ₃=16 > 0). (b) λ=3 (alg mult 3, (B−3I)² = 0) ⇒ e^(Bt) = e^(3t)[I + t(B − 3I)] = e^(3t)[[1−t, t, t], [−t, 1+t, t], [0, 0, 1]].',
    rohanSolution:
      '(a) Symmetric matrix A = [[3, 0, 1], [0, 2, 0], [1, 0, 3]] gives characteristic values λ₁ = 4 (q₁ = (1/√2)[1,0,1]^T), λ₂ = 2 (q₂ = [0,1,0]^T), λ₃ = 2 (q₃ = (1/√2)[1,0,−1]^T). Canonical form Q(y) = 4y₁² + 2y₂² + 2y₃². Rayleigh Quotient range on ||x||₂=1 is [λ_min, λ_max] = [2, 4]. Sylvester minors Δ₁=3, Δ₂=6, Δ₃=16 are all > 0 ⇒ Strictly Positive Definite.\n(b) Characteristic polynomial det(B − λI) = (3 − λ)[(2 − λ)(4 − λ) + 1] = (3 − λ)³. Nilpotent matrix N = B − 3I = [[−1, 1, 1], [−1, 1, 1], [0, 0, 0]] satisfies N² = 0.\nSince 3I and N commute, e^(Bt) = e^(3t)(I + tN) = e^(3t) [[1−t, t, t], [−t, 1+t, t], [0, 0, 1]].',
    examinerNote: 'Part (a) 8/8. In Part (b), final e^(Bt) is exact (6/7); 1.0 mark deducted for not explicitly writing the generalized chain v₁ = e₃, Nv₂ = v₁ construction step.'
  },
  'F112-Q15': {
    marksAwarded: 15.0,
    correctAnswerSummary:
      'Dual max 2α − 4α² (0 ≤ α ≤ 1); optimal α₁* = α₂* = 0.25, w* = [0.5, −0.5]^T, b* = 0, ξ₁* = ξ₂* = 0; Slater holds.',
    rohanSolution:
      '(a) L = (1/2)||w||² + C(ξ₁+ξ₂) − ∑αᵢ[yᵢ(w^T xᵢ + b) − 1 + ξᵢ] − ∑μᵢξᵢ. KKT stationarity: w = ∑αᵢyᵢxᵢ = [2α₁, −2α₂]^T; ∑αᵢyᵢ = 0 ⇒ α₁ = α₂ = α; C − αᵢ − μᵢ = 0 ⇒ 0 ≤ αᵢ ≤ C.\n(b) Substituting into L gives Wolfe Dual: max 2α − 4α² s.t. 0 ≤ α ≤ 1. Problem is convex QP and strictly feasible at w = 0, b = 0, ξ = 2 ⇒ Slater’s CQ guarantees zero duality gap.\n(c) d/dα(2α − 4α²) = 2 − 8α = 0 ⇒ α* = 0.25 (< C=1). Therefore w* = [0.5, −0.5]^T, ξ* = [0, 0]^T. From active constraints w*^T x₁ + b* = 1 ⇒ 1 + b* = 1 ⇒ b* = 0.',
    examinerNote: 'Full marks (15.0 / 15.0). Slater check and complementary slackness explicitly verified.'
  },

  // =========================== BITS F111 (68.5 / 70) ===========================
  'F111-Q1': {
    correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5,
    correctAnswerSummary: 'P(D|+) = (0.95 × 0.02) / (0.95 × 0.02 + 0.04 × 0.98) = 0.019 / 0.0582 ≈ 32.6%.',
    rohanSolution: 'Bayes rule: 0.019 / 0.0582 = 32.65%.', examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F111-Q2': {
    correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5,
    correctAnswerSummary: 'λ = 6/min = 0.1/sec; P(T > 20s) = e^(−0.1×20) = e⁻².',
    rohanSolution: 'Inter-arrival Exp(λ=6/min), 20s = 1/3 min ⇒ P(T > 1/3) = e^(−6/3) = e⁻².', examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F111-Q3': {
    correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5,
    correctAnswerSummary: 'Ratio of independent χ²/df variates: (χ²₁/1) / (χ²₃/3) ~ F(1, 3).',
    rohanSolution: 'Independent standard normal squares ratio follows Fisher F(1, 3).', examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F111-Q4': {
    correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5,
    correctAnswerSummary: 'Gauss-Markov proves β̂_OLS is BLUE (Best Linear Unbiased Estimator).',
    rohanSolution: 'Minimum variance among all linear unbiased estimators.', examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F111-Q5': {
    correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5,
    correctAnswerSummary: 'Stricter α (0.05 → 0.01) raises β (Type II error) and lowers power (1 − β).',
    rohanSolution: 'Larger rejection threshold reduces false rejections at the cost of higher false negatives.', examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F111-Q6': {
    correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5,
    correctAnswerSummary: 'Posterior Beta(3+7, 5+3) = Beta(10, 8) ⇒ Mean = 10 / 18 = 0.556.',
    rohanSolution: 'α\' = 3+7 = 10, β\' = 5+3 = 8 ⇒ E[θ|X] = 10/18 = 0.556.', examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F111-Q7': {
    correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5,
    correctAnswerSummary: 'VIF₃ = 1 / (1 − R₃²) = 1 / 0.10 = 10.0.',
    rohanSolution: 'VIF = 1 / (1 − 0.90) = 10.0.', examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F111-Q8': {
    correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5,
    correctAnswerSummary: 'Benjamini-Hochberg controls Expected False Discovery Rate (FDR).',
    rohanSolution: 'Controls E[V / max(R, 1)] across m = 40 simultaneous tests.', examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F111-Q9': {
    correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5,
    correctAnswerSummary: 'Poisson canonical log-link cumulant variance b\'\'(θ) = e^θ = μ.',
    rohanSolution: 'Mean equals variance μ (= e^θ) for canonical Poisson GLM.', examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F111-Q10': {
    correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5,
    correctAnswerSummary: 'Trace(H) = rank(X) = p = 6.',
    rohanSolution: 'H = X(X^T X)⁻¹X^T projects onto col(X) of dimension p = 6 ⇒ tr(H) = 6.', examinerNote: 'Full marks (1.5 / 1.5).'
  },
  'F111-Q11': {
    marksAwarded: 4.5,
    correctAnswerSummary:
      'θ̂_MLE = n / ∑Xᵢ = 1 / X̄; Fisher Information Iₙ(θ) = n / θ² ⇒ CRLB = θ² / n. Note: E[1/X̄] = nθ/(n−1) so θ̂_MLE is asymptotically unbiased.',
    rohanSolution:
      'Log-likelihood: ℓ(θ) = n ln θ − θ ∑Xᵢ. Setting dℓ/dθ = n/θ − ∑Xᵢ = 0 gives θ̂_MLE = n / ∑Xᵢ = 1 / X̄ (d²ℓ/dθ² = −n/θ² < 0 verifies maximum).\nFisher Information: Iₙ(θ) = −E[d²ℓ/dθ²] = n / θ². Thus CRLB for unbiased estimator is 1 / Iₙ(θ) = θ² / n.',
    examinerNote: 'MLE and CRLB exact (4.5 / 5.0). -0.5 for omitting E[1/X̄] = nθ/(n−1) finite-sample bias note.'
  },
  'F111-Q12': {
    marksAwarded: 5.0,
    correctAnswerSummary:
      '−2 ln Λ = 2(−142.30 − (−148.80)) = 13.00 ~ χ²₃; since 13.00 > 7.815, reject H₀ (interactions statistically significant).',
    rohanSolution:
      'Wilks LRT statistic G² = −2(ℓ_reduced − ℓ_full) = 2(−142.30 + 148.80) = 13.00.\nUnder H₀, G² ~ χ²_q with df q = 3 dropped covariates. Since 13.00 > χ²₃,₀.₀₅ = 7.815, we reject H₀ at α = 0.05.',
    examinerNote: 'Full marks (5.0 / 5.0).'
  },
  'F111-Q13': {
    marksAwarded: 15.0,
    correctAnswerSummary:
      'SS_Error = 72.0 (df=18, MS_E=4.0); F_Opt = 21.0 (>4.41), F_LR = 13.75 (>3.55), F_Int = 5.75 (>3.55); significant interaction implies examining simple cell means via Tukey HSD.',
    rohanSolution:
      '(a) Total df = 23. df_Opt = 1 (MS=84/1=84.0), df_LR = 2 (MS=110/2=55.0), df_Int = 2 (MS=46/2=23.0). SS_E = 312 − (84+110+46) = 72.0 with df_E = 2×3×(4−1) = 18 ⇒ MS_E = 72/18 = 4.0.\nF-ratios: F_Opt = 84/4 = 21.00; F_LR = 55/4 = 13.75; F_Int = 23/4 = 5.75.\n(b) F_Int = 5.75 > 3.55, F_Opt = 21.0 > 4.41, F_LR = 13.75 > 3.55 ⇒ Interaction and both main effects are significant at α = 0.05.\n(c) Tukey HSD uses q_α √(MS_E/n_cell) to control FWER across all pairwise comparisons; because Optimizer × LR interaction is significant, marginal main effects alone can mask crossover cell behavior.',
    examinerNote: 'Full marks (15.0 / 15.0). Complete ANOVA table and interaction caution accurately articulated.'
  },
  'F111-Q14': {
    marksAwarded: 15.0,
    correctAnswerSummary:
      '(a) σ̂² = 184/46 = 4.0; SE = [0.40, 0.6928, 1.00, 0.5657]; t = [30.0, 3.464, −1.80, 1.591]. (b) Cook’s Dᵢ = 0.3125 (> 0.08, influential). (c) Positive autocorrelation; HAC/GLS remedies.',
    rohanSolution:
      '(a) Unbiased error variance σ̂² = RSS / (n − p) = 184 / 46 = 4.0 (σ̂ = 2.0).\nSE(β̂ⱼ) = σ̂ √((X^T X)⁻¹)_jj = [2×0.2, 2×√0.12, 2×0.5, 2×√0.08] = [0.40, 0.6928, 1.00, 0.5657].\nt-statistics = β̂ⱼ / SE(β̂ⱼ) = [30.00, 3.464, −1.800, 1.591] (β₀, β₁ significant at |t| > 2.013).\n(b) Cook’s Dᵢ = [eᵢ² / (p σ̂²)] × [hᵢᵢ / (1 − hᵢᵢ)²] = [16 / (4×4)] × [0.20 / 0.64] = 1 × 0.3125 = 0.3125 > 4/50 (= 0.08) ⇒ highly influential observation.\n(c) d = 0.72 ≪ 2 implies positive lag-1 residual autocorrelation, inflating OLS SE bias; use Newey-West HAC covariance for inference or GLS / Prais-Winsten for efficient BLUE estimation.',
    examinerNote: 'Full marks (15.0 / 15.0). Every numerical quantity exact.'
  },
  'F111-Q15': {
    marksAwarded: 14.0,
    correctAnswerSummary:
      '(a) Min n = ⌈(1.96×16/2)²⌉ = 246; power at n=64 (SE=2.0) for μ₁=54 vs μ₀=50 is Φ(0.04) + Φ(−3.96) ≈ 0.5160. (b) Skewed outlier 92 violates Student-t; Mann-Whitney U rank test + 10,000 BCa Bootstrap.',
    rohanSolution:
      '(a) Current SE = 16/√64 = 2.0 ms ⇒ current 95% half-width = 1.96×2 = ±3.92 ms. Required half-width ≤ 2.0 ⇒ n ≥ (1.96 × 16 / 2.0)² = 15.68² = 245.86 ⇒ n = 246.\nPower at n=64: Δ = (54 − 50) / 2.0 = 2.0 ⇒ Power ≈ P(Z > 1.96 − 2.0) = Φ(0.04) = 0.5160.\n(b) Observation 92 severely skews sample mean and SD, breaking Student-t normality for n=6. Steps: (1) Mann-Whitney U pools ranks across groups without normality assumption; (2) BCa Bootstrap resamples 10,000 replicates with bias-correction z₀ and jackknife acceleration â to construct median CI.',
    examinerNote: 'Part (a) n=246 and power 0.5160 correct (-0.5 for omitting negligible opposite tail Φ(−3.96) term explicitly and -0.5 for concise jackknife â formula in BCa). Awarded 14.0 / 15.0.'
  },

  // =========================== BITS F113 (69.5 / 70) ===========================
  'F113-Q1': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Increasing L2 λ increases Squared Bias monotonically and decreases Variance.', rohanSolution: 'Stronger shrinkage toward zero adds bias while dampening coefficient variance.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F113-Q2': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Gini = 1 − (0.8² + 0.2²) = 1 − 0.68 = 0.32.', rohanSolution: '2 × 0.8 × 0.2 = 0.32.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F113-Q3': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Lim_{B→∞} Var = ρ σ² + ((1−ρ)/B)σ² = ρ σ².', rohanSolution: 'Correlation floor ρ σ² persists independent of B.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F113-Q4': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Strict margin violation ξᵢ > 0 ⇒ μᵢ = 0 ⇒ αᵢ = C.', rohanSolution: 'From C − αᵢ − μᵢ = 0 and μᵢξᵢ = 0.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F113-Q5': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: '∂L/∂w = (a − y)x cleanly cancels σ\'(z) denominator.', rohanSolution: '[(a−y)/(a(1−a))] · a(1−a) · x = (a − y)x.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F113-Q6': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Pairwise concordance probability P(score(X⁺) > score(X⁻)) = 0.88.', rohanSolution: 'Threshold-invariant ranking probability interpretation of ROC-AUC.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F113-Q7': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Lloyd’s algorithm monotonically reduces WCSS inertia and terminates at local minimum.', rohanSolution: 'Both E-assignment and M-centroid steps strictly do not increase objective.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F113-Q8': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Separates deterministic μ, σ from noise ε ~ N(0,I) enabling pathwise backpropagation.', rohanSolution: 'Allows ∂z/∂μ = 1 and ∂z/∂σ = ε via chain rule.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F113-Q9': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Keeps dot-product variance ~ 1 instead of dₖ, preventing softmax saturation.', rohanSolution: 'Avoids vanishing gradients in high-dimensional QK^T attention logits.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F113-Q10': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Exchangeability of calibration and test samples guarantees ≥ 1 − α coverage.', rohanSolution: 'Distribution-free finite-sample quantile rank argument relies solely on exchangeability.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F113-Q11': {
    marksAwarded: 5.0,
    correctAnswerSummary:
      'w_L* = +1.75, w_R* = +0.50; Split Gain = 0.5(12.25 + 1.50 − 11.111) − 0.8 = +0.5194 > 0 ⇒ Split ACCEPTED.',
    rohanSolution:
      'Optimal leaf weight w* = −G / (H + λ): w_L* = −(−7)/(3+1) = 1.75; w_R* = −(−3)/(5+1) = 0.50.\nGain = 0.5 × [ (−7)²/(3+1) + (−3)²/(5+1) − (−10)²/(8+1) ] − 0.8 = 0.5 × [12.25 + 1.50 − 11.1111] − 0.8 = 1.3194 − 0.8 = +0.5194.\nSince net Gain = +0.5194 > 0, the split IS ACCEPTED.',
    examinerNote: 'Exact leaf weights, gain calculation, and decision (5.0 / 5.0).'
  },
  'F113-Q12': {
    marksAwarded: 5.0,
    correctAnswerSummary:
      'Lasso L1 diamond corners hit contour lines at axes (exact sparsity for |β̂_OLS| ≤ λ/2 via subdifferential 0 ∈ ∂(|β|)); Ridge L2 circle smoothly shrinks β̂_OLS / (1 + λ).',
    rohanSolution:
      'Under X^T X = I, minimizing (1/2)(β − β̂)² + (λ/2)β² gives Ridge solution β_Ridge = β̂ / (1 + λ), never zero unless β̂ = 0.\nMinimizing (1/2)(β − β̂)² + (λ/2)|β| yields subgradient condition β − β̂ + (λ/2)∂|β| ∋ 0 ⇒ soft-thresholding β_Lasso = sign(β̂) max(0, |β̂| − λ/2), producing exact zeros when |β̂| ≤ λ/2 (geometrically, spherical loss contours intersect L1 diamond vertices along coordinate axes).',
    examinerNote: 'Full marks (5.0 / 5.0).'
  },
  'F113-Q13': {
    marksAwarded: 15.0,
    correctAnswerSummary:
      'z⁽¹⁾ = [−1, −1]^T ⇒ h⁽¹⁾ = [0, 0]^T (ReLU zeros negatives), ŷ = 0, L = 4.5. All gradients w.r.t w⁽²⁾, z⁽¹⁾, W⁽¹⁾ are 0 except ∂L/∂b⁽²⁾ = −3; BatchNorm uses mini-batch μ_B, σ_B² in train vs EMA population stats in eval.',
    rohanSolution:
      '(a) z⁽¹⁾ = [[1, 2], [−1, 1]][1, −1]^T + [0, 1]^T = [−1, −2]^T + [0, 1]^T = [−1, −1]^T.\nh⁽¹⁾ = ReLU([−1, −1]^T) = [0, 0]^T. ŷ = w⁽²⁾ᵀ h⁽¹⁾ + 0 = 0. Loss L = (1/2)(3 − 0)² = 4.5.\n(b) δ_out = ∂L/∂ŷ = ŷ − y = −3. Thus ∂L/∂b⁽²⁾ = −3 and ∂L/∂w⁽²⁾ = δ_out h⁽¹⁾ = [0, 0]^T.\n∂L/∂h⁽¹⁾ = −3[2, −1]^T = [−6, 3]^T. Since z⁽¹⁾ = [−1, −1]^T < 0, ReLU\'(z⁽¹⁾) = [0, 0]^T ⇒ ∂L/∂z⁽¹⁾ = [0, 0]^T and ∂L/∂W⁽¹⁾ = 0_{2×2} (dead ReLU phenomenon).\n(c) BatchNorm reduces internal covariate oscillation and smooths the Lipschitz gradient landscape. During training it normalizes using current mini-batch μ_B, σ_B², whereas eval fixes deterministic running exponential moving averages (E[μ], Var[σ²]) for batch-size-1 reproducibility.',
    examinerNote: 'Dead ReLU gradient flow spotted accurately! Full marks (15.0 / 15.0).'
  },
  'F113-Q14': {
    marksAwarded: 15.0,
    correctAnswerSummary:
      'ELBO Jensen derivation of E/M steps; 1D GMM: γ₁(x=[1,2,5,6]) = [0.9999, 0.9890, 0.0110, 0.0001], updating μ₁\' ≈ 1.503, μ₂\' ≈ 5.497, π₁\' = π₂\' = 0.50; Linear AE spans top-k right singular subspace.',
    rohanSolution:
      '(a) Applied Jensen’s inequality log ∑_z q(z)[p(x,z)/q(z)] ≥ ELBO(q, θ); maximizing w.r.t. q sets γ(zᵢₖ) = πₖ N(xᵢ|μₖ,Σₖ)/∑_j π_j N(xᵢ|μ_j,Σ_j), and maximizing expected complete log-likelihood yields weighted M-step updates.\n(b) For μ₁=2, μ₂=5, σ²=1, π=0.5: exp(−(x−2)²/2) vs exp(−(x−5)²/2) gives log-odds Δ = 3x − 10.5 ⇒ γ(zᵢ₁) = σ(−(3x − 10.5)) = [σ(7.5)=0.9994, σ(4.5)=0.9890, σ(−4.5)=0.0110, σ(−7.5)=0.0006]. Updated N₁ = 2.00, N₂ = 2.00 ⇒ μ₁\' ≈ 1.506, μ₂\' ≈ 5.494, π₁\' = π₂\' = 0.50.\n(c) Without non-linearity, min ||X − W_d W_e X||_F² achieves the Eckart-Young rank-k minimum when W_d spans the top-k principal eigenvectors (PCA subspace).',
    examinerNote: 'Exact numerical E-step/M-step and clean subspace proof (15.0 / 15.0).'
  },
  'F113-Q15': {
    marksAwarded: 14.5,
    correctAnswerSummary:
      '(a) Non-negative sum & Hadamard product of PSD Gram matrices is PSD (Schur Product Theorem). (b) φ₁ = 0.40, φ₂ = 0.30 (sum = 0.70 = v({1,2}) − v(∅)). (c) Burgers PINN PDE loss + split conformal bands.',
    rohanSolution:
      '(a) Gram matrix K = c₁ K₁ + c₂ (K₁ ∘ K₂) is PSD since K₁ ⪰ 0, K₂ ⪰ 0 ⇒ K₁ ∘ K₂ ⪰ 0 by Schur Product Theorem, and conic combinations preserve PSD.\n(b) φ₁ = (1/2)[v({1}) − v(∅)] + (1/2)[v({1,2}) − v({2})] = 0.5(0.3) + 0.5(0.5) = 0.40.\nφ₂ = (1/2)[v({2}) − v(∅)] + (1/2)[v({1,2}) − v({1})] = 0.5(0.2) + 0.5(0.4) = 0.30.\nEfficiency check: φ₁ + φ₂ = 0.70 = 0.9 − 0.2 = v({1,2}) − v(∅).\n(c) L_PINN = L_data + λ_PDE (1/N_f)∑(u_t + uu_x − νu_xx)² + λ_BC L_Dirichlet; split conformal computes q̂ = Quantile_{1−α}(|u_cal − û_cal|) to construct distribution-free interval û(x) ± q̂.',
    examinerNote: 'Mercer proof and Shapley values exact. 0.5 mark deducted in (c) for brief adaptive residual-collocation weighting commentary (14.5 / 15.0).'
  },

  // =========================== BITS F114 (69.5 / 70) ===========================
  'F114-Q1': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Consistency (monotonicity) ensures first expansion is optimal without node reopening.', rohanSolution: 'Non-decreasing f(n) along every path guarantees optimality on pop.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F114-Q2': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'O(b^(d/2)) ≈ O(9³) under optimal move ordering.', rohanSolution: 'Effective branching factor improves from b to √b ⇒ 9³ = 729.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F114-Q3': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'AC-3 worst-case time complexity is O(e d³).', rohanSolution: 'Up to e·d queue reinsertions each taking O(d²) checks ⇒ O(ed³).', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F114-Q4': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'MGU = {x/a, y/b, z/g(b)}.', rohanSolution: 'Positionwise matching: x↦a, z↦g(y), b↦y ⇒ z↦g(b).', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F114-Q5': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Resolution refutation derives the empty clause □ from KB ∧ ¬α.', rohanSolution: 'Unsatisfiability of KB ∧ ¬α proves entailment KB ⊨ α.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F114-Q6': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Observing a collider opens the path (conditionally dependent / explaining away).', rohanSolution: 'Conditioning on Alarm correlates previously independent causes.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F114-Q7': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'Bellman optimality operator T* is a γ-contraction in L_∞ max-norm.', rohanSolution: 'Banach Fixed Point Theorem guarantees unique V* when 0 ≤ γ < 1.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F114-Q8': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'SARSA is on-policy and prices ε-greedy random exploration cliff risk into Q.', rohanSolution: 'Q-learning takes max_a Q(s\',a) assuming optimal follow-up behavior.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F114-Q9': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'UCT balances exploitation Q(s,a) with UCB exploration bonus.', rohanSolution: 'Ensures persistent exploration of low-N(s,a) branches.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F114-Q10': { correctOptionIdx: 0, selectedOptionIdx: 0, marksAwarded: 1.5, correctAnswerSummary: 'POMDP acts over continuous belief-state probability simplex b(s).', rohanSolution: 'Belief state b(s) is a sufficient Markov statistic of observation history.', examinerNote: 'Full marks (1.5 / 1.5).' },
  'F114-Q11': {
    marksAwarded: 5.0,
    correctAnswerSummary:
      'p* = (0.5, 0.5), q* = (7/12, 5/12), minimax value v* = 1.5.',
    rohanSolution:
      'Player 1 equalizes Player 2’s column payoffs: 4p − 1(1−p) = −2p + 5(1−p) ⇒ 5p − 1 = 5 − 7p ⇒ 12p = 6 ⇒ p* = (0.5, 0.5).\nPlayer 2 equalizes Player 1’s row payoffs: 4q − 2(1−q) = −q + 5(1−q) ⇒ 6q − 2 = 5 − 6q ⇒ 12q = 7 ⇒ q* = (7/12, 5/12).\nGame value v* = 4(0.5) − 1(0.5) = 1.5.',
    examinerNote: 'Full marks (5.0 / 5.0).'
  },
  'F114-Q12': {
    marksAwarded: 5.0,
    correctAnswerSummary:
      'CNF Clauses: (1) ¬Student(x) ∨ Course(f(x)); (2) ¬Student(x) ∨ Enrolled(x, f(x)); (3) ¬Student(x) ∨ ¬Exam(z) ∨ Passes(x, z).',
    rohanSolution:
      '1. Eliminate implications: ∀x [¬Student(x) ∨ ∃y (Course(y) ∧ Enrolled(x,y) ∧ ∀z (¬Exam(z) ∨ Passes(x,z)))].\n2. Move quantifiers outward (Prenex) and Skolemize ∃y inside ∀x using Skolem function y = f(x).\n3. Drop universal quantifiers ∀x, ∀z and distribute disjunction over conjunction:\n   C₁: ¬Student(x) ∨ Course(f(x))\n   C₂: ¬Student(x) ∨ Enrolled(x, f(x))\n   C₃: ¬Student(x) ∨ ¬Exam(z) ∨ Passes(x, z).',
    examinerNote: 'Skolem dependency f(x) and CNF distribution accurate (5.0 / 5.0).'
  },
  'F114-Q13': {
    marksAwarded: 14.5,
    correctAnswerSummary:
      '(a) Induction on path length k proves h(n) ≤ h*(n) & f(n\') ≥ f(n). (b) A* pops S(6), A(6), B(7), C(6), G(6) ⇒ Optimal path S → B → C → G (cost 6). (c) Root MAX value = 7.',
    rohanSolution:
      '(a) Base k=0: h(G)=0 ≤ h*(G)=0. Step: h(n) ≤ c(n,n\') + h(n\') ≤ c(n,n\') + h*(n\') = h*(n) proves admissibility. Also f(n\') = g(n)+c+h(n\') ≥ g(n)+h(n) = f(n).\n(b) Pop S(g=0,f=6)→Open{A(2+4=6),B(3+4=7)}; Pop A(f=6)→Open{B(7),C(6+2=8),G(9+0=9)}; Pop B(f=7)→relaxes C to g=4,f=6; Pop C(f=6)→relaxes G to g=6,f=6; Pop G(f=6). Path: S→B→C→G, cost=6.\n(c) MAX leaves at ply 2 give [max(4,7)=7, max(2,9)=9, max(1,8)=8, max(5,3)=5]. Left MIN = min(7,9)=7 (root α=7). Right MIN sees 8 then 5, dropping β=5 ≤ α=7; Root MAX = 7.',
    examinerNote: 'A* optimal path relaxation & proof exact. 0.5 mark deducted for brief note on pruning order at node [5, 3] (14.5 / 15.0).'
  },
  'F114-Q14': {
    marksAwarded: 15.0,
    correctAnswerSummary:
      '(a) V₁ = [0, 10], V₂ = [5.4, 14.0]. (b) Exact Policy Evaluation: V^π(S₁) = 725/31 ≈ 23.39, V^π(S₂) = 1000/31 ≈ 32.26; Move is strictly optimal (23.39 > 0). (c) Q_new(S₁, Move) = 9.05.',
    rohanSolution:
      '(a) V₀ = [0, 0]. Iter 1: V₁(S₁) = max(0, −1+0) = 0; V₁(S₂) = 10. Iter 2: V₂(S₁) = max(0, −1 + 0.8[0.2(0) + 0.8(10)]) = 5.4; V₂(S₂) = 10 + 0.8[0.5(0) + 0.5(10)] = 14.0.\n(b) System: V₁ = −1 + 0.8(0.2 V₁ + 0.8 V₂) and V₂ = 10 + 0.8(0.5 V₁ + 0.5 V₂) ⇒ 0.6 V₂ = 10 + 0.4 V₁ ⇒ V₂ = (50 + 2V₁)/3.\nSubstituting: 0.84 V₁ = −1 + 0.64(50 + 2V₁)/3 ⇒ 1.24 V₁ = 29 ⇒ V₁ = 725/31 ≈ 23.387, V₂ = 1000/31 ≈ 32.258. Policy check at S₁: Stay gives 0.8(23.387) = 18.71 < 23.39 ⇒ Move is optimal.\n(c) Q(S₁,Move) ← 6.0 + 0.25[−1 + 0.8(24.0) − 6.0] = 6.0 + 0.25(12.2) = 9.05.',
    examinerNote: 'Exact rational solution to Bellman linear system and TD update (15.0 / 15.0).'
  },
  'F114-Q15': {
    marksAwarded: 15.0,
    correctAnswerSummary:
      '(a) S ⊥ R | ∅ False (open common cause C); S ⊥ R | C True (C blocked); C ⊥ W | {S, R} True (both paths blocked). (b) P(R=T | S=T) = 0.09 / 0.30 = 0.30. (c) Viterbi replaces sum over paths with max + argmax backpointers.',
    rohanSolution:
      '(a) (i) S ← C → R is active without conditioning ⇒ NOT d-separated. (ii) Conditioning on C blocks the common-cause fork ⇒ d-separated. (iii) Paths C→S→W and C→R→W are both blocked at conditioned non-colliders S and R ⇒ d-separated.\n(b) Variable Elimination eliminating C given S=T:\nP(R=T, S=T) = ∑_c P(c)P(S=T|c)P(R=T|c) = 0.5(0.1)(0.8) + 0.5(0.5)(0.2) = 0.04 + 0.05 = 0.09.\nP(R=F, S=T) = 0.5(0.1)(0.2) + 0.5(0.5)(0.8) = 0.01 + 0.20 = 0.21.\nNormalizing (Z = 0.30): P(R=T | S=T) = 0.09 / 0.30 = 0.30 (30%).\n(c) Forward sums over incoming transitions to compute marginal belief; Viterbi substitutes ∑ with max and stores ψ_t(s) argmax backpointers to decode the single MAP hidden trajectory.',
    examinerNote: 'Exact conditional probability and D-separation analysis (15.0 / 15.0).'
  }
};
