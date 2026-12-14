import test from "node:test";
import assert from "node:assert/strict";
import { inquirySummary, validateInquiry } from "../lib/inquiry.js";

const valid = { name: "Ada", phone: "09169138424", email: "", services: ["Deep Cleaning"], property: "3-bed", location: "Ibeju Lekki", date: "Next week", notes: "" };

test("valid inquiry is normalized and summarized for handoff", () => {
  const { data } = validateInquiry({ ...valid, name: " Ada " });
  assert.equal(data.name, "Ada");
  assert.match(inquirySummary(data), /Services: Deep Cleaning/);
  assert.match(inquirySummary(data), /Location: Ibeju Lekki/);
});

test("rejects invalid services, contact information and oversized notes", () => {
  for (const input of [
    { ...valid, services: [] },
    { ...valid, services: ["Unknown"] },
    { ...valid, services: ["Deep Cleaning", "Deep Cleaning"] },
    { ...valid, phone: "bad" },
    { ...valid, email: "bad" },
    { ...valid, notes: "x".repeat(2001) }
  ]) assert.ok(validateInquiry(input).error);
});
