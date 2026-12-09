import Ionicons from "@expo/vector-icons/Ionicons";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { RichText } from "@/components/formula/formula";
import { Robot } from "@/components/mascot/robot";
import { AppText, Shake } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";
import type { CheckResult } from "@/services/lesson-service";

/** Frases de ánimo de i18n para cada caso. */
const CHEERS = {
  correct: ["lesson.cheer.correct_0", "lesson.cheer.correct_1", "lesson.cheer.correct_2", "lesson.cheer.correct_3"],
  incorrect: [
    "lesson.cheer.incorrect_0",
    "lesson.cheer.incorrect_1",
    "lesson.cheer.incorrect_2",
    "lesson.cheer.incorrect_3",
  ],
} as const;
export const CHEER_COUNT = CHEERS.correct.length;

/** Elige una frase estable para cada ejercicio (no cambia si la pantalla se vuelve a dibujar). */
export function cheerIndex(seed: string): number {
  let hash = 0;
  for (const char of seed) {
    hash = (hash * 31 + char.charCodeAt(0)) % 9973;
  }
  return hash % CHEER_COUNT;
}

type Props = {
  result: CheckResult;
  /** Identifica el intento (la instancia del ejercicio): elige la frase de ánimo. */
  seed: string;
};

/**
 * Lo que respondió el backend al Comprobar: correcto o no, la respuesta, la explicación y la
 * solución paso a paso con fórmulas. Volti celebra o se pone triste, y siempre da ánimo.
 */
export function FeedbackPanel({ result, seed }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const tone = result.correct ? "success" : "error";
  const mood = result.correct ? "celebrating" : "sad";
  const cheer = t(CHEERS[result.correct ? "correct" : "incorrect"][cheerIndex(seed)]);

  return (
    <Shake trigger={result.correct ? null : seed}>
      <View
        testID="feedback-panel"
        accessibilityLiveRegion="polite"
        style={{
          gap: theme.spacing.sm,
          padding: theme.spacing.md,
          borderRadius: theme.radii.lg,
          backgroundColor: theme.colors[result.correct ? "successSoft" : "errorSoft"],
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
          <Robot
            mood={mood}
            size={64}
            testID="feedback-robot"
            accessibilityLabel={t(`characters.moods.${mood}`, { name: t("characters.volti") })}
          />
          <View style={{ flex: 1, gap: theme.spacing.xxs }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.xs }}>
              <Ionicons
                name={result.correct ? "checkmark-circle" : "close-circle"}
                size={theme.sizes.iconMd}
                color={theme.colors[tone]}
              />
              <AppText variant="subtitle" color={tone} accessibilityRole="header">
                {result.correct ? t("lesson.correct") : t("lesson.incorrect")}
              </AppText>
            </View>
            <AppText testID="feedback-cheer" color="textMuted">
              {cheer}
            </AppText>
          </View>
        </View>

        {result.correct ? null : (
          <AppText variant="bodyStrong">{t("lesson.correctAnswer", { answer: result.correct_answer })}</AppText>
        )}
        <RichText text={result.explanation} />

        {result.steps.length > 0 ? (
          <View testID="feedback-steps" style={{ gap: theme.spacing.xs }}>
            <AppText variant="bodyStrong">{t("lesson.steps")}</AppText>
            {result.steps.map((step, index) => (
              <View key={`${index}-${step}`} style={{ flexDirection: "row", gap: theme.spacing.sm }}>
                <AppText variant="bodyStrong" color={tone}>
                  {t("lesson.stepNumber", { number: index + 1 })}
                </AppText>
                <View style={{ flex: 1 }}>
                  <RichText text={step} />
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {result.correct ? null : (
          <AppText variant="caption" color="textMuted">
            {t("lesson.willRepeat")}
          </AppText>
        )}
      </View>
    </Shake>
  );
}
