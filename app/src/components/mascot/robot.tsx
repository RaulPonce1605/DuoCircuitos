import { type ReactNode, useEffect, useId, useState } from "react";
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
import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, Stop } from "react-native-svg";

import { type CharacterId, characters } from "@/theme";

/** Estados de ánimo del robot: cambian ojos, brazos, adornos y la animación. */
export type RobotMood = "happy" | "thinking" | "sad" | "celebrating" | "love" | "surprised";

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
const CX = VIEW_W / 2;

/** Ancho y alto de la carcasa (huevo) según la forma del personaje. */
const SHELLS: Record<"square" | "round" | "tall" | "wide", { w: number; h: number }> = {
  square: { w: 76, h: 74 },
  round: { w: 80, h: 70 },
  tall: { w: 68, h: 80 },
  wide: { w: 88, h: 68 },
};

const SHELL_BOTTOM = 96;
const BLINK_EVERY_MS = 3800;
const BLINK_MS = 140;

/** Un huevo: punta arriba, base ancha y plana. */
function eggPath(top: number, bottom: number, halfW: number): string {
  const h = bottom - top;
  return [
    `M ${CX} ${top}`,
    `C ${CX + halfW * 0.72} ${top} ${CX + halfW * 1.08} ${top + h * 0.5} ${CX + halfW * 0.96} ${top + h * 0.8}`,
    `C ${CX + halfW * 0.9} ${bottom - 2} ${CX + halfW * 0.5} ${bottom} ${CX} ${bottom}`,
    `C ${CX - halfW * 0.5} ${bottom} ${CX - halfW * 0.9} ${bottom - 2} ${CX - halfW * 0.96} ${top + h * 0.8}`,
    `C ${CX - halfW * 1.08} ${top + h * 0.5} ${CX - halfW * 0.72} ${top} ${CX} ${top}`,
    "Z",
  ].join(" ");
}

function heartPath(x: number, y: number, s: number): string {
  return `M ${x} ${y + s * 0.9} C ${x - s * 1.4} ${y} ${x - s * 0.9} ${y - s} ${x} ${y - s * 0.3} C ${x + s * 0.9} ${y - s} ${x + s * 1.4} ${y} ${x} ${y + s * 0.9} Z`;
}

function sparklePath(x: number, y: number, r: number): string {
  const k = r * 0.28;
  return `M ${x} ${y - r} Q ${x + k} ${y - k} ${x + r} ${y} Q ${x + k} ${y + k} ${x} ${y + r} Q ${x - k} ${y + k} ${x - r} ${y} Q ${x - k} ${y - k} ${x} ${y - r} Z`;
}

/**
 * Mascota y personajes de DuoCircuitos: robots de carcasa de huevo, visor oscuro con ojos que
 * brillan, una o dos antenas con foco, brazos de cable y una sola rueda (identidad propia,
 * CLAUDE.md 1.7). Flota en reposo, parpadea, salta al celebrar, ladea el cuerpo al pensar y se
 * encoge al estar triste.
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
  const ids = `r${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const lift = useSharedValue(0);
  const tilt = useSharedValue(0);
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    if (!moving) {
      lift.value = 0;
      tilt.value = 0;
      return;
    }
    const ease = Easing.inOut(Easing.quad);
    if (mood === "celebrating" || mood === "love") {
      lift.value = withRepeat(
        withSequence(
          withTiming(-12, { duration: 260, easing: Easing.out(Easing.quad) }),
          withTiming(0, { duration: 260, easing: Easing.in(Easing.quad) }),
        ),
        -1,
      );
      tilt.value = withRepeat(withSequence(withTiming(-5, { duration: 260 }), withTiming(5, { duration: 260 })), -1, true);
    } else if (mood === "thinking") {
      lift.value = withRepeat(withTiming(-4, { duration: 1400, easing: ease }), -1, true);
      tilt.value = withTiming(-6, { duration: 500, easing: ease });
    } else if (mood === "sad") {
      lift.value = withTiming(3, { duration: 500, easing: ease });
      tilt.value = withRepeat(withSequence(withTiming(-3, { duration: 900, easing: ease }), withTiming(3, { duration: 900, easing: ease })), -1, true);
    } else if (mood === "surprised") {
      lift.value = withSequence(withTiming(-10, { duration: 160 }), withRepeat(withTiming(-4, { duration: 900, easing: ease }), -1, true));
      tilt.value = withTiming(0, { duration: 200 });
    } else {
      // Flota sobre su rueda, meciéndose apenas.
      lift.value = withRepeat(withTiming(-6, { duration: 1400, easing: ease }), -1, true);
      tilt.value = withRepeat(withSequence(withTiming(-1.5, { duration: 1400, easing: ease }), withTiming(2, { duration: 1400, easing: ease })), -1, true);
    }
    return () => {
      cancelAnimation(lift);
      cancelAnimation(tilt);
    };
  }, [mood, moving, lift, tilt]);

  // Parpadeo: cierra los ojos un instante cada pocos segundos.
  useEffect(() => {
    if (!moving) return;
    let reopen: ReturnType<typeof setTimeout> | undefined;
    const timer = setInterval(() => {
      setBlinking(true);
      reopen = setTimeout(() => setBlinking(false), BLINK_MS);
    }, BLINK_EVERY_MS);
    return () => {
      clearInterval(timer);
      if (reopen) clearTimeout(reopen);
    };
  }, [moving]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: lift.value }, { rotate: `${tilt.value}deg` }],
  }));

  const shell = SHELLS[shape.head];
  const halfW = shell.w / 2;
  const top = SHELL_BOTTOM - shell.h;
  const visorTop = top + shell.h * 0.3;
  const visorHalfW = halfW * 0.74;
  const eyeY = visorTop + (SHELL_BOTTOM - 6 - visorTop) * 0.52;
  const eyeDx = visorHalfW * 0.42;
  const left = CX - eyeDx;
  const right = CX + eyeDx;
  const shoulderY = top + shell.h * 0.68;
  const shoulderL = CX - halfW * 0.95;
  const shoulderR = CX + halfW * 0.95;

  const glowEye = (x: number, y: number, rx: number, ry: number): ReactNode => (
    <G key={`eye-${x}`}>
      <Ellipse cx={x} cy={y} rx={rx + 3.5} ry={ry + 3.5} fill={colors.bodyShade} opacity={0.35} />
      <Ellipse cx={x} cy={y} rx={rx} ry={ry} fill={colors.features} />
    </G>
  );
  const arcStroke = { stroke: colors.features, strokeWidth: 4, strokeLinecap: "round" as const, fill: "none" };

  const eyes = (() => {
    if (blinking && (mood === "happy" || mood === "thinking" || mood === "surprised")) {
      return (
        <>
          <Line x1={left - 5} y1={eyeY} x2={left + 5} y2={eyeY} {...arcStroke} />
          <Line x1={right - 5} y1={eyeY} x2={right + 5} y2={eyeY} {...arcStroke} />
        </>
      );
    }
    switch (mood) {
      case "celebrating":
        return (
          <>
            <Path d={`M ${left - 6} ${eyeY + 3} Q ${left} ${eyeY - 7} ${left + 6} ${eyeY + 3}`} {...arcStroke} />
            <Path d={`M ${right - 6} ${eyeY + 3} Q ${right} ${eyeY - 7} ${right + 6} ${eyeY + 3}`} {...arcStroke} />
          </>
        );
      case "love":
        return (
          <>
            <Path d={heartPath(left, eyeY, 6)} fill={colors.features} />
            <Path d={heartPath(right, eyeY, 6)} fill={colors.features} />
          </>
        );
      case "sad":
        // Ojos caídos: el párpado (color del visor) tapa la parte de arriba en diagonal.
        return (
          <>
            {glowEye(left, eyeY + 1, 5, 7)}
            {glowEye(right, eyeY + 1, 5, 7)}
            <Path d={`M ${left - 9} ${eyeY - 9} L ${left + 9} ${eyeY - 9} L ${left + 9} ${eyeY - 4} L ${left - 9} ${eyeY + 1} Z`} fill={colors.face} />
            <Path d={`M ${right - 9} ${eyeY - 9} L ${right + 9} ${eyeY - 9} L ${right + 9} ${eyeY + 1} L ${right - 9} ${eyeY - 4} Z`} fill={colors.face} />
            <Path d={`M ${right + 8} ${eyeY + 6} Q ${right + 11} ${eyeY + 11} ${right + 8} ${eyeY + 13} Q ${right + 5} ${eyeY + 11} ${right + 8} ${eyeY + 6} Z`} fill={colors.glow} opacity={0.9} />
          </>
        );
      case "thinking":
        // Mira hacia arriba, a un lado.
        return (
          <>
            {glowEye(left + 3, eyeY - 4, 4, 6)}
            {glowEye(right + 3, eyeY - 4, 4, 6)}
          </>
        );
      case "surprised":
        return (
          <>
            {glowEye(left, eyeY, 6.5, 8.5)}
            {glowEye(right, eyeY, 6.5, 8.5)}
          </>
        );
      default:
        return (
          <>
            {glowEye(left, eyeY, 5, 7.5)}
            {glowEye(right, eyeY, 5, 7.5)}
          </>
        );
    }
  })();

  // Brazos de cable: del hombro a la mano, que cambia de lugar con el ánimo.
  const arms = (() => {
    switch (mood) {
      case "celebrating":
      case "surprised":
        return {
          left: { d: `M ${shoulderL} ${shoulderY} C ${shoulderL - 12} ${shoulderY - 10} ${shoulderL - 12} ${shoulderY - 26} ${shoulderL - 6} ${shoulderY - 34}`, hand: [shoulderL - 6, shoulderY - 34] },
          right: { d: `M ${shoulderR} ${shoulderY} C ${shoulderR + 12} ${shoulderY - 10} ${shoulderR + 12} ${shoulderY - 26} ${shoulderR + 6} ${shoulderY - 34}`, hand: [shoulderR + 6, shoulderY - 34] },
        };
      case "love":
        return {
          left: { d: `M ${shoulderL} ${shoulderY} C ${shoulderL - 8} ${shoulderY + 10} ${shoulderL + 4} ${shoulderY + 16} ${CX - 10} ${shoulderY + 12}`, hand: [CX - 10, shoulderY + 12] },
          right: { d: `M ${shoulderR} ${shoulderY} C ${shoulderR + 8} ${shoulderY + 10} ${shoulderR - 4} ${shoulderY + 16} ${CX + 10} ${shoulderY + 12}`, hand: [CX + 10, shoulderY + 12] },
        };
      case "sad":
        return {
          left: { d: `M ${shoulderL} ${shoulderY} C ${shoulderL - 6} ${shoulderY + 12} ${shoulderL - 2} ${shoulderY + 24} ${shoulderL + 6} ${shoulderY + 30}`, hand: [shoulderL + 6, shoulderY + 30] },
          right: { d: `M ${shoulderR} ${shoulderY} C ${shoulderR + 6} ${shoulderY + 12} ${shoulderR + 2} ${shoulderY + 24} ${shoulderR - 6} ${shoulderY + 30}`, hand: [shoulderR - 6, shoulderY + 30] },
        };
      case "thinking":
        return {
          left: { d: `M ${shoulderL} ${shoulderY} C ${shoulderL - 10} ${shoulderY + 8} ${shoulderL - 12} ${shoulderY + 18} ${shoulderL - 8} ${shoulderY + 24}`, hand: [shoulderL - 8, shoulderY + 24] },
          right: { d: `M ${shoulderR} ${shoulderY} C ${shoulderR + 14} ${shoulderY + 2} ${shoulderR + 10} ${shoulderY - 14} ${shoulderR - 2} ${shoulderY - 12}`, hand: [shoulderR - 2, shoulderY - 12] },
        };
      default:
        return {
          left: { d: `M ${shoulderL} ${shoulderY} C ${shoulderL - 12} ${shoulderY + 4} ${shoulderL - 14} ${shoulderY + 16} ${shoulderL - 9} ${shoulderY + 22}`, hand: [shoulderL - 9, shoulderY + 22] },
          right: { d: `M ${shoulderR} ${shoulderY} C ${shoulderR + 12} ${shoulderY + 4} ${shoulderR + 14} ${shoulderY + 16} ${shoulderR + 9} ${shoulderY + 22}`, hand: [shoulderR + 9, shoulderY + 22] },
        };
    }
  })();

  const antennaXs = shape.antennas === 2 ? [CX - 14, CX + 14] : [CX];
  // Triste: las antenas se doblan hacia afuera; pensando: una antena enrollada.
  const droop = mood === "sad" ? 7 : 0;

  const decorations = (() => {
    const markStroke = { stroke: colors.glow, strokeWidth: 3, strokeLinecap: "round" as const, fill: "none" };
    // Signo de interrogación dibujado: un gancho y un punto.
    const question = (x: number, y: number, s: number, key: string) => (
      <G key={key}>
        <Path d={`M ${x - 4 * s} ${y - 6 * s} Q ${x - 4 * s} ${y - 11 * s} ${x} ${y - 11 * s} Q ${x + 4.5 * s} ${y - 11 * s} ${x + 4.5 * s} ${y - 6.5 * s} Q ${x + 4.5 * s} ${y - 3 * s} ${x} ${y - 1.5 * s} L ${x} ${y + 1.5 * s}`} {...markStroke} strokeWidth={3 * s} />
        <Circle cx={x} cy={y + 6 * s} r={1.8 * s} fill={colors.glow} />
      </G>
    );
    // Signo de admiración dibujado: una raya y un punto.
    const bang = (x: number, y: number, s: number, key: string) => (
      <G key={key}>
        <Line x1={x} y1={y - 10 * s} x2={x} y2={y + 1 * s} {...markStroke} strokeWidth={3.2 * s} />
        <Circle cx={x} cy={y + 6 * s} r={1.9 * s} fill={colors.glow} />
      </G>
    );
    switch (mood) {
      case "celebrating":
        return [
          [12, 30, 6],
          [108, 24, 7],
          [104, 58, 4],
          [16, 64, 4],
        ].map(([x, y, r]) => <Path key={`s-${x}`} d={sparklePath(x, y, r)} fill={colors.glow} />);
      case "love":
        return [
          <Path key="h1" d={heartPath(16, 30, 6)} fill={colors.glow} />,
          <Path key="h2" d={heartPath(104, 22, 4.5)} fill={colors.glow} opacity={0.8} />,
        ];
      case "thinking":
        return [question(100, 26, 1, "q1"), question(111, 46, 0.7, "q2")];
      case "surprised":
        return [bang(14, 30, 1, "e1"), bang(24, 22, 0.8, "e2"), bang(106, 28, 1, "e3")];
      default:
        return null;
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
        <Defs>
          <LinearGradient id={`${ids}shell`} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={colors.body} />
            <Stop offset="0.5" stopColor={colors.body} />
            <Stop offset="1" stopColor={colors.bodyShade} />
          </LinearGradient>
          <LinearGradient id={`${ids}visor`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.outline} />
            <Stop offset="1" stopColor={colors.face} />
          </LinearGradient>
        </Defs>

        {/* Sombra en el piso */}
        <Ellipse cx={CX} cy={134} rx={22} ry={3.5} fill={colors.outline} opacity={0.3} />

        {decorations}

        {/* Antenas: un cable con un foco en la punta */}
        {antennaXs.map((x, i) => {
          const side = antennaXs.length === 1 ? (mood === "sad" ? 1 : 0) : i === 0 ? -1 : 1;
          const tipX = x + side * (droop + (antennaXs.length === 2 ? 4 : 0));
          const tipY = top - 14 + droop;
          const curl = mood === "thinking" && i === antennaXs.length - 1;
          return (
            <G key={x}>
              <Path
                d={
                  curl
                    ? `M ${x} ${top + 2} Q ${x} ${tipY + 4} ${tipX + 6} ${tipY + 2} Q ${tipX + 10} ${tipY - 4} ${tipX + 4} ${tipY - 4}`
                    : `M ${x} ${top + 2} Q ${x} ${tipY + 6} ${tipX} ${tipY}`
                }
                stroke={colors.outline}
                strokeWidth={2.5}
                strokeLinecap="round"
                fill="none"
              />
              {curl ? null : (
                <>
                  <Circle cx={tipX} cy={tipY} r={6} fill={colors.glow} opacity={0.3} />
                  <Circle cx={tipX} cy={tipY} r={3.5} fill={colors.glow} />
                </>
              )}
            </G>
          );
        })}

        {/* Rueda (monociclo) y su soporte */}
        <Path d={`M ${CX - 5} ${SHELL_BOTTOM - 4} L ${CX + 5} ${SHELL_BOTTOM - 4} L ${CX + 4} 108 L ${CX - 4} 108 Z`} fill={colors.bodyShade} />
        <Ellipse cx={CX} cy={118} rx={11} ry={14} fill={colors.outline} stroke={colors.bodyShade} strokeWidth={2.5} />
        <Ellipse cx={CX} cy={118} rx={4} ry={5} fill={colors.face} />
        <Path d={`M ${CX - 6} ${110} Q ${CX} ${107} ${CX + 6} ${110}`} stroke={colors.body} strokeWidth={2} strokeLinecap="round" fill="none" opacity={0.7} />

        {/* Brazos de cable, detrás de la carcasa */}
        {[arms.left, arms.right].map((arm) => (
          <G key={arm.d}>
            <Path d={arm.d} stroke={colors.outline} strokeWidth={5.5} strokeLinecap="round" fill="none" />
            <Path d={arm.d} stroke={colors.bodyShade} strokeWidth={1.6} strokeLinecap="round" fill="none" opacity={0.7} />
            <Circle cx={arm.hand[0]} cy={arm.hand[1]} r={5} fill={colors.bodyShade} stroke={colors.outline} strokeWidth={1.5} />
          </G>
        ))}

        {/* Carcasa de huevo con brillo */}
        <Path d={eggPath(top, SHELL_BOTTOM, halfW)} fill={`url(#${ids}shell)`} stroke={colors.outline} strokeWidth={1.5} strokeOpacity={0.35} />
        <Ellipse cx={CX - halfW * 0.38} cy={top + shell.h * 0.16} rx={halfW * 0.22} ry={halfW * 0.11} fill={colors.features} opacity={0.75} transform={`rotate(-28 ${CX - halfW * 0.38} ${top + shell.h * 0.16})`} />

        {/* Visor oscuro y ojos luminosos */}
        <Path
          d={eggPath(visorTop, SHELL_BOTTOM - 5, visorHalfW)}
          fill={`url(#${ids}visor)`}
        />
        <Path
          d={`M ${CX - visorHalfW * 0.6} ${visorTop + 8} Q ${CX} ${visorTop + 2} ${CX + visorHalfW * 0.3} ${visorTop + 5}`}
          stroke={colors.features}
          strokeWidth={2}
          strokeLinecap="round"
          fill="none"
          opacity={0.25}
        />
        {eyes}
      </Svg>
    </Animated.View>
  );
}
