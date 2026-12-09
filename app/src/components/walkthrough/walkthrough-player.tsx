import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, View } from "react-native";

import { CircuitDrawing } from "@/components/exercises/circuit_diagram/circuit-drawing";
import { RichText } from "@/components/formula/formula";
import { Robot } from "@/components/mascot/robot";
import { Appear, AppText, ProgressBar } from "@/components/ui";
import { WalkthroughChart } from "@/components/walkthrough/walkthrough-chart";
import { WalkthroughStateTable } from "@/components/walkthrough/walkthrough-state";
import { useTheme } from "@/hooks/use-theme";
import type { Walkthrough } from "@/services/walkthrough-service";

/** Tiempo que se queda cada paso al reproducir solo. */
export const STEP_MS = 4000;

type ControlProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  primary?: boolean;
};

function Control({ icon, label, onPress, disabled = false, primary = false }: ControlProps) {
  const theme = useTheme();
  const size = theme.sizes.touchTarget + (primary ? theme.spacing.sm : 0);
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => ({
        width: size,
        height: size,
        borderRadius: theme.radii.pill,
        alignItems: "center",
        justifyContent: "center",
        opacity: disabled ? 0.4 : 1,
        backgroundColor: primary
          ? theme.colors[pressed ? "primaryPressed" : "primary"]
          : theme.colors[pressed ? "surfaceMuted" : "surface"],
        borderWidth: primary ? 0 : theme.borders.thin,
        borderColor: theme.colors.border,
      })}
    >
      <Ionicons
        name={icon}
        size={theme.sizes.iconLg}
        color={primary ? theme.colors.textOnPrimary : theme.colors.primary}
      />
    </Pressable>
  );
}

/**
 * Un ejemplo resuelto como "timelapse": el circuito, lo que se ilumina, la tabla de estado y la
 * gráfica cambian en cada paso. Se reproduce solo o se avanza y retrocede a mano.
 */
export function WalkthroughPlayer({ walkthrough }: { walkthrough: Walkthrough }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = walkthrough.steps;
  const last = steps.length - 1;
  const step = steps[Math.min(index, last)];
  const previous = index > 0 ? steps[index - 1].state : [];
  // Al llegar al último paso, la reproducción se detiene sola.
  const isPlaying = playing && index < last;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => setIndex((current) => Math.min(current + 1, last)), STEP_MS);
    return () => clearTimeout(timer);
  }, [isPlaying, index, last]);

  const go = (next: number) => {
    setPlaying(false);
    setIndex(Math.min(Math.max(next, 0), last));
  };
  const togglePlay = () => {
    if (isPlaying) {
      setPlaying(false);
      return;
    }
    if (index >= last) setIndex(0);
    setPlaying(true);
  };

  return (
    <View style={{ gap: theme.spacing.md }}>
      <View style={{ gap: theme.spacing.xxs }}>
        <AppText variant="subtitle" accessibilityRole="header">
          {walkthrough.title}
        </AppText>
        <RichText text={walkthrough.description} />
      </View>

      <View style={{ gap: theme.spacing.xs }}>
        <AppText variant="caption" color="textMuted" testID="walkthrough-counter">
          {t("walkthroughs.stepOf", { current: index + 1, total: steps.length })}
        </AppText>
        <ProgressBar
          progress={(index + 1) / steps.length}
          accessibilityLabel={t("walkthroughs.stepOf", { current: index + 1, total: steps.length })}
        />
      </View>

      {/* Los controles van arriba del dibujo: no se mueven al cambiar el texto del paso. */}
      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: theme.spacing.md }}>
        <Control icon="play-skip-back" label={t("walkthroughs.restart")} onPress={() => go(0)} disabled={index === 0} />
        <Control icon="chevron-back" label={t("walkthroughs.previous")} onPress={() => go(index - 1)} disabled={index === 0} />
        <Control
          icon={isPlaying ? "pause" : index >= last ? "refresh" : "play"}
          label={isPlaying ? t("walkthroughs.pause") : t("walkthroughs.play")}
          onPress={togglePlay}
          primary
        />
        <Control icon="chevron-forward" label={t("walkthroughs.next")} onPress={() => go(index + 1)} disabled={index >= last} />
      </View>

      <View style={{ flexDirection: "row", justifyContent: "center", flexWrap: "wrap", gap: theme.spacing.xs }}>
        {steps.map((_, dot) => (
          <Pressable
            key={dot}
            onPress={() => go(dot)}
            accessibilityRole="button"
            accessibilityLabel={t("walkthroughs.goTo", { number: dot + 1 })}
            accessibilityState={{ selected: dot === index }}
            hitSlop={theme.spacing.xs}
            style={{
              width: dot === index ? theme.spacing.lg : theme.spacing.sm,
              height: theme.spacing.sm,
              borderRadius: theme.radii.pill,
              backgroundColor: dot <= index ? theme.colors.primary : theme.colors.border,
            }}
          />
        ))}
      </View>

      <CircuitDrawing
        testID="walkthrough-diagram"
        elements={step.diagram.elements}
        nodes={step.diagram.nodes}
        selected={step.highlighted}
      />

      <Appear key={`${walkthrough.slug}-${index}`}>
        <View style={{ flexDirection: "row", alignItems: "flex-start", gap: theme.spacing.sm }}>
          <Robot
            mood="happy"
            size={56}
            accessibilityLabel={t("learn.robotExplains", { name: t("characters.volti") })}
          />
          <View
            testID="walkthrough-text"
            style={{
              flex: 1,
              padding: theme.spacing.md,
              borderRadius: theme.radii.lg,
              backgroundColor: theme.colors.primarySoft,
            }}
          >
            <RichText text={step.text} />
          </View>
        </View>
      </Appear>

      <WalkthroughStateTable state={step.state} previous={previous} />
      {step.chart ? <WalkthroughChart chart={step.chart} /> : null}
    </View>
  );
}
