# Manual Test Cases - BlankFactor Login System
Based on SRS Document PUSS12002 v1.0

## Test Suite: Login and Logout Functionality

### TC-001: Successful User Login
**Requirement:** 6.1.2, 6.1.3, 6.1.7  
**Priority:** High  
**Precondition:** User is not logged in

**Steps:**
1. Navigate to the application URL
2. Enter valid username (5-10 characters, alphanumeric)
3. Enter valid password (6 characters, lowercase letters)
4. Click "Login" button

**Expected Result:**
- User is logged in
- Functionality page is displayed
- Logout link is visible
- Server session stores login state

---

### TC-002: Failed Login - Invalid Credentials
**Requirement:** 6.1.4, 6.1.5  
**Priority:** High  
**Precondition:** User is not logged in

**Steps:**
1. Navigate to the application URL
2. Enter username not in database
3. Enter password not in database
4. Click "Login" button

**Expected Result:**
- User remains not logged in
- Error message is displayed
- User is prompted to re-enter credentials
- Login page is still displayed

---

### TC-003: User Logout
**Requirement:** 6.1.3, 6.1.4, 6.1.8  
**Priority:** High  
**Precondition:** User is logged in

**Steps:**
1. User is on any page within the application
2. Locate logout button/link
3. Click logout button/link

**Expected Result:**
- User is logged out
- Confirmation message is displayed
- User is redirected to login page
- Server session is cleared

---

### TC-004: Session Timeout After 20 Minutes
**Requirement:** 6.1.9  
**Priority:** Medium  
**Precondition:** User is logged in

**Steps:**
1. Log in successfully
2. Remain inactive for 20 minutes
3. Attempt to perform any action

**Expected Result:**
- User is automatically logged out
- User must log in again to continue
- Session state is cleared

---

### TC-005: Remember Me Functionality
**Requirement:** 6.1.10  
**Priority:** Medium  
**Precondition:** User is not logged in

**Steps:**
1. Navigate to login page
2. Enter valid credentials
3. Check "Remember me" checkbox
4. Click "Login" button
5. Close browser
6. Reopen browser and navigate to application

**Expected Result:**
- User is automatically logged in
- No need to re-enter credentials
- Functionality page is displayed

---

### TC-006: Username Validation - Length
**Requirement:** 6.2.1  
**Priority:** High  
**Test Data:**
- Valid: "user12" (5 chars), "user123456" (10 chars)
- Invalid: "usr" (3 chars), "user1234567" (11 chars)

**Steps:**
1. Attempt to enter username with < 5 characters
2. Attempt to enter username with > 10 characters
3. Attempt to enter username with exactly 5 characters
4. Attempt to enter username with exactly 10 characters

**Expected Result:**
- Usernames < 5 or > 10 characters are rejected
- Error message is displayed
- Valid length usernames are accepted

---

### TC-007: Username Validation - Character Set
**Requirement:** 6.2.1  
**Priority:** High  
**Test Data:**
- Valid: "User123", "ADMIN99", "test01"
- Invalid: "user@123", "test_user", "user-name"

**Steps:**
1. Attempt to enter username with special characters
2. Attempt to enter username with only allowed ASCII values (48-57, 65-90, 97-122)

**Expected Result:**
- Only alphanumeric characters (0-9, A-Z, a-z) are accepted
- Special characters are rejected with error message

---

### TC-008: Username Uniqueness
**Requirement:** 6.2.2  
**Priority:** High  
**Precondition:** User "testUser1" already exists

**Steps:**
1. Attempt to create new user with username "testUser1"

**Expected Result:**
- System rejects duplicate username
- Error message: "Username already exists"

---

### TC-009: Password Validation - Length
**Requirement:** 6.2.3  
**Priority:** High  
**Test Data:**
- Valid: "abcdef" (6 chars)
- Invalid: "abcde" (5 chars)

**Steps:**
1. Attempt to enter password with < 6 characters
2. Attempt to enter password with exactly 6 characters

**Expected Result:**
- Passwords < 6 characters are rejected
- Password with 6+ characters is accepted

---

### TC-010: Password Validation - Character Set
**Requirement:** 6.2.3  
**Priority:** High  
**Test Data:**
- Valid: "abcdef", "password"
- Invalid: "Pass123", "ABCDEF", "pass@word"

**Steps:**
1. Attempt to enter password with uppercase letters
2. Attempt to enter password with numbers
3. Attempt to enter password with special characters
4. Attempt to enter password with only lowercase letters (ASCII 97-122)

**Expected Result:**
- Only lowercase letters (a-z) are accepted
- Any other characters are rejected with error message

---

### TC-011: System Error Handling
**Requirement:** 6.3.1  
**Priority:** High

**Steps:**
1. Attempt SQL injection in username field
2. Attempt XSS in password field
3. Submit empty form
4. Submit form with null values

**Expected Result:**
- System detects and rejects malicious input
- No system crash
- No data corruption
- Appropriate error messages displayed

---

### TC-012: Performance - Response Time
**Requirement:** 7.2.1  
**Priority:** Medium

**Steps:**
1. Perform 100 login attempts
2. Measure response time for each

**Expected Result:**
- 95% of requests complete within 1.0 second
- System remains responsive under load

---

## Test Execution Summary Template

| Test Case ID | Title | Status | Executed By | Date | Notes |
|---|---|---|---|---|---|
| TC-001 | Successful Login | | | | |
| TC-002 | Failed Login | | | | |
| TC-003 | User Logout | | | | |
| TC-004 | Session Timeout | | | | |
| TC-005 | Remember Me | | | | |
| TC-006 | Username Length | | | | |
| TC-007 | Username Charset | | | | |
| TC-008 | Username Unique | | | | |
| TC-009 | Password Length | | | | |
| TC-010 | Password Charset | | | | |
| TC-011 | Error Handling | | | | |
| TC-012 | Performance | | | | |