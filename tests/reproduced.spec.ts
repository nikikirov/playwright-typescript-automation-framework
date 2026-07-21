import { test, expect } from '@playwright/test';
import { AssessmentPage } from './pages/AssessmentPage'; 

test('TC-01: Successful registration with mandatory fields only ', async ({ page }) => {
  const assessmentPage = new AssessmentPage(page);
  await assessmentPage.goto();

  await assessmentPage.firstNameInput.click();
  await assessmentPage.firstNameInput.fill('John');
  await assessmentPage.lastNameInput.click();
  await assessmentPage.lastNameInput.fill('Doe');
  await assessmentPage.emailInput.click();
  await assessmentPage.emailInput.fill('john.doe@example.com');
  await assessmentPage.passwordInput.click();
  await assessmentPage.passwordInput.fill('SecurePass123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.confirmPasswordInput.fill('SecurePass123!');
  await assessmentPage.linkedinInput.click();
  await assessmentPage.linkedinInput.fill('https://www.linkedin.com/in/nikolay-kirov-187b61165/');
  
  await expect(assessmentPage.submitButton).toBeVisible();
});

test('TC-02: Successful registration with all fields populated', async ({ page }) => {
  const assessmentPage = new AssessmentPage(page);
  await assessmentPage.goto();

  await assessmentPage.firstNameInput.click();
  await assessmentPage.firstNameInput.fill('John');
  await assessmentPage.lastNameInput.click();
  await assessmentPage.lastNameInput.fill('Doe');
  await assessmentPage.emailInput.click();
  await assessmentPage.emailInput.fill('john.doe-at-example.com');
  await assessmentPage.passwordInput.click();
  await assessmentPage.passwordInput.fill('SecurePass123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.confirmPasswordInput.fill('SecurePass123!');
  await assessmentPage.linkedinInput.click();
  await assessmentPage.linkedinInput.fill('https://www.linkedin.com/in/nikolay-kirov-187b61165/');
  
  await expect(assessmentPage.submitButton).toBeVisible();
});

test('TC-03: Negative path', async ({ page }) => {
  await page.goto('https://qa-assessment.pages.dev/');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Submit' }).click();
});

test('TC-04: Optional Gender and DOB fields', async ({ page }) => {
  const assessmentPage = new AssessmentPage(page);
  await assessmentPage.goto();

  await assessmentPage.firstNameInput.click();
  await assessmentPage.firstNameInput.fill('John');
  await assessmentPage.firstNameInput.press('Tab');
  await assessmentPage.lastNameInput.fill('Doe');
  await assessmentPage.emailInput.click();
  await assessmentPage.emailInput.fill('john.doe@example.com');
  await assessmentPage.passwordInput.click();
  await assessmentPage.passwordInput.fill('SecurePass123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.confirmPasswordInput.fill('SecurePass123!');
  
  await assessmentPage.genderMaleRadio.click();
  
  await assessmentPage.dateOfBirthInput.fill('1990-01-01');
  await assessmentPage.linkedinInput.click();
  await assessmentPage.linkedinInput.fill('https://www.linkedin.com/in/nikolay-kirov-187b61165/');
  await assessmentPage.submitButton.click();
});

test('TC-05: Invalid characters in First Name', async ({ page }) => {
  const assessmentPage = new AssessmentPage(page);
  await assessmentPage.goto();

  await assessmentPage.firstNameInput.click();
  await assessmentPage.firstNameInput.fill('John123');
  await assessmentPage.lastNameInput.click();
  await assessmentPage.lastNameInput.fill('Doe123');
  await assessmentPage.emailInput.click();
  await assessmentPage.emailInput.fill('email@abv.bg');
  await assessmentPage.passwordInput.click();
  await assessmentPage.passwordInput.fill('SecurePassword123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.confirmPasswordInput.fill('SecurePassword123!');
  await assessmentPage.linkedinInput.click();
  await assessmentPage.linkedinInput.fill('https://www.linkedin.com/in/nikolay-kirov-187b61165/');

  page.once('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    expect(dialog.message()).toBe('First name must contain alphabetical characters only');
    await dialog.accept().catch(() => {});
  });

  await assessmentPage.submitButton.click();
});

test('TC-06: Invalid Email format validation', async ({ page }) => {
  const assessmentPage = new AssessmentPage(page);
  await assessmentPage.goto();

  await assessmentPage.firstNameInput.click();
  await assessmentPage.firstNameInput.fill('John');
  await assessmentPage.lastNameInput.click();
  await assessmentPage.lastNameInput.fill('Doe');
  await assessmentPage.emailInput.click();
  await assessmentPage.emailInput.fill('John123.com');
  await assessmentPage.passwordInput.click();
  await assessmentPage.passwordInput.fill('SecurePassword123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.confirmPasswordInput.fill('SecurePassword123!');
  await assessmentPage.linkedinInput.click();
  await assessmentPage.linkedinInput.fill('https://www.linkedin.com/in/nikolay-kirov-187b61165/');
  await assessmentPage.submitButton.click();
  
  await expect(assessmentPage.emailInput).toHaveJSProperty(
    'validationMessage', 
    "Please include an '@' in the email address. 'John123.com' is missing an '@'."
  );
});

test('TC-07: Password alphanumeric characters and symbols validation', async ({ page }) => {
  await page.goto('https://qa-assessment.pages.dev/?firstName=John&lastName=Doe&email=john.doe%40example.com&password=12&confirmPassword=12&dob=&phone=&address=&linkedIn=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fnikolay-kirov-187b61165%2F&github=');
  await page.getByRole('textbox', { name: 'First Name (mandatory):' }).click();
  await page.getByRole('textbox', { name: 'First Name (mandatory):' }).fill('John');
  await page.getByRole('textbox', { name: 'First Name (mandatory):' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last Name (mandatory):' }).fill('Doe');
  await page.getByRole('textbox', { name: 'Email (mandatory):' }).click();
  await page.getByRole('textbox', { name: 'Email (mandatory):' }).fill('john.doe@example.com');
  await page.getByRole('textbox', { name: 'Password (mandatory):', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password (mandatory):', exact: true }).fill('P@ssw0rd');
  await page.getByRole('textbox', { name: 'Confirm Password (mandatory):' }).click();
  await page.getByRole('textbox', { name: 'Confirm Password (mandatory):' }).fill('P@ssw0rd');
  await page.getByRole('textbox', { name: 'LinkedIn URL (optional):' }).click();
  await page.getByRole('textbox', { name: 'LinkedIn URL (optional):' }).fill('https://www.linkedin.com/in/nikolay-kirov-187b61165/');
  await page.getByRole('button', { name: 'Submit' }).click();
});

test('TC-08: Password and Confirm Password fields mismatch', async ({ page }) => {
  const assessmentPage = new AssessmentPage(page);
  await assessmentPage.goto();

  await assessmentPage.firstNameInput.click();
  await assessmentPage.firstNameInput.fill('John');
  await assessmentPage.lastNameInput.click();
  await assessmentPage.lastNameInput.fill('Doe');
  await assessmentPage.emailInput.click();
  await assessmentPage.emailInput.fill('john.doe@example.com');
  await assessmentPage.emailInput.click();
  await assessmentPage.passwordInput.click();
  await assessmentPage.passwordInput.fill('12345678@test');
  await assessmentPage.passwordInput.click();
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.confirmPasswordInput.fill('0000@test.test');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.linkedinInput.click();
  await assessmentPage.linkedinInput.fill('https://www.linkedin.com/in/nikolay-kirov-187b61165/');
  
  page.once('dialog', dialog => {
    expect(dialog.message()).toBe('Passwords do not match');
    dialog.accept().catch(() => {});
  });
  
  await assessmentPage.submitButton.click();
});

test('TC-09: Phone Number maximum length restriction', async ({ page }) => {
  const assessmentPage = new AssessmentPage(page);
  await assessmentPage.goto();

  await assessmentPage.firstNameInput.click();
  await assessmentPage.firstNameInput.fill('John');
  await assessmentPage.lastNameInput.click();
  await assessmentPage.lastNameInput.fill('Doe');
  await assessmentPage.emailInput.click();
  await assessmentPage.emailInput.fill('john.doe@example.com');
  await assessmentPage.emailInput.click();
  await assessmentPage.passwordInput.click();
  await assessmentPage.passwordInput.fill('SecurePassword123!');
  await assessmentPage.passwordInput.click();
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.confirmPasswordInput.fill('SecurePassword123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.linkedinInput.click();
  await assessmentPage.linkedinInput.fill('https://www.linkedin.com/in/nikolay-kirov-187b61165/');  
  await assessmentPage.phoneInput.click();
  await assessmentPage.phoneInput.fill('3');
  await assessmentPage.phoneInput.click();
  await assessmentPage.submitButton.click();
  
  await expect(assessmentPage.phoneInput).toHaveJSProperty('validationMessage', 'Please match the requested format.');
});

test('TC-10: Non-numeric input in Phone Number field', async ({ page }) => {
  const assessmentPage = new AssessmentPage(page);
  await assessmentPage.goto();

  await assessmentPage.firstNameInput.click();
  await assessmentPage.firstNameInput.fill('John');
  await assessmentPage.lastNameInput.click();
  await assessmentPage.lastNameInput.fill('Doe');
  await assessmentPage.lastNameInput.click();
  await assessmentPage.emailInput.click();
  await assessmentPage.emailInput.fill('john.doe@example.com');
  await assessmentPage.emailInput.click();
  await assessmentPage.passwordInput.click();
  await assessmentPage.passwordInput.fill('SecurePassword123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.confirmPasswordInput.fill('SecurePassword123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.linkedinInput.click();
  await assessmentPage.linkedinInput.fill('https://www.linkedin.com/in/nikolay-kirov-187b61165');
  await assessmentPage.linkedinInput.click();
  await assessmentPage.phoneInput.click();
  await assessmentPage.phoneInput.fill('abcdef!!');
  await assessmentPage.submitButton.click();
  
  await expect(assessmentPage.phoneInput).toHaveJSProperty('validationMessage', 'Please match the requested format.');
});

test('TC-11: Validate LinkedIn profile with invalid data', async ({ page }) => {
  const assessmentPage = new AssessmentPage(page);
  await assessmentPage.goto();

  await assessmentPage.firstNameInput.click();
  await assessmentPage.firstNameInput.fill('John');
  await assessmentPage.firstNameInput.press('Tab');
  await assessmentPage.lastNameInput.fill('Doe');
  await assessmentPage.emailInput.click();
  await assessmentPage.emailInput.fill('john.doe@example.com');
  await assessmentPage.emailInput.click();
  await assessmentPage.passwordInput.click();
  await assessmentPage.passwordInput.fill('SecurePassword123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.confirmPasswordInput.fill('SecurePassword123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.linkedinInput.click();
  await assessmentPage.linkedinInput.fill('invalid-linkedin-url');
  await assessmentPage.linkedinInput.click();
  await assessmentPage.githubInput.click();
  await assessmentPage.githubInput.fill('invalid-github-url');
  await assessmentPage.submitButton.click();
  
  await expect(assessmentPage.linkedinInput).toHaveJSProperty('validationMessage', 'Please enter a URL.');
});

test('TC-12: Validate GitHub profile with invalid data', async ({ page }) => {
  const assessmentPage = new AssessmentPage(page);
  await assessmentPage.goto();

  await assessmentPage.firstNameInput.click();
  await assessmentPage.firstNameInput.fill('John');
  await assessmentPage.firstNameInput.press('Tab');
  await assessmentPage.lastNameInput.fill('Doe');
  await assessmentPage.emailInput.click();
  await assessmentPage.emailInput.fill('john.doe@example.com');
  await assessmentPage.emailInput.click();
  await assessmentPage.passwordInput.click();
  await assessmentPage.passwordInput.fill('SecurePassword123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.confirmPasswordInput.fill('SecurePassword123!');
  await assessmentPage.confirmPasswordInput.click();
  await assessmentPage.linkedinInput.click();
  await assessmentPage.linkedinInput.fill('https://www.linkedin.com/in/nikolay-kirov-187b61165/');
  await assessmentPage.linkedinInput.click();
  await assessmentPage.githubInput.click();
  await assessmentPage.githubInput.fill('invalid-github-url');
  await assessmentPage.githubInput.click();
  await assessmentPage.submitButton.click();
  
  await expect(assessmentPage.githubInput).toHaveJSProperty('validationMessage', 'Please enter a URL.');
});