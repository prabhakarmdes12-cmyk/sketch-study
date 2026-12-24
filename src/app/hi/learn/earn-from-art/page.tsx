import { earnMeta, EarnView } from "@/views/earn";

export const metadata = earnMeta("hi");

export default function HindiEarnPage() {
  return <EarnView lang="hi" />;
}
