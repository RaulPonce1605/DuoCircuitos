import Ionicons from "@expo/vector-icons/Ionicons";
import type { TFunction } from "i18next";
import { type ComponentRef, useRef, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { MessageText } from "@/components/advisor/message-text";
import { EmptyState } from "@/components/empty-state";
import { Robot } from "@/components/mascot/robot";
import { AppText, Appear, Button, Card } from "@/components/ui";
import { useAdvisor } from "@/hooks/use-advisor";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useTheme } from "@/hooks/use-theme";
import { errorMessage } from "@/i18n/error-message";
import type { AdvisorMessage, AdvisorOverview, AdvisorTopic } from "@/services/advisor-service";
import type { ColorTokens } from "@/theme";

const MAX_MESSAGE = 500;

function Chip({ label, color, icon }: { label: string; color: keyof ColorTokens; icon?: "flame" | "book" | "flash" }) {
  const theme = useTheme();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: theme.spacing.xs,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.radii.pill,
        borderWidth: theme.borders.thin,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surfaceMuted,
      }}
    >
      {icon ? <Ionicons name={icon} size={theme.sizes.iconSm - 4} color={theme.colors[color]} /> : null}
      <AppText variant="caption" color={color} style={{ fontFamily: theme.typography.bodyStrong.fontFamily }}>
        {label}
      </AppText>
    </View>
  );
}

function topicList(topics: AdvisorTopic[], joiner: string): string {
  return topics.map((topic) => topic.title).join(joiner);
}

/** La tarjeta de arriba: lo que el asesor sabe del avance del alumno. */
function Diagnosis({ data }: { data: AdvisorOverview }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const mascot = t("characters.volti");
  const fresh = data.lessons_completed === 0;
  const mood = fresh ? "happy" : data.focus.length > 0 ? "thinking" : "love";

  return (
    <Card testID="advisor-diagnosis" style={{ gap: theme.spacing.md }}>
      <View style={{ flexDirection: "row", gap: theme.spacing.md, alignItems: "center" }}>
        <View
          style={{
            padding: theme.spacing.sm,
            borderRadius: theme.radii.lg,
            backgroundColor: theme.colors.surfaceMuted,
            borderWidth: theme.borders.thin,
            borderColor: theme.colors.border,
          }}
        >
          <Robot mood={mood} size={84} accessibilityLabel={t(`characters.moods.${mood}`, { name: mascot })} />
        </View>
        <View style={{ flex: 1, gap: theme.spacing.xs }}>
          <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: theme.spacing.sm }}>
            <View
              style={{
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: theme.spacing.xxs,
                borderRadius: theme.radii.sm,
                backgroundColor: theme.colors.primary,
              }}
            >
              <AppText variant="caption" color="textOnPrimary" style={{ fontFamily: theme.typography.bodyStrong.fontFamily }}>
                {t("advisor.diagnosis").toUpperCase()}
              </AppText>
            </View>
            <AppText variant="caption" color="textMuted">
              {data.accuracy === null ? t("advisor.noAccuracy") : t("advisor.accuracy", { value: data.accuracy })}
            </AppText>
          </View>
          <AppText variant="subtitle" accessibilityRole="header">
            {data.current_unit ? t("advisor.headline", { unit: data.current_unit }) : t("advisor.headlineStart")}
          </AppText>
        </View>
      </View>

      <View style={{ gap: theme.spacing.xs }}>
        {fresh ? <AppText color="textMuted">{t("advisor.newStudent")}</AppText> : null}
        {data.strengths.length > 0 ? (
          <AppText color="textMuted">
            <Trans
              i18nKey="advisor.strengths"
              values={{ topics: topicList(data.strengths, t("advisor.and")) }}
              components={{ b: <AppText variant="bodyStrong" color="success" /> }}
            />
          </AppText>
        ) : null}
        {data.focus.length > 0 ? (
          <AppText color="textMuted">
            <Trans
              i18nKey="advisor.focus"
              values={{ topics: topicList(data.focus, t("advisor.and")) }}
              components={{ b: <AppText variant="bodyStrong" color="accent" /> }}
            />
          </AppText>
        ) : null}
        {data.next_lesson ? (
          <AppText color="textMuted">
            <Trans
              i18nKey="advisor.next"
              values={{ lesson: data.next_lesson.title }}
              components={{ b: <AppText variant="bodyStrong" color="primary" /> }}
            />
          </AppText>
        ) : !fresh ? (
          <AppText color="textMuted">{t("advisor.allDone")}</AppText>
        ) : null}
      </View>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
        <Chip icon="flame" color="streak" label={t("advisor.streakChip", { count: data.streak_current })} />
        <Chip
          icon="book"
          color="success"
          label={t("advisor.lessonsChip", { done: data.lessons_completed, total: data.lessons_total })}
        />
      </View>
    </Card>
  );
}

function Bubble({ message }: { message: AdvisorMessage }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const fromAdvisor = message.role === "advisor";
  const blocked = message.source === "blocked";

  if (!fromAdvisor) {
    return (
      <Appear>
        <View
          testID="advisor-message-student"
          style={{
            alignSelf: "flex-end",
            maxWidth: "85%",
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            borderRadius: theme.radii.lg,
            borderTopRightRadius: theme.radii.sm / 2,
            backgroundColor: theme.colors.primary,
            borderBottomWidth: theme.sizes.lip - 1,
            borderBottomColor: theme.colors.primaryLip,
          }}
        >
          <AppText color="textOnPrimary">{message.content}</AppText>
        </View>
      </Appear>
    );
  }
  return (
    <Appear>
      <View testID="advisor-message-advisor" style={{ flexDirection: "row", alignItems: "flex-end", gap: theme.spacing.sm, maxWidth: "92%" }}>
        <Robot mood={blocked ? "surprised" : "happy"} size={34} animated={false} />
        <View
          style={{
            flexShrink: 1,
            gap: theme.spacing.xs,
            padding: theme.spacing.md,
            borderRadius: theme.radii.lg,
            borderTopLeftRadius: theme.radii.sm / 2,
            backgroundColor: theme.colors[blocked ? "accentSoft" : "surface"],
            borderWidth: theme.borders.thin,
            borderColor: theme.colors[blocked ? "accent" : "border"],
            borderBottomWidth: theme.sizes.lip - 1,
            borderBottomColor: theme.colors.surfaceLip,
          }}
        >
          <AppText variant="caption" color={blocked ? "accent" : "primary"} style={{ fontFamily: theme.typography.bodyStrong.fontFamily }}>
            {t("characters.volti")}
          </AppText>
          {blocked ? <AppText>{t("advisor.blocked")}</AppText> : <MessageText text={message.content} />}
        </View>
      </View>
    </Appear>
  );
}

function AdvisorNote({ text, mood = "happy" }: { text: string; mood?: "happy" | "thinking" }) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-end", gap: theme.spacing.sm, maxWidth: "92%" }}>
      <Robot mood={mood} size={34} />
      <View
        style={{
          flexShrink: 1,
          padding: theme.spacing.md,
          borderRadius: theme.radii.lg,
          borderTopLeftRadius: theme.radii.sm / 2,
          backgroundColor: theme.colors.surface,
          borderWidth: theme.borders.thin,
          borderColor: theme.colors.border,
          borderBottomWidth: theme.sizes.lip - 1,
          borderBottomColor: theme.colors.surfaceLip,
        }}
      >
        <AppText color={mood === "thinking" ? "textMuted" : "text"}>{text}</AppText>
      </View>
    </View>
  );
}

function suggestions(data: AdvisorOverview, t: TFunction): string[] {
  const list: string[] = [];
  const concept = data.focus[0]?.concepts[0];
  if (concept) list.push(t("advisor.suggest.focus", { concept }));
  if (data.next_lesson) list.push(t("advisor.suggest.next", { lesson: data.next_lesson.title }));
  if (data.accuracy !== null && data.accuracy < 90) list.push(t("advisor.suggest.accuracy"));
  list.push(t("advisor.suggest.quiz"), t("advisor.suggest.plan"));
  return list.slice(0, 3);
}

/**
 * Pestaña Asesor: la mascota platica con el alumno y le enseña según su avance. El backend
 * arma el contexto (avance + temario), llama al LLM y filtra; aquí solo se muestra.
 */
export function AdvisorView() {
  const { t } = useTranslation();
  const theme = useTheme();
  const advisor = useAdvisor();
  const me = useCurrentUser();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const [draft, setDraft] = useState("");
  const [focused, setFocused] = useState(false);
  const mascot = t("characters.volti");

  const data = advisor.overview.data;
  const name = me.data?.display_name ?? "";

  const submit = (text: string) => {
    if (advisor.send(text)) setDraft("");
  };

  const header = (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: theme.spacing.md,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        borderBottomWidth: theme.borders.thin,
        borderBottomColor: theme.colors.border,
        backgroundColor: theme.colors.background,
      }}
    >
      <View style={{ flex: 1 }}>
        <AppText variant="subtitle" accessibilityRole="header">
          {t("advisor.title")}
        </AppText>
        {data ? (
          <AppText variant="caption" color={data.available ? "success" : "textMuted"}>
            {data.available ? t("advisor.online") : t("advisor.offline")}
          </AppText>
        ) : null}
      </View>
      {data && data.messages.length > 0 ? (
        <Pressable
          testID="advisor-clear"
          onPress={advisor.clear}
          disabled={advisor.isClearing}
          accessibilityRole="button"
          accessibilityLabel={t("advisor.clear")}
          hitSlop={theme.spacing.sm}
          style={({ pressed }) => ({
            padding: theme.spacing.sm,
            borderRadius: theme.radii.md,
            backgroundColor: theme.colors.surface,
            borderWidth: theme.borders.thin,
            borderColor: theme.colors.border,
            borderBottomWidth: pressed ? 1 : 4,
            borderBottomColor: theme.colors.surfaceLip,
          })}
        >
          <Ionicons name="refresh" size={theme.sizes.iconSm} color={theme.colors.textMuted} />
        </Pressable>
      ) : null}
      {data ? (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: theme.spacing.xs,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.xs,
            borderRadius: theme.radii.pill,
            backgroundColor: theme.colors.surface,
            borderWidth: theme.borders.thin,
            borderColor: theme.colors.border,
          }}
        >
          <Ionicons name="flash" size={theme.sizes.iconSm} color={theme.colors.xp} />
          <AppText variant="bodyStrong" color="xp">
            {t("advisor.xp", { count: data.xp_total })}
          </AppText>
        </View>
      ) : null}
    </View>
  );

  let body;
  if (advisor.overview.isPending) {
    body = (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: theme.spacing.md }}>
        <ActivityIndicator color={theme.colors.primary} />
        <AppText color="textMuted">{t("advisor.loading")}</AppText>
      </View>
    );
  } else if (advisor.overview.isError || !data) {
    body = (
      <View style={{ flex: 1, padding: theme.spacing.md, gap: theme.spacing.md }}>
        <EmptyState icon="cloud-offline" title={t("advisor.title")} message={errorMessage(advisor.overview.error)} />
        <Button label={t("common.retry")} variant="secondary" onPress={() => void advisor.overview.refetch()} />
      </View>
    );
  } else {
    const remaining = data.remaining_requests;
    body = (
      <>
        <ScrollView
          ref={scroll}
          style={{ flex: 1 }}
          onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
          contentContainerStyle={{
            width: "100%",
            maxWidth: theme.sizes.contentMaxWidth,
            alignSelf: "center",
            padding: theme.spacing.md,
            gap: theme.spacing.md,
          }}
        >
          <Diagnosis data={data} />

          <View accessibilityLiveRegion="polite" style={{ gap: theme.spacing.md }}>
            <AdvisorNote
              text={
                data.available
                  ? t("advisor.greeting", { name, mascot })
                  : t("advisor.greetingOffline", { name })
              }
            />
            {data.messages.map((message) => (
              <Bubble key={message.id} message={message} />
            ))}
            {advisor.pendingMessage ? (
              <>
                <Bubble
                  message={{
                    id: "pending",
                    role: "student",
                    content: advisor.pendingMessage,
                    source: null,
                    created_at: "",
                  }}
                />
                <AdvisorNote mood="thinking" text={t("advisor.typing", { mascot })} />
              </>
            ) : null}
          </View>

          {data.available && remaining > 0 && !advisor.isSending ? (
            <View style={{ gap: theme.spacing.sm }}>
              <AppText variant="caption" color="textMuted">
                {t("advisor.suggestionsTitle")}
              </AppText>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
                {suggestions(data, t).map((question) => (
                  <Pressable
                    key={question}
                    onPress={() => submit(question)}
                    accessibilityRole="button"
                    accessibilityLabel={question}
                    style={({ pressed }) => ({
                      paddingHorizontal: theme.spacing.md,
                      paddingVertical: theme.spacing.sm,
                      borderRadius: theme.radii.pill,
                      backgroundColor: theme.colors.surface,
                      borderWidth: theme.borders.thin,
                      borderColor: theme.colors[pressed ? "primary" : "border"],
                      borderBottomWidth: pressed ? 1 : 4,
                      borderBottomColor: theme.colors.surfaceLip,
                      marginTop: pressed ? 3 : 0,
                    })}
                  >
                    <AppText variant="caption" style={{ fontFamily: theme.typography.bodyStrong.fontFamily }}>
                      {question}
                    </AppText>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : null}
        </ScrollView>

        <View
          style={{
            borderTopWidth: theme.borders.thin,
            borderTopColor: theme.colors.border,
            backgroundColor: theme.colors.surface,
          }}
        >
          <View
            style={{
              width: "100%",
              maxWidth: theme.sizes.contentMaxWidth,
              alignSelf: "center",
              padding: theme.spacing.md,
              gap: theme.spacing.xs,
            }}
          >
            {!data.available ? (
              <AppText color="textMuted" align="center">
                {t("advisor.unavailable")}
              </AppText>
            ) : remaining === 0 ? (
              <AppText color="textMuted" align="center">
                {t("advisor.noMore")}
              </AppText>
            ) : (
              <>
                <View style={{ flexDirection: "row", alignItems: "flex-end", gap: theme.spacing.sm }}>
                  <TextInput
                    testID="advisor-input"
                    value={draft}
                    onChangeText={setDraft}
                    maxLength={MAX_MESSAGE}
                    multiline
                    accessibilityLabel={t("advisor.inputLabel")}
                    placeholder={t("advisor.inputPlaceholder")}
                    placeholderTextColor={theme.colors.textMuted}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    onSubmitEditing={() => submit(draft)}
                    submitBehavior="submit"
                    returnKeyType="send"
                    style={[
                      theme.typography.body,
                      {
                        flex: 1,
                        minHeight: theme.sizes.touchTarget,
                        maxHeight: theme.sizes.touchTarget * 3,
                        paddingHorizontal: theme.spacing.md,
                        paddingVertical: theme.spacing.sm,
                        borderRadius: theme.radii.md,
                        borderWidth: theme.borders.thick,
                        borderColor: theme.colors[focused ? "primary" : "border"],
                        backgroundColor: theme.colors.background,
                        color: theme.colors.text,
                      },
                    ]}
                  />
                  <Button
                    testID="advisor-send"
                    label={t("advisor.send")}
                    icon="send"
                    fullWidth={false}
                    onPress={() => submit(draft)}
                    loading={advisor.isSending}
                    disabled={!advisor.canSend || draft.trim() === ""}
                  />
                </View>
                {advisor.sendError ? (
                  <AppText variant="caption" color="error" accessibilityRole="alert">
                    {errorMessage(advisor.sendError)}
                  </AppText>
                ) : (
                  <AppText variant="caption" color="textMuted">
                    {t("advisor.remaining", { count: remaining })}
                  </AppText>
                )}
              </>
            )}
          </View>
        </View>
      </>
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        {header}
        {body}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
