import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, Pressable, View } from "react-native";

import { AppText, Button, Screen } from "@/components/ui";
import { WalkthroughPlayer } from "@/components/walkthrough/walkthrough-player";
import { useTheme } from "@/hooks/use-theme";
import { useWalkthroughs } from "@/hooks/use-walkthroughs";
import { errorMessage } from "@/i18n/error-message";

type Props = { unitSlug: string; onExit: () => void };

/** Pantalla de ejemplos resueltos de una unidad: se elige uno y se reproduce paso a paso. */
export function WalkthroughView({ unitSlug, onExit }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const query = useWalkthroughs(unitSlug);
  const [selected, setSelected] = useState(0);
  const items = query.data?.walkthroughs ?? [];
  const current = items[Math.min(selected, items.length - 1)];

  return (
    <Screen scroll>
      <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.sm }}>
        <Pressable
          onPress={onExit}
          accessibilityRole="button"
          accessibilityLabel={t("walkthroughs.back")}
          hitSlop={theme.spacing.sm}
          style={{ minWidth: theme.sizes.touchTarget, minHeight: theme.sizes.touchTarget, justifyContent: "center" }}
        >
          <Ionicons name="arrow-back" size={theme.sizes.iconLg} color={theme.colors.textMuted} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <AppText variant="caption" color="textMuted">
            {t("walkthroughs.kicker")}
          </AppText>
          <AppText variant="title" accessibilityRole="header">
            {query.data?.unit_title ?? t("walkthroughs.title")}
          </AppText>
        </View>
      </View>

      {query.isPending ? (
        <ActivityIndicator color={theme.colors.primary} accessibilityLabel={t("walkthroughs.loading")} />
      ) : query.isError ? (
        <View style={{ gap: theme.spacing.md }}>
          <AppText color="error" accessibilityRole="alert">
            {errorMessage(query.error)}
          </AppText>
          <Button label={t("common.retry")} variant="secondary" onPress={() => void query.refetch()} />
        </View>
      ) : !current ? (
        <AppText color="textMuted">{t("walkthroughs.empty")}</AppText>
      ) : (
        <>
          {items.length > 1 ? (
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.xs }}>
              {items.map((item, position) => {
                const active = item.slug === current.slug;
                return (
                  <Pressable
                    key={item.slug}
                    onPress={() => setSelected(position)}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: active }}
                    accessibilityLabel={item.title}
                    style={{
                      paddingVertical: theme.spacing.xs,
                      paddingHorizontal: theme.spacing.md,
                      borderRadius: theme.radii.pill,
                      borderWidth: theme.borders.thin,
                      borderColor: active ? theme.colors.primary : theme.colors.border,
                      backgroundColor: active ? theme.colors.primarySoft : theme.colors.surface,
                    }}
                  >
                    <AppText variant="caption" color={active ? "primary" : "textMuted"}>
                      {t("walkthroughs.exampleNumber", { number: position + 1, title: item.title })}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          ) : null}
          <WalkthroughPlayer key={current.slug} walkthrough={current} />
        </>
      )}
    </Screen>
  );
}
