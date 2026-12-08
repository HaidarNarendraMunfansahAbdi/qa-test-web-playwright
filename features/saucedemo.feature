Feature: SauceDemo Web Application E2E Testing

  Scenario: Successful login with valid credentials
    Given user is on the SauceDemo login page
    When user logs in with username "standard_user" and password "secret_sauce"
    Then user should be redirected to the Products page

  Scenario: Failed login with locked out user
    Given user is on the SauceDemo login page
    When user logs in with username "locked_out_user" and password "secret_sauce"
    Then user should see an error message containing "Sorry, this user has been locked out"

  Scenario: Add product to cart and open cart page
    Given user is logged in to the Products page
    When user adds "Sauce Labs Backpack" to the cart and opens the Cart page
    Then user should see "Sauce Labs Backpack" listed in the Cart page

  Scenario: Open navigation menu and logout
    Given user is logged in to the Products page
    When user opens the sidebar menu and clicks Logout
    Then user should be returned to the login page
   
   Scenario: Failed login with invalid password
    Given user is on the SauceDemo login page
    When user logs in with username "standard_user" and password "wrong_password"
    Then user should see an error message containing "Username and password do not match"

  Scenario: Failed login with empty username
    Given user is on the SauceDemo login page
    When user logs in with username "" and password "secret_sauce"
    Then user should see an error message containing "Username is required"

  Scenario: Full end-to-end user journey from login to logout
    Given user is on the SauceDemo login page
    When user logs in with username "standard_user" and password "secret_sauce"
    Then user should be redirected to the Products page
    When user adds "Sauce Labs Backpack" to the cart and opens the Cart page
    Then user should see "Sauce Labs Backpack" listed in the Cart page
    When user opens the sidebar menu and clicks Logout
    Then user should be returned to the login page