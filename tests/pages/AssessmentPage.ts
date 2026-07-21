import { Page, Locator } from '@playwright/test';

export class AssessmentPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  
  readonly genderMaleRadio: Locator;
  readonly genderFemaleRadio: Locator;
  readonly genderPreferNotToSayRadio: Locator;
  
  readonly dateOfBirthInput: Locator;
  readonly phoneInput: Locator;
  readonly addressInput: Locator;
  readonly linkedinInput: Locator;
  readonly githubInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name (mandatory):' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name (mandatory):' });
    this.emailInput = page.getByRole('textbox', { name: 'Email (mandatory):' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password (mandatory):', exact: true });
    this.confirmPasswordInput = page.getByRole('textbox', { name: 'Confirm Password (mandatory):' });
    
    this.genderMaleRadio = page.getByRole('radio', { name: 'Male', exact: true });
    this.genderFemaleRadio = page.getByRole('radio', { name: 'Female', exact: true });
    this.genderPreferNotToSayRadio = page.getByRole('radio', { name: 'Prefer not to say' });
    
    this.dateOfBirthInput = page.locator('input[type="date"]');
    

    this.phoneInput = page.getByRole('textbox', { name: 'Phone Number (optional):' });
    this.addressInput = page.getByRole('textbox', { name: 'Address (optioal):' }); 
    this.linkedinInput = page.getByRole('textbox', { name: 'LinkedIn URL (optional):' });
    this.githubInput = page.getByRole('textbox', { name: 'GitHub URL (optional):' });
    

    this.submitButton = page.getByRole('button', { name: 'Submit' });
  }


  async goto() {
    await this.page.goto('https://qa-assessment.pages.dev/');
  }

  
  async fillMandatoryFields(firstName: string, lastName: string, email: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
  }
}