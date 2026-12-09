import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { AppText, Card } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";
import type { WalkthroughState } from "@/services/walkthrough-service";

type Props = {
  state: WalkthroughState[];
  /** El estado del paso anterior: lo que cambió en este paso se marca. */
  previous: WalkthroughState[];
};

const COLUMNS = ["resistance", "voltage", "current", "power"] as const;

/** Tabla con lo que ya se sabe de cada elemento: R, V, I y P. Lo nuevo de este paso se ilumina. */
export function WalkthroughStateTable({ state, previous }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const before = new Map(previous.map((row) => [row.name, row]));
  const cell = { flex: 1, paddingVertical: theme.spacing.xs, paddingHorizontal: theme.spacing.xxs } as const;

  return (
    <Card testID="walkthrough-state" style={{ padding: theme.spacing.sm }}>
      <AppText variant="bodyStrong" style={{ marginBottom: theme.spacing.xs }}>
        {t("walkthroughs.stateTitle")}
      </AppText>
      <View style={{ flexDirection: "row", borderBottomWidth: theme.borders.thin, borderColor: theme.colors.border }}>
        <AppText variant="caption" color="textMuted" style={cell}>
          {t("walkthroughs.columns.name")}
        </AppText>
        {COLUMNS.map((column) => (
          <AppText key={column} variant="caption" color="textMuted" style={cell}>
            {t(`walkthroughs.columns.${column}`)}
          </AppText>
        ))}
      </View>
      {state.length === 0 ? (
        <AppText variant="caption" color="textMuted" style={{ paddingVertical: theme.spacing.xs }}>
          {t("walkthroughs.stateEmpty")}
        </AppText>
      ) : null}
      {state.map((row) => {
        const old = before.get(row.name);
        return (
          <View key={row.name} testID={`state-${row.name}`} style={{ flexDirection: "row" }}>
            <View style={cell}>
              <AppText variant="bodyStrong">{row.name}</AppText>
              {row.note ? (
                <AppText
                  testID={`note-${row.name}`}
                  variant="caption"
                  color={row.note !== old?.note ? "accent" : "textMuted"}
                >
                  {row.note}
                </AppText>
              ) : null}
            </View>
            {COLUMNS.map((column) => {
              const value = row[column];
              const isNew = value != null && old?.[column] !== value;
              return (
                <View
                  key={column}
                  testID={isNew ? `new-${row.name}-${column}` : undefined}
                  style={[
                    cell,
                    isNew ? { backgroundColor: theme.colors.accentSoft, borderRadius: theme.radii.sm } : null,
                  ]}
                >
                  <AppText variant="caption" color={isNew ? "accent" : "text"}>
                    {value ?? t("walkthroughs.unknown")}
                  </AppText>
                </View>
              );
            })}
          </View>
        );
      })}
    </Card>
  );
}
