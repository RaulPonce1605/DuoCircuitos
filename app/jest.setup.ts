// Configuración común de Jest.

// Las fuentes se dan por cargadas: Jest no descarga archivos de fuente.
jest.mock("@expo-google-fonts/nunito", () => ({
  useFonts: () => [true, null],
  Nunito_600SemiBold: "Nunito_600SemiBold",
  Nunito_700Bold: "Nunito_700Bold",
  Nunito_800ExtraBold: "Nunito_800ExtraBold",
  Nunito_900Black: "Nunito_900Black",
}));

// En Jest no hay pantalla que medir: el mock oficial da áreas seguras fijas.
jest.mock("react-native-safe-area-context", () =>
  jest.requireActual("react-native-safe-area-context/jest/mock").default,
);

// TanStack Query programa la limpieza de caché a 5 minutos; ese temporizador impide que Jest
// termine. En pruebas: caché sin limpieza programada (gcTime infinito) y sin reintentos.
jest.mock("@/services/query-client", () => {
  const { QueryClient } = jest.requireActual("@tanstack/react-query");
  return {
    createQueryClient: () =>
      new QueryClient({
        defaultOptions: {
          queries: { gcTime: Infinity, retry: false },
          mutations: { gcTime: Infinity, retry: false },
        },
      }),
  };
});

// Reanimated necesita el motor nativo de worklets, que Jest no tiene (y su mock oficial también
// lo carga). Este mock cubre lo que usa la app: las animaciones saltan a su valor final.
jest.mock("react-native-reanimated", () => jest.requireActual("./jest/reanimated-mock"));
