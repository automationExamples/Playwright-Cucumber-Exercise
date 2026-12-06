import { Then, When } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { Login } from '../pages/login.page';

// Functional steps

When('I login as {string}', async (userName) => {
  await new Login(getPage()).loginAsUser(userName);
});

// Verification steps

Then('I verify the title {string}', async (expectedTitle) => {
  await new Login(getPage()).validateTitle(expectedTitle);
});

Then('I verify the error message {string}', async (expectedErrorMessage) => {
  await new Login(getPage()).verifyErrorMessage(expectedErrorMessage);
});
