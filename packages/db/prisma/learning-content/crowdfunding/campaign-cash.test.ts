import assert from "node:assert/strict";
import { test } from "node:test";
import {
  campaignCash,
  campaignExample,
  readingCampaignCash,
} from "./campaign-cash";

test("the workshop passes the pledge target but lacks cash at either stated fee", () => {
  const observed = campaignCash(campaignExample);
  assert(campaignExample.pledged >= 100);
  assert.deepEqual(
    { ...observed, cash: observed.cash.toFixed(2) },
    {
      collected: 114,
      fees: 5.7,
      fulfillment: 113,
      cash: "-4.70",
    },
  );
  const lowerFee = campaignCash({ ...campaignExample, feePercent: 3 });
  assert.equal(lowerFee.cash.toFixed(2), "-2.42");
  for (const content of [
    readingCampaignCash.content,
    readingCampaignCash.contentVi,
  ]) {
    assert(content.includes("120") && content.includes("113"));
    assert(content.includes("/978-3-030-46309-0_2"));
    assert(!content.includes("/course-materials/"));
  }
});
