Feature: Complete Purchase Flow
  As a user
  I want to log in once and complete the entire purchase flow
  So that I can buy products in a single flow

  Scenario: Login and complete checkout flow
    Given I navigate to the login page
    When I enter username "standard_user"
    And I enter password "secret_sauce"
    And I click the login button
    And I add Sauce Labs Bolt T-Shirt to cart
    And I go to cart
    And I click checkout button
    And I fill checkout info with first name "saravana" last name "kumar" and zip "12345"
    And I click continue button
    And I click finish button
    And I click back to home
    Then order should be completed successfully
