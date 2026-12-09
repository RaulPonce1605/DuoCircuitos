import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { AppText, Card, ProgressBar } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";
import type { WalkthroughChart as Chart } from "@/services/walkthrough-service";

/** Gráfica de barras horizontales: cada barra crece o se encoge al cambiar de paso. */
export function WalkthroughChart({ chart }: { chart: Chart }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const max = Math.max(...chart.bars.map((bar) => Math.abs(bar.value)), Number.EPSILON);
  return (
    <Card testID="walkthrough-chart" style={{ gap: theme.spacing.sm }}>
      <AppText variant="bodyStrong">{t("walkthroughs.chartTitle", { title: chart.title, unit: chart.unit })}</AppText>
      {chart.bars.map((bar) => {
        const value = t("walkthroughs.value", { value: bar.value, unit: chart.unit });
        return (
          <View key={bar.label} style={{ gap: theme.spacing.xxs }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <AppText variant="caption" color="textMuted">
                {bar.label}
              </AppText>
              <AppText variant="caption" color="primary">
                {value}
              </AppText>
            </View>
            <ProgressBar
              progress={Math.abs(bar.value) / max}
              accessibilityLabel={t("walkthroughs.barLabel", { label: bar.label, value })}
            />
          </View>
        );
      })}
    </Card>
  );
}
