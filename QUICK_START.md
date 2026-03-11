# 🚀 Quick Start Guide - QuestionHub

## Getting Started in 3 Steps

### Step 1: Open the Homepage
Simply open `index.html` in your web browser to get started!

---

## 🎓 Student Portal Guide

### Browse & Purchase Papers

1. **Homepage** → Click "Browse Papers" button
2. **Browse Page** → Use filters to find papers:
   - Search by title/code
   - Filter by Subject, Year, University
   - Sort by Recent/Popular/Price
3. **Add to Cart** → Click "Add to Cart" on any paper
4. **View Cart** → Click cart icon (top-right) with badge
5. **Apply Promo** → Try these codes:
   - `DEMO10` - 10% off
   - `STUDENT20` - 20% off
6. **Checkout** → Click "Proceed to Checkout"
7. **Payment** → Select payment method:
   - Card: Use `4111 1111 1111 1111` / `12/25` / `123`
   - UPI, Net Banking, or Wallet also available
8. **Download** → After "payment", download your papers!
9. **Orders** → View all purchases in "My Orders"

---

## 👨‍💼 Admin Panel Guide

### Access Admin Dashboard

1. **Login Page** → Navigate to `admin-login.html`
2. **Credentials**:
   ```
   Username: admin
   Password: admin123
   ```
3. **Dashboard** → View stats and recent activity
4. **Manage Papers** → Click "Question Papers" in sidebar:
   - View all papers in table
   - Click "Add New Paper" to upload
   - Use Edit/Delete buttons on each paper
   - Search and filter papers
5. **Manage Orders** → Click "Orders" in sidebar:
   - View all transactions
   - Search orders
   - View order details
   - Export data (CSV/Excel demo)

---

## 🎨 Customization Tips

### Change Colors
Edit `css/style.css` - Find CSS variables:
```css
:root {
  --primary-color: #3b82f6;    /* Main blue */
  --secondary-color: #8b5cf6;  /* Purple */
  --success-color: #10b981;    /* Green */
  /* Change these! */
}
```

### Add More Papers
Edit `js/main.js` - Add to `samplePapers` array:
```javascript
{
  id: 'QP025',
  title: 'Your Paper Title',
  code: 'CODE101',
  subject: 'Subject Name',
  year: 2024,
  university: 'University',
  price: 299,
  pages: 15,
  description: 'Description here',
  popular: false
}
```

### Change Admin Password
Edit `admin-login.html` - Find line ~74:
```javascript
if (username === 'admin' && password === 'admin123')
```

---

## 🎯 Key Pages Overview

| Page | URL | Purpose |
|------|-----|---------|
| 🏠 **Homepage** | `index.html` | Landing page, featured papers |
| 🔍 **Browse** | `browse.html` | Search & filter all papers |
| 🛒 **Cart** | `cart.html` | Review items, apply promos |
| 💳 **Checkout** | `checkout.html` | Payment interface (Razorpay style) |
| ⬇️ **Download** | `download.html` | Download purchased papers |
| 📋 **Orders** | `orders.html` | Order history |
| 🔐 **Admin Login** | `admin-login.html` | Admin authentication |
| 📊 **Admin Dashboard** | `admin-dashboard.html` | Analytics & overview |
| 📄 **Admin Papers** | `admin-papers.html` | Manage papers |
| 📦 **Admin Orders** | `admin-orders.html` | Manage orders |

---

## 💡 Demo Features to Try

### Promo Codes
- `DEMO10` → 10% discount
- `STUDENT20` → 20% discount

### Test Payment Cards
- Card: `4111 1111 1111 1111`
- Expiry: `12/25`
- CVV: `123`
- Name: `John Doe`

### Sample Papers
- 24 papers across 8 subjects
- Prices: ₹199 - ₹449
- Popular papers marked with badge

---

## 🔧 Troubleshooting

### Cart not showing items?
- Check browser console for errors
- Clear localStorage: `localStorage.clear()`
- Refresh the page

### Admin login not working?
- Use exactly: `admin` / `admin123`
- Check for typos
- Try incognito/private mode

### Papers not loading?
- Check JavaScript console
- Ensure all files are in correct folders
- Verify `js/main.js` is loaded

---

## 📱 Mobile Testing

Open on your phone to test responsive design:
- All pages work on mobile
- Touch-friendly buttons
- Collapsible navigation
- Optimized layouts

---

## 🎓 What to Explore

### Student Experience
✅ Browse the paper catalog
✅ Use search and filters
✅ Add multiple items to cart
✅ Try promo codes
✅ Go through checkout flow
✅ View download page
✅ Check order history

### Admin Experience
✅ Login to admin panel
✅ View dashboard analytics
✅ Browse papers table
✅ Try "Add Paper" modal
✅ Check orders management
✅ Test search/filter functions

---

## 🎨 Design Elements Used

- **Colors**: Blue/Purple gradient theme
- **Font**: Inter (Google Fonts)
- **Icons**: Font Awesome 6.4
- **Components**: Cards, modals, tables, forms
- **Layout**: Flexbox & CSS Grid
- **Responsive**: Mobile-first approach

---

## 📊 Data Storage

This prototype uses **localStorage** for:
- 🛒 Shopping cart items
- 📦 Order history
- 👤 Admin session

**Note**: Data persists until browser cache is cleared!

---

## ⚡ Performance

- **Load Time**: < 1 second
- **File Size**: ~120KB total
- **No Build Process**: Pure HTML/CSS/JS
- **CDN Assets**: Fonts & Icons via CDN

---

## 🚀 Deployment

### Option 1: Use the Publish Tab
Click the **Publish** tab in this interface to deploy!

### Option 2: Manual Deployment
1. Download all files
2. Upload to any static hosting:
   - GitHub Pages
   - Netlify
   - Vercel
   - AWS S3
   - Firebase Hosting

---

## 📚 Learn More

- **README.md** - Project overview
- **PROJECT_SUMMARY.md** - Complete documentation
- **CSS**: See `css/style.css` for all styles
- **JS**: Check `js/` folder for all logic

---

## 🎉 Have Fun!

This prototype demonstrates:
✅ Modern web design
✅ E-commerce flow
✅ Payment UI
✅ Admin dashboard
✅ Responsive layout
✅ Professional UX

**Questions?** Check the documentation files or review the code!

---

**Created**: March 11, 2026
**Happy Exploring!** 🚀🎓
