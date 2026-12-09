import { type ReactNode, useState } from "react";
import { View } from "react-native";
import Svg, { Circle, G, Rect, Text as SvgText } from "react-native-svg";

import {
  type DiagramElement,
  type DiagramNode,
  ElementSymbol,
  GRID,
  MARGIN,
  segment,
  toPixels,
} from "@/components/exercises/circuit_diagram/symbols";
import { useTheme } from "@/hooks/use-theme";
import { fonts } from "@/theme";

/** Grosor del área que se puede tocar (y se resalta) alrededor de cada elemento. */
const HIT = 40;
const LABEL_OFFSET = 30;
/** Espacio extra a la derecha para las etiquetas de los elementos verticales. */
const LABEL_SPACE = 40;
/** Ancho aproximado de un carácter de etiqueta (fuente de 15 px). */
const LABEL_CHAR = 9;

/** Rectángulo que se resalta y se puede tocar alrededor de un elemento (en coordenadas del SVG). */
export function hitBox(element: DiagramElement) {
  const { center, horizontal, length } = segment(element);
  return {
    x: center.x - (horizontal ? length / 2 : HIT / 2),
    y: center.y - (horizontal ? HIT / 2 : length / 2),
    width: horizontal ? length : HIT,
    height: horizontal ? HIT : length,
  };
}

/** Puntos donde se juntan 3 o más terminales: ahí se dibuja un punto de unión. */
export function junctions(elements: DiagramElement[]): { x: number; y: number }[] {
  const counts = new Map<string, number>();
  for (const element of elements) {
    for (const { x, y } of [element.start, element.end]) {
      const key = `${x},${y}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .filter(([, count]) => count >= 3)
    .map(([key]) => {
      const [x, y] = key.split(",").map(Number);
      return { x, y };
    });
}

type Props = {
  elements: DiagramElement[];
  nodes: DiagramNode[];
  /** Elementos resaltados (los que eligió el alumno en un ejercicio de diagrama). */
  selected?: string[];
  /** Capa encima del dibujo, en píxeles de pantalla (`scale` pasa de SVG a pantalla). */
  overlay?: (scale: number) => ReactNode;
  testID?: string;
};

/**
 * Dibujo de un circuito del temario (cuadrícula de `contenido/README.md`). Solo dibuja: lo usan el
 * ejercicio de diagrama (con zonas táctiles encima) y los ejercicios de cálculo (solo para ver).
 */
export function CircuitDrawing({ elements, nodes, selected = [], overlay, testID }: Props) {
  const theme = useTheme();
  const [width, setWidth] = useState(0);

  const points = elements.flatMap((e) => [e.start, e.end]).concat(nodes.map((n) => n.point));
  // Las etiquetas de los elementos verticales van a su derecha: el dibujo se ensancha para que
  // no se corten ("R2 = 12 Ω" en la última columna).
  const labelRight = elements
    .filter((e) => e.label && e.start.x === e.end.x)
    .map((e) => toPixels(e.start).x + LABEL_OFFSET + (e.label?.length ?? 0) * LABEL_CHAR);
  const viewWidth = Math.max(
    Math.max(...points.map((p) => p.x)) * GRID + 2 * MARGIN + LABEL_SPACE,
    ...labelRight.map((right) => right + MARGIN / 2),
  );
  const viewHeight = Math.max(...points.map((p) => p.y)) * GRID + 2 * MARGIN;
  const drawWidth = Math.min(width, viewWidth * 1.5);
  const drawHeight = (drawWidth * viewHeight) / viewWidth;
  const scale = drawWidth / viewWidth;

  return (
    <View
      testID={testID}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      style={{
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radii.md,
        borderWidth: theme.borders.thin,
        borderColor: theme.colors.border,
        alignItems: "center",
      }}
    >
      {drawWidth > 0 ? (
        <View style={{ width: drawWidth, height: drawHeight }}>
          <Svg width={drawWidth} height={drawHeight} viewBox={`0 0 ${viewWidth} ${viewHeight}`}>
            {elements.map((element) => {
              const isSelected = selected.includes(element.id);
              const { center, horizontal } = segment(element);
              return (
                <G key={element.id}>
                  {isSelected ? <Rect {...hitBox(element)} rx={theme.radii.sm} fill={theme.colors.primarySoft} /> : null}
                  <ElementSymbol
                    element={element}
                    stroke={isSelected ? theme.colors.primary : theme.colors.text}
                    strokeWidth={isSelected ? 3.5 : 2.5}
                    textColor={isSelected ? theme.colors.primary : theme.colors.text}
                  />
                  {element.label ? (
                    <SvgText
                      x={center.x + (horizontal ? 0 : LABEL_OFFSET)}
                      y={center.y + (horizontal ? -LABEL_OFFSET + 6 : 5)}
                      fill={isSelected ? theme.colors.primary : theme.colors.textMuted}
                      fontSize={15}
                      fontFamily={fonts.heading}
                      textAnchor={horizontal ? "middle" : "start"}
                    >
                      {element.label}
                    </SvgText>
                  ) : null}
                </G>
              );
            })}
            {junctions(elements).map((junction) => {
              const point = toPixels(junction);
              return <Circle key={`j-${junction.x}-${junction.y}`} cx={point.x} cy={point.y} r={4} fill={theme.colors.text} />;
            })}
            {nodes.map((node) => {
              const point = toPixels(node.point);
              return (
                <G key={`n-${node.label}`}>
                  <Circle cx={point.x} cy={point.y} r={5} fill={theme.colors.surface} stroke={theme.colors.text} strokeWidth={2} />
                  <SvgText x={point.x + 10} y={point.y + 5} fill={theme.colors.accent} fontSize={16} fontFamily={fonts.heading}>
                    {node.label}
                  </SvgText>
                </G>
              );
            })}
          </Svg>
          {overlay ? overlay(scale) : null}
        </View>
      ) : null}
    </View>
  );
}
