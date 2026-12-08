import { AuthHero } from "@/components/auth/auth-hero";
import { LoginForm } from "@/components/auth/login-form";
import { Screen } from "@/components/ui";

export default function LoginScreen() {
  return (
    <Screen scroll>
      <AuthHero />
      <LoginForm />
    </Screen>
  );
}
