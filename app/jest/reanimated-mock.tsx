// Mock mínimo de react-native-reanimated para Jest (ver jest.setup.ts).
import { type ComponentProps, useRef } from "react";
import { ScrollView, Text, View } from "react-native";

type Style = ComponentProps<typeof View>["style"];
type AnimatedProps = ComponentProps<typeof View> & { entering?: unknown; exiting?: unknown; layout?: unknown };

function AnimatedView({ entering: _entering, exiting: _exiting, layout: _layout, ...props }: AnimatedProps) {
  return <View {...props} />;
}

const identity = <T,>(value: T): T => value;
const easingFn = () => identity;

const builder = (): unknown =>
  new Proxy(
    {},
    {
      get: () => builder,
    },
  );

const Animated = {
  View: AnimatedView,
  Text,
  ScrollView,
  createAnimatedComponent: identity,
};

export default Animated;
export const useSharedValue = <T,>(initial: T) => useRef({ value: initial }).current;
export const useAnimatedStyle = (fn: () => Style) => fn();
export const useDerivedValue = <T,>(fn: () => T) => ({ value: fn() });
export const useReducedMotion = () => false;
export const withTiming = <T,>(value: T) => value;
export const withSpring = <T,>(value: T) => value;
export const withDelay = <T,>(_delay: number, value: T) => value;
export const withSequence = <T,>(...values: T[]) => values[values.length - 1];
export const withRepeat = <T,>(value: T) => value;
export const cancelAnimation = () => undefined;
export const runOnJS = identity;
export const interpolate = (value: number, input: number[], output: number[]) => {
  const [i0, i1] = [input[0], input[input.length - 1]];
  const [o0, o1] = [output[0], output[output.length - 1]];
  const t = i1 === i0 ? 0 : Math.min(Math.max((value - i0) / (i1 - i0), 0), 1);
  return o0 + (o1 - o0) * t;
};
export const Extrapolation = { CLAMP: "clamp", EXTEND: "extend", IDENTITY: "identity" };
export const Easing = {
  linear: identity,
  quad: identity,
  cubic: identity,
  back: easingFn,
  bezier: easingFn,
  in: easingFn,
  out: easingFn,
  inOut: easingFn,
};
// Animaciones de entrada/salida (FadeIn.duration(200)...): cualquier cadena devuelve otra.
export const FadeIn = builder();
export const FadeInDown = builder();
export const FadeInUp = builder();
export const FadeOut = builder();
export const ZoomIn = builder();
export const BounceIn = builder();
export const SlideInRight = builder();
export const LinearTransition = builder();
