import { cookies } from "next/headers";
import { learnLanguage, learnLanguageCookie } from "./language";

export async function getLearnLanguage() {
  return learnLanguage((await cookies()).get(learnLanguageCookie)?.value);
}
