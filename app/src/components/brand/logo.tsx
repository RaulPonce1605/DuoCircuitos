import { useTranslation } from "react-i18next";
import { View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";

import { AppText } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  /** Lado del ícono en puntos. */
  size?: number;
  /** Muestra el nombre "DuoCircuitos" a la derecha del ícono. */
  withName?: boolean;
};

/**
 * Logo propio de DuoCircuitos: dos pistas de circuito que forman una "D" y se cierran con un
 * resistor en zigzag, con un LED encendido en el nodo. Colores del tema (app/CLAUDE.md 4.4).
 */
export function LogoMark({ size = 48 }: { size?: number }) {
  const theme = useTheme();
  const c = theme.colors;
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Rect x={2} y={2} width={60} height={60} rx={16} fill={c.primary} />
      {/* La "D": una pista que baja, curva y vuelve, abierta para el resistor */}
      <Path
        d="M 20 14 L 20 50 L 30 50 Q 46 50 46 32 Q 46 14 30 14 L 28 14"
        stroke={c.textOnPrimary}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Resistor en zigzag dentro de la D */}
      <Path
        d="M 20 32 L 25 32 L 27.5 27 L 30.5 37 L 33.5 27 L 36.5 37 L 38 32 L 40 32"
        stroke={c.spark}
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Nodos de soldadura */}
      <Circle cx={20} cy={32} r={3.5} fill={c.textOnPrimary} />
      <Circle cx={28} cy={14} r={3.5} fill={c.spark} />
    </Svg>
  );
}

export function Logo({ size = 48, withName = true }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={t("app.name")}
      style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.sm }}
    >
      <LogoMark size={size} />
      {withName ? (
        <AppText variant={size >= 48 ? "title" : "subtitle"} color="primary">
          {t("app.name")}
        </AppText>
      ) : null}
    </View>
  );
}
