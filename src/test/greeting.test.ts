import { describe, expect, it } from "vitest";
import { greetingForHour } from "../lib/greeting";

describe("time-based welcome", () => {
  it.each([5, 8, 11])("greets morning visitors at %i", (hour) => {
    expect(greetingForHour(hour)).toEqual({ en: "Good morning", ta: "காலை வணக்கம்" });
  });
  it.each([12, 14, 16])("greets afternoon visitors at %i", (hour) => {
    expect(greetingForHour(hour)).toEqual({ en: "Good afternoon", ta: "மதிய வணக்கம்" });
  });
  it.each([0, 4, 17, 23])("greets evening and overnight visitors at %i", (hour) => {
    expect(greetingForHour(hour)).toEqual({ en: "Good evening", ta: "மாலை வணக்கம்" });
  });
});
