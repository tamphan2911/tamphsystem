// Explicit notation for the symbolic expressions used by the course. Source
// code and literal console output are excluded before these rules are applied.
const formulas: readonly (readonly [string, string])[] = [
  [
    "log(S)+(r−σ²/2)T+σ√T·Z",
    String.raw`\log S + \left(r-\frac{\sigma^2}{2}\right)T+\sigma\sqrt{T}\,Z`,
  ],
  ["P = C − S + Kexp(−rT)", String.raw`P = C - S + K e^{-rT}`],
  ["S−present-value(strike)", String.raw`S-K e^{-rT}`],
  ["S−giá trị hiện tại của giá thực hiện", String.raw`S-K e^{-rT}`],
  ["max(S_T−K,0)", String.raw`\max(S_T-K,\,0)`],
  ["max(K−S_T,0)", String.raw`\max(K-S_T,\,0)`],
  ["max(S_T-K,0)", String.raw`\max(S_T-K,\,0)`],
  ["max(S_T - K, 0)", String.raw`\max(S_T-K,\,0)`],
  ["max(K-S_T,0)", String.raw`\max(K-S_T,\,0)`],
  ["max(K - S_T, 0)", String.raw`\max(K-S_T,\,0)`],
  [
    "physical P&L = held units × spot move",
    String.raw`\text{Physical P\&L}=\text{held units}\times\text{spot move}`,
  ],
  [
    "sample SD of discounted payoffs divided by √paths",
    String.raw`\frac{\text{sample SD of discounted payoffs}}{\sqrt{\text{paths}}}`,
  ],
  ["√paths", String.raw`\sqrt{\text{paths}}`],
  ["K+premium", String.raw`K + \text{premium}`],
  ["K−premium", String.raw`K - \text{premium}`],
  ["K+phí", String.raw`K + \text{phí}`],
  ["K−phí", String.raw`K - \text{phí}`],
  ["log(S/K)", String.raw`\log\!\left(\frac{S}{K}\right)`],
  ["C−P", "C-P"],
  [
    "EMA_t = a P_t + (1−a) EMA_(t−1)",
    String.raw`\mathrm{EMA}_t=aP_t+(1-a)\,\mathrm{EMA}_{t-1}`,
  ],
  ["a = 2/(k+1)", String.raw`a=\frac{2}{k+1}`],
  ["RSI = 100G/(G+L)", String.raw`\mathrm{RSI}=100\,\frac{G}{G+L}`],
  ["(1−k/10000)²", String.raw`\left(1-\frac{k}{10\,000}\right)^2`],
  [
    "100 × (last close − min close)/(max close − min close)",
    String.raw`100\,\frac{P_{\text{last}}-P_{\min}}{P_{\max}-P_{\min}}`,
  ],
  [
    "100 × (giá cuối − giá thấp nhất)/(giá cao nhất − giá thấp nhất)",
    String.raw`100\,\frac{P_{\text{cuối}}-P_{\min}}{P_{\max}-P_{\min}}`,
  ],
  ["max(change,0)", String.raw`\max(\Delta P,\,0)`],
  ["max(−change,0)", String.raw`\max(-\Delta P,\,0)`],
  ["max(đổi,0)", String.raw`\max(\Delta P,\,0)`],
  ["max(−đổi,0)", String.raw`\max(-\Delta P,\,0)`],
  ["center ± k × SD", String.raw`\text{center}\pm k\cdot\mathrm{SD}`],
  [
    "giữa ± k × độ lệch chuẩn",
    String.raw`\text{mức giữa}\pm k\cdot\mathrm{SD}`,
  ],
  ["2k × SD", String.raw`2k\cdot\mathrm{SD}`],
  ["2k × độ lệch chuẩn", String.raw`2k\cdot\mathrm{SD}`],
  ["xₜ = α + φxₜ₋₁ + eₜ", String.raw`x_t=\alpha+\phi x_{t-1}+e_t`],
  ["xₜ = μ + eₜ + θeₜ₋₁", String.raw`x_t=\mu+e_t+\theta e_{t-1}`],
  ["μ + φ(xₜ − μ)", String.raw`\mu+\phi(x_t-\mu)`],
  ["μ + θeₜ", String.raw`\mu+\theta e_t`],
  ["μ = α/(1 − φ)", String.raw`\mu=\frac{\alpha}{1-\phi}`],
  ["α/(1−φ)", String.raw`\frac{\alpha}{1-\phi}`],
  ["|φ| < 1", String.raw`|\phi|<1`],
  ["|φ| ≥ 1", String.raw`|\phi|\ge 1`],
  ["Δyₜ = yₜ − yₜ₋₁", String.raw`\Delta y_t=y_t-y_{t-1}`],
  [
    "current/previous − 1",
    String.raw`\frac{\text{current}}{\text{previous}}-1`,
  ],
  [
    "hiện tại/trước − 1",
    String.raw`\frac{\text{số dư hiện tại}}{\text{số dư kỳ trước}}-1`,
  ],
  [
    "log(current) − log(previous)",
    String.raw`\log(\text{current})-\log(\text{previous})`,
  ],
  [
    "log(hiện tại) − log(trước)",
    String.raw`\log(\text{hiện tại})-\log(\text{kỳ trước})`,
  ],
  ["hₜ₊₁ = ω + αeₜ² + βhₜ", String.raw`h_{t+1}=\omega+\alpha e_t^2+\beta h_t`],
  ["ω/(1−α−β)", String.raw`\frac{\omega}{1-\alpha-\beta}`],
  ["α+β<1", String.raw`\alpha+\beta<1`],
  [
    "w² Var(A) + (1−w)² Var(B) + 2w(1−w) Cov(A,B)",
    String.raw`w^2\operatorname{Var}(A)+(1-w)^2\operatorname{Var}(B)+2w(1-w)\operatorname{Cov}(A,B)`,
  ],
  [
    "g(θ) = mean(Z × (y−Xθ))",
    String.raw`g(\theta)=\frac{Z^{\mathsf T}(y-X\theta)}{n}`,
  ],
  ["g′Wg", String.raw`g^{\mathsf T}Wg`],
  ["M = Z′X/n", String.raw`M=\frac{Z^{\mathsf T}X}{n}`],
  ["y = a + b x + u", "y=a+bx+u"],
  ["y = a + bx + u", "y=a+bx+u"],
  ["w′μ", String.raw`w^{\mathsf T}\mu`],
  ["sqrt(w′Σw)", String.raw`\sqrt{w^{\mathsf T}\Sigma w}`],
  ["căn(w′Σw)", String.raw`\sqrt{w^{\mathsf T}\Sigma w}`],
  ["w′Σw", String.raw`w^{\mathsf T}\Sigma w`],
  ["Σ⁻¹(μ−rf)", String.raw`\Sigma^{-1}(\mu-r_f)`],
  ["L = −r", "L=-r"],
  ["0 < p < 1", "0<p<1"],
  ["ceil(p × N)", String.raw`\lceil pN\rceil`],
  ["mean(L) + qnorm(p) × sd(L)", String.raw`\bar L+\Phi^{-1}(p)\,s_L`],
  ["RVₜ = firstₜ² + secondₜ²", String.raw`\mathrm{RV}_t=r_{t,1}^2+r_{t,2}^2`],
  ["N(1 − p)", "N(1-p)"],
  ["1 − p", "1-p"],
  ["j−W", "j-W"],
  ["j−width+1", String.raw`j-\text{width}+1`],
  ["j−độ rộng+1", String.raw`j-\text{độ rộng}+1`],
  ["j−1", "j-1"],
  ["t−1", "t-1"],
  ["t+1", "t+1"],
  ["i−width", String.raw`i-\text{width}`],
  ["i−1", "i-1"],
  ["i+1", "i+1"],
  ["k−1", "k-1"],
  ["k+1", "k+1"],
  [
    "fund_excess = alpha + beta × market_excess + error",
    String.raw`R_{\mathrm{fund}}-R_f=\alpha+\beta(R_{\mathrm{market}}-R_f)+\varepsilon`,
  ],
  [
    "fund_excess = alpha + beta × market_excess + sai số",
    String.raw`R_{\mathrm{fund}}-R_f=\alpha+\beta(R_{\mathrm{market}}-R_f)+\varepsilon`,
  ],
  ["sqrt(mean(error²))", String.raw`\sqrt{\frac{1}{n}\sum_{t=1}^n e_t^2}`],
  ["actual−forecast", String.raw`y_t-\hat y_t`],
  ["S_T", "S_T"],
  ["d1 and d2", "d_1,\u0020d_2"],
];

const math = (s: string) => `$$${s}$$`;
const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const formulaMap = new Map(formulas);
const symbols = new RegExp(
  `(?<![\\p{L}\\p{N}_])(?:${[...formulaMap.keys()]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegex)
    .join("|")})(?![\\p{L}\\p{N}_])`,
  "gu",
);
const number = "[+−-]?\\d+(?:[.,]\\d+)?%?";
const digit = `(?:${number}|√${number})`;
const arithmetic = "[×÷+−=≈≤≥<>/-]";
const expression = `${digit}(?:[ \\t]*${arithmetic}[ \\t]*${digit})*`;
const term = `(?:${digit}|\\([ \\t]*${expression}[ \\t]*\\)|log\\([ \\t]*${expression}[ \\t]*\\))`;
const calculation = new RegExp(
  `(?<![\\p{L}\\p{N}_/])(?<!\\d[.,])${term}(?:[ \\t]*${arithmetic}[ \\t]*${term})+(?![\\p{L}\\p{N}_/]|[.,]\\d)`,
  "gu",
);
const gap = /\$\$[\s\S]*?\$\$/g;
const greek: Record<string, string> = {
  α: "\\alpha",
  β: "\\beta",
  σ: "\\sigma",
  μ: "\\mu",
  φ: "\\phi",
  θ: "\\theta",
  ω: "\\omega",
  Σ: "\\Sigma",
  Δ: "\\Delta",
};

function plainMath(source: string) {
  return source
    .replace(/(\d),(?=\d)/g, "$1{,}")
    .replace(/√(\d+)/g, "\\sqrt{$1}")
    .replace(
      /(\d+(?:\.\d+|\{,\}\d+)?)\s*\/\s*(\d+(?:\.\d+|\{,\}\d+)?|\\sqrt\{\d+\})/g,
      "\\frac{$1}{$2}",
    )
    .replace(/log\(/g, "\\log(")
    .replace(
      /[×÷−≈≤≥%]/g,
      (c) =>
        ({
          "×": "\\times ",
          "÷": "\\div ",
          "−": "-",
          "≈": "\\approx ",
          "≤": "\\le ",
          "≥": "\\ge ",
          "%": "\\%",
        })[c]!,
    );
}

export function formatRMathText(text: string) {
  function outside(s: string, fn: (x: string) => string) {
    let output = "",
      end = 0;
    for (const m of s.matchAll(gap)) {
      const index = m.index!;
      output += fn(s.slice(end, index)) + m[0];
      end = index + m[0].length;
    }
    return output + fn(s.slice(end));
  }
  const explicit = outside(text, (s) =>
    s.replace(symbols, (match) => math(formulaMap.get(match)!)),
  );
  const numeric = outside(explicit, (s) =>
    s.replace(calculation, (match) => {
      // A bare slash or ASCII hyphen also occurs in dates, years and score labels.
      if (!/[×÷+−=≈≤≥<>]/.test(match) && !/\s-\s/.test(match)) return match;
      return math(plainMath(match));
    }),
  );
  return outside(numeric, (s) =>
    s
      .replace(
        /(?<![\p{L}\d_])([xyhe])ₜ(₋₁|₊₁|²)?(?![\p{L}\d_])/gu,
        (_, symbol, suffix) =>
          math(
            symbol +
              ({ "₋₁": "_{t-1}", "₊₁": "_{t+1}", "²": "_t^2" }[
                suffix as string
              ] ?? "_t"),
          ),
      )
      .replace(
        /(?<![\p{L}\d_])([αβσμφθωΣΔ])(?:\s*([=<>≤≥])\s*([+−-]?\d+(?:[.,]\d+)?))?(?![\p{L}\d_])/gu,
        (_, symbol: string, op?: string, value?: string) =>
          math(
            greek[symbol]! +
              (op && value ? ` ${plainMath(op + " " + value)}` : ""),
          ),
      ),
  );
}
