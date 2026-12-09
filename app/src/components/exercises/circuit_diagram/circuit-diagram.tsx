import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, View } from "react-native";

import { CircuitDrawing, hitBox } from "@/components/exercises/circuit_diagram/circuit-drawing";
import type { DiagramElement } from "@/components/exercises/circuit_diagram/symbols";
import type { ExerciseComponentProps } from "@/components/exercises/types";
import { RichText } from "@/components/formula/formula";
import { AppText } from "@/components/ui";
import { useTheme } from "@/hooks/use-theme";

export { junctions } from "@/components/exercises/circuit_diagram/circuit-drawing";

/**
 * Ejercicio de diagrama (CLAUDE.md 1.3): se tocan los elementos que pide el enunciado. Solo arma
 * la lista de elementos elegidos; cuáles son los correctos lo decide el backend.
 */
export function CircuitDiagram({ exercise, onAnswerChange, disabled }: ExerciseComponentProps<"circuit_diagram">) {
  const { t } = useTranslation();
  const theme = useTheme();
  const [selected, setSelected] = useState<string[]>([]);

  const touchable = exercise.elements.filter((element) => element.kind !== "wire");

  const toggle = (id: string) => {
    if (disabled) {
      return;
    }
    const next = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
    setSelected(next);
    onAnswerChange(next.length > 0 ? { type: "circuit_diagram", elements: next } : null);
  };

  const describe = (element: DiagramElement) =>
    t("exercise.diagramElement", { label: element.label ?? "", kind: t(`exercise.diagramKinds.${element.kind}`) });

  return (
    <View style={{ gap: theme.spacing.md }}>
      <RichText text={exercise.prompt} variant="subtitle" />

      <CircuitDrawing
        testID="circuit-diagram"
        elements={exercise.elements}
        nodes={exercise.nodes}
        selected={selected}
        // Zonas táctiles encima del dibujo: los toques en el SVG no funcionan en web.
        overlay={(scale) =>
          touchable.map((element) => {
            const box = hitBox(element);
            return (
              <Pressable
                key={element.id}
                testID={`diagram-hit-${element.id}`}
                onPress={() => toggle(element.id)}
                disabled={disabled}
                style={{
                  position: "absolute",
                  left: box.x * scale,
                  top: box.y * scale,
                  width: box.width * scale,
                  height: box.height * scale,
                }}
              />
            );
          })
        }
      />

      {/* La misma selección como lista: para lectores de pantalla y para quien prefiera tocar texto. */}
      <View style={{ gap: theme.spacing.xs }}>
        <AppText variant="caption" color="textMuted">
          {t("exercise.diagramHint")}
        </AppText>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm }}>
          {touchable.map((element) => {
            const isSelected = selected.includes(element.id);
            return (
              <Pressable
                key={element.id}
                onPress={() => toggle(element.id)}
                disabled={disabled}
                accessibilityRole="checkbox"
                accessibilityLabel={describe(element)}
                accessibilityState={{ checked: isSelected, disabled }}
                style={{
                  minHeight: theme.sizes.touchTarget,
                  justifyContent: "center",
                  paddingHorizontal: theme.spacing.md,
                  borderRadius: theme.radii.pill,
                  borderWidth: theme.borders.thick,
                  borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                  backgroundColor: isSelected ? theme.colors.primarySoft : theme.colors.surface,
                }}
              >
                <AppText variant="bodyStrong" color={isSelected ? "primary" : "text"}>
                  {element.label}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}
