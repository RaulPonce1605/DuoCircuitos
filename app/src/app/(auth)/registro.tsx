import { AuthHero } from "@/components/auth/auth-hero";
import { RegisterForm } from "@/components/auth/register-form";
import { Screen } from "@/components/ui";

export default function RegisterScreen() {
  return (
    <Screen scroll>
      <AuthHero />
      <RegisterForm />
    </Screen>
  );
}
