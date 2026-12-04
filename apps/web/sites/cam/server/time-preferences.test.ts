import assert from "node:assert/strict";
import test from "node:test";
import {
  camLatestCompletedWindow,
  camReminderAgeMonths,
  camTimeRules,
  camWeeklyWindow,
  mergeCamSettings,
} from "./time-preferences";

const bornAt = new Date("2026-11-18T08:00:00+07:00");

test("existing families keep the established time rules", () => {
  assert.deepEqual(camTimeRules({}), {
    careDayStart: "20:00",
    daytimeStart: "06:00",
    nighttimeStart: "20:00",
    dailyReportTime: "20:00",
    weeklyReportTime: "20:00",
    timeZone: "Asia/Ho_Chi_Minh",
  });
});

test("daily report follows the edited care-day boundary", () => {
  const before = camLatestCompletedWindow("12:30", new Date("2026-11-25T12:29:00+07:00"));
  const after = camLatestCompletedWindow("12:30", new Date("2026-11-25T12:30:00+07:00"));
  assert.equal(before.windowEnd.toISOString(), "2026-11-24T05:30:00.000Z");
  assert.equal(after.windowEnd.toISOString(), "2026-11-25T05:30:00.000Z");
  assert.equal(after.nextAvailableAt.toISOString(), "2026-11-26T05:30:00.000Z");
});

test("weekly report waits until the first care-day boundary after the age week ends", () => {
  const before = camWeeklyWindow(bornAt, "06:00", new Date("2026-11-26T05:59:00+07:00"));
  const after = camWeeklyWindow(bornAt, "06:00", new Date("2026-11-26T06:00:00+07:00"));
  assert.equal(before.completedWeekNumber, 0);
  assert.equal(before.nextAvailableAt.toISOString(), "2026-11-25T23:00:00.000Z");
  assert.equal(after.completedWeekNumber, 1);
  assert.equal(after.windowStart.toISOString(), bornAt.toISOString());
});

test("an older device cannot overwrite newer time rules while syncing another activity", () => {
  const merged = mergeCamSettings(
    { careDayStart: "20:00", daytimeStart: "06:00", nighttimeStart: "20:00", timeRulesUpdatedAt: "2026-11-25T05:00:00Z" },
    { careDayStart: "12:30", daytimeStart: "07:15", nighttimeStart: "19:45", timeRulesUpdatedAt: "2026-11-25T06:00:00Z" },
  );
  assert.equal(merged.careDayStart, "12:30");
  assert.equal(merged.daytimeStart, "07:15");
  assert.equal(merged.nighttimeStart, "19:45");
});

test("daily care reminder age defaults to six months and follows the newest preference", () => {
  assert.equal(camReminderAgeMonths({}), 6);
  assert.equal(camReminderAgeMonths({ reminderAgeMonths: 9 }), 9);
  assert.equal(camReminderAgeMonths({ reminderAgeMonths: 0 }), 6);
  const merged = mergeCamSettings(
    { reminderAgeMonths: 6, timeRulesUpdatedAt: "2026-11-25T05:00:00Z" },
    { reminderAgeMonths: 9, timeRulesUpdatedAt: "2026-11-25T06:00:00Z" },
  );
  assert.equal(merged.reminderAgeMonths, 9);
});

test("supplement switches keep defaults and follow the newest preference while syncing", () => {
  const defaults = mergeCamSettings({}, {});
  assert.equal(defaults.vitaminDEnabled, true);
  assert.equal(defaults.gasReliefEnabled, false);
  assert.equal(defaults.probioticEnabled, false);
  const merged = mergeCamSettings(
    { vitaminDEnabled: true, gasReliefEnabled: false, probioticEnabled: false, timeRulesUpdatedAt: "2026-11-25T05:00:00Z" },
    { vitaminDEnabled: false, gasReliefEnabled: true, probioticEnabled: true, timeRulesUpdatedAt: "2026-11-25T06:00:00Z" },
  );
  assert.equal(merged.vitaminDEnabled, false);
  assert.equal(merged.gasReliefEnabled, true);
  assert.equal(merged.probioticEnabled, true);
});

test("edited report time delays the daily review until after the care day ends", () => {
  const before = camLatestCompletedWindow("20:00", new Date("2026-11-25T07:59:00+07:00"), "08:00");
  const after = camLatestCompletedWindow("20:00", new Date("2026-11-25T08:00:00+07:00"), "08:00");
  assert.equal(before.reportDate, "2026-11-23");
  assert.equal(after.reportDate, "2026-11-24");
  assert.equal(after.nextAvailableAt.toISOString(), "2026-11-26T01:00:00.000Z");
});

test("care boundaries use the selected time zone", () => {
  const window = camLatestCompletedWindow("20:00", new Date("2026-11-25T14:00:00Z"), "20:00", "Asia/Tokyo");
  assert.equal(window.windowEnd.toISOString(), "2026-11-25T11:00:00.000Z");
});
