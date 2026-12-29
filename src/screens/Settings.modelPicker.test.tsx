import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LingoProvider } from "../store/useLingo";
import { loadAIConfig } from "../services/ai";
import Settings from "./Settings";

// The shared <ModelPicker> path — what actually renders by default. See
// Settings.integration.test.tsx for the legacy hand-built UI it replaces.
vi.mock("../modeldispatcher.config", () => ({ dispatcherFeatures: { ui: true } }));

function renderSettings() {
  return render(
    <LingoProvider>
      <Settings />
    </LingoProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
});

describe("Settings screen — ModelPicker path (dispatcherFeatures.ui: true)", () => {
  it("renders the shared ModelPicker empty state in Hebrew, matching the app's RTL-only UI", () => {
    renderSettings();
    expect(screen.getByText(/כדי להפעיל את ה-AI צריך מפתח/)).toBeInTheDocument();
  });

  it("adding a key through ModelPicker persists via saveConfig", async () => {
    const user = userEvent.setup();
    renderSettings();

    await user.selectOptions(screen.getByLabelText(/בוחרים שירות/), "groq");
    await user.type(screen.getByLabelText(/מדביקים/), "fake-groq-key-for-tests");
    await user.click(screen.getByRole("button", { name: "הוספה" }));

    const cfg = loadAIConfig();
    expect(cfg.providers).toEqual([
      { provider: "groq", model: expect.any(String), apiKeys: ["fake-groq-key-for-tests"] },
    ]);
  });
});
