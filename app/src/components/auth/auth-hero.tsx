import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { Logo } from "@/components/brand/logo";
import { Robot } from "@/components/mascot/robot";
import { AppText } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";

/** Cabecera de las pantallas de acceso: logo, la mascota saludando y el lema. */
export function AuthHero() {
  const { t } = useTranslation();
  const theme = useTheme();
  const name = t("characters.volti");
  return (
    <View style={{ alignItems: "center", gap: theme.spacing.sm, paddingVertical: theme.spacing.md }}>
      <Logo size={40} />
      <Robot mood="happy" size={110} accessibilityLabel={t("characters.mascotLabel", { name })} />
      <AppText color="textMuted" align="center">
        {t("app.tagline")}
      </AppText>
    </View>
  );
}
