# QUICK START & TEST REFERENCE

## 🚀 START THE APPLICATION (90 seconds)

```bash
cd my-store
npm install      # ~30 seconds (first time only)
npm start        # ~20 seconds
# Browser opens automatically → http://localhost:4200
```

**What you should see on first load:**
- Page: "MyStore - Shopping Made Easy"
- Header with shopping cart icon (showing 0 items)
- 6 product cards displayed in grid
- Each product shows: image, name, price, "Add to Cart" button

---

## ✅ QUICK FEATURE TEST (5 minutes)

### 1. Add a Product (30 seconds)
```
1. Find "Laptop" product card
2. Click quantity dropdown → select "2"
3. Click "Add to Cart" button
→ Cart badge should show "2"
→ You should see "Added to cart!" feedback
```

### 2. Navigate to Product Details (30 seconds)
```
1. Click on any product name/image
2. URL changes to: /product/1
3. See full product description
4. Click "Add to Cart" again
→ Cart badge updates to "3"
```

### 3. View Shopping Cart (30 seconds)
```
1. Click "Shopping Cart (3)" in header
2. URL changes to: /cart
3. See table with your 2 products
4. See total price calculated
5. Click "Remove" on one item
→ That product disappears
→ Total recalculates
```

### 4. Checkout (2 minutes)
```
1. Click "Proceed to Checkout"
2. Fill form:
   - Name: "John Doe"
   - Address: "123 Main St"
   - Card: "4111111111111111"
   - Exp: "12/25"
   - CVV: "123"
3. Click "Complete Order"
4. See order confirmation with order number
5. Click "Continue Shopping"
→ Back to home with cart reset to "0"
```

---

## 🔍 WHAT YOU SHOULD SEE AT EACH PAGE

### Homepage (`localhost:4200`)
```
┌─────────────────────────────────────┐
│  [LOGO] MyStore    [Cart Badge: 2]  │
├─────────────────────────────────────┤
│                                     │
│  [Product 1] [Product 2] [Product 3]│
│  [Product 4] [Product 5] [Product 6]│
│                                     │
│  Each product shows:                │
│  - [Image]                          │
│  - Product Name                     │
│  - $99.99                           │
│  - [Qty ▼] [Add to Cart]            │
│                                     │
├─────────────────────────────────────┤
│            Footer                   │
└─────────────────────────────────────┘
```

### Product Details (`/product/1`)
```
┌─────────────────────────────────────┐
│  [LOGO] MyStore    [Cart Badge: X]  │
├─────────────────────────────────────┤
│                                     │
│  [Large Product Image]              │
│                                     │
│  Product Name                       │
│  $99.99                             │
│                                     │
│  Full product description...        │
│  Lorem ipsum dolor sit amet...      │
│                                     │
│  [Qty ▼] [Add to Cart]              │
│  [Back to Products]                 │
│                                     │
├─────────────────────────────────────┤
│            Footer                   │
└─────────────────────────────────────┘
```

### Shopping Cart (`/cart`)
```
┌─────────────────────────────────────┐
│  [LOGO] MyStore    [Cart Badge: 3]  │
├─────────────────────────────────────┤
│  Product Name    | Price | Qty | Total     │
│  ──────────────────────────────────────── │
│  Laptop          | $999  | 2   | $1,998   │
│  Monitor         | $299  | 1   | $299     │
│  ──────────────────────────────────────── │
│                                    │
│  Cart Total:           $2,297     │
│                                    │
│  [Proceed to Checkout] [Continue] │
│                                    │
├─────────────────────────────────────┤
│            Footer                   │
└─────────────────────────────────────┘
```

### Checkout (`/checkout`)
```
┌─────────────────────────────────────┐
│  [LOGO] MyStore    [Cart Badge: 3]  │
├─────────────────────────────────────┤
│  Checkout Form      | Order Summary │
│                     |               │
│  First Name:  [___] | Laptop x2    │
│  Last Name:   [___] | $1,998       │
│  Address:     [___] | Monitor x1   │
│  Card:        [___] | $299         │
│  Exp:         [___] | ─────────    │
│  CVV:         [___] | Subtotal:    │
│                     | $2,297       │
│  [Complete Order]   | Tax (8%):    │
│                     | $183.76      │
│                     | ═════════    │
│                     | Total:       │
│                     | $2,480.76    │
│                     |               │
├─────────────────────────────────────┤
│            Footer                   │
└─────────────────────────────────────┘
```

### Confirmation (`/confirmation`)
```
┌─────────────────────────────────────┐
│  [LOGO] MyStore    [Cart Badge: 0]  │
├─────────────────────────────────────┤
│                                     │
│       ✓ Order Completed             │
│                                     │
│  Order #ABC123DEF456                │
│                                     │
│  Order Summary                      │
│  ──────────────────                 │
│  Laptop (x2)        $1,998          │
│  Monitor (x1)       $299            │
│  ──────────────────                 │
│  Subtotal:          $2,297          │
│  Tax (8%):          $183.76         │
│  Total:             $2,480.76       │
│                                     │
│  Thank you for shopping!            │
│  [Continue Shopping]                │
│                                     │
├─────────────────────────────────────┤
│            Footer                   │
└─────────────────────────────────────┘
```

---

## 🧪 TESTING CHECKLIST

### Basic Flow ✅
- [ ] Page loads at localhost:4200
- [ ] See product list
- [ ] Add product → cart badge updates
- [ ] Click product → details page works
- [ ] Add from details → cart updates
- [ ] Click cart badge → cart page loads
- [ ] Remove item → cart updates
- [ ] Click checkout → form appears
- [ ] Fill form → order submits
- [ ] See confirmation → order number shows
- [ ] Click continue → back to empty home

### Validation ✅
- [ ] Try submitting checkout empty → error shows
- [ ] Fill all fields → submit works
- [ ] Form shows required field validation

### Persistence ✅
- [ ] Add items
- [ ] Refresh page (Ctrl+R)
- [ ] Items still in cart
- [ ] Close browser
- [ ] Reopen localhost:4200
- [ ] Items still there

### Responsive ✅
- [ ] Open DevTools (F12)
- [ ] Click device icon
- [ ] Select iPhone SE
- [ ] Layout changes to mobile
- [ ] Everything still works
- [ ] No horizontal scrolling

---

## 🎯 WHAT TO SHOW UDACITY

When submitting, they'll test:

1. **Installation**: `npm install` works
2. **Launch**: `npm start` opens localhost:4200
3. **Product List**: See all 6 products
4. **Add to Cart**: Quantity selector & add button work
5. **Product Details**: Click product → details page
6. **Shopping Cart**: View items, remove, see total
7. **Checkout**: Fill form, submit
8. **Confirmation**: See order number & summary
9. **Navigation**: No page reloads (SPA)
10. **Responsive**: Mobile view works

If all 10 work → **Project PASSES** ✅

---

## 📱 MOBILE TEST (Quick)

```
1. F12 → Device toolbar icon (top-left)
2. Select "iPhone SE"
3. Test same flow (add item, checkout)
4. Verify mobile layout works
5. Verify no horizontal scroll
```

---

## 🐛 TROUBLESHOOTING

### Issue: Port 4200 taken
```bash
ng serve --port 4201
# Opens on localhost:4201
```

### Issue: "Cannot find module"
```bash
rm -rf node_modules
npm install
npm start
```

### Issue: Products not showing
- Check: `/public/assets/data/products.json` file exists
- Reload page
- Check browser console (F12)

### Issue: Cart not saving after refresh
- Check DevTools → Application → LocalStorage
- Should show "cart" entry
- Check browser console for errors

---

## ✅ READY TO SUBMIT?

Before you submit, verify:

```bash
# 1. Clean build
npm run build
# Should complete in ~6 seconds with no errors

# 2. Git history clean
git status
# Should show: "nothing to commit, working tree clean"

# 3. All commits present
git log --oneline
# Should show 14+ commits

# 4. App runs
npm start
# Should open successfully at localhost:4200
```


---

**Need help?**
- See `TESTING_GUIDE.md` for detailed test instructions
- See `SUBMISSION_CHECKLIST.md` for rubric compliance
- See `README.md` for project overview
