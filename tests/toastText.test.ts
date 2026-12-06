import { describe, expect, it } from "vitest";
import { toastFits, toastText } from "../src/ui";

// No canvas in the test environment: width is estimated at 5.6 px per character (about 49 characters fit).
describe("toastText (a toast body is one line of 276 px)", () => {
  it("keeps text that fits", () => {
    expect(toastText("The game's sound could not be applied.")).toBe("The game's sound could not be applied.");
  });
  it("keeps the first sentence when it fits", () => {
    const text = "Another DeckyEQ audio node is active. Reload Decky before enabling EQ.";
    expect(toastFits(text)).toBe(false);
    expect(toastText(text)).toBe("Another DeckyEQ audio node is active.");
  });
  it("otherwise cuts at a whole word and adds an ellipsis", () => {
    const text = "WirePlumber did not insert the equalizer in front of the output. DeckyEQ needs WirePlumber 0.5 or newer.";
    const shown = toastText(text);
    expect(shown.endsWith("…")).toBe(true);
    expect(toastFits(shown)).toBe(true);
    expect(text.startsWith(shown.slice(0, -1))).toBe(true);
  });
});

it("doesn't reduce a message to a too-short first sentence", () => {
  const shown = toastText("Selected. Decky's Store tab now lists Rayek's plugins and more of them.");
  expect(shown.startsWith("Selected. Decky's")).toBe(true);
  expect(shown.endsWith("…")).toBe(true);
});
