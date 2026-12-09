/**
 * Notación de fórmulas del temario: un subconjunto pequeño de LaTeX (contenido/README.md,
 * "Fórmulas"). El texto va normal y las fórmulas entre `$...$` (en línea) o `$$...$$` (en su
 * propio renglón, centradas).
 *
 * Dentro de una fórmula:
 * - `\frac{a}{b}` fracción apilada; `\sqrt{x}` raíz.
 * - `x_1`, `x_{eq}` subíndice; `x^2`, `x^{-t/\tau}` superíndice.
 * - `\Omega`, `\mu`, `\tau`, `\pi`, `\omega`, `\theta`, `\phi`, `\Delta`, `\alpha`, `\beta`,
 *   `\rho`, `\cdot`, `\times`, `\approx`, `\angle`, `\parallel`, `\to`, `\pm`, `\leq`, `\geq`,
 *   `\infty`, `\sum`, `\,` y `\;` (espacios).
 * - `\text{...}` texto normal (unidades: `\text{ mA}`).
 *
 * Un comando desconocido se muestra tal cual: nunca rompe la pantalla.
 */

export type MathNode =
  | { kind: "text"; value: string }
  | { kind: "frac"; num: MathNode[]; den: MathNode[] }
  | { kind: "sqrt"; body: MathNode[] }
  | {
      kind: "script";
      base: MathNode[];
      sub: MathNode[] | null;
      sup: MathNode[] | null;
    };

export type RichSegment = { kind: "text"; value: string } | { kind: "math"; nodes: MathNode[]; display: boolean };

const SYMBOLS: Record<string, string> = {
  Omega: "Ω",
  mu: "µ",
  tau: "τ",
  pi: "π",
  omega: "ω",
  theta: "θ",
  phi: "φ",
  Delta: "Δ",
  alpha: "α",
  beta: "β",
  rho: "ρ",
  cdot: "·",
  times: "×",
  approx: "≈",
  angle: "∠",
  parallel: "∥",
  to: "→",
  pm: "±",
  leq: "≤",
  geq: "≥",
  infty: "∞",
  sum: "Σ",
  ";": " ",
  ",": " ",
  " ": " ",
};

class Parser {
  private pos = 0;
  constructor(private readonly src: string) {}

  parseAll(): MathNode[] {
    const nodes = this.parseList(null);
    return nodes;
  }

  /** Lee hasta `}` (si `closing`) o hasta el final. */
  private parseList(closing: "}" | null): MathNode[] {
    const out: MathNode[] = [];
    while (this.pos < this.src.length) {
      const ch = this.src[this.pos];
      if (closing && ch === closing) {
        this.pos += 1;
        return out;
      }
      if (ch === "_" || ch === "^") {
        this.pos += 1;
        const arg = this.parseArgument();
        const last = out.pop();
        const base: MathNode[] = last ? [last] : [];
        if (last && last.kind === "script" && (ch === "_" ? last.sub === null : last.sup === null)) {
          out.push({ ...last, [ch === "_" ? "sub" : "sup"]: arg });
        } else {
          out.push({
            kind: "script",
            base,
            sub: ch === "_" ? arg : null,
            sup: ch === "^" ? arg : null,
          });
        }
        continue;
      }
      out.push(...this.parseAtom());
    }
    return out;
  }

  /** Un átomo: grupo `{...}`, comando `\x` o un carácter (las letras van una por una para que
   * el subíndice tome solo la última: `R_1` → R con 1). */
  private parseAtom(): MathNode[] {
    const ch = this.src[this.pos];
    if (ch === "{") {
      this.pos += 1;
      return this.parseList("}");
    }
    if (ch === "\\") {
      return this.parseCommand();
    }
    this.pos += 1;
    return [{ kind: "text", value: ch }];
  }

  private parseArgument(): MathNode[] {
    if (this.pos >= this.src.length) {
      return [];
    }
    return this.parseAtom();
  }

  private parseCommand(): MathNode[] {
    this.pos += 1; // "\"
    const rest = this.src.slice(this.pos);
    const word = /^[A-Za-z]+/.exec(rest)?.[0] ?? rest.slice(0, 1);
    this.pos += word.length;
    switch (word) {
      case "frac": {
        const num = this.parseArgument();
        const den = this.parseArgument();
        return [{ kind: "frac", num, den }];
      }
      case "sqrt":
        return [{ kind: "sqrt", body: this.parseArgument() }];
      case "text": {
        if (this.src[this.pos] !== "{") {
          return [];
        }
        const end = this.src.indexOf("}", this.pos);
        const value = this.src.slice(this.pos + 1, end === -1 ? undefined : end);
        this.pos = end === -1 ? this.src.length : end + 1;
        return [{ kind: "text", value }];
      }
      default: {
        const symbol = SYMBOLS[word];
        return [{ kind: "text", value: symbol ?? `\\${word}` }];
      }
    }
  }
}

/** Junta los textos seguidos para que se dibujen en un solo `<Text>`. */
function merge(nodes: MathNode[]): MathNode[] {
  const out: MathNode[] = [];
  for (const node of nodes) {
    const merged = mergeChildren(node);
    const last = out[out.length - 1];
    if (merged.kind === "text" && last?.kind === "text") {
      out[out.length - 1] = { kind: "text", value: last.value + merged.value };
    } else {
      out.push(merged);
    }
  }
  return out;
}

function mergeChildren(node: MathNode): MathNode {
  switch (node.kind) {
    case "frac":
      return { kind: "frac", num: merge(node.num), den: merge(node.den) };
    case "sqrt":
      return { kind: "sqrt", body: merge(node.body) };
    case "script":
      return {
        kind: "script",
        base: merge(node.base),
        sub: node.sub ? merge(node.sub) : null,
        sup: node.sup ? merge(node.sup) : null,
      };
    default:
      return node;
  }
}

export function parseMath(source: string): MathNode[] {
  return merge(new Parser(source).parseAll());
}

/** Divide un texto con fórmulas en trozos de texto y de fórmula. */
export function splitRich(text: string): RichSegment[] {
  const out: RichSegment[] = [];
  const pattern = /\$\$([^$]+)\$\$|\$([^$]+)\$/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) {
      out.push({ kind: "text", value: text.slice(last, index) });
    }
    const display = match[1] !== undefined;
    out.push({
      kind: "math",
      nodes: parseMath((display ? match[1] : match[2]) ?? ""),
      display,
    });
    last = index + match[0].length;
  }
  if (last < text.length) {
    out.push({ kind: "text", value: text.slice(last) });
  }
  return out;
}

/** Texto plano equivalente, para lectores de pantalla ("R_T = \frac{V}{I}" → "R T = V entre I"). */
export function mathToSpeech(nodes: MathNode[], over: string): string {
  return nodes
    .map((node) => {
      switch (node.kind) {
        case "text":
          return node.value;
        case "frac":
          return ` ${mathToSpeech(node.num, over)} ${over} ${mathToSpeech(node.den, over)} `;
        case "sqrt":
          return `√(${mathToSpeech(node.body, over)})`;
        case "script":
          return `${mathToSpeech(node.base, over)}${node.sub ? ` ${mathToSpeech(node.sub, over)}` : ""}${
            node.sup ? `^${mathToSpeech(node.sup, over)}` : ""
          }`;
      }
    })
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}
