import { redirect } from "next/navigation";
import { HINDI_HOME } from "@/lib/i18n";

export default function HindiHome() {
  redirect(HINDI_HOME);
}
