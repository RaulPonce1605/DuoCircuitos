import { useLocalSearchParams, useRouter } from "expo-router";

import { WalkthroughView } from "@/components/walkthrough/walkthrough-view";

export default function UnitWalkthroughsScreen() {
  const { unit } = useLocalSearchParams<{ unit: string }>();
  const router = useRouter();
  return <WalkthroughView unitSlug={unit} onExit={() => router.back()} />;
}
