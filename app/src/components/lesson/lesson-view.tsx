import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, Pressable, View } from "react-native";

import { ExerciseRenderer } from "@/components/exercises/registry";
import { EnergyCounter } from "@/components/gamification/energy-counter";
import { FeedbackPanel } from "@/components/lesson/feedback-panel";
import { LearnView } from "@/components/lesson/learn-view";
import { TutorPanel } from "@/components/lesson/tutor-panel";
import { Robot } from "@/components/mascot/robot";
import { Appear, AppText, Button, ProgressBar, Screen } from "@/components/ui";
import { useLessonSession } from "@/hooks/use-lesson-session";
import { useTheme } from "@/hooks/use-theme";
import { errorMessage } from "@/i18n/error-message";
import { QUESTION_CHARACTERS } from "@/theme/characters";

export function LessonView({ lessonSlug }: { lessonSlug: string }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const router = useRouter();
  // Las lecciones abren con "Aprende"; repaso y evaluación (claves con ":") van directo.
  const isLesson = !lessonSlug.includes(":");
  const [phase, setPhase] = useState<"intro" | "practice" | "review">(isLesson ? "intro" : "practice");
  const session = useLessonSession(lessonSlug, phase !== "intro");
  const { attempt, exercise, progress, feedback, energy } = session;
  // Se guarda para qué ejercicio se abrió: al pasar al siguiente, el panel se cierra solo.
  const [helpFor, setHelpFor] = useState<string | null>(null);

  const exit = () => (router.canGoBack() ? router.back() : router.replace("/"));

  const onContinue = () => {
    const finishedAttempt = session.goNext();
    if (finishedAttempt) {
      router.replace({
        pathname: "/leccion/resumen/[attemptId]",
        params: { attemptId: finishedAttempt },
      });
    }
  };

  const header = (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: theme.spacing.md,
      }}
    >
      <Pressable
        onPress={exit}
        accessibilityRole="button"
        accessibilityLabel={t("lesson.exit")}
        hitSlop={theme.spacing.sm}
        style={{
          minWidth: theme.sizes.touchTarget,
          minHeight: theme.sizes.touchTarget,
          justifyContent: "center",
        }}
      >
        <Ionicons name="close" size={theme.sizes.iconLg} color={theme.colors.textMuted} />
      </Pressable>
      <View style={{ flex: 1 }}>
        <ProgressBar
          progress={progress ? progress.completed / Math.max(progress.total, 1) : 0}
          accessibilityLabel={t("lesson.progress")}
        />
      </View>
      {isLesson ? (
        <Pressable
          onPress={() => setPhase("review")}
          accessibilityRole="button"
          accessibilityLabel={t("learn.open")}
          hitSlop={theme.spacing.sm}
          style={{
            minWidth: theme.sizes.touchTarget,
            minHeight: theme.sizes.touchTarget,
            justifyContent: "center",
          }}
        >
          <Ionicons name="book" size={theme.sizes.iconMd} color={theme.colors.primary} />
        </Pressable>
      ) : null}
      {energy ? <EnergyCounter energy={energy} /> : null}
    </View>
  );

  if (phase === "intro" || phase === "review") {
    return <LearnView lessonSlug={lessonSlug} mode={phase} onDone={() => setPhase("practice")} onExit={exit} />;
  }

  if (attempt.isPending) {
    return (
      <Screen>
        {header}
        <ActivityIndicator
          color={theme.colors.primary}
          accessibilityLabel={t("lesson.loading")}
          style={{ marginTop: theme.spacing.xxl }}
        />
      </Screen>
    );
  }

  if (attempt.isError || !exercise) {
    return (
      <Screen>
        {header}
        <AppText color="error" accessibilityRole="alert">
          {errorMessage(attempt.error)}
        </AppText>
        <Button label={t("common.retry")} variant="secondary" onPress={() => void attempt.refetch()} />
      </Screen>
    );
  }

  const footer = feedback ? (
    <View style={{ gap: theme.spacing.md }}>
      <Appear kind="pop">
        <FeedbackPanel result={feedback} seed={exercise?.instance_id ?? ""} />
      </Appear>
      <Button label={t("lesson.continue")} variant={feedback.correct ? "success" : "danger"} onPress={onContinue} />
    </View>
  ) : (
    <View style={{ gap: theme.spacing.sm }}>
      {session.checkError ? (
        <AppText color="error" accessibilityRole="alert">
          {errorMessage(session.checkError)}
        </AppText>
      ) : null}
      <Button
        label={t("lesson.check")}
        onPress={session.checkAnswer}
        disabled={session.answer === null}
        loading={session.isChecking}
        accessibilityHint={session.answer === null ? t("lesson.chooseAnswer") : undefined}
      />
    </View>
  );

  // Cada ejercicio lo "pregunta" uno de los robots secundarios, por turnos.
  const asker = QUESTION_CHARACTERS[(progress?.completed ?? 0) % QUESTION_CHARACTERS.length];
  const askerName = t(`characters.${asker}`);

  return (
    <Screen scroll footer={footer}>
      {header}
      {/* La key reinicia el componente en cada ejercicio (y en cada reintento). */}
      <Appear key={exercise.instance_id}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: theme.spacing.sm,
            marginBottom: theme.spacing.sm,
          }}
        >
          <Robot
            character={asker}
            mood={feedback ? (feedback.correct ? "celebrating" : "sad") : "thinking"}
            size={64}
            testID="lesson-asker"
            accessibilityLabel={t("lesson.askedBy", { name: askerName })}
          />
          <View
            style={{
              paddingHorizontal: theme.spacing.md,
              paddingVertical: theme.spacing.xs,
              borderRadius: theme.radii.pill,
              borderWidth: theme.borders.thin,
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.surface,
            }}
          >
            <AppText variant="caption" color="textMuted">
              {t("lesson.askedBy", { name: askerName })}
            </AppText>
          </View>
        </View>
        <ExerciseRenderer
          type={exercise.exercise.type}
          exercise={exercise.exercise}
          onAnswerChange={session.setAnswer}
          disabled={feedback !== null}
        />
      </Appear>
      {feedback ? null : helpFor === exercise.instance_id ? (
        <TutorPanel
          key={`tutor-${exercise.instance_id}`}
          instanceId={exercise.instance_id}
          onClose={() => setHelpFor(null)}
        />
      ) : (
        <Button
          label={t("lesson.help")}
          variant="secondary"
          fullWidth={false}
          accessibilityHint={t("lesson.helpHint")}
          onPress={() => setHelpFor(exercise.instance_id)}
        />
      )}
    </Screen>
  );
}
