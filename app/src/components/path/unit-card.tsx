import Ionicons from "@expo/vector-icons/Ionicons";
import { useTranslation } from "react-i18next";
import { Pressable, View } from "react-native";

import { PathNode } from "@/components/path/path-node";
import { AppText } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";
import type { PathUnit } from "@/services/path-service";

type Props = {
  unit: PathUnit;
  onOpenNode: (nodeKey: string, type: PathUnit["nodes"][number]["type"]) => void;
  /** Abre los ejemplos resueltos paso a paso de la unidad (si tiene). */
  onOpenWalkthroughs?: (unitSlug: string) => void;
};

/** Curva en S: cuánto se corre cada nodo a los lados, en múltiplos de `STEP`. */
const WAVE = [0, -1, -1.6, -1, 0, 1, 1.6, 1];
const STEP = 34;

/** Una unidad como "mundo" del juego: encabezado de color y sus nodos en curva. */
export function UnitCard({ unit, onOpenNode, onOpenWalkthroughs }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const started = unit.nodes.some((node) => node.status !== "locked");

  return (
    <View
      style={{
        borderRadius: theme.radii.lg,
        borderWidth: theme.borders.thin,
        borderColor: theme.colors.border,
        borderBottomWidth: theme.sizes.cardLip,
        borderBottomColor: theme.colors.surfaceLip,
        backgroundColor: theme.colors.surface,
        overflow: "hidden",
      }}
    >
      <View
        style={{
          padding: theme.spacing.md,
          gap: theme.spacing.md,
          backgroundColor: theme.colors[started ? "primarySoft" : "surfaceMuted"],
          borderBottomWidth: theme.borders.thin,
          borderBottomColor: theme.colors.border,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
          <AppText variant="subtitle" accessibilityRole="header" style={{ flex: 1 }}>
            {unit.title}
          </AppText>
          <Ionicons
            name={started ? "flash" : "lock-closed"}
            size={theme.sizes.iconLg}
            color={theme.colors[started ? "xp" : "locked"]}
          />
        </View>
        {onOpenWalkthroughs && (unit.walkthrough_count ?? 0) > 0 ? (
          <Pressable
            testID={`walkthroughs-${unit.slug}`}
            onPress={() => onOpenWalkthroughs(unit.slug)}
            accessibilityRole="button"
            accessibilityLabel={t("walkthroughs.open", { count: unit.walkthrough_count })}
            style={({ pressed }) => ({
              flexDirection: "row",
              alignItems: "center",
              gap: theme.spacing.xs,
              alignSelf: "flex-start",
              minHeight: theme.sizes.touchTarget - theme.spacing.xs,
              paddingHorizontal: theme.spacing.md,
              borderRadius: theme.radii.pill,
              backgroundColor: theme.colors[pressed ? "accentLip" : "accent"],
              borderBottomWidth: pressed ? 1 : theme.sizes.lip - 1,
              borderBottomColor: theme.colors.accentLip,
              marginTop: pressed ? theme.sizes.lip - 2 : 0,
            })}
          >
            <Ionicons name="play-circle" size={theme.sizes.iconMd} color={theme.colors.textOnPrimary} />
            <AppText variant="bodyStrong" color="textOnPrimary">
              {t("walkthroughs.open", { count: unit.walkthrough_count })}
            </AppText>
          </Pressable>
        ) : null}
      </View>

      <View style={{ paddingVertical: theme.spacing.lg, gap: theme.spacing.lg, alignItems: "center" }}>
        {unit.nodes.map((node, index) => (
          <PathNode
            key={node.key}
            node={node}
            offset={(WAVE[index % WAVE.length] ?? 0) * STEP}
            onOpenNode={onOpenNode}
          />
        ))}
      </View>
    </View>
  );
}
