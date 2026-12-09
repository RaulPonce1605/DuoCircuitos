import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, Pressable, View } from "react-native";

import { CircuitDrawing } from "@/components/exercises/circuit_diagram/circuit-drawing";
import { Formula, RichText } from "@/components/formula/formula";
import { Robot } from "@/components/mascot/robot";
import { Appear, AppText, Button, Card, ProgressBar, Screen } from "@/components/ui";
import { useLessonLearn } from "@/hooks/use-lesson-learn";
import { useTheme } from "@/hooks/use-theme";
import { errorMessage } from "@/i18n/error-message";
import type { LearnCard } from "@/services/lesson-service";

type Props = {
  lessonSlug: string;
  /** `intro`: antes del primer ejercicio. `review`: abierta desde la lección. */
  mode: "intro" | "review";
  /** Termina de leer: empieza la práctica (intro) o vuelve al ejercicio (review). */
  onDone: () => void;
  /** Sale de la lección (solo en intro). */
  onExit?: () => void;
};

function LearnCardView({ card }: { card: LearnCard }) {
  const { t } = useTranslation();
  const theme = useTheme();
  return (
    <View style={{ gap: theme.spacing.md }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          gap: theme.spacing.sm,
        }}
      >
        <Robot
          mood="happy"
          size={64}
          testID="learn-robot"
          accessibilityLabel={t("learn.robotExplains", {
            name: t("characters.volti"),
          })}
        />
        <View
          style={{
            flex: 1,
            gap: theme.spacing.xs,
            padding: theme.spacing.md,
            borderRadius: theme.radii.lg,
            backgroundColor: theme.colors.primarySoft,
          }}
        >
          <AppText variant="subtitle" accessibilityRole="header">
            {card.title}
          </AppText>
          <RichText text={card.text} testID="learn-text" />
        </View>
      </View>

      {card.formula ? (
        <Card testID="learn-formula" style={{ alignItems: "center", gap: theme.spacing.xs }}>
          <AppText variant="caption" color="textMuted">
            {t("learn.formula")}
          </AppText>
          <Formula source={card.formula} size={26} color="primary" />
        </Card>
      ) : null}

      {card.diagram ? (
        <CircuitDrawing testID="learn-diagram" elements={card.diagram.elements} nodes={card.diagram.nodes} />
      ) : null}

      {card.example ? (
        <Card testID="learn-example" tone="accentSoft" borderTone="accentSoft" style={{ gap: theme.spacing.sm }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: theme.spacing.xs,
            }}
          >
            <Ionicons name="bulb" size={theme.sizes.iconMd} color={theme.colors.accent} />
            <AppText variant="bodyStrong" color="accent">
              {t("learn.example")}
            </AppText>
          </View>
          <RichText text={card.example.prompt} />
          {card.example.steps.map((step, index) => (
            <View key={`${index}-${step}`} style={{ flexDirection: "row", gap: theme.spacing.sm }}>
              <AppText variant="bodyStrong" color="accent">
                {t("lesson.stepNumber", { number: index + 1 })}
              </AppText>
              <View style={{ flex: 1 }}>
                <RichText text={step} />
              </View>
            </View>
          ))}
        </Card>
      ) : null}
    </View>
  );
}

/**
 * Pantalla "Aprende": la teoría de la lección en tarjetas (concepto, fórmula, dibujo y ejemplo
 * resuelto), explicada por Volti. Se ve antes del primer ejercicio y se puede abrir otra vez
 * desde la lección. Solo lee el temario: no gasta energía.
 */
export function LearnView({ lessonSlug, mode, onDone, onExit }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const learn = useLessonLearn(lessonSlug);
  const [index, setIndex] = useState(0);
  const { cards } = learn;
  const last = cards.length - 1;
  const card = cards[Math.min(index, Math.max(last, 0))];
  const doneLabel = mode === "intro" ? t("learn.start") : t("learn.backToExercise");

  const header = (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: theme.spacing.md,
      }}
    >
      <Pressable
        onPress={mode === "intro" ? onExit : onDone}
        accessibilityRole="button"
        accessibilityLabel={mode === "intro" ? t("lesson.exit") : t("learn.backToExercise")}
        hitSlop={theme.spacing.sm}
        style={{
          minWidth: theme.sizes.touchTarget,
          minHeight: theme.sizes.touchTarget,
          justifyContent: "center",
        }}
      >
        <Ionicons
          name={mode === "intro" ? "close" : "arrow-back"}
          size={theme.sizes.iconLg}
          color={theme.colors.textMuted}
        />
      </Pressable>
      <View style={{ flex: 1 }}>
        <ProgressBar
          progress={cards.length > 0 ? (index + 1) / cards.length : 0}
          accessibilityLabel={t("learn.progress", {
            current: index + 1,
            total: Math.max(cards.length, 1),
          })}
        />
      </View>
    </View>
  );

  if (learn.isPending) {
    return (
      <Screen>
        {header}
        <ActivityIndicator
          color={theme.colors.primary}
          accessibilityLabel={t("learn.loading")}
          style={{ marginTop: theme.spacing.xxl }}
        />
      </Screen>
    );
  }

  if (learn.isError || !card || !learn.data) {
    return (
      <Screen>
        {header}
        <AppText color="error" accessibilityRole="alert">
          {errorMessage(learn.error)}
        </AppText>
        <Button label={t("common.retry")} variant="secondary" onPress={() => void learn.refetch()} />
        <Button label={doneLabel} onPress={onDone} />
      </Screen>
    );
  }

  const footer = (
    <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
      {index > 0 ? (
        <View style={{ flex: 1 }}>
          <Button label={t("learn.previous")} variant="secondary" onPress={() => setIndex(index - 1)} />
        </View>
      ) : null}
      <View style={{ flex: 2 }}>
        {index < last ? (
          <Button label={t("learn.next")} onPress={() => setIndex(index + 1)} />
        ) : (
          <Button label={doneLabel} variant="success" onPress={onDone} />
        )}
      </View>
    </View>
  );

  return (
    <Screen scroll footer={footer}>
      {header}
      <View style={{ gap: theme.spacing.xxs }}>
        <AppText variant="caption" color="textMuted">
          {t("learn.kicker", { current: index + 1, total: cards.length })}
        </AppText>
        <AppText variant="title" accessibilityRole="header">
          {learn.data.title}
        </AppText>
      </View>
      {index === 0 && learn.data.objectives.length > 0 ? (
        <View testID="learn-objectives" style={{ gap: theme.spacing.xxs }}>
          <AppText variant="bodyStrong">{t("learn.objectives")}</AppText>
          {learn.data.objectives.map((objective) => (
            <AppText key={objective} color="textMuted">
              {t("learn.bullet", { text: objective })}
            </AppText>
          ))}
        </View>
      ) : null}
      <Appear key={index}>
        <LearnCardView card={card} />
      </Appear>
      {mode === "intro" && index < last ? (
        <Button
          label={t("learn.skip")}
          variant="secondary"
          fullWidth={false}
          accessibilityHint={t("learn.skipHint")}
          onPress={onDone}
        />
      ) : null}
    </Screen>
  );
}
