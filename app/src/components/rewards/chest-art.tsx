import { useEffect } from "react";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import Svg, { Defs, Ellipse, LinearGradient, Path, Rect, Stop } from "react-native-svg";

import { useTheme } from "@/hooks/use-theme";

type Props = {
  size?: number;
  /** Abierto: la tapa se levanta y sale un brillo. */
  open?: boolean;
  /** Se sacude invitando a abrirlo (se apaga con "reducir movimiento"). */
  wiggle?: boolean;
};

/** Cofre de premios dibujado en SVG con los colores del tema: tapa naranja y herrajes dorados. */
export function ChestArt({ size = 140, open = false, wiggle = false }: Props) {
  const theme = useTheme();
  const c = theme.colors;
  const reduced = useReducedMotion();
  const rotate = useSharedValue(0);
  const lift = useSharedValue(0);

  useEffect(() => {
    if (!wiggle || reduced) {
      rotate.value = 0;
      lift.value = 0;
      return;
    }
    const ease = Easing.inOut(Easing.quad);
    rotate.value = withRepeat(
      withSequence(
        withTiming(-4, { duration: 240, easing: ease }),
        withTiming(4, { duration: 240, easing: ease }),
        withTiming(-3, { duration: 240, easing: ease }),
        withTiming(0, { duration: 240, easing: ease }),
        withTiming(0, { duration: 1000 }),
      ),
      -1,
    );
    lift.value = withRepeat(
      withSequence(withTiming(-8, { duration: 480, easing: ease }), withTiming(0, { duration: 480, easing: ease }), withTiming(0, { duration: 1000 })),
      -1,
    );
    return () => {
      cancelAnimation(rotate);
      cancelAnimation(lift);
    };
  }, [wiggle, reduced, rotate, lift]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: lift.value }, { rotate: `${rotate.value}deg` }],
  }));

  const lidY = open ? -14 : 0;
  return (
    <Animated.View style={[{ width: size, height: size }, style]} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      <Svg width="100%" height="100%" viewBox="0 0 112 112">
        <Defs>
          <LinearGradient id="chestLid" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={c.accent} />
            <Stop offset="1" stopColor={c.accentLip} />
          </LinearGradient>
          <LinearGradient id="chestTrim" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={c.highlight} />
            <Stop offset="0.35" stopColor={c.xp} />
            <Stop offset="1" stopColor={c.xpLip} />
          </LinearGradient>
        </Defs>
        <Ellipse cx={56} cy={98} rx={38} ry={7} fill={c.surfaceLip} />
        {open ? <Ellipse cx={56} cy={46} rx={30} ry={14} fill={c.xp} opacity={0.45} /> : null}
        {/* Cuerpo */}
        <Rect x={20} y={48} width={72} height={46} rx={10} fill={c.accentLip} stroke="url(#chestTrim)" strokeWidth={3} />
        <Rect x={20} y={48} width={72} height={10} rx={4} fill={c.surfaceLip} opacity={0.25} />
        {/* Tapa */}
        <Path
          d={`M 16 ${48 + lidY} C 16 ${28 + lidY} 28 ${22 + lidY} 56 ${22 + lidY} C 84 ${22 + lidY} 96 ${28 + lidY} 96 ${48 + lidY} Z`}
          fill="url(#chestLid)"
          stroke="url(#chestTrim)"
          strokeWidth={3}
        />
        <Path d={`M 26 ${34 + lidY} Q 40 ${27 + lidY} 56 ${27 + lidY}`} stroke={c.highlight} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.45} />
        {/* Herrajes */}
        <Rect x={30} y={24 + lidY} width={8} height={24} rx={3} fill="url(#chestTrim)" />
        <Rect x={74} y={24 + lidY} width={8} height={24} rx={3} fill="url(#chestTrim)" />
        <Rect x={30} y={48} width={8} height={46} rx={3} fill="url(#chestTrim)" />
        <Rect x={74} y={48} width={8} height={46} rx={3} fill="url(#chestTrim)" />
        {/* Cerradura */}
        <Rect x={46} y={42} width={20} height={22} rx={5} fill="url(#chestTrim)" stroke={c.background} strokeWidth={2} />
        <Ellipse cx={56} cy={51} rx={3} ry={3} fill={c.background} />
        <Path d="M 54 53 L 58 53 L 57 59 L 55 59 Z" fill={c.background} />
      </Svg>
    </Animated.View>
  );
}
