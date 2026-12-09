import { View } from "react-native";

import { AppText } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";
import type { ColorTokens } from "@/theme";

type Props = {
  text: string;
  color?: keyof ColorTokens;
  /** Color de las **negritas**. */
  strongColor?: keyof ColorTokens;
};

/** Parte una línea en trozos normales y **negritas**. */
function segments(line: string): { text: string; strong: boolean }[] {
  return line
    .split(/(\*\*[^*]+\*\*)/g)
    .filter((part) => part !== "")
    .map((part) =>
      part.startsWith("**") && part.endsWith("**") && part.length > 4
        ? { text: part.slice(2, -2), strong: true }
        : { text: part, strong: false },
    );
}

/**
 * Texto de un mensaje del asesor. El asesor solo puede usar **negritas** y listas con guion
 * (docs/diseno/asesor.md); cualquier otra marca se muestra tal cual, como texto.
 */
export function MessageText({ text, color = "text", strongColor = "primary" }: Props) {
  const theme = useTheme();
  const lines = text.split("\n").filter((line, index, all) => line.trim() !== "" || (index > 0 && all[index - 1]?.trim() !== ""));

  return (
    <View style={{ gap: theme.spacing.xs }}>
      {lines.map((raw, index) => {
        const bullet = /^\s*[-•]\s+/.test(raw);
        const line = bullet ? raw.replace(/^\s*[-•]\s+/, "") : raw;
        if (line.trim() === "") {
          return <View key={index} style={{ height: theme.spacing.xxs }} />;
        }
        const body = (
          <AppText color={color} style={bullet ? { flex: 1 } : undefined}>
            {segments(line).map((part, partIndex) =>
              part.strong ? (
                <AppText key={partIndex} variant="bodyStrong" color={strongColor}>
                  {part.text}
                </AppText>
              ) : (
                part.text
              ),
            )}
          </AppText>
        );
        if (!bullet) {
          return <View key={index}>{body}</View>;
        }
        return (
          <View key={index} style={{ flexDirection: "row", gap: theme.spacing.sm, paddingLeft: theme.spacing.xs }}>
            <View
              style={{
                width: theme.spacing.sm,
                height: theme.spacing.sm,
                marginTop: theme.spacing.sm,
                borderRadius: theme.radii.pill,
                backgroundColor: theme.colors[strongColor],
              }}
            />
            {body}
          </View>
        );
      })}
    </View>
  );
}
