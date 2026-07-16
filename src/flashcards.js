// CFA Level 1 Flashcard Data — 2025/2026 Curriculum
// 158 cards across 10 subjects

const flashcards = [

  // ─────────────────────────────────────────
  // ETHICS (15 cards)
  // ─────────────────────────────────────────

  {
    id: "eth-001",
    subject: "Ethics",
    topic: "Standard III — Duties to Clients",
    question: "Fiduciary Duty — What does Standard III(A) Loyalty require?",
    answer:
      "Standard III(A) Loyalty requires members and candidates to act in the best interest of their clients and place client interests before their own or their employer's interests. Members must not deprive clients of any advantages or use client information to benefit themselves. The standard applies in all circumstances where a member is in a position of trust, and any conflict must be resolved in the client's favor.",
    formula: null,
    example: null,
  },
  {
    id: "eth-002",
    subject: "Ethics",
    topic: "Standard II — Integrity of Capital Markets",
    question: "Material Nonpublic Information — Define and state the rule",
    answer:
      "Material nonpublic information (MNPI) is information that: (1) would significantly affect a security's price if made public, and (2) has not yet been released to the general public. Under Standard II(A), members must not trade or cause others to trade on MNPI. A member who possesses MNPI must make reasonable efforts to achieve public dissemination or abstain from trading until the information is public.",
    formula: null,
    example:
      "Example: An analyst learns from a CEO in a private call that earnings will far exceed consensus. This is MNPI — the analyst must not trade or tip others.",
  },
  {
    id: "eth-003",
    subject: "Ethics",
    topic: "Standard II — Integrity of Capital Markets",
    question: "Mosaic Theory — What is it and when is it permissible?",
    answer:
      "Mosaic Theory holds that an analyst may use public information plus non-material nonpublic information to reach conclusions about a security. Combining legally obtained pieces of information that are individually non-material is permissible, even if the conclusion reached would be material. It is permissible as long as no single piece of information used is itself material and nonpublic.",
    formula: null,
    example:
      "Example: An analyst observes a company's truck traffic (public/non-material) and reads public filings; the combined conclusion that sales are rising is permissible.",
  },
  {
    id: "eth-004",
    subject: "Ethics",
    topic: "Standard I — Professionalism",
    question:
      "Standard I(A) Knowledge of the Law — What must a member do when law and Code conflict?",
    answer:
      "Standard I(A) requires members to understand and comply with all applicable laws, rules, and regulations. When there is a conflict between applicable law and the CFA Code and Standards, members must comply with whichever is the stricter of the two. If local law permits conduct that the Code prohibits, the Code prevails. Members must not knowingly participate in violations and should dissociate from any such activity.",
    formula: null,
    example: null,
  },
  {
    id: "eth-005",
    subject: "Ethics",
    topic: "Standard III — Duties to Clients",
    question: "Fair Dealing — Standard III(B) — Key requirement across clients",
    answer:
      "Standard III(B) Fair Dealing requires members to deal fairly and objectively with all clients when disseminating investment recommendations or taking investment action. 'Fairly' does not mean equally — different service levels are permissible if disclosed. Members must not discriminate against any client group and must give all clients adequate opportunity to act on a recommendation before the member or employer trades for their own account.",
    formula: null,
    example: null,
  },
  {
    id: "eth-006",
    subject: "Ethics",
    topic: "Standard III — Duties to Clients",
    question:
      "Suitability — Standard III(C) — Two conditions to assess",
    answer:
      "Standard III(C) Suitability requires members to: (1) make a reasonable inquiry into a client's investment experience, risk/return objectives, and financial constraints prior to making any recommendation; and (2) ensure that an investment is suitable for the client's specific situation. When managing a portfolio, suitability is assessed in the context of the total portfolio, not on a security-by-security basis.",
    formula: null,
    example: null,
  },
  {
    id: "eth-007",
    subject: "Ethics",
    topic: "Standard VI — Conflicts of Interest",
    question:
      "Priority of Transactions — Standard VI(B) — Order of trade priority",
    answer:
      "Standard VI(B) requires that transactions for clients take priority over transactions for the member's own account (personal transactions). The required order is: (1) Client accounts first, (2) Employer accounts second, (3) Member's personal accounts last. Members must not front-run client orders and should have pre-clearance and reporting procedures for personal transactions.",
    formula: null,
    example: null,
  },
  {
    id: "eth-008",
    subject: "Ethics",
    topic: "Standard VI — Conflicts of Interest",
    question:
      "Conflicts of Interest — Standard VI(A) — Disclosure requirement",
    answer:
      "Standard VI(A) requires members to make full and fair disclosure of all matters that could reasonably be expected to impair their independence and objectivity or interfere with their duties to clients. Disclosures must be prominent and must be made to clients, prospects, and the employer. Common conflicts include: ownership interests in covered companies, compensation arrangements, referral fees, and board memberships.",
    formula: null,
    example: null,
  },
  {
    id: "eth-009",
    subject: "Ethics",
    topic: "Standard III — Duties to Clients",
    question:
      "Soft Dollar Arrangements — When are they acceptable under Standard III(A)?",
    answer:
      "Soft dollar arrangements are acceptable under Standard III(A) if the soft dollars are used to benefit the client whose commissions generated them, and the products or services purchased with soft dollars are research that directly assists the investment decision-making process. Members must disclose soft dollar policies to clients. Using soft dollars for non-research items (e.g., office rent, computers) without disclosure is a violation.",
    formula: null,
    example: null,
  },
  {
    id: "eth-010",
    subject: "Ethics",
    topic: "Standard I — Professionalism",
    question:
      "Research Objectivity — What standard governs independence of research?",
    answer:
      "Standard I(B) Independence and Objectivity governs research objectivity. Members must use reasonable care to maintain independence and objectivity so that their research, analysis, and recommendations remain unbiased. Gifts, entertainment, or compensation from covered companies that could influence a member's research must be rejected or disclosed. The standard prohibits allowing issuer-paid compensation or pressure to influence ratings or recommendations.",
    formula: null,
    example: null,
  },
  {
    id: "eth-011",
    subject: "Ethics",
    topic: "GIPS — Global Investment Performance Standards",
    question: "GIPS — Who must claim compliance?",
    answer:
      "GIPS compliance is claimed by investment management firms, not by individual funds or composites. A firm must comply on a firm-wide basis, meaning all fee-paying discretionary portfolios must be included in at least one composite. Compliance is voluntary, but if a firm claims compliance, it must meet all applicable GIPS requirements. Partial compliance claims are not permitted — a firm either fully complies or does not claim compliance at all.",
    formula: null,
    example: null,
  },
  {
    id: "eth-012",
    subject: "Ethics",
    topic: "Standard III — Duties to Clients",
    question: "Performance Presentation — Standard III(D) requirement",
    answer:
      "Standard III(D) requires members to make every reasonable effort to ensure that performance information communicated to clients or prospects is fair, accurate, and complete. Members must not misrepresent performance records, use cherry-picked time periods, or misstate benchmark comparisons. When providing performance data, members should include all accounts managed on a similar basis and use a representative time period.",
    formula: null,
    example: null,
  },
  {
    id: "eth-013",
    subject: "Ethics",
    topic: "Standard V — Investment Analysis",
    question:
      "Diligence and Reasonable Basis — Standard V(A) requirement",
    answer:
      "Standard V(A) requires that members exercise diligence, independence, and thoroughness in analyzing investments, making recommendations, and taking investment actions. Members must have a reasonable and adequate basis, supported by appropriate research and investigation, for any recommendation or action. Using research from a third party is permissible if the member has a reasonable basis to believe it is sound.",
    formula: null,
    example: null,
  },
  {
    id: "eth-014",
    subject: "Ethics",
    topic: "Standard V — Investment Analysis",
    question: "Communication with Clients — Standard V(B) requirement",
    answer:
      "Standard V(B) requires members to: (1) disclose to clients the basic format and general principles of the investment process used; (2) use reasonable judgment in identifying which factors are important to their analysis and include them in communications with clients; and (3) distinguish clearly between fact and opinion in communications. Members must promptly disclose any material changes to their investment process.",
    formula: null,
    example: null,
  },
  {
    id: "eth-015",
    subject: "Ethics",
    topic: "Standard I — Professionalism",
    question: "Plagiarism — Standard I(C) — What constitutes a violation?",
    answer:
      "Standard I(C) prohibits members from copying or using others' work (including models, text, charts, or ideas) without attribution, presenting someone else's work as one's own, and using research from recognized sources without citing the source. Violation examples include: copying a research report without credit, using a financial model developed by a former employer without permission, and reproducing third-party data without attribution. Citing the original source is the required remedy.",
    formula: null,
    example: null,
  },

  // ─────────────────────────────────────────
  // QUANTITATIVE METHODS (18 cards)
  // ─────────────────────────────────────────

  {
    id: "qm-001",
    subject: "Quantitative Methods",
    topic: "Time Value of Money",
    question: "Future Value (FV) — formula and example",
    answer:
      "Future Value is the value of a present sum of money at a specified future date, assuming it earns a given interest rate each period. It accounts for the compounding effect of interest over time. FV grows exponentially with higher rates or longer time horizons.",
    formula: "FV = PV × (1 + r)^n",
    example:
      "PV = $1,000, r = 5% per year, n = 3 years → FV = 1,000 × (1.05)^3 = $1,157.63",
  },
  {
    id: "qm-002",
    subject: "Quantitative Methods",
    topic: "Time Value of Money",
    question: "Present Value (PV) — formula and example",
    answer:
      "Present Value is today's value of a future cash flow, discounted at the required rate of return. It represents how much money you would need to invest today to receive a specified amount in the future. PV decreases as the discount rate increases or the time period lengthens.",
    formula: "PV = FV / (1 + r)^n",
    example:
      "FV = $1,157.63, r = 5%, n = 3 → PV = 1,157.63 / (1.05)^3 = $1,000",
  },
  {
    id: "qm-003",
    subject: "Quantitative Methods",
    topic: "Capital Budgeting",
    question: "Net Present Value (NPV) — formula and decision rule",
    answer:
      "NPV measures the total value created by a project by summing the present values of all cash inflows and outflows. A positive NPV means the project adds value and should be accepted; a negative NPV means it destroys value. NPV is the preferred capital budgeting tool because it uses all cash flows and correctly accounts for the time value of money.",
    formula:
      "NPV = Σ [CFt / (1 + r)^t] − Initial Investment",
    example:
      "CF1=$500, CF2=$600, r=10%, Initial=$900 → NPV = 500/1.1 + 600/1.21 − 900 = $454.55 + $495.87 − $900 = $50.42 → Accept",
  },
  {
    id: "qm-004",
    subject: "Quantitative Methods",
    topic: "Capital Budgeting",
    question: "Internal Rate of Return (IRR) — definition and decision rule",
    answer:
      "IRR is the discount rate that makes the NPV of a project equal to zero. It represents the rate of return earned on the invested capital over the project's life. Decision rule: Accept the project if IRR > required rate of return (hurdle rate). When IRR conflicts with NPV (e.g., for mutually exclusive projects), NPV should take precedence.",
    formula: "0 = Σ [CFt / (1 + IRR)^t] − Initial Investment",
    example:
      "If IRR = 15% and the hurdle rate = 10%, accept the project since IRR > hurdle rate.",
  },
  {
    id: "qm-005",
    subject: "Quantitative Methods",
    topic: "Returns",
    question: "Holding Period Return (HPR) — formula",
    answer:
      "Holding Period Return measures the total return earned on an investment over the period it was held, including both capital gains and income received. It is expressed as a percentage of the beginning value. HPR does not account for the time value of money or the length of the holding period.",
    formula: "HPR = (Ending Value − Beginning Value + Income) / Beginning Value",
    example:
      "Bought at $100, sold at $110, received $5 dividend → HPR = (110 − 100 + 5) / 100 = 15%",
  },
  {
    id: "qm-006",
    subject: "Quantitative Methods",
    topic: "Returns",
    question: "Money-Weighted Return (MWR) — definition and method",
    answer:
      "Money-Weighted Return (also called the internal rate of return of a portfolio) is the IRR of all cash flows into and out of a portfolio, including the beginning and ending values. It reflects the impact of the timing and size of external cash flows. MWR is influenced by the investor's decisions about when to add or withdraw funds, making it less suitable for comparing portfolio managers.",
    formula: "Solve for r: PV of inflows = PV of outflows (i.e., IRR of portfolio cash flows)",
    example:
      "Invest $100 at t=0, add $50 at t=1, portfolio worth $175 at t=2 → solve IRR of these cash flows.",
  },
  {
    id: "qm-007",
    subject: "Quantitative Methods",
    topic: "Returns",
    question: "Time-Weighted Return (TWR) — formula and why preferred",
    answer:
      "Time-Weighted Return is the compound growth rate that eliminates the effects of external cash flows, making it the appropriate measure for evaluating portfolio manager performance. It is calculated by sub-period HPRs and linking them geometrically. TWR is preferred by the CFA Institute and GIPS because it isolates the manager's investment decisions from client-driven cash flows.",
    formula:
      "TWR = [(1 + HPR₁) × (1 + HPR₂) × … × (1 + HPRₙ)] − 1",
    example:
      "Sub-period returns: +10%, −5%, +8% → TWR = (1.10)(0.95)(1.08) − 1 = 12.86%",
  },
  {
    id: "qm-008",
    subject: "Quantitative Methods",
    topic: "Statistical Concepts",
    question: "Arithmetic vs Geometric Mean — when to use each",
    answer:
      "The arithmetic mean is the simple average and is the best estimate of the expected single-period return. The geometric mean is the compound growth rate over multiple periods and is always less than or equal to the arithmetic mean. Use the arithmetic mean for forward-looking, single-period expectations; use the geometric mean for measuring actual multi-period performance. The geometric mean accounts for compounding and is always ≤ arithmetic mean.",
    formula:
      "Arithmetic Mean = (R₁ + R₂ + … + Rₙ) / n\nGeometric Mean = [(1+R₁)(1+R₂)…(1+Rₙ)]^(1/n) − 1",
    example:
      "+50% then −50%: Arithmetic = 0%, Geometric = √(1.5 × 0.5) − 1 = −13.4% (actual result)",
  },
  {
    id: "qm-009",
    subject: "Quantitative Methods",
    topic: "Statistical Concepts",
    question: "Population Variance and Standard Deviation — formulas",
    answer:
      "Variance measures the average squared deviation from the mean, quantifying the dispersion of returns. Standard deviation is the square root of variance and is expressed in the same units as the data, making it more interpretable. For a sample, divide by (n−1) instead of n to correct for bias (Bessel's correction). Higher values indicate greater volatility or risk.",
    formula:
      "Population Variance: σ² = Σ(Xᵢ − μ)² / N\nSample Variance: s² = Σ(Xᵢ − x̄)² / (n−1)\nStd Dev: σ = √σ²",
    example:
      "Returns: 10%, 20%, 30%; Mean = 20%; Variances: (−10)²+(0)²+(10)² / 3 = 66.67; σ = 8.16%",
  },
  {
    id: "qm-010",
    subject: "Quantitative Methods",
    topic: "Statistical Concepts",
    question:
      "Coefficient of Variation (CV) — formula and interpretation",
    answer:
      "The Coefficient of Variation measures the amount of risk (standard deviation) per unit of expected return. It allows comparison of risk across investments with different means. A lower CV indicates less risk per unit of return, making it a better risk-adjusted measure when comparing investments with different expected returns. It is unitless.",
    formula: "CV = σ / x̄  (Standard Deviation / Mean Return)",
    example:
      "Asset A: σ=10%, mean=20% → CV=0.5. Asset B: σ=15%, mean=25% → CV=0.6. Asset A is more efficient per unit of return.",
  },
  {
    id: "qm-011",
    subject: "Quantitative Methods",
    topic: "Risk-Adjusted Performance",
    question: "Sharpe Ratio — formula and interpretation",
    answer:
      "The Sharpe Ratio measures the excess return earned per unit of total risk (standard deviation). A higher Sharpe Ratio indicates better risk-adjusted performance. It uses total risk (systematic + unsystematic), making it most appropriate when comparing undiversified portfolios. A negative Sharpe Ratio indicates the portfolio underperformed the risk-free rate.",
    formula: "Sharpe Ratio = (Rₚ − Rᶠ) / σₚ",
    example:
      "Portfolio return = 12%, Rf = 2%, σ = 8% → Sharpe = (12−2)/8 = 1.25",
  },
  {
    id: "qm-012",
    subject: "Quantitative Methods",
    topic: "Statistical Concepts",
    question: "Correlation Coefficient — formula and range",
    answer:
      "The correlation coefficient measures the linear relationship between two variables, ranging from −1 to +1. A value of +1 indicates perfect positive linear relationship; −1 indicates perfect inverse relationship; 0 indicates no linear relationship. It is the covariance between two variables divided by the product of their standard deviations. Correlation does not imply causation.",
    formula:
      "ρ(X,Y) = Cov(X,Y) / (σₓ × σᵧ), where −1 ≤ ρ ≤ +1",
    example:
      "Cov(X,Y) = 0.006, σₓ = 0.10, σᵧ = 0.08 → ρ = 0.006 / (0.10 × 0.08) = 0.75",
  },
  {
    id: "qm-013",
    subject: "Quantitative Methods",
    topic: "Probability",
    question:
      "Probability — Addition Rule (mutually exclusive vs not)",
    answer:
      "The addition rule calculates the probability that at least one of two events occurs. For mutually exclusive events (cannot both occur), there is no overlap, so we simply add. For non-mutually exclusive events, we must subtract the joint probability to avoid double-counting.",
    formula:
      "Mutually Exclusive: P(A or B) = P(A) + P(B)\nNot Mutually Exclusive: P(A or B) = P(A) + P(B) − P(A and B)",
    example:
      "P(A)=0.3, P(B)=0.4, P(A∩B)=0.1 → P(A∪B) = 0.3+0.4−0.1 = 0.60",
  },
  {
    id: "qm-014",
    subject: "Quantitative Methods",
    topic: "Probability",
    question: "Bayes' Theorem — formula and use case",
    answer:
      "Bayes' Theorem updates the prior probability of an event given new information (the likelihood of observing that information given the event). It is used in investment analysis to revise forecasts in light of new data, for example updating the probability of a recession given new economic data. The result is called the posterior probability.",
    formula:
      "P(A|B) = [P(B|A) × P(A)] / P(B)",
    example:
      "P(recession)=30%, P(yield curve inverts|recession)=80%, P(inversion)=40% → P(recession|inversion) = (0.80×0.30)/0.40 = 60%",
  },
  {
    id: "qm-015",
    subject: "Quantitative Methods",
    topic: "Distributions",
    question:
      "Normal Distribution — key properties and z-score formula",
    answer:
      "The normal distribution is symmetric and bell-shaped, fully described by its mean (μ) and standard deviation (σ). Key properties: 68% of data within ±1σ, 95% within ±2σ, 99% within ±3σ. The z-score standardizes any value to a standard normal (mean=0, σ=1). Skewness = 0, excess kurtosis = 0 for a perfect normal distribution.",
    formula:
      "z = (X − μ) / σ",
    example:
      "Mean return = 10%, σ = 5%, X = 18% → z = (18−10)/5 = 1.6 → look up 1.6 in z-table",
  },
  {
    id: "qm-016",
    subject: "Quantitative Methods",
    topic: "Hypothesis Testing",
    question:
      "Hypothesis Testing — Steps and Type I vs Type II error",
    answer:
      "Hypothesis testing is a formal procedure to decide whether sample evidence supports a claim about a population parameter. Steps: (1) State H₀ and Hₐ; (2) Select significance level α; (3) Select test statistic; (4) State decision rule; (5) Collect data and calculate test stat; (6) Make decision. Type I Error (α): Rejecting a true null hypothesis (false positive). Type II Error (β): Failing to reject a false null hypothesis (false negative). Power = 1 − β.",
    formula:
      "Reject H₀ if |test statistic| > critical value at significance level α",
    example:
      "H₀: μ = 0, Hₐ: μ ≠ 0 at α=5%, critical z = ±1.96. If calculated z = 2.1, reject H₀.",
  },
  {
    id: "qm-017",
    subject: "Quantitative Methods",
    topic: "Hypothesis Testing",
    question:
      "t-statistic — formula and when to use vs z-statistic",
    answer:
      "The t-statistic is used when the population variance is unknown (the most common practical scenario). It follows a t-distribution with (n−1) degrees of freedom, which has fatter tails than the normal distribution. Use the t-statistic for: population variance unknown, small samples with normally distributed population. Use the z-statistic when: population variance is known, or large sample (n > 30) with any distribution.",
    formula:
      "t = (x̄ − μ₀) / (s / √n), with df = n − 1",
    example:
      "n=25, x̄=12%, μ₀=10%, s=4% → t = (12−10)/(4/√25) = 2.0/(4/5) = 2.5, df=24",
  },
  {
    id: "qm-018",
    subject: "Quantitative Methods",
    topic: "Hypothesis Testing",
    question: "Confidence Interval — formula and interpretation",
    answer:
      "A confidence interval is a range of values, constructed from sample data, that contains the true population parameter with a stated probability (confidence level). A 95% CI means that if we construct many such intervals, 95% of them would contain the true parameter. The interval does NOT mean there is a 95% probability the parameter falls in a specific computed interval (the parameter is fixed, not random).",
    formula:
      "CI = x̄ ± (critical value) × (s / √n)",
    example:
      "n=100, x̄=8%, s=4%, 95% CI: z*=1.96 → 8% ± 1.96×(4/10) = 8% ± 0.784% = [7.22%, 8.78%]",
  },

  // ─────────────────────────────────────────
  // ECONOMICS (15 cards)
  // ─────────────────────────────────────────

  {
    id: "eco-001",
    subject: "Economics",
    topic: "National Income Accounting",
    question: "GDP — Expenditure approach formula",
    answer:
      "GDP measured by the expenditure approach sums all final expenditures in the economy over a period. It is the most commonly used approach and captures the demand side of the economy. Each component reflects a different sector: households, businesses, government, and the external sector.",
    formula: "GDP = C + I + G + (X − M)",
    example:
      "C (consumption) = $10T, I (investment) = $3T, G (government) = $4T, X−M (net exports) = −$0.5T → GDP = $16.5T",
  },
  {
    id: "eco-002",
    subject: "Economics",
    topic: "National Income Accounting",
    question: "GDP Deflator — formula",
    answer:
      "The GDP deflator measures the price level of all goods and services included in GDP, making it a broad measure of economy-wide inflation. Unlike CPI, it automatically adjusts to include newly produced goods and is not based on a fixed basket. It allows conversion of nominal GDP to real GDP by removing the effect of price changes.",
    formula:
      "GDP Deflator = (Nominal GDP / Real GDP) × 100",
    example:
      "Nominal GDP = $21T, Real GDP = $19T (in base year prices) → Deflator = (21/19)×100 = 110.5",
  },
  {
    id: "eco-003",
    subject: "Economics",
    topic: "National Income Accounting",
    question: "Real vs Nominal GDP — relationship",
    answer:
      "Nominal GDP measures the total value of output using current prices, so it rises with both real growth and inflation. Real GDP adjusts nominal GDP for price changes using a base-year price level, isolating true economic growth. Real GDP is the preferred measure for comparing economic output across time periods because it removes the distortion caused by inflation.",
    formula:
      "Real GDP = Nominal GDP / GDP Deflator × 100",
    example:
      "Nominal GDP = $22T, Deflator = 110 → Real GDP = (22/110)×100 = $20T",
  },
  {
    id: "eco-004",
    subject: "Economics",
    topic: "Inflation",
    question: "CPI — how calculated and limitations",
    answer:
      "The Consumer Price Index (CPI) measures the cost of a fixed basket of goods and services representative of an average consumer's purchases, compared to a base period. Limitations: (1) Substitution bias — consumers substitute cheaper goods when prices rise, but the basket is fixed; (2) Quality bias — improvements in product quality are not fully captured; (3) New product bias — new goods are slow to be added to the basket.",
    formula:
      "CPI = (Cost of basket in current year / Cost of basket in base year) × 100",
    example:
      "Basket costs $500 in base year, $550 today → CPI = (550/500)×100 = 110 → 10% inflation",
  },
  {
    id: "eco-005",
    subject: "Economics",
    topic: "Monetary Policy",
    question: "Monetary Policy Tools — three tools of central banks",
    answer:
      "Central banks have three primary tools for conducting monetary policy: (1) Open Market Operations — buying or selling government securities to increase or decrease the money supply; (2) Policy Interest Rate — setting the short-term interest rate (e.g., Fed Funds Rate) that banks charge each other for overnight loans; (3) Reserve Requirements — setting the minimum fraction of deposits banks must hold in reserve, though this tool is rarely used in modern practice.",
    formula: null,
    example:
      "Expansionary: central bank buys bonds → money supply increases → interest rates fall → aggregate demand rises.",
  },
  {
    id: "eco-006",
    subject: "Economics",
    topic: "Fiscal Policy",
    question: "Fiscal Policy — expansionary vs contractionary effects",
    answer:
      "Fiscal policy involves government decisions on spending and taxation. Expansionary fiscal policy (increased spending or tax cuts) increases aggregate demand, stimulating growth but potentially causing inflation and larger deficits. Contractionary fiscal policy (spending cuts or tax increases) reduces aggregate demand, slowing inflation but potentially reducing growth. The fiscal multiplier amplifies the initial impact on GDP.",
    formula:
      "Fiscal Multiplier = 1 / (1 − MPC), where MPC = Marginal Propensity to Consume",
    example:
      "MPC = 0.8 → Multiplier = 1/(1−0.8) = 5. A $100B spending increase raises GDP by $500B.",
  },
  {
    id: "eco-007",
    subject: "Economics",
    topic: "Aggregate Demand and Supply",
    question: "Aggregate Demand — components and slope reason",
    answer:
      "Aggregate Demand (AD) is the total demand for final goods and services in an economy at different price levels. Components: C (consumption) + I (investment) + G (government spending) + NX (net exports). The AD curve is downward sloping for three reasons: (1) Wealth effect — higher prices reduce real wealth and spending; (2) Interest rate effect — higher prices raise interest rates, reducing investment; (3) Exchange rate effect — higher domestic prices reduce exports.",
    formula: "AD = C + I + G + NX",
    example: null,
  },
  {
    id: "eco-008",
    subject: "Economics",
    topic: "Inflation and Output",
    question: "Phillips Curve — short-run vs long-run",
    answer:
      "The Short-Run Phillips Curve (SRPC) shows an inverse relationship between inflation and unemployment — lower unemployment is associated with higher inflation. This trade-off exists because wages rise when labor markets tighten. In the long run, the Phillips Curve is vertical at the Natural Rate of Unemployment (NAIRU), because workers and firms adjust expectations to anticipated inflation, eliminating any real trade-off. Policy cannot permanently reduce unemployment below the natural rate.",
    formula: null,
    example:
      "Short run: unemployment falls from 5% to 3% → inflation rises. Long run: unemployment returns to NAIRU (e.g., 5%) regardless of inflation rate.",
  },
  {
    id: "eco-009",
    subject: "Economics",
    topic: "Currency Exchange Rates",
    question: "Exchange Rate — Direct vs Indirect quote",
    answer:
      "A direct quote expresses the price of one unit of foreign currency in terms of domestic currency (DC/FC) — how many domestic currency units per unit of foreign currency. An indirect quote expresses the price of one unit of domestic currency in terms of foreign currency (FC/DC). Direct and indirect quotes are reciprocals of each other. In the US, direct quote = $/€ (e.g., $1.10/€).",
    formula:
      "Direct (DC/FC) and Indirect (FC/DC) are reciprocals:\nDirect = 1 / Indirect",
    example:
      "Direct quote: $1.10/€ (1 euro costs 1.10 dollars). Indirect: 1/1.10 = €0.909/$ (1 dollar buys 0.909 euros).",
  },
  {
    id: "eco-010",
    subject: "Economics",
    topic: "Currency Exchange Rates",
    question: "Purchasing Power Parity (PPP) — formula and intuition",
    answer:
      "Purchasing Power Parity states that exchange rates adjust so that identical goods cost the same in different countries when expressed in the same currency. In the long run, currencies of countries with higher inflation rates should depreciate relative to currencies of lower-inflation countries. Absolute PPP holds when price levels are equal; Relative PPP describes the change in exchange rates based on inflation differentials.",
    formula:
      "Relative PPP: %ΔS(DC/FC) ≈ πDC − πFC\nwhere π = inflation rate",
    example:
      "US inflation = 5%, EU inflation = 2% → USD depreciates by 3% vs EUR annually.",
  },
  {
    id: "eco-011",
    subject: "Economics",
    topic: "Currency Exchange Rates",
    question: "Interest Rate Parity (IRP) — covered IRP formula",
    answer:
      "Covered Interest Rate Parity states that the forward exchange rate is set so that covered interest arbitrage yields no profit. It links forward exchange rates to spot rates and interest rate differentials. If CIP holds, investing domestically or converting currency and investing abroad at the forward rate yield the same return.",
    formula:
      "F(DC/FC) = S(DC/FC) × [(1 + rDC) / (1 + rFC)]",
    example:
      "S = 1.10 $/€, rUS = 5%, rEU = 3% → F = 1.10 × (1.05/1.03) = 1.1214 $/€",
  },
  {
    id: "eco-012",
    subject: "Economics",
    topic: "International Trade",
    question: "Balance of Payments — Current vs Capital Account",
    answer:
      "The Balance of Payments (BOP) records all economic transactions between a country and the rest of the world. The Current Account records trade in goods (merchandise), services, primary income (investment income), and secondary income (transfers). The Capital Account records transfers of non-financial assets (e.g., debt forgiveness) and acquisition/disposal of non-produced, non-financial assets. The Financial Account records changes in ownership of financial assets. The sum of all accounts must equal zero.",
    formula: "BOP = Current Account + Capital Account + Financial Account = 0",
    example: null,
  },
  {
    id: "eco-013",
    subject: "Economics",
    topic: "International Trade",
    question: "Comparative Advantage — definition and trade implication",
    answer:
      "Comparative advantage exists when a country can produce a good at a lower opportunity cost than another country. Even if one country is absolutely better at producing everything, trade is mutually beneficial if each country specializes in goods where it has the lowest relative cost. Trade allows both countries to consume beyond their respective production possibility frontiers.",
    formula: null,
    example:
      "Country A can produce 4 cars or 8 wheat. Country B can produce 2 cars or 2 wheat. A has comparative advantage in cars (cost: 2 wheat), B in wheat (cost: 1 car = 1 wheat). Both gain by specializing.",
  },
  {
    id: "eco-014",
    subject: "Economics",
    topic: "Market Structures",
    question: "Perfect Competition — characteristics and long-run profit",
    answer:
      "Perfect competition is characterized by: (1) many buyers and sellers; (2) homogeneous (identical) products; (3) free entry and exit; (4) perfect information; (5) price-taking behavior (firms cannot influence price). In the long run, economic profit → zero, as high profits attract entry, increasing supply and driving down price until P = minimum average cost. The long-run supply curve is horizontal at minimum ATC.",
    formula:
      "Profit-maximizing output: P = MR = MC\nLong-run: P = MC = minimum ATC → Economic Profit = 0",
    example: null,
  },
  {
    id: "eco-015",
    subject: "Economics",
    topic: "Market Structures",
    question: "Monopoly — characteristics vs perfect competition",
    answer:
      "A monopolist is the sole seller of a product with no close substitutes and high barriers to entry. Unlike a perfectly competitive firm, the monopolist faces a downward-sloping demand curve and sets MR < P (marginal revenue is less than price). The monopolist produces where MR = MC and charges the price on the demand curve at that quantity, resulting in P > MC and positive economic profit in the long run. This leads to deadweight loss relative to perfect competition.",
    formula:
      "Monopolist sets Q where MR = MC, then reads price from demand curve.\nDeadweight Loss = area between demand and MC above monopoly Q",
    example: null,
  },

  // ─────────────────────────────────────────
  // FINANCIAL STATEMENT ANALYSIS (20 cards)
  // ─────────────────────────────────────────

  {
    id: "fsa-001",
    subject: "Financial Statement Analysis",
    topic: "Accounting Fundamentals",
    question: "Accounting Equation — fundamental identity",
    answer:
      "The accounting equation is the foundation of double-entry bookkeeping, ensuring that a company's assets are always financed by either liabilities (external creditors) or equity (owners). Every transaction affects at least two accounts, keeping the equation in balance. It underpins the balance sheet.",
    formula: "Assets = Liabilities + Owners' Equity",
    example:
      "Company borrows $100,000 (bank loan): Assets ↑ $100,000 (cash), Liabilities ↑ $100,000 (notes payable) → equation remains balanced.",
  },
  {
    id: "fsa-002",
    subject: "Financial Statement Analysis",
    topic: "Income Statement",
    question: "Income Statement Structure — key line items order",
    answer:
      "The income statement shows a company's revenues, expenses, and profit over a period. The key line items in order from top to bottom are: Revenue → Cost of Goods Sold (COGS) → Gross Profit → Operating Expenses (SG&A, R&D, D&A) → Operating Income (EBIT) → Interest Expense → Pre-tax Income (EBT) → Income Tax → Net Income. Understanding the structure helps analysts decompose profitability drivers.",
    formula:
      "Gross Profit = Revenue − COGS\nEBIT = Gross Profit − Operating Expenses\nNet Income = EBT − Tax",
    example: null,
  },
  {
    id: "fsa-003",
    subject: "Financial Statement Analysis",
    topic: "Cash Flow Statement",
    question:
      "Cash Flow from Operations (Indirect Method) — starting point and adjustments",
    answer:
      "The indirect method starts with Net Income (accrual basis) and adjusts for: (1) Non-cash charges: add back depreciation, amortization, and impairments; (2) Changes in working capital: increases in current assets are subtracted (use of cash), increases in current liabilities are added (source of cash). The result is CFO, reflecting actual cash generated from core business operations.",
    formula:
      "CFO = Net Income + D&A − ΔNWC\nΔNWC = Δ(Current Assets excl. Cash) − Δ(Current Liabilities excl. Debt)",
    example:
      "Net Income = $500K, D&A = $100K, AR increased by $50K, AP increased by $30K → CFO = 500 + 100 − 50 + 30 = $580K",
  },
  {
    id: "fsa-004",
    subject: "Financial Statement Analysis",
    topic: "Accounting Fundamentals",
    question: "Accrual vs Cash Accounting — key difference",
    answer:
      "Under accrual accounting, revenues are recognized when earned (regardless of cash receipt) and expenses are recognized when incurred (regardless of cash payment), matching revenues to the period they relate to. Under cash accounting, revenues and expenses are recorded only when cash is received or paid. Financial statements under IFRS and GAAP require accrual accounting; cash accounting is only acceptable for small businesses under certain jurisdictions.",
    formula: null,
    example:
      "Sale made in December, cash received in January: Accrual — record revenue in December. Cash — record in January.",
  },
  {
    id: "fsa-005",
    subject: "Financial Statement Analysis",
    topic: "Inventory",
    question:
      "FIFO vs LIFO — inventory cost and profit impact (rising prices)",
    answer:
      "Under rising prices: FIFO (First-In, First-Out) assumes older (cheaper) inventory is sold first, resulting in lower COGS, higher gross profit, higher taxes, and higher ending inventory value. LIFO (Last-In, First-Out) assumes newer (more expensive) inventory is sold first, resulting in higher COGS, lower gross profit, lower taxes, and lower ending inventory on the balance sheet. LIFO is prohibited under IFRS; permitted under US GAAP. FIFO better reflects current inventory values.",
    formula: null,
    example:
      "100 units at $10 (old), then 100 units at $15 (new). Sold 100 units. FIFO COGS=$1,000. LIFO COGS=$1,500. FIFO shows higher profit by $500.",
  },
  {
    id: "fsa-006",
    subject: "Financial Statement Analysis",
    topic: "Inventory",
    question: "LIFO Reserve — formula and use",
    answer:
      "The LIFO Reserve is the difference between the inventory value under FIFO and the inventory value under LIFO on the balance sheet. Companies using LIFO are required to disclose the LIFO reserve, allowing analysts to convert LIFO financials to FIFO for comparability. Adding the LIFO reserve to LIFO inventory gives the FIFO inventory value. Analysts must also adjust retained earnings and tax when converting.",
    formula:
      "FIFO Inventory = LIFO Inventory + LIFO Reserve\nFIFO COGS = LIFO COGS − ΔLIFO Reserve",
    example:
      "LIFO Inventory = $800K, LIFO Reserve = $150K → FIFO Inventory = $950K",
  },
  {
    id: "fsa-007",
    subject: "Financial Statement Analysis",
    topic: "Depreciation",
    question: "Straight-Line Depreciation — formula",
    answer:
      "Straight-line depreciation allocates the cost of an asset evenly over its useful life. It is the simplest method and results in equal depreciation charges each period. The asset is depreciated down to its residual (salvage) value, not to zero, unless the salvage value is zero. This method is most appropriate when the economic benefits of the asset are consumed evenly over time.",
    formula:
      "Annual Depreciation = (Cost − Salvage Value) / Useful Life",
    example:
      "Machine cost $10,000, salvage value $1,000, useful life 9 years → Annual D&A = (10,000−1,000)/9 = $1,000/year",
  },
  {
    id: "fsa-008",
    subject: "Financial Statement Analysis",
    topic: "Depreciation",
    question: "Double-Declining Balance — formula",
    answer:
      "Double-Declining Balance (DDB) is an accelerated depreciation method that front-loads depreciation charges. It ignores salvage value in the formula until the book value approaches salvage value, at which point depreciation stops. The depreciation rate is double the straight-line rate applied to the declining book value each period. Higher early depreciation reduces taxable income in early years.",
    formula:
      "DDB Rate = 2 / Useful Life\nDepreciation = DDB Rate × Beginning Book Value",
    example:
      "Cost=$10,000, Life=5yr, Rate=2/5=40%. Year 1: 40%×10,000=$4,000. Year 2: 40%×6,000=$2,400.",
  },
  {
    id: "fsa-009",
    subject: "Financial Statement Analysis",
    topic: "Profitability Analysis",
    question: "DuPont 3-Factor Decomposition — ROE formula",
    answer:
      "The 3-factor DuPont model decomposes Return on Equity into three drivers: net profit margin (profitability), asset turnover (efficiency), and financial leverage (use of debt). This decomposition helps analysts identify whether a change in ROE is due to operational improvements, asset efficiency, or changes in leverage. It reveals whether profitability is driven by sustainable or financial-engineering-based factors.",
    formula:
      "ROE = Net Profit Margin × Asset Turnover × Equity Multiplier\nROE = (Net Income/Sales) × (Sales/Assets) × (Assets/Equity)",
    example:
      "NI=$10M, Sales=$100M, Assets=$80M, Equity=$40M → ROE = 10% × 1.25 × 2.0 = 25%",
  },
  {
    id: "fsa-010",
    subject: "Financial Statement Analysis",
    topic: "Profitability Analysis",
    question: "DuPont 5-Factor Decomposition — ROE extended formula",
    answer:
      "The 5-factor DuPont model further decomposes the net profit margin into: tax burden (Net Income/EBT), interest burden (EBT/EBIT), and EBIT margin (EBIT/Sales). This allows analysts to isolate the impact of taxes, interest costs, and operating margins separately, providing a deeper picture of what drives changes in ROE.",
    formula:
      "ROE = (NI/EBT) × (EBT/EBIT) × (EBIT/Sales) × (Sales/Assets) × (Assets/Equity)",
    example:
      "Tax burden=0.75, Interest burden=0.90, EBIT margin=0.15, Asset turnover=1.2, Leverage=2.0 → ROE = 0.75×0.90×0.15×1.2×2.0 = 24.3%",
  },
  {
    id: "fsa-011",
    subject: "Financial Statement Analysis",
    topic: "Liquidity Ratios",
    question: "Current Ratio — formula and interpretation",
    answer:
      "The current ratio measures a company's ability to pay its short-term obligations (due within one year) with its short-term assets. A ratio above 1.0 means current assets exceed current liabilities, suggesting adequate short-term liquidity. A very high ratio may indicate inefficient use of assets. The ideal ratio varies by industry. It is less strict than the quick ratio because it includes inventory.",
    formula: "Current Ratio = Current Assets / Current Liabilities",
    example:
      "Current Assets = $500K, Current Liabilities = $250K → Current Ratio = 2.0x",
  },
  {
    id: "fsa-012",
    subject: "Financial Statement Analysis",
    topic: "Liquidity Ratios",
    question: "Quick Ratio — formula",
    answer:
      "The quick ratio (also called the acid-test ratio) is a more conservative measure of liquidity than the current ratio. It excludes inventory (which may not be quickly convertible to cash) and prepaid expenses from current assets. It measures the ability to meet short-term obligations with the most liquid assets. A quick ratio below 1.0 may signal liquidity risk.",
    formula:
      "Quick Ratio = (Cash + Short-Term Investments + Receivables) / Current Liabilities\nOr: Quick Ratio = (Current Assets − Inventory − Prepaid Expenses) / Current Liabilities",
    example:
      "Cash=$100K, Receivables=$150K, Inventory=$200K, CL=$300K → Quick = (100+150)/300 = 0.83x",
  },
  {
    id: "fsa-013",
    subject: "Financial Statement Analysis",
    topic: "Solvency Ratios",
    question: "Debt-to-Equity Ratio — formula",
    answer:
      "The debt-to-equity ratio measures the proportion of a company's financing that comes from creditors vs shareholders. A higher ratio indicates more financial leverage and higher financial risk. It is a key metric for assessing solvency and long-term financial stability. Analysts compare it within industry peer groups, as capital structure norms vary significantly by sector.",
    formula:
      "D/E Ratio = Total Debt / Total Shareholders' Equity",
    example:
      "Total Debt = $400K, Equity = $200K → D/E = 2.0x (creditors provide twice as much financing as equity holders)",
  },
  {
    id: "fsa-014",
    subject: "Financial Statement Analysis",
    topic: "Solvency Ratios",
    question: "Interest Coverage Ratio — formula",
    answer:
      "The interest coverage ratio (also called times interest earned) measures how many times a company can pay its interest expense from operating earnings. A higher ratio indicates greater capacity to service debt. A ratio below 1.5x is often considered a warning sign. It is widely used by creditors to assess the risk of lending.",
    formula:
      "Interest Coverage Ratio = EBIT / Interest Expense",
    example:
      "EBIT = $500K, Interest Expense = $100K → Coverage = 5.0x (can pay interest 5 times over)",
  },
  {
    id: "fsa-015",
    subject: "Financial Statement Analysis",
    topic: "Efficiency Ratios",
    question: "Asset Turnover Ratio — formula",
    answer:
      "Asset turnover measures how efficiently a company uses its total assets to generate revenue. A higher ratio indicates more efficient asset utilization. It varies widely by industry — capital-intensive industries (manufacturing) have low ratios, while service and retail businesses have high ratios. It is a key component of the DuPont ROE decomposition.",
    formula:
      "Asset Turnover = Revenue / Average Total Assets",
    example:
      "Revenue = $1,000K, Avg Assets = $800K → Asset Turnover = 1.25x",
  },
  {
    id: "fsa-016",
    subject: "Financial Statement Analysis",
    topic: "Profitability Ratios",
    question: "Gross Profit Margin — formula",
    answer:
      "Gross profit margin measures the percentage of revenue remaining after deducting the cost of goods sold. It reflects pricing power and the efficiency of production or procurement. A high gross margin means the company retains more from each dollar of sales before covering operating, interest, and tax expenses. Trends in gross margin often reveal competitive pressures or cost structure changes.",
    formula:
      "Gross Profit Margin = Gross Profit / Revenue = (Revenue − COGS) / Revenue",
    example:
      "Revenue = $1,000K, COGS = $600K → Gross Profit = $400K → GPM = 40%",
  },
  {
    id: "fsa-017",
    subject: "Financial Statement Analysis",
    topic: "Profitability Ratios",
    question: "Net Profit Margin — formula",
    answer:
      "Net profit margin measures the percentage of revenue that remains as net income after all expenses (including COGS, operating expenses, interest, and taxes) have been deducted. It is the 'bottom line' profitability measure. A higher net margin indicates greater ability to convert revenue into profit. Comparing across industries is less meaningful than comparing within an industry.",
    formula:
      "Net Profit Margin = Net Income / Revenue",
    example:
      "Net Income = $80K, Revenue = $1,000K → Net Margin = 8%",
  },
  {
    id: "fsa-018",
    subject: "Financial Statement Analysis",
    topic: "Profitability Ratios",
    question: "Return on Assets (ROA) — formula",
    answer:
      "Return on Assets measures how efficiently management uses a company's total assets to generate net income. A higher ROA indicates more efficient asset utilization. It is an important metric for comparing companies within the same industry. Note that some analysts use EBIT(1-t) in the numerator to exclude the effect of financial leverage and focus on operating asset efficiency.",
    formula:
      "ROA = Net Income / Average Total Assets",
    example:
      "Net Income = $100K, Avg Total Assets = $1,000K → ROA = 10%",
  },
  {
    id: "fsa-019",
    subject: "Financial Statement Analysis",
    topic: "Accounting Standards",
    question:
      "IFRS vs GAAP — 3 key differences (inventory, R&D, interest paid)",
    answer:
      "Key differences between IFRS and US GAAP: (1) Inventory: LIFO is prohibited under IFRS; permitted under US GAAP. (2) R&D costs: Under IFRS, development costs are capitalized (if certain criteria are met) while research costs are expensed; under US GAAP, both research and development costs are generally expensed immediately. (3) Interest paid (Cash Flow Statement): IFRS allows interest paid to be classified as operating OR financing; US GAAP requires interest paid in operating activities.",
    formula: null,
    example: null,
  },
  {
    id: "fsa-020",
    subject: "Financial Statement Analysis",
    topic: "Cash Flow",
    question: "Free Cash Flow to Firm (FCFF) from Net Income — formula",
    answer:
      "Free Cash Flow to the Firm (FCFF) is the cash available to all capital providers (debt and equity) after paying operating expenses and making necessary capital investments. It is derived from net income by adding back after-tax interest expense, non-cash charges, and subtracting net investment in fixed and working capital.",
    formula:
      "FCFF = NI + NCC + Int×(1−t) − ΔWC − CapEx\nwhere NCC = non-cash charges, Int = interest expense, t = tax rate",
    example:
      "NI=$500, D&A=$100, Int=$50, t=30%, ΔWC=$30, CapEx=$150 → FCFF = 500+100+35−30−150 = $455",
  },

  // ─────────────────────────────────────────
  // CORPORATE ISSUERS (15 cards)
  // ─────────────────────────────────────────

  {
    id: "ci-001",
    subject: "Corporate Issuers",
    topic: "Cost of Capital",
    question: "WACC — full formula with all components",
    answer:
      "Weighted Average Cost of Capital (WACC) is the required rate of return for the entire firm, weighting each source of capital by its proportion to total capital. It is used as the discount rate in firm valuation and capital budgeting. A project should be accepted only if its return exceeds the WACC.",
    formula:
      "WACC = wd × rd × (1−t) + wps × rps + we × re\nwhere: wd = weight of debt, rd = cost of debt, t = tax rate, wps = weight of preferred stock, rps = cost of preferred stock, we = weight of equity, re = cost of equity",
    example:
      "wd=40%, rd=6%, t=30%, we=60%, re=12% → WACC = 0.4×6%×0.7 + 0.6×12% = 1.68% + 7.2% = 8.88%",
  },
  {
    id: "ci-002",
    subject: "Corporate Issuers",
    topic: "Cost of Capital",
    question: "Cost of Equity (CAPM) — formula",
    answer:
      "The Capital Asset Pricing Model (CAPM) estimates the required return on equity based on the risk-free rate plus a risk premium proportional to the stock's systematic risk (beta). Beta measures how sensitive the stock's returns are to market movements. A beta of 1.0 means the stock moves exactly with the market; beta > 1 is more volatile than the market.",
    formula:
      "re = Rᶠ + β × (Rm − Rᶠ)\nwhere: Rᶠ = risk-free rate, β = beta, Rm − Rᶠ = equity risk premium (ERP)",
    example:
      "Rf=3%, β=1.2, ERP=6% → re = 3% + 1.2×6% = 3% + 7.2% = 10.2%",
  },
  {
    id: "ci-003",
    subject: "Corporate Issuers",
    topic: "Cost of Capital",
    question: "After-Tax Cost of Debt — formula",
    answer:
      "The after-tax cost of debt is the effective cost of debt financing after accounting for the tax deductibility of interest payments. Because interest expense reduces taxable income, the actual cost to the firm is less than the coupon rate. The tax shield on debt makes debt a cheaper source of financing compared to equity (which offers no tax deduction for dividends).",
    formula:
      "rd × (1 − t)\nwhere rd = pre-tax yield to maturity on debt, t = marginal tax rate",
    example:
      "rd = 8%, t = 30% → After-tax cost of debt = 8% × (1 − 0.30) = 5.6%",
  },
  {
    id: "ci-004",
    subject: "Corporate Issuers",
    topic: "Capital Structure Theory",
    question: "Modigliani-Miller Proposition I (no tax) — statement",
    answer:
      "MM Proposition I (no taxes) states that in a perfect capital market (no taxes, no bankruptcy costs, no information asymmetry), the value of a firm is independent of its capital structure. Financing with debt vs equity does not change the total value of the firm. The firm's value is determined solely by its operating cash flows and investment decisions, not by how those cash flows are divided between debt and equity holders.",
    formula: "V(Levered) = V(Unlevered) (in the absence of taxes)",
    example: null,
  },
  {
    id: "ci-005",
    subject: "Corporate Issuers",
    topic: "Capital Structure Theory",
    question: "Modigliani-Miller Proposition II (no tax) — statement",
    answer:
      "MM Proposition II (no taxes) states that the cost of equity rises linearly with leverage (the debt-to-equity ratio). As the firm increases debt, equity holders face higher financial risk and demand a higher return. However, the increased cost of equity exactly offsets the benefit of cheaper debt, keeping the WACC constant regardless of the capital structure.",
    formula:
      "re = r₀ + (r₀ − rd) × (D/E)\nwhere r₀ = unlevered cost of equity, rd = cost of debt, D/E = debt-to-equity",
    example:
      "r₀=10%, rd=6%, D/E=0.5 → re = 10% + (10%−6%)×0.5 = 12%",
  },
  {
    id: "ci-006",
    subject: "Corporate Issuers",
    topic: "Capital Structure Theory",
    question: "MM with Taxes — firm value formula",
    answer:
      "When corporate taxes are introduced, interest payments are tax deductible, creating a 'tax shield' that increases firm value with leverage. Under MM with taxes, the optimal capital structure is 100% debt (which is unrealistic due to financial distress costs). In practice, the trade-off theory balances the tax benefit of debt against the cost of financial distress.",
    formula:
      "V(Levered) = V(Unlevered) + t × D\nwhere t = corporate tax rate, D = market value of debt",
    example:
      "V(Unlevered) = $1,000K, t = 30%, D = $400K → V(Levered) = 1,000 + 0.30×400 = $1,120K",
  },
  {
    id: "ci-007",
    subject: "Corporate Issuers",
    topic: "Leverage",
    question: "Degree of Operating Leverage (DOL) — formula",
    answer:
      "The Degree of Operating Leverage measures the sensitivity of operating income (EBIT) to a change in sales. A higher DOL means a company has high fixed costs relative to variable costs, so that small changes in revenue produce large swings in operating income. Companies with high fixed costs have higher operating leverage.",
    formula:
      "DOL = %ΔEBIT / %ΔSales = (Sales − Variable Costs) / (Sales − Variable Costs − Fixed Costs) = Contribution Margin / EBIT",
    example:
      "Sales=$1,000, VC=$600, FC=$200, EBIT=$200 → DOL = (1000−600)/200 = 2.0x",
  },
  {
    id: "ci-008",
    subject: "Corporate Issuers",
    topic: "Leverage",
    question: "Degree of Financial Leverage (DFL) — formula",
    answer:
      "The Degree of Financial Leverage measures the sensitivity of EPS (or net income) to a change in EBIT. A higher DFL indicates more debt in the capital structure, which magnifies the impact of operating income changes on earnings per share. Fixed financial charges (interest) create financial leverage.",
    formula:
      "DFL = %ΔEPS / %ΔEBIT = EBIT / (EBIT − Interest)",
    example:
      "EBIT=$300K, Interest=$100K → DFL = 300/(300−100) = 1.5x",
  },
  {
    id: "ci-009",
    subject: "Corporate Issuers",
    topic: "Leverage",
    question: "Degree of Total Leverage (DTL) — formula",
    answer:
      "The Degree of Total Leverage combines operating and financial leverage to measure the overall sensitivity of EPS to changes in sales. It represents the combined effect of both fixed operating costs and fixed financial charges. A high DTL means the company's earnings are highly sensitive to revenue fluctuations.",
    formula:
      "DTL = DOL × DFL = %ΔEPS / %ΔSales",
    example:
      "DOL = 2.0x, DFL = 1.5x → DTL = 2.0 × 1.5 = 3.0x. A 10% rise in sales → 30% rise in EPS.",
  },
  {
    id: "ci-010",
    subject: "Corporate Issuers",
    topic: "Leverage",
    question: "Operating Breakeven — quantity formula",
    answer:
      "The operating breakeven quantity is the level of output at which operating income (EBIT) equals zero — where total revenue exactly covers total fixed and variable costs. Below breakeven, the firm has an operating loss; above it, the firm generates operating profit. Lower breakeven quantities indicate lower business risk.",
    formula:
      "Q_breakeven = Fixed Operating Costs / (Price per Unit − Variable Cost per Unit)\nQ_breakeven = FC / (P − VC)",
    example:
      "FC=$200K, P=$50/unit, VC=$30/unit → Q = 200,000/(50−30) = 10,000 units",
  },
  {
    id: "ci-011",
    subject: "Corporate Issuers",
    topic: "Working Capital Management",
    question: "Net Working Capital — formula",
    answer:
      "Net Working Capital (NWC) measures the difference between a company's current assets (excluding cash) and current liabilities (excluding short-term debt), representing the net short-term operating capital tied up in the business. Positive NWC means the company can fund its short-term operations; negative NWC may indicate liquidity risk. Increases in NWC represent cash outflows (investment).",
    formula:
      "NWC = Current Assets − Current Liabilities\n(Operational NWC: excludes cash, short-term investments and short-term debt)",
    example:
      "CA=$800K, CL=$500K → NWC = $300K",
  },
  {
    id: "ci-012",
    subject: "Corporate Issuers",
    topic: "Working Capital Management",
    question: "Cash Conversion Cycle — formula",
    answer:
      "The Cash Conversion Cycle (CCC) measures the number of days it takes a company to convert its investments in inventory and other resources into cash flows from sales. A shorter CCC means the company collects cash faster relative to how long it holds inventory and how long it takes to pay suppliers. A negative CCC (e.g., Amazon-like retailers) means suppliers effectively finance operations.",
    formula:
      "CCC = Days Sales Outstanding + Days Inventory Outstanding − Days Payable Outstanding\nCCC = DSO + DIO − DPO",
    example:
      "DSO=45, DIO=30, DPO=25 → CCC = 45+30−25 = 50 days",
  },
  {
    id: "ci-013",
    subject: "Corporate Issuers",
    topic: "Dividends and Capital Structure",
    question:
      "Dividend Discount Model (DDM) applicability in capital structure",
    answer:
      "The Dividend Discount Model values equity as the present value of all future dividends. In the context of capital structure, DDM reinforces that firm value is determined by cash flows to investors, not the form of financing. Under MM (no taxes), paying dividends vs repurchases does not affect value. In practice, dividend policy can signal management confidence, affect clientele, and interact with taxes.",
    formula:
      "P₀ = D₁ / (re − g)\nwhere D₁ = next period dividend, re = required return on equity, g = constant growth rate",
    example:
      "D₁=$2, re=10%, g=4% → P₀ = 2/(0.10−0.04) = $33.33",
  },
  {
    id: "ci-014",
    subject: "Corporate Issuers",
    topic: "Dividends and Capital Structure",
    question: "Share Repurchase vs Dividend — EPS effect",
    answer:
      "Share repurchases reduce the number of shares outstanding, mechanically increasing earnings per share (EPS) if net income is unchanged. Dividends do not change EPS (shares outstanding remain the same). However, both transactions represent returning cash to shareholders and reduce equity/assets by the same amount. If the P/E ratio remains constant, a buyback should increase share price proportionately to the EPS increase, all else equal.",
    formula:
      "EPS after buyback = Net Income / (Shares Outstanding − Shares Repurchased)",
    example:
      "NI=$1M, Shares=100K, Repurchase 10K shares at market price → New EPS = $1M/90K = $11.11 vs $10.00 before",
  },
  {
    id: "ci-015",
    subject: "Corporate Issuers",
    topic: "Capital Structure",
    question: "Capital Structure — pecking order theory summary",
    answer:
      "Pecking Order Theory (Myers & Majluf) posits that managers prefer financing sources in the following order due to information asymmetry: (1) Internal funds (retained earnings) — no information problem; (2) Debt — creditors have senior claims, less dilution signal; (3) Equity — issuing equity signals to the market that the stock is overvalued, causing the stock price to fall. Firms with high profitability tend to use less debt because they have ample internal funds.",
    formula: null,
    example:
      "Preferred order: Retained Earnings → Debt → Preferred Stock → Common Equity",
  },

  // ─────────────────────────────────────────
  // EQUITY INVESTMENTS (15 cards)
  // ─────────────────────────────────────────

  {
    id: "eq-001",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "Gordon Growth Model (GGM) — formula and assumptions",
    answer:
      "The Gordon Growth Model (constant growth DDM) values a stock as the present value of a perpetually growing stream of dividends. Key assumptions: (1) dividends grow at a constant rate g forever; (2) the required return (r) must exceed the growth rate (g); (3) the firm pays all excess cash as dividends. It is most appropriate for mature, stable companies with a consistent dividend policy.",
    formula:
      "P₀ = D₁ / (r − g) = D₀ × (1+g) / (r − g)",
    example:
      "D₀=$2.00, g=5%, r=10% → D₁=$2.10 → P₀ = 2.10/(0.10−0.05) = $42.00",
  },
  {
    id: "eq-002",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "Justified P/E Ratio — formula from GGM",
    answer:
      "The justified (intrinsic) P/E ratio is derived from the Gordon Growth Model and represents the fair P/E multiple based on fundamental drivers. A higher dividend payout ratio, higher sustainable growth rate, or lower required return → higher justified P/E. Comparing the justified P/E to the actual market P/E signals whether a stock is over or undervalued.",
    formula:
      "Justified P/E = P₀/E₁ = (D₁/E₁) / (r − g) = Payout Ratio / (r − g)",
    example:
      "Payout ratio=50%, r=10%, g=5% → Justified P/E = 0.50/(0.10−0.05) = 10x",
  },
  {
    id: "eq-003",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "Free Cash Flow to Equity (FCFE) — formula",
    answer:
      "Free Cash Flow to Equity is the cash available to common equity holders after all operating expenses, capital expenditures, and net debt financing (borrowing and repayments). FCFE is used in equity valuation as it represents what could be paid as dividends. It differs from FCFF by netting out debt financing flows.",
    formula:
      "FCFE = CFO − CapEx + Net Borrowing\n(Net Borrowing = New Debt Issued − Debt Repaid)",
    example:
      "CFO=$600K, CapEx=$200K, Net Borrowing=$50K → FCFE = 600−200+50 = $450K",
  },
  {
    id: "eq-004",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "Free Cash Flow to Firm (FCFF) — formula",
    answer:
      "Free Cash Flow to the Firm represents cash available to all capital providers (debt and equity holders) after meeting operating expenses and capital investment needs. FCFF is used in DCF valuation discounted at WACC to estimate firm value. It is independent of capital structure, making it useful for comparing firms with different leverage.",
    formula:
      "FCFF = EBIT × (1−t) + D&A − ΔWC − CapEx",
    example:
      "EBIT=$1,000K, t=30%, D&A=$150K, ΔWC=$50K, CapEx=$200K → FCFF = 700+150−50−200 = $600K",
  },
  {
    id: "eq-005",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "Enterprise Value (EV) — formula",
    answer:
      "Enterprise Value represents the total value of a company to all capital providers (both debt and equity), independent of the financing structure. It is often described as the 'acquisition price' of a business, because an acquirer would need to pay both the equity value and assume (or repay) all debt. Cash is subtracted because it could be used to pay off debt immediately.",
    formula:
      "EV = Market Cap + Total Debt + Preferred Stock + Minority Interest − Cash & Equivalents",
    example:
      "Market Cap=$1,000M, Debt=$400M, Cash=$100M → EV = 1,000+400−100 = $1,300M",
  },
  {
    id: "eq-006",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "EV/EBITDA — formula and use",
    answer:
      "EV/EBITDA is a valuation multiple that compares enterprise value to earnings before interest, taxes, depreciation and amortization. It is capital structure-neutral (uses EV, not market cap), and EBITDA approximates pre-investment operating cash flow. It is useful for comparing companies with different depreciation policies, leverage, or tax situations, and is especially common in leveraged buyout (LBO) analysis.",
    formula:
      "EV/EBITDA = Enterprise Value / EBITDA",
    example:
      "EV=$1,300M, EBITDA=$130M → EV/EBITDA = 10.0x",
  },
  {
    id: "eq-007",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "Price-to-Book (P/B) Ratio — formula",
    answer:
      "The P/B ratio compares the market price of equity to the book (accounting) value of equity per share. A P/B > 1 means the market values the firm more than its net assets, reflecting intangible assets, growth prospects, or high profitability. P/B < 1 may indicate distress or assets being worth more than the business. P/B is especially relevant for financial firms (banks, insurance companies).",
    formula:
      "P/B = Market Price per Share / Book Value per Share\nOr: P/B = Market Capitalization / Total Book Value of Equity",
    example:
      "Stock price=$40, BVPS=$25 → P/B = 40/25 = 1.6x",
  },
  {
    id: "eq-008",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "Price-to-Sales (P/S) Ratio — formula",
    answer:
      "The P/S ratio relates market capitalization to total revenues and is useful for valuing companies with negative earnings (startups, turnaround situations) where P/E is not meaningful. A lower P/S may indicate undervaluation or lower margins. Unlike P/E, it is not distorted by accounting choices related to expenses. It does not account for profitability, so two firms with same P/S but different margins have very different values.",
    formula:
      "P/S = Market Cap / Annual Revenue\nOr: P/S = Price per Share / Revenue per Share",
    example:
      "Market Cap=$500M, Revenue=$200M → P/S = 2.5x",
  },
  {
    id: "eq-009",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "Equity Risk Premium — definition and formula",
    answer:
      "The Equity Risk Premium (ERP) is the excess return that investing in the equity market provides over a risk-free rate. It compensates investors for the additional risk of holding equities vs risk-free government bonds. It is a key input in CAPM. Historical ERP (geometric mean of equity returns minus risk-free rate) and forward-looking ERP (derived from current market prices) differ in methodology.",
    formula:
      "ERP = Expected Market Return − Risk-Free Rate\nIn CAPM: re = Rᶠ + β × ERP",
    example:
      "Long-run equity return=9%, Rf=3% → ERP = 9%−3% = 6%",
  },
  {
    id: "eq-010",
    subject: "Equity Investments",
    topic: "Market Efficiency",
    question: "Weak Form Market Efficiency — definition",
    answer:
      "Weak form efficiency holds that current security prices fully reflect all past market data (price and volume history). Therefore, technical analysis — which attempts to predict future prices based on past price patterns — cannot generate consistent abnormal returns. Fundamental analysis and insider information may still provide an edge in weak form markets.",
    formula: null,
    example:
      "In a weak form efficient market, no investor can beat the market by looking at historical price charts or moving averages.",
  },
  {
    id: "eq-011",
    subject: "Equity Investments",
    topic: "Market Efficiency",
    question: "Semi-Strong Form Efficiency — definition",
    answer:
      "Semi-strong form efficiency holds that current security prices fully reflect all publicly available information, including financial statements, news, earnings announcements, and analyst reports. Neither technical analysis nor fundamental analysis can generate consistent excess returns. Only private (inside) information can provide an advantage in a semi-strong efficient market.",
    formula: null,
    example:
      "In a semi-strong efficient market, reading annual reports or acting on analyst upgrades cannot consistently beat the market.",
  },
  {
    id: "eq-012",
    subject: "Equity Investments",
    topic: "Market Efficiency",
    question: "Strong Form Efficiency — definition",
    answer:
      "Strong form efficiency holds that current security prices reflect all information — both public and private (inside) information. In a strong form efficient market, even insiders with access to material nonpublic information cannot consistently earn abnormal returns. Most evidence suggests markets are not strong form efficient, as insider trading prosecutions demonstrate insiders can profit from private information.",
    formula: null,
    example:
      "A strong form efficient market implies that even a CEO trading on undisclosed merger plans cannot profit abnormally.",
  },
  {
    id: "eq-013",
    subject: "Equity Investments",
    topic: "Equity Analysis",
    question: "Top-Down vs Bottom-Up Analysis — difference",
    answer:
      "Top-Down analysis starts with the macroeconomic environment (GDP, interest rates, inflation), then evaluates industries, and finally selects individual stocks. It is useful for identifying secular trends and sector rotation. Bottom-Up analysis focuses on individual company fundamentals regardless of macroeconomic conditions, seeking undervalued stocks based on earnings power, management quality, and competitive position. Most professional investors use a combination of both.",
    formula: null,
    example:
      "Top-down: Economic analysis → sector selection → stock pick. Bottom-up: Strong balance sheet → good management → fair valuation → buy.",
  },
  {
    id: "eq-014",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "Preferred Stock Valuation — formula (perpetuity)",
    answer:
      "Preferred stock pays a fixed dividend indefinitely (like a perpetuity) and has priority over common equity in dividends and liquidation. Because dividends are fixed and do not grow, the valuation formula simplifies to the perpetuity formula. The required rate of return reflects the risk of the preferred stock, which is typically between debt and common equity in risk level.",
    formula:
      "V_preferred = D_preferred / r_ps\nwhere D_preferred = fixed annual dividend, r_ps = required return on preferred",
    example:
      "Annual dividend=$5, rps=8% → V = $5/0.08 = $62.50",
  },
  {
    id: "eq-015",
    subject: "Equity Investments",
    topic: "Equity Valuation",
    question: "Sustainable Growth Rate — formula",
    answer:
      "The sustainable growth rate is the maximum rate at which a company can grow its earnings and dividends without changing its financial leverage (debt-to-equity ratio) or issuing new equity. It is a function of profitability (ROE) and how much earnings are retained (plowback ratio). A company growing faster than its sustainable rate must raise external capital.",
    formula:
      "g = ROE × Retention Ratio = ROE × (1 − Dividend Payout Ratio)\ng = ROE × b",
    example:
      "ROE=15%, Payout ratio=40% → b=60% → g = 15%×0.60 = 9% sustainable growth",
  },

  // ─────────────────────────────────────────
  // FIXED INCOME (18 cards)
  // ─────────────────────────────────────────

  {
    id: "fi-001",
    subject: "Fixed Income",
    topic: "Bond Pricing",
    question: "Bond Price — full formula (PV of coupons + PV of par)",
    answer:
      "A bond's price is the present value of all future cash flows: the periodic coupon payments plus the par value received at maturity. The discount rate used is the bond's yield to maturity (YTM). When YTM equals the coupon rate, the bond prices at par. When YTM > coupon rate, the bond prices at a discount; when YTM < coupon rate, the bond prices at a premium.",
    formula:
      "P = Σ [C / (1+y)^t] + [FV / (1+y)^N]\nP = C × [1 − (1+y)^(−N)] / y + FV / (1+y)^N",
    example:
      "5% annual coupon, FV=$1,000, N=3yr, YTM=6%: P = 50/1.06 + 50/1.1236 + 1050/1.1910 = $973.27",
  },
  {
    id: "fi-002",
    subject: "Fixed Income",
    topic: "Bond Pricing",
    question: "Current Yield — formula",
    answer:
      "Current yield is a simple measure of a bond's annual income relative to its market price. It ignores time value of money and does not account for capital gains or losses from buying at a premium or discount. It is always between the coupon rate and YTM: if bond is at discount, CY > coupon rate but < YTM; if at premium, CY < coupon rate but > YTM.",
    formula:
      "Current Yield = Annual Coupon Payment / Market Price",
    example:
      "Coupon=$80 (8% on $1,000 par), Price=$950 → CY = 80/950 = 8.42%",
  },
  {
    id: "fi-003",
    subject: "Fixed Income",
    topic: "Yield Measures",
    question: "Yield to Maturity (YTM) — definition and solving method",
    answer:
      "YTM is the internal rate of return of a bond held to maturity, assuming all coupon payments are reinvested at the YTM rate. It is the single discount rate that equates the PV of all future cash flows to the bond's current market price. YTM is usually solved iteratively (trial and error) or using a financial calculator. The reinvestment rate assumption means actual returns may differ from YTM.",
    formula:
      "Solve for y in: P = Σ [C / (1+y)^t] + FV / (1+y)^N",
    example:
      "Bond priced at $950, coupon=$80, FV=$1,000, N=5yr → solve IRR; YTM ≈ 9.16%",
  },
  {
    id: "fi-004",
    subject: "Fixed Income",
    topic: "Duration",
    question: "Macaulay Duration — formula and intuition",
    answer:
      "Macaulay Duration is the weighted average time (in years) to receive all cash flows from a bond, where weights are the present values of each cash flow as a proportion of the bond's price. It measures the effective maturity of a bond and gives the bond's interest rate sensitivity in a simple time unit. A zero-coupon bond's Macaulay Duration equals its maturity.",
    formula:
      "MacDur = Σ [t × PV(CFt)] / Bond Price\nwhere t = period, PV(CFt) = PV of cash flow at time t",
    example:
      "A 5-year zero-coupon bond has MacDur = 5.0 years. A 5-year 8% coupon bond has MacDur < 5 years.",
  },
  {
    id: "fi-005",
    subject: "Fixed Income",
    topic: "Duration",
    question: "Modified Duration — formula from Macaulay",
    answer:
      "Modified Duration adjusts Macaulay Duration to estimate the percentage change in bond price for a 1% (100 bps) change in yield. It is the primary measure of interest rate risk used in practice. A modified duration of 4 means a 1% rise in yields → approximately 4% fall in price. It assumes a linear price-yield relationship, which is an approximation (convexity captures the curvature).",
    formula:
      "ModDur = MacDur / (1 + y/m)\nwhere y = annual YTM, m = number of coupon payments per year",
    example:
      "MacDur=4.5yr, YTM=6% annual, semiannual coupons → ModDur = 4.5/(1+0.03) = 4.37yr",
  },
  {
    id: "fi-006",
    subject: "Fixed Income",
    topic: "Duration",
    question: "Price Change Approximation — using Modified Duration",
    answer:
      "The modified duration provides a linear approximation of the percentage change in bond price for a given change in yield. The approximation underestimates the actual price for yield decreases (because of positive convexity) and overestimates the price decline for yield increases. Adding the convexity adjustment improves accuracy.",
    formula:
      "%ΔP ≈ −ModDur × Δy\nIn terms of price: ΔP ≈ −ModDur × P × Δy",
    example:
      "ModDur=5, Bond Price=$1,000, Δy=+0.50% (50bps) → %ΔP ≈ −5×0.005 = −2.5% → ΔP ≈ −$25",
  },
  {
    id: "fi-007",
    subject: "Fixed Income",
    topic: "Duration",
    question: "Convexity Adjustment — formula",
    answer:
      "Convexity measures the curvature of the price-yield relationship. It captures the fact that the price-yield relationship is curved, not linear. Positive convexity means the bond price rises more than estimated by duration when yields fall, and falls less than estimated when yields rise. Adding the convexity adjustment to the duration-based estimate improves precision.",
    formula:
      "Full %ΔP ≈ −ModDur×Δy + ½×Convexity×(Δy)²",
    example:
      "ModDur=5, Convexity=30, Δy=+0.01 → %ΔP ≈ −5×0.01 + 0.5×30×(0.01)² = −5%+0.15% = −4.85%",
  },
  {
    id: "fi-008",
    subject: "Fixed Income",
    topic: "Bond Pricing",
    question:
      "Price-Yield Relationship — inverse relationship explanation",
    answer:
      "Bond prices and yields move in opposite directions. When market interest rates (yields) rise, new bonds offer higher coupons, making existing bonds with lower fixed coupons less attractive — their prices must fall to make their total return competitive. Conversely, when yields fall, existing bonds with higher coupons become more valuable. The relationship is not linear but convex — price rises more when yields fall than it falls when yields rise by the same amount.",
    formula: "P = f(y): as y ↑, P ↓; as y ↓, P ↑",
    example:
      "A bond yielding 5% prices at $1,000. If market rates rise to 6%, the bond's price must fall below $1,000 to compensate new investors.",
  },
  {
    id: "fi-009",
    subject: "Fixed Income",
    topic: "Yield Measures",
    question: "Spot Rate — definition",
    answer:
      "A spot rate is the yield to maturity of a zero-coupon bond for a specific maturity. It represents the market's required rate of return for lending money for exactly that time period with no intermediate cash flows. Spot rates form the spot rate curve (zero-coupon yield curve), which is the most accurate curve for pricing any bond by discounting each cash flow at its appropriate maturity spot rate.",
    formula:
      "Bond Price = C₁/(1+S₁) + C₂/(1+S₂)² + … + (Cₙ+FV)/(1+Sₙ)ⁿ",
    example:
      "1-yr spot=3%, 2-yr spot=4%. 2-yr 5% coupon bond: P = 50/1.03 + 1050/1.04² = 48.54+970.78 = $1,019.32",
  },
  {
    id: "fi-010",
    subject: "Fixed Income",
    topic: "Yield Measures",
    question: "Forward Rate — formula from spot rates",
    answer:
      "A forward rate is the interest rate agreed upon today for a loan that begins at a future date. Forward rates are implied by the relationship between current spot rates of different maturities. The notation f(j,k) means the k-year rate j years from now. Forward rates are used in pricing interest rate derivatives and assessing future rate expectations.",
    formula:
      "(1 + S_A+B)^(A+B) = (1 + S_A)^A × (1 + f(A,B))^B\nSolving: f(A,B) = [(1+S_{A+B})^(A+B) / (1+S_A)^A]^(1/B) − 1",
    example:
      "S₁=3%, S₂=4% → f(1,1) = [(1.04)²/(1.03)]^1 − 1 = [1.0816/1.03]−1 = 5.01%",
  },
  {
    id: "fi-011",
    subject: "Fixed Income",
    topic: "Yield Measures",
    question: "Bootstrapping — process description",
    answer:
      "Bootstrapping is the process of constructing a zero-coupon (spot rate) curve from the prices of coupon-bearing bonds. Starting with the shortest maturity bond (which has only one cash flow, so its spot rate equals its YTM), each subsequent maturity's spot rate is derived sequentially by solving for the unknown spot rate that prices the bond correctly, given all previously determined shorter-maturity spot rates.",
    formula:
      "Solve for Sₙ given bond price and all S₁ through S_{n-1} spot rates from earlier bonds.",
    example:
      "1yr bond YTM=3% → S₁=3%. 2yr 5% coupon priced at $1,019.32 → using S₁=3%, solve for S₂=4%.",
  },
  {
    id: "fi-012",
    subject: "Fixed Income",
    topic: "Yield Curve",
    question: "Yield Curve Shapes — normal, inverted, flat meanings",
    answer:
      "Normal (upward-sloping) yield curve: long-term rates > short-term rates; market expects growth and moderate inflation; investors demand higher rates for longer maturities to compensate for interest rate risk and inflation uncertainty. Inverted (downward-sloping) yield curve: short-term rates > long-term rates; typically signals a recession is expected, as the market anticipates rate cuts. Flat yield curve: similar rates across maturities; signals economic transition, often occurring between normal and inverted.",
    formula: null,
    example:
      "US Treasury curve inverted in 2022−2023, preceding economic slowdown concerns.",
  },
  {
    id: "fi-013",
    subject: "Fixed Income",
    topic: "Yield Spreads",
    question:
      "Yield Spread — definition and types (G-spread, Z-spread, OAS)",
    answer:
      "Yield spread is the difference between a bond's yield and a benchmark yield, compensating investors for credit risk, liquidity risk, and option risk. G-spread: yield spread over an interpolated government bond yield of same maturity — simple but ignores the shape of the curve. Z-spread (zero-volatility spread): constant spread added to each spot rate on the risk-free spot curve to make the PV of cash flows equal to the bond's price — more precise. OAS (Option-Adjusted Spread): Z-spread minus the value of any embedded options.",
    formula:
      "G-spread = YTM_bond − YTM_govt\nZ-spread: P = Σ CFt / (1 + St + Z)^t\nOAS = Z-spread − Option Value",
    example: null,
  },
  {
    id: "fi-014",
    subject: "Fixed Income",
    topic: "Yield Spreads",
    question: "OAS vs Z-Spread — key difference",
    answer:
      "The Z-spread is the constant spread added to risk-free spot rates to price a bond, incorporating credit and liquidity risk plus the cost of any embedded options. The OAS removes the value of embedded options from the Z-spread, revealing the 'pure' credit and liquidity compensation. For a callable bond, OAS < Z-spread (the issuer's call option has value, reducing the spread available to investors). For a putable bond, OAS > Z-spread.",
    formula:
      "OAS = Z-spread − Option Cost (for callable bond)\nOAS = Z-spread + Option Value (for putable bond)",
    example:
      "Z-spread=150bps, call option value=40bps → OAS = 150−40 = 110bps",
  },
  {
    id: "fi-015",
    subject: "Fixed Income",
    topic: "Bond Features",
    question: "Callable Bond — price vs straight bond",
    answer:
      "A callable bond gives the issuer the right to redeem the bond before maturity. Since this option benefits the issuer, callable bonds must offer higher yields (lower prices) than otherwise identical straight (option-free) bonds to compensate investors for the risk of early redemption. Callable bond price = Straight bond price − Call option value. When interest rates fall, the call option becomes more valuable to the issuer, limiting the price appreciation of callable bonds (negative convexity).",
    formula:
      "Callable Bond Price = Straight Bond Price − Value of Call Option",
    example:
      "Straight bond=$1,050, Call option value=$30 → Callable bond price = $1,020",
  },
  {
    id: "fi-016",
    subject: "Fixed Income",
    topic: "Duration",
    question: "Duration of a Portfolio — formula",
    answer:
      "The duration of a bond portfolio is the market-value-weighted average of the durations of individual bonds in the portfolio. A portfolio manager can adjust overall interest rate sensitivity by changing the weights of longer or shorter duration bonds. Increasing portfolio duration increases sensitivity to interest rate changes.",
    formula:
      "Port. Duration = Σ (MVᵢ / MV_portfolio) × Durationᵢ",
    example:
      "Bond A: MV=$600K, Dur=5yr; Bond B: MV=$400K, Dur=3yr → Port Dur = 0.6×5 + 0.4×3 = 4.2yr",
  },
  {
    id: "fi-017",
    subject: "Fixed Income",
    topic: "Duration",
    question: "Coupon Effect on Duration — relationship",
    answer:
      "Higher coupon rates result in lower duration, all else equal. This is because a higher coupon means a larger proportion of the bond's total cash flows are received earlier (as coupons), shifting the weighted-average time of cash flows toward the present. A zero-coupon bond has the highest duration equal to its maturity (since all cash flows arrive only at maturity). Lower coupons → higher duration → greater interest rate sensitivity.",
    formula: null,
    example:
      "Two 10-year bonds: 0% coupon (duration=10yr) vs 8% coupon (duration≈7.5yr). Higher coupon → lower duration.",
  },
  {
    id: "fi-018",
    subject: "Fixed Income",
    topic: "Credit Risk",
    question:
      "Credit Risk — probability of default × loss given default",
    answer:
      "Credit risk is the risk that a borrower will fail to make required debt payments. The expected loss framework decomposes credit risk into two components: (1) Probability of Default (PD) — the likelihood the borrower defaults; and (2) Loss Given Default (LGD) — the percentage of the exposure that is lost upon default, equal to 1 minus the recovery rate. Credit spreads in bond yields compensate investors for expected losses and uncertainty.",
    formula:
      "Expected Loss = PD × LGD × Exposure\nLGD = 1 − Recovery Rate",
    example:
      "PD=2%, LGD=60%, Exposure=$1,000,000 → Expected Loss = 0.02×0.60×1,000,000 = $12,000",
  },

  // ─────────────────────────────────────────
  // DERIVATIVES (15 cards)
  // ─────────────────────────────────────────

  {
    id: "der-001",
    subject: "Derivatives",
    topic: "Forward Contracts",
    question: "Forward Price — formula (no dividends)",
    answer:
      "The no-arbitrage forward price is the spot price of the asset compounded at the risk-free rate for the contract period. If the forward price deviated, arbitrageurs could earn riskless profits. For assets with no cash flows or carrying costs, the only adjustment is the cost of financing (risk-free rate).",
    formula:
      "F₀ = S₀ × (1 + r)^T\nContinuous: F₀ = S₀ × e^(rT)",
    example:
      "S₀=$100, r=5% annual, T=1yr → F₀ = 100×1.05 = $105",
  },
  {
    id: "der-002",
    subject: "Derivatives",
    topic: "Forward Contracts",
    question: "Forward Price — formula (with dividends)",
    answer:
      "When the underlying asset pays dividends (or has a convenience yield), the forward price is adjusted downward by the present value of dividends (or benefit) expected during the contract life. Dividends reduce the forward price because the owner of the physical asset receives them, but the forward buyer does not.",
    formula:
      "F₀ = (S₀ − PV of Dividends) × (1 + r)^T\nContinuous: F₀ = S₀ × e^((r−q)T)\nwhere q = continuous dividend yield",
    example:
      "S₀=$100, r=5%, T=1yr, PV(Dividends)=$3 → F₀ = (100−3)×1.05 = $101.85",
  },
  {
    id: "der-003",
    subject: "Derivatives",
    topic: "Forward Contracts",
    question: "Long Forward Payoff at Expiration — formula",
    answer:
      "The long party in a forward contract agrees to buy the underlying asset at the forward price (F₀) at expiration. At expiration, the long profits if the spot price (S_T) exceeds the forward price (they can buy below market price) and loses if S_T < F₀. The long position gains symmetrically with price increases and loses symmetrically with price decreases.",
    formula:
      "Long Forward Payoff = S_T − F₀",
    example:
      "F₀=$105, S_T=$115 → Payoff = 115−105 = +$10 profit for long. S_T=$95 → Payoff = 95−105 = −$10 loss.",
  },
  {
    id: "der-004",
    subject: "Derivatives",
    topic: "Forward Contracts",
    question: "Short Forward Payoff at Expiration — formula",
    answer:
      "The short party in a forward contract agrees to sell the underlying asset at the forward price at expiration. The short profits when the spot price falls below the forward price (they can sell above market) and loses when the spot price rises above the forward price. Short forward gains are the mirror image of long forward gains.",
    formula:
      "Short Forward Payoff = F₀ − S_T",
    example:
      "F₀=$105, S_T=$90 → Payoff = 105−90 = +$15 profit for short. S_T=$120 → Payoff = 105−120 = −$15 loss.",
  },
  {
    id: "der-005",
    subject: "Derivatives",
    topic: "Options",
    question: "Call Option Payoff (Long) — formula",
    answer:
      "A long call option gives the holder the right (but not obligation) to buy the underlying asset at the strike price (X). The holder exercises only when S_T > X. Maximum loss is limited to the premium paid; profit is unlimited. The payoff at expiration ignores the premium paid; profit/loss = payoff − premium.",
    formula:
      "Payoff = max(S_T − X, 0)\nProfit = max(S_T − X, 0) − Call Premium",
    example:
      "X=$50, S_T=$65, Premium=$3 → Payoff = max(65−50,0) = $15. Profit = 15−3 = $12",
  },
  {
    id: "der-006",
    subject: "Derivatives",
    topic: "Options",
    question: "Put Option Payoff (Long) — formula",
    answer:
      "A long put option gives the holder the right (but not obligation) to sell the underlying asset at the strike price (X). The holder exercises only when S_T < X (spot is below strike). Maximum profit = X − Premium (when S_T = 0); maximum loss = premium paid. Long puts are used for downside protection (hedging) or speculating on price declines.",
    formula:
      "Payoff = max(X − S_T, 0)\nProfit = max(X − S_T, 0) − Put Premium",
    example:
      "X=$50, S_T=$38, Premium=$4 → Payoff = max(50−38,0) = $12. Profit = 12−4 = $8",
  },
  {
    id: "der-007",
    subject: "Derivatives",
    topic: "Options",
    question: "Put-Call Parity — formula",
    answer:
      "Put-Call Parity establishes the no-arbitrage relationship between European call prices, put prices, the underlying asset price, and the present value of the strike price. If parity is violated, arbitrage opportunities arise. It shows that a protective put (stock + put) is equivalent to a fiduciary call (call + PV of strike in risk-free asset).",
    formula:
      "C + PV(X) = P + S₀\nEquivalently: C − P = S₀ − PV(X)\nwhere PV(X) = X / (1+r)^T",
    example:
      "S₀=$100, X=$100, r=5%, T=1yr, PV(X)=$95.24. If C=$10, then P = C + PV(X) − S₀ = 10+95.24−100 = $5.24",
  },
  {
    id: "der-008",
    subject: "Derivatives",
    topic: "Options",
    question: "Intrinsic Value of Call — formula",
    answer:
      "The intrinsic value of a call option is the immediate exercise value — how much the option would be worth if exercised right now. A call is in-the-money (ITM) when S > X, at-the-money (ATM) when S = X, and out-of-the-money (OTM) when S < X. The total option price = intrinsic value + time value. The intrinsic value is never negative (you simply don't exercise).",
    formula:
      "Call Intrinsic Value = max(S − X, 0)",
    example:
      "S=$60, X=$55 → Intrinsic Value = max(60−55,0) = $5. S=$50, X=$55 → Intrinsic = $0",
  },
  {
    id: "der-009",
    subject: "Derivatives",
    topic: "Options",
    question: "Intrinsic Value of Put — formula",
    answer:
      "The intrinsic value of a put option is the immediate exercise value — how much the put would be worth if exercised immediately. A put is in-the-money when X > S (stock below strike), at-the-money when S = X, and out-of-the-money when S > X. Intrinsic value cannot be negative; the option simply goes unexercised.",
    formula:
      "Put Intrinsic Value = max(X − S, 0)",
    example:
      "X=$55, S=$45 → Intrinsic = max(55−45,0) = $10. S=$60, X=$55 → Intrinsic = $0",
  },
  {
    id: "der-010",
    subject: "Derivatives",
    topic: "Options",
    question: "Option Time Value — formula",
    answer:
      "Time value is the portion of an option's price that exceeds its intrinsic value. It reflects the probability that the option will become more valuable before expiration. Time value is always non-negative and decays as expiration approaches (theta decay). At expiration, time value = 0 and option price = intrinsic value.",
    formula:
      "Time Value = Option Price − Intrinsic Value",
    example:
      "Call priced at $8, S=$60, X=$55 → Intrinsic = $5 → Time Value = 8−5 = $3",
  },
  {
    id: "der-011",
    subject: "Derivatives",
    topic: "Options",
    question: "Delta — definition (calls vs puts)",
    answer:
      "Delta measures the change in an option's price for a $1 change in the price of the underlying asset. Call delta ranges from 0 to +1 (call price rises when stock rises). Put delta ranges from −1 to 0 (put price falls when stock rises). At-the-money options have delta ≈ +0.50 for calls and ≈ −0.50 for puts. Deep ITM options have delta ≈ ±1; deep OTM options have delta ≈ 0.",
    formula:
      "ΔCall = ΔC / ΔS → range [0, +1]\nΔPut = ΔP / ΔS → range [−1, 0]\nΔCall − ΔPut = 1 (from put-call parity)",
    example:
      "Stock rises by $1. Call delta=0.60 → call price ≈ +$0.60. Put delta=−0.40 → put price ≈ −$0.40.",
  },
  {
    id: "der-012",
    subject: "Derivatives",
    topic: "Options Strategies",
    question: "Covered Call — strategy and payoff",
    answer:
      "A covered call is created by holding a long position in the underlying asset and selling (writing) a call option on the same asset. The call premium received generates income, capping the upside. The strategy is suitable for investors who are mildly bullish or neutral and wish to generate income. Maximum profit is capped at (X − S₀ + premium); maximum loss is (S₀ − premium) if stock falls to zero.",
    formula:
      "Covered Call Payoff = S_T − max(S_T − X, 0) + C_premium\nMax Profit = X − S₀ + C_premium\nBreakeven = S₀ − C_premium",
    example:
      "Long stock at $50, sell call X=$55 for $3. If S_T=$60: payoff=60−5+3=$58. Max profit=55−50+3=$8.",
  },
  {
    id: "der-013",
    subject: "Derivatives",
    topic: "Options Strategies",
    question: "Protective Put — strategy and payoff",
    answer:
      "A protective put is created by holding the underlying asset and buying a put option. The put provides downside protection (portfolio insurance) — if the stock falls, the put increases in value to offset losses. Maximum loss is limited to (S₀ − X + put premium). The strategy allows participation in upside while limiting downside, at the cost of the put premium.",
    formula:
      "Protective Put Payoff = S_T + max(X − S_T, 0) − P_premium\nMin Value = X − P_premium\nBreakeven = S₀ + P_premium",
    example:
      "Long stock at $50, buy put X=$48 for $2. If S_T=$30: value=30+(48−30)−2=$46. Max loss=50−48+2=$4.",
  },
  {
    id: "der-014",
    subject: "Derivatives",
    topic: "Swaps",
    question: "Interest Rate Swap — plain vanilla mechanics",
    answer:
      "A plain vanilla interest rate swap is an agreement between two parties to exchange fixed-rate interest payments for floating-rate interest payments on a notional principal amount. The notional principal is not exchanged. The fixed-rate payer pays fixed and receives floating (SOFR or LIBOR historically); the fixed-rate receiver does the opposite. Swaps are used to manage interest rate risk — e.g., a floating-rate borrower can swap to fixed exposure.",
    formula:
      "Net Payment (Fixed Payer) = (Fixed Rate − Floating Rate) × Notional × Days/360",
    example:
      "Notional=$10M, Fixed=4%, SOFR=3% → Net payment from fixed payer = (4%−3%)×$10M = $100,000 per year (fixed payer pays net).",
  },
  {
    id: "der-015",
    subject: "Derivatives",
    topic: "Futures vs Forwards",
    question: "Futures vs Forwards — 4 key differences",
    answer:
      "Four key differences: (1) Standardization: Futures are standardized exchange-traded contracts; forwards are customized OTC contracts. (2) Counterparty risk: Futures have minimal counterparty risk due to the clearinghouse acting as counterparty; forwards carry counterparty (credit) risk. (3) Marking-to-market: Futures are marked-to-market daily with margin calls; forwards settle only at expiration. (4) Liquidity: Futures are highly liquid and can be easily offset; forwards are illiquid and difficult to exit early.",
    formula: null,
    example: null,
  },

  // ─────────────────────────────────────────
  // ALTERNATIVE INVESTMENTS (12 cards)
  // ─────────────────────────────────────────

  {
    id: "alt-001",
    subject: "Alternative Investments",
    topic: "Real Estate",
    question: "Capitalization Rate (Cap Rate) — formula and use",
    answer:
      "The capitalization rate converts a property's annual net operating income (NOI) into an estimate of value. A higher cap rate implies higher risk and/or lower growth expectations, resulting in a lower value. Cap rates vary by property type, location, and market conditions. The cap rate is analogous to the earnings yield (E/P ratio) for equities.",
    formula:
      "Cap Rate = NOI / Property Value\nOr: Property Value = NOI / Cap Rate",
    example:
      "NOI=$100,000, Cap Rate=5% → Property Value = 100,000/0.05 = $2,000,000",
  },
  {
    id: "alt-002",
    subject: "Alternative Investments",
    topic: "Real Estate",
    question: "Net Operating Income (NOI) — formula",
    answer:
      "NOI is the annual income generated by a property after deducting all operating expenses, but before deducting debt service (mortgage payments), depreciation, and income taxes. It represents the property's ability to generate cash flow from operations. NOI is the starting point for commercial real estate valuation.",
    formula:
      "NOI = Gross Potential Rental Income − Vacancy & Collection Loss − Operating Expenses\n(Operating expenses include maintenance, insurance, property taxes, management fees — NOT mortgage or depreciation)",
    example:
      "Gross rent=$200K, Vacancy loss=$10K, Operating expenses=$90K → NOI = 200−10−90 = $100K",
  },
  {
    id: "alt-003",
    subject: "Alternative Investments",
    topic: "Real Estate",
    question: "Property Value (Income Approach) — formula",
    answer:
      "The income approach values commercial real estate by capitalizing stabilized net operating income at the market cap rate. It is the most widely used valuation method for income-producing properties. The cap rate is typically derived from recent comparable transactions in the market.",
    formula:
      "Property Value = NOI / Cap Rate",
    example:
      "NOI=$500,000, Market Cap Rate=6.25% → Value = 500,000/0.0625 = $8,000,000",
  },
  {
    id: "alt-004",
    subject: "Alternative Investments",
    topic: "Private Equity & Hedge Funds",
    question: "Management Fee vs Performance Fee — definitions",
    answer:
      "Management Fee is a periodic fee (typically 1−2% of AUM per year) charged regardless of performance, covering fund operating costs and manager compensation. Performance Fee (Incentive Fee or Carried Interest) is charged as a percentage (typically 20%) of profits earned above a benchmark or hurdle rate. The '2 and 20' structure (2% management + 20% performance) was a common benchmark for hedge funds and PE funds.",
    formula:
      "Total Fee = Management Fee + max(Incentive Fee × (Return − Hurdle), 0)",
    example:
      "AUM=$100M, 2% management fee=$2M/yr. Return=25%, hurdle=8%, 20% carry → Incentive = 20%×(25%−8%)×$100M = $3.4M",
  },
  {
    id: "alt-005",
    subject: "Alternative Investments",
    topic: "Private Equity & Hedge Funds",
    question: "Hurdle Rate — definition and hard vs soft hurdle",
    answer:
      "The hurdle rate is the minimum return a fund must achieve before the manager earns a performance fee. Hard hurdle: the manager earns incentive fees only on returns above the hurdle rate — no catch-up. Soft hurdle (preferred return with catch-up): once the hurdle is exceeded, the manager earns fees on all profits (not just the excess), catching up to the agreed profit-sharing ratio.",
    formula:
      "Hard hurdle: Incentive Fee = % × (Return − Hurdle Rate)\nSoft hurdle: Once hurdle cleared, manager earns fees on total returns until catch-up",
    example:
      "Hurdle=8%, return=15%, profit share=20%. Hard: Incentive on (15%−8%)=7%. Soft: full 20% on 15% after catch-up.",
  },
  {
    id: "alt-006",
    subject: "Alternative Investments",
    topic: "Private Equity",
    question: "High-Water Mark — definition and investor protection role",
    answer:
      "A high-water mark (HWM) is the highest cumulative net asset value previously achieved by a fund. Performance fees are only charged when the fund's NAV exceeds the previous high-water mark. This protects investors from paying twice for the same performance — if a fund loses value and then recovers, no incentive fee is charged until the previous peak is surpassed. It aligns manager incentives with sustained performance.",
    formula:
      "Performance Fee charged only if: Current NAV > High-Water Mark",
    example:
      "HWM=$110M. Fund falls to $90M (no fee). Fund recovers to $115M → Incentive fee charged on $5M (115−110) above HWM.",
  },
  {
    id: "alt-007",
    subject: "Alternative Investments",
    topic: "Private Equity",
    question: "TVPI (Total Value to Paid-In) — formula",
    answer:
      "TVPI measures the total value created by a PE fund relative to the capital called from investors. It includes both distributions already paid to investors and the residual (unrealized) value of the portfolio. TVPI > 1.0x means the fund has returned more than investors put in (total value). It is the most comprehensive performance metric for a PE fund.",
    formula:
      "TVPI = (Distributions + Residual Value) / Paid-In Capital = DPI + RVPI",
    example:
      "Distributions=$60M, Residual Value=$80M, Paid-In=$100M → TVPI = (60+80)/100 = 1.40x",
  },
  {
    id: "alt-008",
    subject: "Alternative Investments",
    topic: "Private Equity",
    question: "DPI (Distributions to Paid-In) — formula",
    answer:
      "DPI measures the realized return of a PE fund — how much cash has been distributed back to investors relative to the capital they contributed. A DPI > 1.0x means investors have received more cash than they invested. It only counts actual cash distributions, not unrealized gains, making it a concrete measure of 'money back in pocket.'",
    formula:
      "DPI = Cumulative Distributions / Paid-In Capital",
    example:
      "Cumulative distributions=$120M, Paid-In capital=$100M → DPI = 1.20x (investors have received back 120% of invested capital)",
  },
  {
    id: "alt-009",
    subject: "Alternative Investments",
    topic: "Private Equity",
    question: "RVPI (Residual Value to Paid-In) — formula",
    answer:
      "RVPI (Residual Value to Paid-In) measures the unrealized value remaining in the fund relative to paid-in capital. It represents the 'paper value' of portfolio companies not yet exited. High RVPI is common in early-stage funds where most investments are still held. RVPI + DPI = TVPI. As a fund matures, RVPI should decline and DPI should rise.",
    formula:
      "RVPI = Residual (Net Asset) Value / Paid-In Capital",
    example:
      "NAV=$80M, Paid-In=$100M → RVPI = 0.80x. DPI=0.60x → TVPI = 0.60+0.80 = 1.40x",
  },
  {
    id: "alt-010",
    subject: "Alternative Investments",
    topic: "Private Equity",
    question: "Private Equity Stages — Venture / Growth / Buyout definitions",
    answer:
      "Venture Capital (VC): Invests in early-stage startups with unproven business models; very high risk, potential for very high returns; minority stake typically. Growth Equity: Invests in established, profitable companies with proven business models seeking capital to scale; moderate risk; minority or majority stake. Leveraged Buyouts (LBO): Acquires mature companies using significant debt financing to boost equity returns; focus on operational improvement and deleveraging; majority control.",
    formula: null,
    example:
      "VC: pre-revenue startup. Growth: $50M revenue company expanding to new markets. LBO: acquiring a $500M mature consumer brand with 60% debt financing.",
  },
  {
    id: "alt-011",
    subject: "Alternative Investments",
    topic: "Hedge Funds",
    question:
      "Hedge Fund Strategies — Long/Short, Global Macro, Event-Driven",
    answer:
      "Long/Short Equity: Takes long positions in undervalued stocks and short positions in overvalued stocks; reduces market exposure, isolates stock-selection alpha. Global Macro: Takes positions in currencies, interest rates, equities, and commodities based on macroeconomic views (e.g., exchange rate movements, central bank policy). Event-Driven: Profits from corporate events such as mergers (merger arbitrage), restructurings, bankruptcies, and spin-offs; less correlated with broad market.",
    formula: null,
    example:
      "Global Macro example: George Soros shorting the British pound in 1992 (Black Wednesday), profiting from the UK's forced exit from ERM.",
  },
  {
    id: "alt-012",
    subject: "Alternative Investments",
    topic: "Commodities",
    question: "Commodities — key characteristics vs financial assets",
    answer:
      "Commodities are physical goods (oil, gold, wheat, copper) with returns driven by supply/demand fundamentals, storage costs, and convenience yields. Key differences from financial assets: (1) No cash flows — commodities generate no dividends or interest; return is from price appreciation and roll yield; (2) Storage costs — holding physical commodities incurs storage, insurance, and transport costs; (3) Convenience yield — benefits from holding physical commodity (e.g., production continuity); (4) Inflation hedge — commodity prices tend to rise with inflation.",
    formula:
      "Total Return = Spot Return + Roll Yield + Collateral Return",
    example:
      "Gold produces no income; its total return = price appreciation ± roll yield from futures curve.",
  },

  // ─────────────────────────────────────────
  // PORTFOLIO MANAGEMENT (15 cards)
  // ─────────────────────────────────────────

  {
    id: "pm-001",
    subject: "Portfolio Management",
    topic: "Portfolio Theory",
    question: "Expected Return of a Portfolio (2 assets) — formula",
    answer:
      "The expected return of a two-asset portfolio is the weighted average of the individual assets' expected returns, where weights reflect each asset's proportion of total portfolio value. There is no diversification benefit for expected returns — they combine linearly. Diversification only reduces risk (variance), not expected return.",
    formula:
      "E(Rₚ) = w₁ × E(R₁) + w₂ × E(R₂)\nwhere w₁ + w₂ = 1",
    example:
      "w₁=60%, E(R₁)=10%; w₂=40%, E(R₂)=6% → E(Rₚ) = 0.6×10% + 0.4×6% = 8.4%",
  },
  {
    id: "pm-002",
    subject: "Portfolio Management",
    topic: "Portfolio Theory",
    question: "Portfolio Variance (2 assets) — full formula",
    answer:
      "The variance of a two-asset portfolio depends on the individual variances, the weights, and the covariance between the assets. When correlation is less than +1, there is diversification benefit — portfolio variance is less than the weighted average of individual variances. Lower correlation (even negative) → greater diversification benefit → lower portfolio risk.",
    formula:
      "σ²ₚ = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρ₁₂σ₁σ₂\n= w₁²σ₁² + w₂²σ₂² + 2w₁w₂Cov(R₁,R₂)",
    example:
      "w₁=0.6, σ₁=10%, w₂=0.4, σ₂=15%, ρ=0.3 → σ²ₚ = 0.36×0.01 + 0.16×0.0225 + 2×0.6×0.4×0.3×0.10×0.15 = 0.0036+0.0036+0.00216 = 0.00936 → σₚ≈9.68%",
  },
  {
    id: "pm-003",
    subject: "Portfolio Management",
    topic: "Portfolio Theory",
    question: "Efficient Frontier — definition",
    answer:
      "The efficient frontier is the set of portfolios that, for a given level of expected return, offers the minimum possible risk (standard deviation), or equivalently, for a given level of risk, offers the maximum possible expected return. Portfolios on the efficient frontier are mean-variance optimal. Rational investors should only hold portfolios on the efficient frontier (or above the minimum variance portfolio).",
    formula: null,
    example:
      "A portfolio with 8% return and 10% risk is efficient if no portfolio offers the same return with less risk or the same risk with more return.",
  },
  {
    id: "pm-004",
    subject: "Portfolio Management",
    topic: "CAPM",
    question: "Capital Market Line (CML) — formula and slope",
    answer:
      "The CML describes the risk-return trade-off for efficient portfolios combining the market portfolio with the risk-free asset. All investors should hold some combination of the risk-free asset and the market portfolio (Tobin's Separation Theorem). The CML's slope is the Sharpe Ratio of the market portfolio. Any portfolio on the CML dominates portfolios on the efficient frontier with the same risk.",
    formula:
      "E(Rₚ) = Rᶠ + [(E(Rm) − Rᶠ) / σm] × σₚ\nSlope = Sharpe Ratio of market = [E(Rm) − Rᶠ] / σm",
    example:
      "Rf=3%, E(Rm)=10%, σm=15%, σₚ=20% → E(Rₚ) = 3% + (7%/15%)×20% = 3%+9.33% = 12.33%",
  },
  {
    id: "pm-005",
    subject: "Portfolio Management",
    topic: "CAPM",
    question: "Security Market Line (SML) — formula",
    answer:
      "The SML is a graphical representation of CAPM, plotting expected return against beta (systematic risk). Every security in equilibrium should plot on the SML. Securities above the SML are undervalued (offer more return than their beta warrants); securities below the SML are overvalued. Unlike the CML (which uses total risk σ), the SML uses beta (systematic risk only).",
    formula:
      "E(Rᵢ) = Rᶠ + βᵢ × [E(Rm) − Rᶠ]\nSlope of SML = Market Risk Premium = E(Rm) − Rᶠ",
    example:
      "Rf=3%, E(Rm)=10%, β=1.5 → E(R) = 3% + 1.5×7% = 13.5%. If stock offers 15%, it plots above SML → undervalued.",
  },
  {
    id: "pm-006",
    subject: "Portfolio Management",
    topic: "CAPM",
    question: "CAPM — formula and components",
    answer:
      "The Capital Asset Pricing Model (CAPM) states that the expected return of a security is equal to the risk-free rate plus a risk premium proportional to the security's beta. Beta measures exposure to non-diversifiable (systematic) market risk. CAPM assumes investors are rational, risk-averse, have homogeneous expectations, and hold well-diversified portfolios so only systematic risk is priced.",
    formula:
      "E(Rᵢ) = Rᶠ + βᵢ × (E(Rm) − Rᶠ)\nComponents: Rᶠ = risk-free rate, βᵢ = beta, (E(Rm)−Rᶠ) = equity risk premium",
    example:
      "Rf=2%, Beta=0.8, Market ERP=7% → E(R) = 2% + 0.8×7% = 7.6%",
  },
  {
    id: "pm-007",
    subject: "Portfolio Management",
    topic: "CAPM",
    question: "Beta — formula and interpretation",
    answer:
      "Beta measures the sensitivity of a security's returns to market returns. Beta = 1.0: moves exactly with the market. Beta > 1.0: more volatile than the market (amplifies market moves). Beta < 1.0: less volatile than the market. Beta = 0: uncorrelated with the market. A negative beta: moves inversely with the market (rare; gold sometimes exhibits this).",
    formula:
      "βᵢ = Cov(Rᵢ, Rm) / σ²m = ρᵢm × σᵢ / σm",
    example:
      "Cov(stock, market)=0.018, σ²m=0.04 → β = 0.018/0.04 = 0.45 (less volatile than market)",
  },
  {
    id: "pm-008",
    subject: "Portfolio Management",
    topic: "Portfolio Theory",
    question: "Systematic vs Unsystematic Risk — definitions",
    answer:
      "Systematic risk (market risk, non-diversifiable risk) is the risk inherent to the entire market or market segment, caused by factors affecting all assets (e.g., interest rate changes, recessions, geopolitical events). It cannot be eliminated through diversification and is measured by beta. Unsystematic risk (idiosyncratic, specific, diversifiable risk) is unique to a specific company or industry (e.g., CEO departure, product recall) and can be largely eliminated through diversification across uncorrelated assets.",
    formula:
      "Total Risk = Systematic Risk + Unsystematic Risk\nσ² = β²σ²m + σ²ε",
    example:
      "Holding 30+ diversified stocks eliminates most unsystematic risk; only systematic risk (beta) remains.",
  },
  {
    id: "pm-009",
    subject: "Portfolio Management",
    topic: "Performance Measurement",
    question: "Sharpe Ratio — formula (repeat for PM context)",
    answer:
      "The Sharpe Ratio measures excess return per unit of total risk (standard deviation). It is appropriate for comparing undiversified portfolios (where total risk matters) or when the portfolio is an investor's total wealth. A higher Sharpe ratio indicates better risk-adjusted performance. Since it uses standard deviation (total risk), it captures both systematic and unsystematic risk.",
    formula:
      "Sharpe Ratio = (Rₚ − Rᶠ) / σₚ",
    example:
      "Rₚ=15%, Rf=3%, σₚ=10% → Sharpe = (15−3)/10 = 1.20",
  },
  {
    id: "pm-010",
    subject: "Portfolio Management",
    topic: "Performance Measurement",
    question: "Treynor Ratio — formula and vs Sharpe",
    answer:
      "The Treynor Ratio measures excess return per unit of systematic risk (beta). It is appropriate for evaluating a well-diversified portfolio or comparing managers who manage a portion of a larger diversified portfolio, where unsystematic risk has been diversified away. Unlike the Sharpe Ratio, which uses total risk, the Treynor Ratio uses beta — making it a better metric when the portfolio is held as part of a larger diversified fund.",
    formula:
      "Treynor Ratio = (Rₚ − Rᶠ) / βₚ",
    example:
      "Rₚ=15%, Rf=3%, β=1.2 → Treynor = (15−3)/1.2 = 10%",
  },
  {
    id: "pm-011",
    subject: "Portfolio Management",
    topic: "Performance Measurement",
    question: "Jensen's Alpha — formula",
    answer:
      "Jensen's Alpha measures a portfolio's excess return above what CAPM predicts given its beta. A positive alpha means the manager generated returns beyond what was expected for the level of systematic risk taken — evidence of skill. Alpha = 0 means the manager earned exactly the CAPM-predicted return. Negative alpha indicates underperformance relative to the risk taken.",
    formula:
      "α = Rₚ − [Rᶠ + βₚ(Rm − Rᶠ)]",
    example:
      "Rₚ=14%, Rf=3%, β=1.0, Rm=10% → CAPM predicted = 3%+1.0×7%=10% → α = 14%−10% = +4%",
  },
  {
    id: "pm-012",
    subject: "Portfolio Management",
    topic: "Performance Measurement",
    question: "Information Ratio — formula",
    answer:
      "The Information Ratio measures the consistency and magnitude of a manager's active returns (alpha) relative to active risk (tracking error). It quantifies the manager's ability to add value through active management per unit of active risk taken. A higher IR indicates more consistent outperformance relative to the benchmark. An IR > 0.50 is generally considered good; > 1.0 is considered exceptional.",
    formula:
      "IR = Active Return / Tracking Error = (Rₚ − R_benchmark) / σ(Rₚ − R_benchmark)",
    example:
      "Avg active return=2%, Tracking Error=4% → IR = 2%/4% = 0.50",
  },
  {
    id: "pm-013",
    subject: "Portfolio Management",
    topic: "Investment Policy",
    question: "Investment Policy Statement (IPS) — 6 key components",
    answer:
      "An IPS documents the agreed-upon investment guidelines between a manager and client. The 6 key components: (1) Return Objectives — required vs desired returns; (2) Risk Tolerance — ability and willingness to take risk; (3) Time Horizon — investment period; (4) Liquidity Needs — requirement for accessible cash; (5) Tax Constraints — tax situation affecting investment choices; (6) Legal & Regulatory Constraints — applicable laws, regulations, or legal restrictions on investments. A 7th commonly cited constraint is Unique Circumstances.",
    formula: null,
    example:
      "Acronym: RRTTLLU — Return, Risk, Time, Tax, Liquidity, Legal/Regulatory, Unique Circumstances",
  },
  {
    id: "pm-014",
    subject: "Portfolio Management",
    topic: "Asset Allocation",
    question:
      "Strategic vs Tactical Asset Allocation — difference",
    answer:
      "Strategic Asset Allocation (SAA) is the long-term target allocation across asset classes based on the investor's objectives, risk tolerance, and time horizon — it is the benchmark policy allocation. It is reviewed periodically but not changed frequently. Tactical Asset Allocation (TAA) involves short-term deviations from the SAA to exploit perceived market mispricings or take advantage of macroeconomic forecasts. TAA adds active risk relative to the SAA benchmark.",
    formula: null,
    example:
      "SAA: 60% stocks, 40% bonds (long-term policy). TAA: temporarily shift to 70% stocks if manager believes equities are undervalued.",
  },
  {
    id: "pm-015",
    subject: "Portfolio Management",
    topic: "Performance Measurement",
    question: "Roy's Safety-First Ratio — formula",
    answer:
      "Roy's Safety-First criterion minimizes the probability that portfolio returns fall below a threshold (disaster) level. The optimal portfolio maximizes the Safety-First ratio, which is analogous to the Sharpe Ratio but with the threshold level replacing the risk-free rate. The portfolio with the highest SF ratio minimizes the probability of falling below the threshold, assuming returns are normally distributed.",
    formula:
      "SF Ratio = [E(Rₚ) − R_L] / σₚ\nwhere R_L = threshold (minimum acceptable) return",
    example:
      "E(Rₚ)=12%, R_L=5%, σₚ=8% → SF = (12−5)/8 = 0.875. Choose portfolio with highest SF ratio.",
  },
];

export default flashcards;
