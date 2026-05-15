import { test } from "@playwright/test";

test.describe("Storybook Visual Tests", () => {
  const stories = [
    // UI Components
    "components-ui-button--default",
    "components-ui-button--primary",
    "components-ui-button--disabled",
    "components-ui-input--default",
    "components-ui-badge--default",
    "components-ui-card--default",
    // Reui Components
    "components-reui-numberfield--default",
    "components-reui-numberfield--disabled",
    "components-reui-phoneinput--default",
    "components-reui-stepper--default",
    "components-reui-dateselector--default",
    // AutoForm Components
    "components-autoform-autoform--default",
    "components-autoform-fields-stringfield--default",
    "components-autoform-fields-numberfield--default",
    "components-autoform-fields-booleanfield--default",
    "components-autoform-fields-datefield--default",
    "components-autoform-fields-enumfield--default",
  ];

  stories.forEach((story) => {
    test(`Visual Regression - ${story}`, async ({ page }) => {
      await page.goto(`http://localhost:6006/iframe.html?id=${story}`);
      await page.waitForLoadState("networkidle");
      await expect(page).toHaveScreenshot(`${story}.png`);
    });
  });
});
