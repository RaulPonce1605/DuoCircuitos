import { Redirect, useRouter } from "expo-router";

import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";
import { Screen } from "@/components/ui";
import { useSession } from "@/hooks/use-session";

export default function WelcomeScreen() {
  const router = useRouter();
  const { status } = useSession();
  if (status !== "signedIn") {
    return <Redirect href="/login" />;
  }
  return (
    <Screen scroll>
      <OnboardingFlow onDone={() => router.replace("/")} />
    </Screen>
  );
}
