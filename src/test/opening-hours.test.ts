import { describe, expect, it } from "vitest";
import { localBusinessSchema } from "../lib/seo";

describe("owner-confirmed opening schedule", () => {
  it("opens at 6:30 am and closes at 9 pm on all seven days", () => {
    expect(localBusinessSchema.openingHoursSpecification).toEqual({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "06:30",
      closes: "21:00",
    });
  });
});
