# Title

**Sort Inventory Products by Name or Price**

# User Story

**As a shopper,**
**I want to sort the inventory list by name or price,**
**So that I can quickly find products based on my preferred ordering criteria.**

# Description

The inventory page in Swag Labs provides a sorting control that allows users to reorder the displayed product list using predefined sorting options. Users can sort products alphabetically by name (ascending or descending) and numerically by price (low-to-high or high-to-low). When a sorting option is selected, the inventory list is immediately reordered while the same set of products remains visible.

Supported sorting options:
- Name (A to Z)
- Name (Z to A)
- Price (low to high)
- Price (high to low)

Environment: [Swag Labs](https://www.saucedemo.com/) 
Credentials
Username: standard_user
Password: secret_sauce

# Acceptance Criteria

## Product Sorting

- [ ] A sorting control is available on the inventory page.
- [ ] The user can select "Name (A to Z)" and products are displayed in ascending alphabetical order.
- [ ] The user can select "Name (Z to A)" and products are displayed in descending alphabetical order.
- [ ] The user can select "Price (low to high)" and products are displayed from the lowest price to the highest price.
- [ ] The user can select "Price (high to low)" and products are displayed from the highest price to the lowest price.

## Data Integrity

- [ ] Sorting changes only the order of displayed products.
- [ ] No products are added, removed, or duplicated after sorting.
- [ ] Product details (name, description, price, image, and cart state) remain unchanged after sorting.

## User Experience

- [ ] The selected sorting option is applied immediately after selection.
- [ ] The inventory list reflects the selected sorting order without requiring additional user actions.

# Optional Automation Scope

1. Verify Name (A to Z) sorting.
2. Verify Name (Z to A) sorting.
3. Verify Price (Low to High) sorting.
4. Verify Price (High to Low) sorting.
5. Verify cart persistence after sorting.
