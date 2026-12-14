import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ArrivalScreen } from "../components/ArrivalScreen";
import { LangProvider } from "../lib/i18n";

afterEach(cleanup);
describe("arrival experience", () => {
  it("keeps the site behind the greeting until the visitor enters, even while assets load", () => {
    render(
      <LangProvider>
        <ArrivalScreen>
          <p>Laboratory content</p>
        </ArrivalScreen>
      </LangProvider>,
    );
    expect(screen.getByText("Laboratory content")).not.toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "தளத்திற்குள் செல்ல" }));
    expect(screen.getByText("Laboratory content")).toBeVisible();
    expect(
      screen.queryByRole("region", { name: "Welcome to Mukkonam Labs" }),
    ).not.toBeInTheDocument();
  });
  it("saves language selected on the arrival screen", () => {
    window.localStorage.clear();
    render(
      <LangProvider>
        <ArrivalScreen>
          <p>Laboratory content</p>
        </ArrivalScreen>
      </LangProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "English" }));
    expect(window.localStorage.getItem("ml-lang")).toBe("en");
    fireEvent.click(screen.getByRole("button", { name: "Enter website" }));
    expect(screen.getByText("Laboratory content")).toBeVisible();
  });
});
