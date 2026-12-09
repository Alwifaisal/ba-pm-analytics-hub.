# 📋 Standardized User Story & Acceptance Criteria (AC) Templates

Dokumentasi template *User Story* dan *Acceptance Criteria* berbasis format **Gherkin (Given-When-Then)** untuk standardisasi requirement modul IT BA & Product Management.

---

## 1. Modul POS & Checkout (Multi-Branch Satay Restaurant / FnB)

### User Story
> **As a** Cashier at a branch outlet,  
> **I want to** select order items and process QRIS/Cash payments directly from the POS terminal,  
> **So that** transaction logs are instantly synchronized to the central ERP inventory and daily revenue reports.

### Acceptance Criteria (Gherkin)
```gherkin
Scenario: Successful QRIS Payment for Multi-Item Order
  Given the POS system is online and connected to Branch 1 store ID
  And the cashier has added "Sate Ayam (10 pcs)" and "Es Teh Manis" to the cart
  When the cashier selects "QRIS Payment" as the payment method
  Then the system should generate a dynamic QRIS code with the exact total amount
  When the customer scans and completes the payment
  Then the POS should receive a callback confirmation within 3 seconds
  And print the customer receipt automatically
  And deduct raw ingredient inventory (Chicken Meat: -100g) in the local ERP database