# Part 1: Test Cases & Defect Report

## 1. Test Cases

### 1.1. Positive Scenarios (Happy Path)

| TC ID | Test Case Description | Steps to Execute | Expected Result |

| TC-01 | Successful registration with mandatory fields only 
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in valid data for First Name, Last Name, Email, Password, Confirm Password
3. Leave all optional fields empty
4. Click 'Submit'button  

Expected result:
Form is successfully submitted. Confirmation/success message or modal is displayed. 

| TC-02 | Successful registration with all fields populated
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in valid data for all fields
3. Click 'Submit'button 

Expected result:
Form is successfully submitted. Confirmation/success message or modal is displayed. 

| TC-03 | Negative Path: Empty form submission
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Leave all fields on the form completely empty
3. Click 'Submit'button 

Expected result: 
An error message is being displayed and the submission is failed. 

| TC-04 | Optional Gender and DOB fields
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Leave the Gender and Date of Birth fields empty and fill the rest of the mandatory fields.
3. Click 'Submit'button 

Expected result: 
The form does not flag these fields as required and allows the user to proceed 

| TC-05 | Invalid characters in First/Last Name
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Enter numeric values or special characters into the Name fields (e.g., "John123", "Smith!")
3. Click 'Submit'button

Expected result: 
An error message appears informing that only alphabetic characters are allowed.

| TC-06 | Character length in Name fields
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Enter 50+ characters in the First name/Last name fields
3. Fill in the rest of the mandatory fields with valid data
4. Click 'Submit'button

Expected result: 
An error message should be displayed informing that there is a certain limit restriction for the current field. 

| TC-07 | Invalid Email format validation
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in all mandatory fields with valid data
3. Fill in the Email field with invalid data (e.g., "John123.com", "!JOHN@gmailcom")
4. Click 'Submit'button

Expected result: 
An error message should be displayed on the screen. 

| TC-08 | Password minimum length validation
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in all mandatory fields with valid data
3. Fill in the Password field with low number of symbols (e.g., "12", "@123")
4. Click 'Submit'button

Expected result: 
An error message should be displayed on the screen. 

| TC-09 | Password and Confirm Password fields mismatch
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in all mandatory fields with valid data
3. Fill in the Password field with a specific valid data(e.g., "12345678@test")
4. Fill in the Confirm Password field with a specific valid data(e.g., "0000@test.test")
5. Click 'Submit'button

Expected result: 
An error message should be displayed on the screen. 

| TC-10 | Phone Number maximum length restriction
1. Navigate to https://qa-assessment.pages.dev/
2. Enter a phone number consisting of more than 10 digits
3. Click 'Submit'button

Expected result: 
An error message should be displayed on the screen. 

| TC-11 | Non-numeric input in Phone Number field
1. Navigate to https://qa-assessment.pages.dev/
2. Attempt to type letters or special symbols into the Phone Number field
3. Click 'Submit'button

Expected result: 
An error message should be displayed on the screen. 

| TC-12 | Invalid URLs for LinkedIn and GitHub profiles
1. Navigate to https://qa-assessment.pages.dev/
2. Enter plain text or an invalid URL format (e.g., "test-test") into the LinkedIn or GitHub fields
3. Click 'Submit'button

Expected result: 
An error message should be displayed on the screen. 

| TC-13 | Invalid URLs for LinkedIn and GitHub profiles


