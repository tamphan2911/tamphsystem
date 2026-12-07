import assert from "node:assert/strict";
import { test } from "node:test";
import {
  accountLearnPreferences,
  learnPreferenceCookies,
  learnTheme,
  readLearnPreferenceForm,
} from "./displayPreferences";
import { learnLanguage } from "./language";

test("first visits and invalid preferences fall back to English and light", () => {
  assert.equal(learnLanguage(), "en");
  assert.equal(learnTheme(), "light");
  assert.deepEqual(
    accountLearnPreferences({
      learnLanguagePreference: "fr",
      learnThemePreference: "system",
    }),
    { language: "en", theme: "light" },
  );
});

test("account preferences replace both browser choices at sign-in", () => {
  const preferences = accountLearnPreferences({
    learnLanguagePreference: "vi",
    learnThemePreference: "dark",
  });
  assert.deepEqual(learnPreferenceCookies(preferences), [
    ["learn-language", "vi"],
    ["learn-theme", "dark"],
  ]);
});

test("settings saves accept only the offered values", () => {
  const form = new FormData();
  form.set("theme", "dark");
  assert.equal(readLearnPreferenceForm(form), null);
  form.set("language", "vi");
  assert.deepEqual(readLearnPreferenceForm(form), {
    language: "vi",
    theme: "dark",
  });
  form.set("theme", "system");
  assert.equal(readLearnPreferenceForm(form), null);
});
