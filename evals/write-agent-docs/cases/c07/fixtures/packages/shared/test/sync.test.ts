import { describe, expect, it } from "vitest";
import { pickWinner, type Note } from "../src/index.js";

const base: Note = {
  id: "7b1c2c2e-52a4-4d2f-9b1d-0f6c1a1b2c3d",
  surveyId: "0d9a4f0e-1b7c-4f43-8a55-6a8d2f1c9e10",
  species: "Vanellus vanellus",
  count: 4,
  position: { lat: 53.8, lon: -1.55 },
  body: "",
  recordedAt: "2026-04-18T06:12:00Z",
  revision: 2,
};

describe("pickWinner", () => {
  it("takes the higher revision", () => {
    expect(pickWinner(base, { ...base, revision: 3, count: 5 }).count).toBe(5);
  });
  it("keeps the server copy on a tie", () => {
    expect(pickWinner(base, { ...base, count: 9 }).count).toBe(4);
  });
});
