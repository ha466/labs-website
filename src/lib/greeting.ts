/** Visitor-local time: morning 05–11, afternoon 12–16, evening otherwise. */
export function greetingForHour(hour: number) {
  if (hour >= 5 && hour < 12) return { en: "Good morning", ta: "காலை வணக்கம்" };
  if (hour >= 12 && hour < 17) return { en: "Good afternoon", ta: "மதிய வணக்கம்" };
  return { en: "Good evening", ta: "மாலை வணக்கம்" };
}
