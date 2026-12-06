# SauceDemo Core End-User Operations Test Plan

## Application Overview

Explore and validate five core user operations on the Swag Labs e-commerce demo at https://www.saucedemo.com: authentication, product discovery, cart management, checkout, and logout. Each scenario is independent and starts in a fresh browser context with no prior cart/session state. Use the published standard demo account (standard_user / secret_sauce) where authentication is needed. The catalog contains six products, supports name and price sorting, product detail pages, and add/remove cart actions. Checkout collects first name, last name, and ZIP/postal code, displays a cost overview, then shows order confirmation. Report a scenario as failed if an expected control, state, validation message, product, total, or destination is missing or incorrect.

## Test Scenarios

### 1. Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in successfully and reject a locked account

**File:** `tests/saucedemo/authentication.spec.ts`

**Steps:**
  1. Start from a fresh browser context at https://www.saucedemo.com with no authenticated session.
    - expect: The Swag Labs login form is displayed with Username, Password, and Login controls.
  2. Enter username locked_out_user and password secret_sauce, then select Login.
    - expect: Sign-in is rejected and an error explains that the user is locked out.
    - expect: The user remains on the login page; no inventory or cart is opened.
  3. Replace the username with standard_user, keep password secret_sauce, and select Login.
    - expect: Authentication succeeds and the Products inventory page is displayed.
    - expect: The inventory contains six demo products and the cart starts empty.

### 2. Product Discovery

**Seed:** `tests/seed.spec.ts`

#### 2.1. Browse product details and sort the catalog

**File:** `tests/saucedemo/product-discovery.spec.ts`

**Steps:**
  1. From a fresh browser context, sign in with standard_user / secret_sauce.
    - expect: The Products page displays six products and the Sort products control.
  2. Open the Sauce Labs Backpack product using its name or image.
    - expect: The product detail page identifies Sauce Labs Backpack and shows its description, $29.99 price, Add to cart control, and Back to products control.
  3. Return to the catalog and choose Price (low to high) from Sort products.
    - expect: All six products remain visible and are ordered by ascending price, beginning with Sauce Labs Onesie ($7.99) and Sauce Labs Bike Light ($9.99).
  4. Choose Price (high to low) from Sort products.
    - expect: All six products remain visible and are ordered by descending price, beginning with Sauce Labs Fleece Jacket ($49.99).
  5. Choose Name (A to Z) from Sort products.
    - expect: Products return to alphabetical order, beginning with Sauce Labs Backpack.
    - expect: The cart remains empty throughout browsing.

### 3. Cart Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add, review, and remove products from the cart

**File:** `tests/saucedemo/cart-management.spec.ts`

**Steps:**
  1. From a fresh browser context, sign in with standard_user / secret_sauce and confirm the cart is empty.
    - expect: The inventory page is displayed and the cart badge indicates zero items (or no count badge).
  2. Add Sauce Labs Backpack from the inventory list, then add Sauce Labs Bike Light from its product detail page.
    - expect: Each selected product's Add to cart control changes to Remove.
    - expect: The cart badge increments from one to two.
  3. Open the cart and review its contents.
    - expect: The cart lists exactly Sauce Labs Backpack and Sauce Labs Bike Light, each with quantity 1 and the correct product price.
    - expect: Continue Shopping and Checkout controls are available.
  4. Remove Sauce Labs Bike Light from the cart.
    - expect: Bike Light is removed, Backpack remains, and the cart count updates to one.
  5. Remove Sauce Labs Backpack and review the cart again.
    - expect: The cart is empty, the cart count is cleared/zero, and no product row remains.

### 4. Checkout and Order Completion

**Seed:** `tests/seed.spec.ts`

#### 4.1. Validate required customer details and complete a purchase

**File:** `tests/saucedemo/checkout.spec.ts`

**Steps:**
  1. From a fresh browser context, sign in with standard_user / secret_sauce and add Sauce Labs Backpack to the cart.
    - expect: The cart badge displays one item.
  2. Open the cart, select Checkout, and submit the Your Information form without entering any values.
    - expect: Checkout remains on the information page and displays a required First Name error.
  3. Enter Taylor as First Name and Tester as Last Name, leave ZIP/Postal Code blank, and select Continue.
    - expect: Checkout remains on the information page and displays a required ZIP/Postal Code error.
  4. Enter ZIP/Postal Code 10001 and select Continue.
    - expect: Checkout: Overview is displayed with the backpack, payment information, shipping information, item subtotal $29.99, tax $2.40, and total $32.39.
  5. Select Finish.
    - expect: Checkout: Complete! is displayed with the confirmation heading Thank you for your order! and order-dispatch confirmation text.
    - expect: The cart is empty after completion.

### 5. Session and Logout

**Seed:** `tests/seed.spec.ts`

#### 5.1. Log out and verify access requires signing in again

**File:** `tests/saucedemo/session-logout.spec.ts`

**Steps:**
  1. From a fresh browser context, sign in with standard_user / secret_sauce and open the navigation menu.
    - expect: The menu exposes All Items, About, Logout, and Reset App State actions.
  2. Select Logout.
    - expect: The browser returns to the Swag Labs login page and the authenticated inventory session ends.
  3. Attempt to open https://www.saucedemo.com/inventory.html directly after logout.
    - expect: The protected inventory is not shown; the app redirects to or displays the login page.
    - expect: No authenticated cart/session state is accessible.
