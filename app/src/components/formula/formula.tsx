import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

import { type MathNode, mathToSpeech, parseMath, type RichSegment, splitRich } from "@/components/formula/parse";
import { AppText, type AppTextProps } from "@/components/ui/app-text";
import { useTheme } from "@/hooks/use-theme";
import type { ColorTokens } from "@/theme";

/** Cada nivel de fracción o subíndice reduce la letra; nunca por debajo de este mínimo. */
const MIN_SIZE = 11;
const SCRIPT_SCALE = 0.68;
const FRACTION_SCALE = 0.9;
/** Signo de raíz: es parte de la notación, no texto de la UI. */
const ROOT_SIGN = "√";

type MathProps = { nodes: MathNode[]; size: number; color: keyof ColorTokens };

function MathRow({ nodes, size, color }: MathProps) {
  const theme = useTheme();
  const textStyle = {
    ...theme.typography.math,
    fontSize: size,
    lineHeight: Math.round(size * 1.3),
    color: theme.colors[color],
  };
  return (
    <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "nowrap" }}>
      {nodes.map((node, i) => {
        switch (node.kind) {
          case "text":
            return (
              <Text key={i} style={textStyle}>
                {node.value}
              </Text>
            );
          case "frac": {
            const inner = Math.max(MIN_SIZE, size * FRACTION_SCALE);
            return (
              <View key={i} style={{ alignItems: "center", marginHorizontal: theme.spacing.xxs }}>
                <View style={{ paddingHorizontal: theme.spacing.xs }}>
                  <MathRow nodes={node.num} size={inner} color={color} />
                </View>
                <View
                  style={{
                    alignSelf: "stretch",
                    height: Math.max(1.5, size / 12),
                    borderRadius: 1,
                    backgroundColor: theme.colors[color],
                    marginVertical: 2,
                  }}
                />
                <View style={{ paddingHorizontal: theme.spacing.xs }}>
                  <MathRow nodes={node.den} size={inner} color={color} />
                </View>
              </View>
            );
          }
          case "sqrt":
            return (
              <View key={i} style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={{ ...textStyle, fontSize: size * 1.15 }}>{ROOT_SIGN}</Text>
                <View
                  style={{
                    borderTopWidth: Math.max(1.5, size / 12),
                    borderColor: theme.colors[color],
                    paddingHorizontal: theme.spacing.xxs,
                  }}
                >
                  <MathRow nodes={node.body} size={size} color={color} />
                </View>
              </View>
            );
          case "script": {
            const small = Math.max(MIN_SIZE, size * SCRIPT_SCALE);
            return (
              <View key={i} style={{ flexDirection: "row", alignItems: "center" }}>
                <MathRow nodes={node.base} size={size} color={color} />
                <View style={{ justifyContent: "center", marginLeft: 1 }}>
                  <View style={{ minHeight: size * 0.55, justifyContent: "flex-end" }}>
                    {node.sup ? <MathRow nodes={node.sup} size={small} color={color} /> : null}
                  </View>
                  <View style={{ minHeight: size * 0.55, justifyContent: "flex-start" }}>
                    {node.sub ? <MathRow nodes={node.sub} size={small} color={color} /> : null}
                  </View>
                </View>
              </View>
            );
          }
        }
      })}
    </View>
  );
}

type FormulaProps = {
  /** Fórmula en la notación del temario, sin los `$` (`R_T = \frac{R_1 R_2}{R_1 + R_2}`). */
  source: string;
  size?: number;
  color?: keyof ColorTokens;
  testID?: string;
};

/** Una fórmula con fracciones apiladas, subíndices y unidades. */
export function Formula({ source, size, color = "text", testID }: FormulaProps) {
  const { t } = useTranslation();
  const theme = useTheme();
  const nodes = parseMath(source);
  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="text"
      accessibilityLabel={mathToSpeech(nodes, t("formula.over"))}
    >
      <MathRow nodes={nodes} size={size ?? theme.typography.math.fontSize ?? 18} color={color} />
    </View>
  );
}

type RichTextProps = {
  /** Texto del temario con fórmulas entre `$...$` o `$$...$$`. Los saltos de línea separan párrafos. */
  text: string;
  variant?: AppTextProps["variant"];
  color?: keyof ColorTokens;
  testID?: string;
};

/**
 * Texto con fórmulas en línea. Las palabras se acomodan una por una para que el renglón se
 * corte bien alrededor de las fórmulas; las de `$$` van solas y centradas.
 */
export function RichText({ text, variant = "body", color = "text", testID }: RichTextProps) {
  const theme = useTheme();
  const paragraphs = text.split(/\n+/).filter((p) => p.trim() !== "");
  const baseSize = theme.typography[variant].fontSize ?? 16;

  const renderParagraph = (segments: RichSegment[], key: number) => {
    // Sin fórmulas: un solo texto, que corta renglones mejor y es más barato.
    if (segments.every((s) => s.kind === "text")) {
      return (
        <AppText key={key} variant={variant} color={color}>
          {segments.map((s) => (s.kind === "text" ? s.value : "")).join("")}
        </AppText>
      );
    }
    const inline: React.ReactNode[] = [];
    const blocks: React.ReactNode[] = [];
    const flush = () => {
      if (inline.length > 0) {
        blocks.push(
          <View key={`i-${blocks.length}`} style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 4, rowGap: 2 }}>
            {inline.splice(0)}
          </View>,
        );
      }
    };
    segments.forEach((segment, i) => {
      if (segment.kind === "text") {
        segment.value
          .split(/\s+/)
          .filter((w) => w !== "")
          .forEach((word, j) =>
            inline.push(
              <AppText key={`${i}-${j}`} variant={variant} color={color}>
                {word}
              </AppText>,
            ),
          );
      } else if (segment.display) {
        flush();
        blocks.push(
          <View key={`d-${i}`} style={{ alignItems: "center", paddingVertical: theme.spacing.xs }}>
            <MathRow nodes={segment.nodes} size={baseSize + 4} color={color} />
          </View>,
        );
      } else {
        inline.push(<MathRow key={`m-${i}`} nodes={segment.nodes} size={baseSize + 1} color={color} />);
      }
    });
    flush();
    return (
      <View key={key} style={{ gap: theme.spacing.xxs }}>
        {blocks}
      </View>
    );
  };

  return (
    <View testID={testID} style={{ gap: theme.spacing.sm }}>
      {paragraphs.map((p, i) => renderParagraph(splitRich(p), i))}
    </View>
  );
}
