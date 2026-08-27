import { describe, expect, it } from "@jest/globals";
import { getFontFilename, sanitizeFontFilename } from "../utils";

describe("font filename normalization", () => {
	it("matches the filename WordPress stores for a family name with spaces", () => {
		expect(getFontFilename("Source Sans 3", "400")).toBe("Source-Sans-3-400.woff2");
	});

	it("removes accents and filesystem-unsafe characters", () => {
		expect(sanitizeFontFilename("Crème + Brûlée: 700.woff2")).toBe("Creme-Brulee-700.woff2");
	});
});
