import { useState } from "react";
import { Pressable, View } from "react-native";

import type { ExerciseComponentProps } from "@/components/exercises/types";
import { RichText } from "@/components/formula/formula";
import { useTheme } from "@/hooks/use-theme";

export function MultipleChoice({
  exercise,
  onAnswerChange,
  disabled,
}: ExerciseComponentProps<"multiple_choice">) {
  const theme = useTheme();
  const [selected, setSelected] = useState<number | null>(null);

  const choose = (index: number) => {
    setSelected(index);
    onAnswerChange({ type: "multiple_choice", option: index });
  };

  return (
    <View style={{ gap: theme.spacing.md }}>
      <RichText text={exercise.prompt} variant="subtitle" />
      <View accessibilityRole="radiogroup" style={{ gap: theme.spacing.sm }}>
        {exercise.options.map((option, index) => {
          const isSelected = selected === index;
          return (
            <Pressable
              key={option}
              onPress={() => choose(index)}
              disabled={disabled}
              accessibilityRole="radio"
              accessibilityLabel={option}
              accessibilityState={{ checked: isSelected, disabled }}
              style={({ pressed }) => ({
                minHeight: theme.sizes.touchTarget,
                justifyContent: "center",
                paddingHorizontal: theme.spacing.md,
                paddingVertical: theme.spacing.sm,
                borderRadius: theme.radii.md,
                borderWidth: theme.borders.thick,
                borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                // Relieve 3D: el labio de abajo se aplasta al presionar.
                borderBottomWidth: pressed && !disabled ? theme.borders.thick : theme.sizes.lip,
                borderBottomColor: isSelected ? theme.colors.primaryLip : theme.colors.surfaceLip,
                marginTop: pressed && !disabled ? theme.sizes.lip - theme.borders.thick : 0,
                backgroundColor: isSelected
                  ? theme.colors.primarySoft
                  : pressed
                    ? theme.colors.surfaceMuted
                    : theme.colors.surface,
              })}
            >
              <RichText text={option} color={isSelected ? "primary" : "text"} variant={isSelected ? "bodyStrong" : "body"} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
