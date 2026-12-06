import assert from "node:assert/strict";
import { test } from "node:test";
import {
  findLearnMenuItem,
  learnCaseItems,
  retiredLearnTopics,
} from "./navigation";
import { isPublicLearnPath } from "./publicRoutes";
import { getStudyCase } from "./useCases";
import {
  auditSales,
  classifyAlerts,
  marketTax,
  paymentDecision,
  reserveValue,
} from "./useCaseModels";

test("all cases are public bilingual pages with relevant courses and legacy links", () => {
  assert(isPublicLearnPath("/use-cases"));
  for (const item of learnCaseItems) {
    assert(isPublicLearnPath(item.href));
    assert.equal(findLearnMenuItem(item.slug)?.href, item.href);
    const study = getStudyCase(item.slug);
    for (const copy of [
      study.headline,
      study.brief,
      study.question,
      study.resolution,
      study.takeaway,
    ]) {
      assert(copy[0] && copy[1] && copy[0] !== copy[1], item.slug);
    }
    assert(study.applications.length >= 2 && study.courses.length >= 1);
  }
  for (const slug of [
    "course-previews",
    "learner-support",
    "progress-tracking",
  ]) {
    assert.equal(findLearnMenuItem(slug), undefined);
    assert(retiredLearnTopics.has(slug));
  }
  for (const path of [
    "/use-cases/a/private",
    "/use-cases/../manage",
    "/manage",
  ]) {
    assert(!isPublicLearnPath(path));
  }
});

test("reconciliation removes a single duplicate and reverses the category ranking", () => {
  const raw = auditSales(false);
  const audited = auditSales(true);
  assert.equal(raw.total, 7100);
  assert.equal(audited.total, 5900);
  assert.equal(audited.count, 6);
  assert.equal(audited.rows.filter((row) => row.excluded).length, 1);
  assert(raw.amounts.subscription > raw.amounts.service);
  assert(audited.amounts.subscription < audited.amounts.service);
});

test("the payment rule permits exactly the required reserve", () => {
  assert.equal(paymentDecision(250), "allow");
  assert.equal(paymentDecision(400), "allow");
  assert.equal(paymentDecision(401), "below");
  assert.equal(paymentDecision(0), "invalid");
  assert.equal(paymentDecision(-20), "invalid");
});

test("reserve projections apply interest before the year-end contribution", () => {
  assert.equal(reserveValue(20, 12, 5, 0), 80);
  assert.equal(reserveValue(20, 12, 1, 10), 34);
  assert.equal(reserveValue(20, 12, 5, 4).toFixed(2), "89.33");
  assert(reserveValue(20, 14, 5, 4) > 100);
});

test("the tax wedge and its incidence sum to the per-unit tax", () => {
  for (const slope of [0.5, 1, 2]) {
    for (const tax of [0, 15, 30]) {
      const market = marketTax(tax, slope);
      assert(market.quantity <= market.quantityBefore);
      assert(Math.abs(market.buyerPrice - market.sellerPrice - tax) < 0.001);
      assert(Math.abs(market.buyerBurden + market.sellerBurden - tax) < 0.001);
    }
  }
  assert.equal(marketTax(15, 1).sellerBurden, 7.5);
  assert(Math.abs(marketTax(15, 2).sellerBurden - 10) < 0.001);
});

test("changing the alert threshold trades review workload against missed issues", () => {
  for (const threshold of [0.1, 0.55, 0.7, 0.95]) {
    const {
      truePositive,
      falsePositive,
      falseNegative,
      trueNegative,
      reviewed,
    } = classifyAlerts(threshold);
    assert.equal(
      truePositive + falsePositive + falseNegative + trueNegative,
      12,
    );
    assert.equal(truePositive + falseNegative, 5);
    assert.equal(reviewed, truePositive + falsePositive);
  }
  assert.equal(classifyAlerts(0.7).reviewed, 4);
  assert.equal(classifyAlerts(0.7).falseNegative, 2);
  assert.equal(classifyAlerts(0.55).reviewed, 6);
  assert.equal(classifyAlerts(0.55).falseNegative, 2);
});
