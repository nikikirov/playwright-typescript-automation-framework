# Part 1: Test Cases & Defect Report

## 1. Test Cases

### 1.1. Positive Scenarios (Happy Path)

| TC ID | Test Case Description | Steps to Execute | Expected Result |

| TC-01 | Successful registration with mandatory fields only 
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in valid data for First Name, Last Name, Email, Password, Confirm Password
3. Leave all optional fields empty
4. Click 'Submit' button  

Expected result:
Form is successfully submitted. Confirmation/success message or modal is displayed. 

| TC-02 | Successful registration with all fields populated
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in valid data for all fields
3. Click 'Submit' button 

Expected result:
Form is successfully submitted. Confirmation/success message or modal is displayed. 

| TC-03 | Negative Path: Empty form submission
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Leave all fields on the form completely empty
3. Click 'Submit' button 

Expected result: 
An error message is being displayed and the submission is failed. 

| TC-04 | Optional Gender and DOB fields
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in the Gender and Date of Birth fields empty and fill the rest of the mandatory fields.
3. Click 'Submit' button 

Expected result: 
The form does not flag these fields as required and allows the user to proceed.

| TC-05 | Invalid characters in First/Last Name
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Enter numeric values or special characters into the Name fields (e.g., "John123", "Smith!")
3. Click 'Submit' button

Expected result: 
An error message appears informing that only alphabetic characters are allowed.

| TC-06 | Invalid Email format validation
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in all mandatory fields with valid data
3. Fill in the Email field with invalid data (e.g., "John123.com", "!JOHN@gmailcom")
4. Click 'Submit' button

Expected result: 
An error message should be displayed on the screen. 

| TC-07 | Password minimum length validation
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in all mandatory fields with valid data
3. Fill in the Password field with low number of symbols (e.g., "12", "@123")
4. Click 'Submit' button

Expected result: 
An error message should be displayed on the screen. 

| TC-08 | Password and Confirm Password fields mismatch
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in all mandatory fields with valid data
3. Fill in the Password field with a specific valid data(e.g., "12345678@test")
4. Fill in the Confirm Password field with a specific valid data(e.g., "0000@test.test")
5. Click 'Submit' button

Expected result: 
An error message should be displayed on the screen. 

| TC-9 | Phone Number maximum length restriction
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Enter a phone number consisting of more than 10 digits
3. Click 'Submit' button

Expected result: 
An error message should be displayed on the screen. 

| TC-10 | Non-numeric input in Phone Number field
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Attempt to type letters or special symbols into the Phone Number field
3. Click 'Submit' button

Expected result: 
An error message should be displayed on the screen. 

| TC-11 | Invalid URL for LinkedIn profile
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Enter plain text or an invalid URL format (e.g., "test-test") into the LinkedIn field
3. Click 'Submit' button

Expected result: 
An error message should be displayed on the screen. 

| TC-12 | Invalid URL for GitHub profile
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Enter plain text or an invalid URL format (e.g., "test-test") into the GitHub field
3. Click 'Submit' button

Expected result: 
An error message should be displayed on the screen. 


## 2. Defect Report (Bug Logs)

| BUG-001 | Confirm Password fields exposes the password
Severity: High
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in all mandatory fields 
3. Fill in Confirm Password field with valid data

Expected result: 
The password filled should be visible as a special sign as "*" instead of the actual password. 

Actual result:
The password filled is directly visible. 

| BUG-002 | Date ofBirth field - space required between "of" and "Birth"
Severity: Low
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Navigate to Date of Birth field

Expected result: 
Date of Birth field should be written properly as given. 

Actual result:
Date ofBirth field is written without a space between "of" and "Birth"

| BUG-003 | Linkedin field is mandatory, not optional
Severity: Low
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Fill in all mandatory fields with valid data
3. Leave Linkedin URL blank

Expected result: 
The system should allow the user to complete the submission. 

Actual result: 
The system displays an error message that the Linkedin URL field is mandatory to complete submission

| BUG-004 | Address field - missing letter "n" in word "optioal"
Severity: Low
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Navigate to Address field

Expected result: 
Address (optioal) - should be "optional" 

Actual result: 
Address (optioal) - "n" letter is missing

| BUG-005 | Date of Birth dropdown - a future date is possible to select
Severity: High
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Navigate to Date of Birth field
3. Select the dropdown menu

Expected result: 
User should not be allowed to select a future date.

Actual result: 
User is allowed to select a future date. 

| BUG-006 | First Name field - no letter/signs limit set
Severity: Low
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Navigate to First name field
3. Try to enter 50+ letters/signs

Expected result: 
User should be limited to maximum 50 signs. 

Actual result: 
User is not being limited to 50 sings. 

| BUG-007 | Last Name field - no letter/signs limit set
Severity: Low
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Navigate to Last name field
3. Try to enter 50+ letters/signs

Expected result: 
User should be limited to maximum 50 signs. 

Actual result: 
User is not being limited to 50 sings. 

| BUG-008 | Email field - no letter/signs limit set
Severity: Low
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Navigate to Email field
3. Try to enter 50+ letters/signs

Expected result: 
User should be limited to maximum 50 signs. 

Actual result: 
User is not being limited to 50 sings. 

| BUG-009 | Password field - no letter/signs limit set
Severity: Low
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Navigate to Password field
3. Try to enter 50+ letters/signs

Expected result: 
User should be limited to maximum 50 signs. 

Actual result: 
User is not being limited to 50 sings. 

| BUG-010 | Confirm Password field - no letter/signs limit set
Severity: Low
Steps to reproduce
1. Navigate to https://qa-assessment.pages.dev/
2. Navigate to Confirm Password field
3. Try to enter 50+ letters/signs

Expected result: 
User should be limited to maximum 50 signs. 

Actual result: 
User is not being limited to 50 sings. 

| BUG-011 | Non-binary option not available in Gender section (as per documentation)
1. Navigate to https://qa-assessment.pages.dev/
2. Navigate to Gender section
3. As per documentation there should be an extra option to choose from - "non-binary"

Expected result: 
A "non-binary" option should be available. 

Actual result: 
No "non-binary" option is available. 
