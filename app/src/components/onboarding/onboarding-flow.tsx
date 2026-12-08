import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, View } from "react-native";

import { LogoMark } from "@/components/brand/logo";
import { MultipleChoice } from "@/components/exercises/multiple_choice/multiple-choice";
import { Robot, type RobotMood } from "@/components/mascot/robot";
import { Appear, AppText, Button, Card, ProgressBar } from "@/components/ui";
import { usePlacementQuiz, useSubmitPlacement } from "@/hooks/use-placement";
import { useTheme } from "@/hooks/use-theme";
import { errorMessage } from "@/i18n/error-message";
import type { PlacementAnswer, PlacementLevel, PlacementResult } from "@/services/placement-service";
import { QUESTION_CHARACTERS } from "@/theme";

type Step = "welcome" | "level" | "quiz" | "result";

const LEVELS: { id: PlacementLevel; icon: ComponentProps<typeof Ionicons>["name"] }[] = [
  { id: "little", icon: "leaf-outline" },
  { id: "some", icon: "flash-outline" },
  { id: "lots", icon: "rocket-outline" },
];

/**
 * Onboarding (docs/diseno/onboarding.md): bienvenida → "¿cuánto sabes?" → test de nivel →
 * dónde empieza. Las preguntas, la calificación y la ubicación son del backend.
 */
export function OnboardingFlow({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const [step, setStep] = useState<Step>("welcome");
  const [level, setLevel] = useState<PlacementLevel | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<PlacementAnswer[]>([]);
  const [current, setCurrent] = useState<number | null>(null);
  const [result, setResult] = useState<PlacementResult | null>(null);
  const quiz = usePlacementQuiz(level !== null && level !== "little" ? level : null);
  const submit = useSubmitPlacement();
  const mascot = t("characters.volti");

  const send = (chosen: PlacementLevel, all: PlacementAnswer[]) =>
    submit.mutate(
      { level: chosen, answers: all },
      {
        onSuccess: (placed) => {
          setResult(placed);
          setStep("result");
        },
      },
    );

  const chooseLevel = (chosen: PlacementLevel) => {
    setLevel(chosen);
    setIndex(0);
    setAnswers([]);
    setCurrent(null);
    if (chosen === "little") {
      send(chosen, []);
    } else {
      setStep("quiz");
    }
  };

  const robot = (mood: RobotMood, size = 140) => (
    <View style={{ alignItems: "center" }}>
      <Robot mood={mood} size={size} accessibilityLabel={t(`characters.moods.${mood}`, { name: mascot })} />
    </View>
  );

  const errorBox = submit.error ? (
    <AppText color="error" accessibilityRole="alert">
      {errorMessage(submit.error)}
    </AppText>
  ) : null;

  if (step === "welcome") {
    return (
      <Appear style={{ flex: 1, justifyContent: "center", gap: theme.spacing.lg }}>
        <View style={{ alignItems: "center" }}>
          <LogoMark size={56} />
        </View>
        {robot("happy", 170)}
        <View style={{ gap: theme.spacing.sm }}>
          <AppText variant="title" align="center" accessibilityRole="header">
            {t("onboarding.welcomeTitle", { name: mascot })}
          </AppText>
          <AppText align="center" color="textMuted">
            {t("onboarding.welcomeBody")}
          </AppText>
        </View>
        <Button label={t("onboarding.start")} onPress={() => setStep("level")} />
      </Appear>
    );
  }

  if (step === "level") {
    return (
      <Appear style={{ gap: theme.spacing.md }}>
        {robot("thinking", 120)}
        <AppText variant="title" align="center" accessibilityRole="header">
          {t("onboarding.levelTitle")}
        </AppText>
        <AppText align="center" color="textMuted">
          {t("onboarding.levelBody")}
        </AppText>
        {LEVELS.map((option, i) => (
          <Appear key={option.id} delay={i * 80}>
            <Card
              testID={`level-${option.id}`}
              onPress={() => chooseLevel(option.id)}
              accessibilityLabel={t(`onboarding.levels.${option.id}.title`)}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.md }}>
                <Ionicons name={option.icon} size={theme.sizes.iconLg} color={theme.colors.primary} />
                <View style={{ flex: 1, gap: theme.spacing.xxs }}>
                  <AppText variant="bodyStrong">{t(`onboarding.levels.${option.id}.title`)}</AppText>
                  <AppText variant="caption" color="textMuted">
                    {t(`onboarding.levels.${option.id}.body`)}
                  </AppText>
                </View>
              </View>
            </Card>
          </Appear>
        ))}
        {submit.isPending ? <ActivityIndicator color={theme.colors.primary} accessibilityLabel={t("onboarding.placing")} /> : null}
        {errorBox}
      </Appear>
    );
  }

  if (step === "quiz") {
    if (quiz.isPending || level === null) {
      return <ActivityIndicator color={theme.colors.primary} accessibilityLabel={t("onboarding.loading")} style={{ marginTop: theme.spacing.xxl }} />;
    }
    if (quiz.isError) {
      return (
        <View style={{ gap: theme.spacing.md }}>
          <AppText color="error" accessibilityRole="alert">
            {errorMessage(quiz.error)}
          </AppText>
          <Button label={t("common.retry")} variant="secondary" onPress={() => void quiz.refetch()} />
        </View>
      );
    }
    const questions = quiz.data.questions;
    const question = questions[index];
    if (!question) {
      // El temario no tiene preguntas para ese nivel: se ubica sin test.
      return <Button label={t("onboarding.finish")} onPress={() => send(level, [])} loading={submit.isPending} />;
    }
    const last = index === questions.length - 1;
    const character = QUESTION_CHARACTERS[index % QUESTION_CHARACTERS.length];
    const next = () => {
      if (current === null) {
        return;
      }
      const all = [...answers, { question_id: question.question_id, option: current }];
      setAnswers(all);
      setCurrent(null);
      if (last) {
        send(level, all);
      } else {
        setIndex(index + 1);
      }
    };
    return (
      <View style={{ gap: theme.spacing.md }}>
        <ProgressBar progress={index / questions.length} accessibilityLabel={t("onboarding.progress")} />
        <AppText variant="caption" color="textMuted">
          {t("onboarding.questionOf", { current: index + 1, total: questions.length, topic: question.unit_title })}
        </AppText>
        <Appear key={question.question_id} style={{ gap: theme.spacing.md }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacing.sm }}>
            <Robot
              character={character}
              mood="thinking"
              size={64}
              accessibilityLabel={t(`characters.moods.thinking`, { name: t(`characters.${character}`) })}
            />
            <AppText color="textMuted" style={{ flex: 1 }}>
              {t("onboarding.askedBy", { name: t(`characters.${character}`) })}
            </AppText>
          </View>
          <MultipleChoice
            exercise={question.exercise}
            onAnswerChange={(answer) => setCurrent(answer ? answer.option : null)}
            disabled={submit.isPending}
          />
        </Appear>
        {errorBox}
        <Button
          label={last ? t("onboarding.finish") : t("onboarding.next")}
          onPress={next}
          disabled={current === null}
          loading={submit.isPending}
        />
      </View>
    );
  }

  return (
    <Appear kind="pop" style={{ flex: 1, justifyContent: "center", gap: theme.spacing.lg }}>
      {robot("celebrating", 160)}
      <AppText variant="title" align="center" accessibilityRole="header">
        {t("onboarding.resultTitle")}
      </AppText>
      {result && result.total > 0 ? (
        <AppText align="center" color="textMuted">
          {t("onboarding.resultScore", { correct: result.correct, total: result.total })}
        </AppText>
      ) : null}
      <Card tone="primarySoft" borderTone="primary">
        <AppText variant="caption" color="primary">
          {t("onboarding.startsAt")}
        </AppText>
        <AppText variant="subtitle">{result?.placed_unit.title}</AppText>
        {result && result.skipped_units > 0 ? (
          <AppText variant="caption" color="textMuted">
            {t("onboarding.skipped", { count: result.skipped_units })}
          </AppText>
        ) : null}
      </Card>
      <Button label={t("onboarding.goToPath")} onPress={onDone} />
    </Appear>
  );
}
