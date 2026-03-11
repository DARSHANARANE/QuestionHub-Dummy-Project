# Question Papers Purchase System - Frontend Prototype

## 🎓 Project Overview

This is a **frontend prototype/demo** of a Question Papers Purchase System where students can browse, purchase, and download question papers with integrated payment processing and an admin panel for management.

**⚠️ IMPORTANT NOTICE**: This is a **demo/prototype only** and does not include real backend functionality, actual payment processing, or secure file storage.

## 🌟 Features Demonstrated

### Student Portal
- **Browse Question Papers**: View available papers by subject, year, and university
- **Search & Filter**: Find specific papers quickly
- **Shopping Cart**: Add multiple papers before checkout
- **Payment Checkout UI**: Razorpay-style payment interface mockup
- **Download Interface**: Post-payment download page design
- **Order History**: View past purchases

### Admin Panel
- **Secure Login**: Admin authentication interface
- **Dashboard**: Analytics and overview of sales, papers, and orders
- **Paper Management**: Upload, edit, delete question papers
- **Price Management**: Set and update pricing
- **Order Management**: View and manage all orders
- **User Management**: View registered students

## 📁 Project Structure

```
├── index.html                 # Student landing page
├── browse.html                # Browse question papers
├── cart.html                  # Shopping cart
├── checkout.html              # Payment checkout (Razorpay mockup)
├── download.html              # Post-payment download page
├── orders.html                # Student order history
├── admin-login.html           # Admin login page
├── admin-dashboard.html       # Admin dashboard
├── admin-papers.html          # Admin paper management
├── admin-orders.html          # Admin order management
├── css/
│   └── style.css             # Main stylesheet
├── js/
│   ├── main.js               # Main JavaScript
│   ├── student.js            # Student portal logic
│   └── admin.js              # Admin panel logic
└── README.md                 # This file
```

## 🚀 Getting Started

1. Open `index.html` in your browser for the student portal
2. Navigate to `admin-login.html` for the admin panel
3. **Demo Credentials**:
   - Admin Username: `admin`
   - Admin Password: `admin123`

## 💡 Demo Data

The prototype uses simulated data including:
- Sample question papers (various subjects and years)
- Mock payment transactions
- Dummy user accounts
- Simulated order history

## 🔧 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox/Grid
- **JavaScript**: Client-side interactivity
- **Font Awesome**: Icons via CDN
- **Google Fonts**: Typography (Inter)

## ⚠️ Limitations (Frontend Prototype)

This is a **visual demonstration only** and does NOT include:

1. ❌ **Real Payment Processing**: No actual Razorpay integration
2. ❌ **Backend Server**: No server-side logic or API
3. ❌ **Database**: No persistent data storage
4. ❌ **File Upload/Storage**: No real file handling
5. ❌ **Authentication**: No secure login system
6. ❌ **File Downloads**: No actual PDF/file serving
7. ❌ **API Integration**: No webhook handling

## 🎯 What This Prototype Shows

✅ **User Interface Design**: Complete UI/UX for both student and admin
✅ **User Flow**: Navigation through browse → cart → checkout → download
✅ **Admin Workflow**: Dashboard → manage papers → view orders
✅ **Responsive Design**: Mobile-friendly layouts
✅ **Interactive Elements**: Simulated interactions and state changes

## 🔜 To Make This Production-Ready

You would need to add:

1. **Backend Server** (Node.js, Python Django/Flask, PHP Laravel)
2. **Database** (PostgreSQL, MySQL, MongoDB)
3. **Authentication System** (JWT, OAuth, Sessions)
4. **Payment Gateway Integration** (Razorpay API with server-side order creation)
5. **File Storage Service** (AWS S3, Cloudinary, local storage)
6. **Secure Download URLs** (Pre-signed URLs with expiration)
7. **Webhook Handlers** (Payment verification endpoints)
8. **Email Service** (Order confirmations, receipts)

## 📱 Features by Page

### Student Portal

#### 1. Landing Page (`index.html`)
- Hero section with call-to-action
- Featured question papers
- Subject categories
- Testimonials

#### 2. Browse Page (`browse.html`)
- Filter by subject, year, university
- Search functionality
- Paper cards with pricing
- Add to cart buttons

#### 3. Cart Page (`cart.html`)
- View selected papers
- Update quantities
- Apply discount codes (UI only)
- Proceed to checkout

#### 4. Checkout Page (`checkout.html`)
- Razorpay-style payment interface
- Order summary
- Payment method selection
- Mock payment processing

#### 5. Download Page (`download.html`)
- Success message
- Download buttons for purchased papers
- Order details
- Receipt download option

#### 6. Orders Page (`orders.html`)
- Order history table
- Order status
- Re-download option

### Admin Panel

#### 7. Admin Login (`admin-login.html`)
- Login form
- Password field
- Remember me option

#### 8. Admin Dashboard (`admin-dashboard.html`)
- Sales analytics
- Quick stats (revenue, orders, papers)
- Recent orders list
- Revenue chart

#### 9. Admin Papers (`admin-papers.html`)
- Papers list table
- Add new paper form
- Edit/Delete functionality
- Upload interface (UI only)

#### 10. Admin Orders (`admin-orders.html`)
- All orders table
- Order details
- Status management
- Search and filter

## 🎨 Design Features

- **Modern UI**: Clean, professional design
- **Color Scheme**: Blue primary (#3b82f6), complementary colors
- **Typography**: Inter font family
- **Icons**: Font Awesome icons
- **Responsive**: Works on mobile, tablet, and desktop
- **Animations**: Smooth transitions and hover effects

## 📞 Support

This is a demonstration project. For production implementation, you would need full-stack development services.

## 📄 License

This is a prototype/demo project for educational and demonstration purposes.

---

**Created**: 2026-03-11
**Version**: 1.0.0 (Frontend Prototype)
