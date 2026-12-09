import Ionicons from "@expo/vector-icons/Ionicons";
import { useTranslation } from "react-i18next";
import { Pressable, View } from "react-native";

import { PATH_NODE_SIZE, PathNode } from "@/components/path/path-node";
import { AppText, Card } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";
import type { PathUnit } from "@/services/path-service";

type Props = {
  unit: PathUnit;
  onOpenNode: (nodeKey: string, type: PathUnit["nodes"][number]["type"]) => void;
  /** Abre los ejemplos resueltos paso a paso de la unidad (si tiene). */
  onOpenWalkthroughs?: (unitSlug: string) => void;
};

/** Una unidad dibujada como un circuito: los nodos unidos por una pista de cobre. */
export function UnitCard({ unit, onOpenNode, onOpenWalkthroughs }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  return (
    <Card>
      <AppText variant="subtitle" accessibilityRole="header" style={{ marginBottom: theme.spacing.md }}>
        {unit.title}
      </AppText>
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
            minHeight: theme.sizes.touchTarget,
            paddingHorizontal: theme.spacing.md,
            marginBottom: theme.spacing.md,
            borderRadius: theme.radii.pill,
            backgroundColor: theme.colors[pressed ? "primarySoft" : "accentSoft"],
          })}
        >
          <Ionicons name="play-circle" size={theme.sizes.iconMd} color={theme.colors.accent} />
          <AppText variant="bodyStrong" color="accent">
            {t("walkthroughs.open", { count: unit.walkthrough_count })}
          </AppText>
        </Pressable>
      ) : null}
      {unit.nodes.map((node, index) => {
        const next = unit.nodes[index + 1];
        const traceLit = node.status === "completed" && next !== undefined && next.status !== "locked";
        return (
          <View key={node.key}>
            <PathNode node={node} onOpenNode={onOpenNode} />
            {next ? (
              <View
                testID={`trace-${node.key}`}
                style={{
                  width: theme.borders.thick * 2,
                  height: theme.spacing.lg,
                  marginLeft: PATH_NODE_SIZE / 2 - theme.borders.thick,
                  backgroundColor: traceLit ? theme.colors.accent : theme.colors.border,
                }}
              />
            ) : null}
          </View>
        );
      })}
    </Card>
  );
}
