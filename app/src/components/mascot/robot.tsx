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
import Svg, { Circle, G, Line, Path, Rect } from "react-native-svg";

import { type CharacterId, characters } from "@/theme";

/** Estados de ánimo del robot: cambian ojos, boca, brazos y la animación. */
export type RobotMood = "happy" | "thinking" | "sad" | "celebrating";

type Props = {
  mood?: RobotMood;
  character?: CharacterId;
  /** Ancho en puntos; el alto es proporcional (120 × 140). */
  size?: number;
  /** `false` lo deja quieto (pruebas, listas largas). Con "reducir movimiento" nunca se anima. */
  animated?: boolean;
  /** Ya traducido. Sin etiqueta el dibujo es decorativo y se oculta a lectores de pantalla. */
  accessibilityLabel?: string;
  testID?: string;
};

const VIEW_W = 120;
const VIEW_H = 140;

type Box = { x: number; y: number; w: number; h: number; r: number };

/** Geometría de la cabeza según la forma del personaje. */
const HEADS: Record<"square" | "round" | "tall" | "wide", Box> = {
  square: { x: 22, y: 24, w: 76, h: 64, r: 12 },
  round: { x: 22, y: 22, w: 76, h: 68, r: 32 },
  tall: { x: 28, y: 14, w: 64, h: 76, r: 14 },
  wide: { x: 12, y: 30, w: 96, h: 58, r: 16 },
};

/**
 * Mascota y personajes de DuoCircuitos: un robot vintage de cabeza cuadrada con antenitas,
 * dibujado en SVG (identidad propia, CLAUDE.md 1.7). Respira (sube y baja) en reposo, salta al
 * celebrar, ladea la cabeza al pensar y se encoge al estar triste.
 */
export function Robot({
  mood = "happy",
  character = "volti",
  size = 120,
  animated = true,
  accessibilityLabel,
  testID,
}: Props) {
  const { shape, colors } = characters[character];
  const reducedMotion = useReducedMotion();
  const moving = animated && !reducedMotion;

  const lift = useSharedValue(0);
  const tilt = useSharedValue(0);

  useEffect(() => {
    if (!moving) {
      lift.value = 0;
      tilt.value = 0;
      return;
    }
    const ease = Easing.inOut(Easing.quad);
    if (mood === "celebrating") {
      lift.value = withRepeat(
        withSequence(withTiming(-14, { duration: 260, easing: Easing.out(Easing.quad) }), withTiming(0, { duration: 260, easing: Easing.in(Easing.quad) })),
        -1,
      );
      tilt.value = withRepeat(withSequence(withTiming(-6, { duration: 260 }), withTiming(6, { duration: 260 })), -1, true);
    } else if (mood === "thinking") {
      lift.value = withRepeat(withTiming(-3, { duration: 1400, easing: ease }), -1, true);
      tilt.value = withTiming(-7, { duration: 500, easing: ease });
    } else if (mood === "sad") {
      lift.value = withTiming(4, { duration: 500, easing: ease });
      tilt.value = withRepeat(withSequence(withTiming(-3, { duration: 900, easing: ease }), withTiming(3, { duration: 900, easing: ease })), -1, true);
    } else {
      lift.value = withRepeat(withTiming(-5, { duration: 1100, easing: ease }), -1, true);
      tilt.value = withTiming(0, { duration: 300 });
    }
    return () => {
      cancelAnimation(lift);
      cancelAnimation(tilt);
    };
  }, [mood, moving, lift, tilt]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: lift.value }, { rotate: `${tilt.value}deg` }],
  }));

  const head = HEADS[shape.head];
  const cx = VIEW_W / 2;
  const face: Box = { x: head.x + 9, y: head.y + 10, w: head.w - 18, h: head.h - 22, r: Math.max(6, head.r - 6) };
  const eyeY = face.y + face.h * 0.42;
  const eyeDx = Math.min(16, face.w / 4);
  const mouthY = face.y + face.h * 0.75;
  const stroke = { stroke: colors.outline, strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const featureStroke = { stroke: colors.features, strokeWidth: 3.5, strokeLinecap: "round" as const, fill: "none" };

  const antennaXs = shape.antennas === 2 ? [cx - 18, cx + 18] : [cx];
  // Triste: las antenas se doblan hacia afuera.
  const droop = mood === "sad" ? 8 : 0;

  const eyes = (() => {
    const left = cx - eyeDx;
    const right = cx + eyeDx;
    switch (mood) {
      case "celebrating":
        return (
          <>
            <Path d={`M ${left - 6} ${eyeY + 3} Q ${left} ${eyeY - 6} ${left + 6} ${eyeY + 3}`} {...featureStroke} />
            <Path d={`M ${right - 6} ${eyeY + 3} Q ${right} ${eyeY - 6} ${right + 6} ${eyeY + 3}`} {...featureStroke} />
          </>
        );
      case "sad":
        return (
          <>
            <Path d={`M ${left - 6} ${eyeY - 2} Q ${left} ${eyeY + 5} ${left + 6} ${eyeY - 2}`} {...featureStroke} />
            <Path d={`M ${right - 6} ${eyeY - 2} Q ${right} ${eyeY + 5} ${right + 6} ${eyeY - 2}`} {...featureStroke} />
          </>
        );
      case "thinking":
        return (
          <>
            <Circle cx={left + 3} cy={eyeY - 3} r={5.5} fill={colors.features} />
            <Circle cx={right + 3} cy={eyeY - 3} r={5.5} fill={colors.features} />
            <Line x1={right - 6} y1={eyeY - 13} x2={right + 8} y2={eyeY - 15} {...featureStroke} />
          </>
        );
      default:
        return (
          <>
            <Circle cx={left} cy={eyeY} r={6} fill={colors.features} />
            <Circle cx={right} cy={eyeY} r={6} fill={colors.features} />
            <Circle cx={left + 2} cy={eyeY - 2} r={1.8} fill={colors.face} />
            <Circle cx={right + 2} cy={eyeY - 2} r={1.8} fill={colors.face} />
          </>
        );
    }
  })();

  const mouth = (() => {
    switch (mood) {
      case "celebrating":
        return <Path d={`M ${cx - 11} ${mouthY - 3} L ${cx + 11} ${mouthY - 3} Q ${cx} ${mouthY + 12} ${cx - 11} ${mouthY - 3} Z`} fill={colors.features} />;
      case "sad":
        return <Path d={`M ${cx - 9} ${mouthY + 4} Q ${cx} ${mouthY - 4} ${cx + 9} ${mouthY + 4}`} {...featureStroke} />;
      case "thinking":
        return <Circle cx={cx + 6} cy={mouthY} r={3.5} {...featureStroke} />;
      default:
        return <Path d={`M ${cx - 10} ${mouthY - 2} Q ${cx} ${mouthY + 8} ${cx + 10} ${mouthY - 2}`} {...featureStroke} />;
    }
  })();

  // Brazos: hombros en el torso; las manos cambian con el ánimo.
  const shoulderY = 104;
  const arms = (() => {
    switch (mood) {
      case "celebrating":
        return [
          `M 36 ${shoulderY} L 16 ${shoulderY - 22}`,
          `M 84 ${shoulderY} L 104 ${shoulderY - 22}`,
        ];
      case "sad":
        return [`M 36 ${shoulderY} L 28 ${shoulderY + 26}`, `M 84 ${shoulderY} L 92 ${shoulderY + 26}`];
      case "thinking":
        return [`M 36 ${shoulderY} L 22 ${shoulderY + 20}`, `M 84 ${shoulderY} Q 100 ${shoulderY - 4} 78 ${shoulderY - 14}`];
      default:
        return [`M 36 ${shoulderY} L 20 ${shoulderY + 18}`, `M 84 ${shoulderY} L 100 ${shoulderY + 18}`];
    }
  })();

  const label = accessibilityLabel;
  return (
    <Animated.View
      testID={testID}
      accessible={label !== undefined}
      accessibilityRole={label !== undefined ? "image" : undefined}
      accessibilityLabel={label}
      importantForAccessibility={label !== undefined ? "yes" : "no-hide-descendants"}
      accessibilityElementsHidden={label === undefined}
      style={[{ width: size, height: (size * VIEW_H) / VIEW_W }, style]}
    >
      <Svg width="100%" height="100%" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
        {/* Destellos al celebrar */}
        {mood === "celebrating" ? (
          <G>
            {[
              [10, 30],
              [110, 26],
              [8, 70],
              [112, 66],
            ].map(([x, y]) => (
              <Path
                key={`${x}-${y}`}
                d={`M ${x} ${y - 6} L ${x + 2} ${y - 2} L ${x + 6} ${y} L ${x + 2} ${y + 2} L ${x} ${y + 6} L ${x - 2} ${y + 2} L ${x - 6} ${y} L ${x - 2} ${y - 2} Z`}
                fill={colors.glow}
              />
            ))}
          </G>
        ) : null}

        {/* Antenas */}
        {antennaXs.map((x, i) => {
          const side = antennaXs.length === 1 ? 0 : i === 0 ? -1 : 1;
          const tipX = x + side * droop;
          const tipY = head.y - 14 + droop / 2;
          return (
            <G key={x}>
              <Line x1={x} y1={head.y} x2={tipX} y2={tipY} {...stroke} />
              <Circle cx={tipX} cy={tipY} r={5} fill={colors.glow} {...stroke} strokeWidth={2.5} />
            </G>
          );
        })}

        {/* Brazos, detrás del cuerpo */}
        {arms.map((d) => (
          <Path key={d} d={d} {...stroke} stroke={colors.outline} strokeWidth={7} fill="none" />
        ))}
        {arms.map((d) => (
          <Path key={`in-${d}`} d={d} stroke={colors.bodyShade} strokeWidth={3.5} strokeLinecap="round" fill="none" />
        ))}

        {/* Cuello y cuerpo con su panel */}
        <Rect x={cx - 8} y={head.y + head.h - 2} width={16} height={12} fill={colors.bodyShade} {...stroke} />
        <Rect x={34} y={98} width={52} height={36} rx={10} fill={colors.body} {...stroke} />
        <Rect x={44} y={106} width={32} height={14} rx={4} fill={colors.face} {...stroke} strokeWidth={2} />
        <Circle cx={52} cy={113} r={3} fill={colors.glow} />
        <Line x1={60} y1={113} x2={70} y2={113} stroke={colors.features} strokeWidth={2} strokeLinecap="round" />
        <Circle cx={60} cy={127} r={2.5} fill={colors.outline} />

        {/* Orejas (tornillos) */}
        <Rect x={head.x - 7} y={head.y + head.h / 2 - 9} width={9} height={18} rx={3} fill={colors.bodyShade} {...stroke} strokeWidth={2.5} />
        <Rect x={head.x + head.w - 2} y={head.y + head.h / 2 - 9} width={9} height={18} rx={3} fill={colors.bodyShade} {...stroke} strokeWidth={2.5} />

        {/* Cabeza y pantalla de la cara */}
        <Rect x={head.x} y={head.y} width={head.w} height={head.h} rx={head.r} fill={colors.body} {...stroke} />
        <Rect x={face.x} y={face.y} width={face.w} height={face.h} rx={face.r} fill={colors.face} {...stroke} strokeWidth={2.5} />
        {mood === "happy" || mood === "celebrating" ? (
          <>
            <Circle cx={cx - eyeDx - 8} cy={mouthY - 2} r={4} fill={colors.glow} opacity={0.55} />
            <Circle cx={cx + eyeDx + 8} cy={mouthY - 2} r={4} fill={colors.glow} opacity={0.55} />
          </>
        ) : null}
        {eyes}
        {mouth}
      </Svg>
    </Animated.View>
  );
}
