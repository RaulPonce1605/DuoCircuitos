import { type ReactNode, useEffect } from "react";
import type { ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  FadeInDown,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  ZoomIn,
} from "react-native-reanimated";

import { useTheme } from "@/hooks/use-theme";

type AppearProps = {
  children: ReactNode;
  /** Retraso para escalonar varias piezas (ms). */
  delay?: number;
  /** "rise": sube y aparece (ejercicios, tarjetas). "pop": crece desde el centro (premios). */
  kind?: "rise" | "pop";
  style?: ViewStyle;
  testID?: string;
};

/**
 * Entrada suave de una pieza de la pantalla. Con "reducir movimiento" aparece sin animación.
 * Para que vuelva a animarse al cambiar de contenido, dale otra `key`.
 */
export function Appear({ children, delay = 0, kind = "rise", style, testID }: AppearProps) {
  const theme = useTheme();
  const reduced = useReducedMotion();
  const entering = reduced
    ? undefined
    : kind === "pop"
      ? ZoomIn.delay(delay).springify().damping(14)
      : FadeInDown.delay(delay).duration(theme.motion.normal).easing(Easing.out(Easing.cubic));
  return (
    <Animated.View testID={testID} entering={entering} style={style}>
      {children}
    </Animated.View>
  );
}

/** Late suave (crece y vuelve) mientras `active`: el nodo actual del camino, un botón a tocar. */
export function Pulse({ children, active = true, style }: { children: ReactNode; active?: boolean; style?: ViewStyle }) {
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  useEffect(() => {
    if (!active || reduced) {
      scale.value = withTiming(1);
      return;
    }
    scale.value = withRepeat(
      withSequence(withTiming(1.07, { duration: 700, easing: Easing.inOut(Easing.quad) }), withTiming(1, { duration: 700, easing: Easing.inOut(Easing.quad) })),
      -1,
    );
    return () => cancelAnimation(scale);
  }, [active, reduced, scale]);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

/** Sacudida corta (respuesta incorrecta). Se dispara cada vez que cambia `trigger`. */
export function Shake({ children, trigger }: { children: ReactNode; trigger: unknown }) {
  const reduced = useReducedMotion();
  const offset = useSharedValue(0);
  useEffect(() => {
    if (trigger === null || trigger === undefined || trigger === false || reduced) {
      return;
    }
    offset.value = withSequence(
      withTiming(-8, { duration: 50 }),
      withTiming(8, { duration: 70 }),
      withTiming(-6, { duration: 70 }),
      withTiming(6, { duration: 70 }),
      withSpring(0),
    );
  }, [trigger, reduced, offset]);
  const animated = useAnimatedStyle(() => ({ transform: [{ translateX: offset.value }] }));
  return <Animated.View style={animated}>{children}</Animated.View>;
}
