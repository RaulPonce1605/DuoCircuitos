import { useEffect } from "react";
import { View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from "react-native-reanimated";

import { useTheme } from "@/hooks/use-theme";
import type { ColorTokens } from "@/theme";

type Props = {
  /** Avance entre 0 y 1; se recorta a ese rango. */
  progress: number;
  /** Texto para lectores de pantalla, ya traducido ("Progreso de la lección"). */
  accessibilityLabel: string;
  color?: keyof ColorTokens;
};

export function ProgressBar({ progress, accessibilityLabel, color = "primary" }: Props) {
  const theme = useTheme();
  const clamped = Number.isFinite(progress) ? Math.min(Math.max(progress, 0), 1) : 0;
  const percent = Math.round(clamped * 100);
  const reduced = useReducedMotion();
  // El relleno avanza suave hasta el nuevo valor (con "reducir movimiento", salta).
  const fill = useSharedValue(percent);
  useEffect(() => {
    fill.value = reduced
      ? percent
      : withTiming(percent, { duration: theme.motion.slow, easing: Easing.out(Easing.cubic) });
  }, [percent, reduced, fill, theme.motion.slow]);
  const fillStyle = useAnimatedStyle(() => ({ width: `${fill.value}%` }));

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: percent }}
      style={{
        height: theme.sizes.progressBar + theme.spacing.xs,
        borderRadius: theme.radii.pill,
        backgroundColor: theme.colors.surfaceMuted,
        borderWidth: theme.borders.thin,
        borderColor: theme.colors.border,
        padding: theme.spacing.xxs,
        overflow: "hidden",
      }}
    >
      <Animated.View
        testID="progress-fill"
        style={[
          {
            height: "100%",
            borderRadius: theme.radii.pill,
            backgroundColor: theme.colors[color],
          },
          fillStyle,
        ]}
      >
        {/* Brillo de arriba: le da volumen al relleno. */}
        <View
          style={{
            height: "35%",
            marginTop: theme.spacing.xxs,
            marginHorizontal: theme.spacing.sm,
            borderRadius: theme.radii.pill,
            backgroundColor: theme.colors.highlight,
            opacity: 0.35,
          }}
        />
      </Animated.View>
    </View>
  );
}
