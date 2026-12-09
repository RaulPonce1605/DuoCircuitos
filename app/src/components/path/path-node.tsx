import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, View } from "react-native";

import { Robot } from "@/components/mascot/robot";
import { AppText, Pulse } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";
import type { PathNode as PathNodeData } from "@/services/path-service";
import type { ColorTokens } from "@/theme";

type IconName = ComponentProps<typeof Ionicons>["name"];

const TYPE_ICON: Record<PathNodeData["type"], IconName> = {
  lesson: "star",
  review: "book",
  chest: "gift",
  assessment: "trophy",
};

const NODE_W = 76;
const NODE_H = 62;

type Props = {
  node: PathNodeData;
  /** Corrimiento horizontal (curva en S del camino). */
  offset?: number;
  /** Al tocar un nodo desbloqueado; `type` dice si se juega o (el cofre) se abre. */
  onOpenNode: (nodeKey: string, type: PathNodeData["type"]) => void;
};

type Look = { fill: keyof ColorTokens; lip: keyof ColorTokens; icon: keyof ColorTokens; label: keyof ColorTokens };

/**
 * Un paso del camino como moneda 3D: dorada si ya se completó, lavanda si está disponible y
 * apagada si está bloqueada. El nodo actual lleva un aro naranja, late y tiene a la mascota al
 * lado con un globo de "empieza aquí".
 */
export function PathNode({ node, offset = 0, onOpenNode }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const playable = node.status !== "locked";

  const title = node.lesson?.title ?? t(`path.nodeType.${node.type}`);
  const statusText =
    node.status === "locked"
      ? t("path.status.locked")
      : node.status === "completed"
        ? t("path.status.completed")
        : t("path.status.available");

  const look: Look =
    node.status === "completed"
      ? { fill: "xp", lip: "xpLip", icon: "textOnPrimary", label: "xp" }
      : node.status === "available"
        ? { fill: "primary", lip: "primaryLip", icon: "textOnPrimary", label: "text" }
        : { fill: "surfaceMuted", lip: "surfaceLip", icon: "locked", label: "textMuted" };
  const icon: IconName =
    node.status === "locked" && node.type === "lesson" ? "lock-closed" : node.status === "completed" ? "checkmark" : TYPE_ICON[node.type];

  return (
    <View style={{ alignItems: "center", transform: [{ translateX: offset }], gap: theme.spacing.xs }}>
      {node.is_current ? (
        <View
          style={{
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.xs,
            borderRadius: theme.radii.md,
            borderWidth: theme.borders.thick,
            borderColor: theme.colors.primary,
            backgroundColor: theme.colors.surfaceMuted,
          }}
        >
          <AppText variant="caption" color="primary" style={{ fontFamily: theme.typography.bodyStrong.fontFamily }}>
            {t("path.status.current")}
          </AppText>
        </View>
      ) : null}
      <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
        <Pressable
          testID={`path-node-${node.key}`}
          disabled={!playable}
          onPress={() => onOpenNode(node.key, node.type)}
          accessibilityRole="button"
          accessibilityLabel={`${title}, ${statusText}`}
          accessibilityState={{ disabled: !playable, selected: node.is_current }}
        >
          {({ pressed }) => (
            <Pulse active={node.is_current}>
              <View
                style={{
                  padding: node.is_current ? theme.spacing.xs : 0,
                  borderRadius: theme.radii.pill,
                  borderWidth: node.is_current ? theme.borders.thick * 2 : 0,
                  borderColor: theme.colors.accent,
                }}
              >
                <View
                  style={{
                    width: NODE_W,
                    height: NODE_H,
                    borderRadius: theme.radii.pill,
                    backgroundColor: theme.colors[look.fill],
                    borderWidth: node.status === "locked" ? theme.borders.thin : 0,
                    borderColor: theme.colors.border,
                    borderBottomWidth: pressed && playable ? 2 : theme.sizes.cardLip + 1,
                    borderBottomColor: theme.colors[look.lip],
                    marginTop: pressed && playable ? theme.sizes.cardLip - 1 : 0,
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  {node.status !== "locked" ? (
                    <View
                      style={{
                        position: "absolute",
                        top: theme.spacing.xs,
                        left: theme.spacing.md,
                        right: theme.spacing.md,
                        height: theme.spacing.sm,
                        borderRadius: theme.radii.pill,
                        backgroundColor: theme.colors.highlight,
                        opacity: 0.35,
                      }}
                    />
                  ) : null}
                  <Ionicons name={icon} size={theme.sizes.iconLg} color={theme.colors[look.icon]} />
                </View>
              </View>
            </Pulse>
          )}
        </Pressable>
        {node.is_current ? <Robot mood="celebrating" size={52} /> : null}
      </View>
      <AppText
        variant="caption"
        color={look.label}
        align="center"
        numberOfLines={2}
        style={{ maxWidth: NODE_W * 2.2, fontFamily: theme.typography.bodyStrong.fontFamily }}
      >
        {title}
      </AppText>
    </View>
  );
}

export const PATH_NODE_SIZE = NODE_H;
