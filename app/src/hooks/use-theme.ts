import { darkTheme, type Theme } from "@/theme";

/**
 * El tema de la app. La identidad de DuoCircuitos es oscura (azul noche con lavanda, naranja y
 * dorado), así que no sigue el modo del sistema. `lightTheme` se conserva y pasa las mismas
 * pruebas de contraste por si después se agrega un selector en Configuración.
 */
export function useTheme(): Theme {
  return darkTheme;
}
