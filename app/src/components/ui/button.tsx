import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { useTheme } from "@/hooks/use-theme";
import type { ColorTokens } from "@/theme";

export type ButtonVariant = "primary" | "secondary" | "success" | "danger" | "accent";

type Props = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  /** Ícono a la derecha del texto (decorativo). */
  icon?: ComponentProps<typeof Ionicons>["name"];
  accessibilityHint?: string;
  testID?: string;
};

type Palette = {
  background: keyof ColorTokens;
  pressed: keyof ColorTokens;
  text: keyof ColorTokens;
  /** El "labio" 3D: la franja sólida de abajo que se aplasta al presionar. */
  lip: keyof ColorTokens;
};

const PALETTE: Record<ButtonVariant, Palette> = {
  primary: { background: "primary", pressed: "primaryPressed", text: "textOnPrimary", lip: "primaryLip" },
  secondary: { background: "surface", pressed: "surfaceMuted", text: "primary", lip: "surfaceLip" },
  success: { background: "success", pressed: "successPressed", text: "textOnPrimary", lip: "successLip" },
  danger: { background: "error", pressed: "errorPressed", text: "textOnPrimary", lip: "errorLip" },
  accent: { background: "accent", pressed: "accentLip", text: "textOnPrimary", lip: "accentLip" },
};

/** Botón táctil con relieve: al presionarlo baja y su labio se aplasta, como una tecla. */
export function Button({
  label,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  fullWidth = true,
  icon,
  accessibilityHint,
  testID,
}: Props) {
  const theme = useTheme();
  const colors = PALETTE[variant];
  const inactive = disabled || loading;
  const lip = theme.sizes.lip;

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: inactive, busy: loading }}
      style={({ pressed }) => {
        const down = pressed && !inactive;
        return [
          styles.base,
          {
            minHeight: theme.sizes.touchTarget + lip,
            borderRadius: theme.radii.md,
            paddingHorizontal: theme.spacing.lg,
            backgroundColor: theme.colors[down ? colors.pressed : colors.background],
            borderColor: variant === "secondary" ? theme.colors.border : theme.colors[colors.background],
            borderWidth: theme.borders.thin,
            borderBottomWidth: down ? 1 : lip,
            borderBottomColor: theme.colors[colors.lip],
            marginTop: down ? lip - 1 : 0,
            opacity: disabled ? 0.5 : 1,
            alignSelf: fullWidth ? "stretch" : "center",
          },
        ];
      }}
    >
      <View style={[styles.content, { gap: theme.spacing.xs }]}>
        {loading ? (
          <ActivityIndicator color={theme.colors[colors.text]} />
        ) : (
          <>
            <AppText variant="button" color={colors.text}>
              {label.toUpperCase()}
            </AppText>
            {icon ? <Ionicons name={icon} size={theme.sizes.iconSm} color={theme.colors[colors.text]} /> : null}
          </>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { justifyContent: "center" },
  content: { flexDirection: "row", alignItems: "center", justifyContent: "center" },
});
