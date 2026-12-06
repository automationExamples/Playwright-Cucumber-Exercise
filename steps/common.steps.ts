import { Given } from "@cucumber/cucumber";
import { getPage } from "../playwrightUtilities";

// Functional steps

Given('I open the {string} page', async (url) => {
  await getPage().goto(url);
});
