# SIMS Testing Guide

## ✅ Quick Verification Checklist

### 1. Login & Authentication
- [ ] Navigate to `/login` - Should show login page
- [ ] Try invalid credentials - Should show error message
- [ ] Login as Admin (`admin@emergelivelihoods.org` / `admin123`) - Should redirect to dashboard
- [ ] Click Logout - Should return to login page

### 2. Role-Based Access Control

#### Test as Admin
- [ ] Login as Admin
- [ ] Verify all 7 menu items visible (Dashboard, Inventory, Assignments, Approvals, Condition Checks, Reports, Users)
- [ ] Navigate to each page - All should be accessible
- [ ] Try `/users` - Should work (Admin only)

#### Test as Stores Officer
- [ ] Login as Stores Officer (`john.kamau@emergelivelihoods.org` / `stores123`)
- [ ] Verify menu shows: Dashboard, Inventory, Assignments, Condition Checks, Reports (NO Approvals, NO Users)
- [ ] Try accessing `/approvals` directly - Should show Access Denied
- [ ] Try accessing `/users` directly - Should show Access Denied

#### Test as Approving Officer
- [ ] Login as Approving Officer (`mary.wanjiru@emergelivelihoods.org` / `approver123`)
- [ ] Verify menu shows: Dashboard, Assignments, Approvals, Reports (NO Inventory, NO Users)
- [ ] Try accessing `/inventory` directly - Should show Access Denied
- [ ] Navigate to `/approvals` - Should show pending approval requests

#### Test as Inspector
- [ ] Login as Inspector (`grace.achieng@emergelivelihoods.org` / `inspector123`)
- [ ] Verify menu shows: Dashboard, Inventory, Condition Checks
- [ ] Navigate to `/condition` - Should show condition checks
- [ ] Try accessing `/approvals` - Should show Access Denied

#### Test as Employee
- [ ] Login as Employee (`peter.omondi@emergelivelihoods.org` / `employee123`)
- [ ] Verify menu shows: Dashboard, Assignments only
- [ ] Try accessing `/inventory` - Should show Access Denied
- [ ] Navigate to `/assignments` - Should show assignments

### 3. Page Functionality

#### Dashboard (`/`)
- [ ] KPI cards display correct numbers
- [ ] Charts render properly (Monthly Assignments, Inventory Distribution)
- [ ] Low Stock Alerts show items below minimum quantity
- [ ] Recent Activity feed displays recent actions

#### Inventory Management (`/inventory`)
- [ ] Item list displays with stock levels
- [ ] Search box filters items by name/SKU
- [ ] Category dropdown filters items
- [ ] Low stock items show red indicators
- [ ] Progress bars show stock percentage

#### Asset Assignments (`/assignments`)
- [ ] Assignment list shows Active/Returned/Overdue statuses
- [ ] Search filters by item or employee name
- [ ] Status filter dropdown works
- [ ] Stats cards show correct counts

#### Approval Workflows (`/approvals`)
- [ ] Pending/Approved/Rejected requests display
- [ ] Priority badges show (High/Medium/Low)
- [ ] Request type indicators visible
- [ ] Approve/Reject buttons shown for pending requests

#### Condition Monitoring (`/condition`)
- [ ] Condition checks list displays
- [ ] Condition ratings show with colors (Excellent=Green, Damaged=Red)
- [ ] Search filters by item or inspector
- [ ] Stats show count by condition rating
- [ ] Scheduled checks section displays due items

#### Reports & Analytics (`/reports`)
- [ ] Report templates display (4 types)
- [ ] Charts render (Assignment Trends, Inventory Distribution)
- [ ] Recent reports list shows
- [ ] Export buttons visible (PDF/Excel)

#### User Management (`/users`)
- [ ] User list displays with roles
- [ ] Search filters by name/email
- [ ] Role filter dropdown works
- [ ] Role badges color-coded
- [ ] Active/Inactive status displays
- [ ] Role permissions overview section visible

### 4. Navigation & UI

#### Sidebar Navigation
- [ ] Sidebar displays on desktop
- [ ] Menu items highlight when active
- [ ] User profile shows in sidebar footer
- [ ] Logout button works
- [ ] Mobile: Hamburger menu toggles sidebar
- [ ] Mobile: Sidebar closes when clicking outside

#### Responsive Design
- [ ] Test on mobile viewport (< 640px)
- [ ] Test on tablet viewport (768px - 1024px)
- [ ] Test on desktop viewport (> 1024px)
- [ ] All tables scroll horizontally on mobile
- [ ] Charts resize properly

### 5. Data Integrity

#### Mock Data Verification
- [ ] Dashboard shows 156 total items
- [ ] 78 total assignments
- [ ] 12 pending approvals
- [ ] 8 low stock items
- [ ] 3 overdue returns
- [ ] Inventory shows HP Printer with low stock (3/5)

### 6. Session Persistence
- [ ] Login and refresh page - Should stay logged in
- [ ] Close tab and reopen - Should stay logged in (localStorage)
- [ ] Logout and try accessing `/` - Should redirect to `/login`

---

## 🐛 Known Limitations (Expected)

1. **No Backend** - All data is mocked, buttons don't perform actual operations
2. **No Real Authentication** - Uses localStorage, not secure
3. **No Data Persistence** - Changes don't save (add/edit buttons are UI only)
4. **No File Upload** - Image uploads not functional
5. **No Notifications** - Bell icon is display only
6. **No Email** - Email features require backend
7. **No Export** - PDF/Excel export buttons are UI only
8. **No Search on Backend** - Search is client-side only

---

## ✅ Expected Behavior

### Access Denied Page
When accessing a protected route without permission:
```
🚫 Access Denied
You don't have permission to access this page.
Your role: [User's Role]
[Go Back Button]
```

### Login Error
When entering wrong credentials:
```
⚠️ Invalid email or password
```

### Session Management
- Login persists across page refreshes
- Logout clears session and redirects to login
- Accessing protected routes when logged out redirects to login

---

## 📊 Test Data Summary

### Users (5)
- Admin (ID: 0)
- John Kamau - Stores Officer (ID: 1)
- Mary Wanjiru - Approving Officer (ID: 2)
- Peter Omondi - Employee (ID: 3)
- Grace Achieng - Inspector (ID: 4)

### Inventory Items (5)
- Dell Latitude 5420 Laptop (12 in stock)
- HP LaserJet Pro Printer (**3 in stock - LOW**)
- Office Chair Ergonomic (45 in stock)
- Toyota Hilux Vehicle (8 in stock)
- Motorola Two-Way Radio (24 in stock)

### Assignments (4)
- Peter has Dell Laptop (Active)
- Peter has Toyota Hilux (Active)
- Grace returned Dell Laptop
- Peter has Radio (Overdue)

### Approval Requests (4)
- Dell Laptop assignment (Pending - High Priority)
- HP Printer procurement (Pending - Medium Priority)
- Desktop disposal (Approved - Low Priority)
- Vehicle assignment (Rejected - Medium Priority)

### Condition Checks (3)
- Toyota Hilux - Good
- Dell Laptop - Excellent
- HP Printer - Fair

---

## 🎯 Success Criteria

The implementation is successful if:
1. ✅ All 5 user roles can login
2. ✅ Role-based menus show correct items
3. ✅ Protected routes enforce access control
4. ✅ All 7 pages render without errors
5. ✅ Charts and data visualizations display
6. ✅ Search and filter functions work
7. ✅ Logout returns to login page
8. ✅ Session persists on refresh
9. ✅ Mobile responsive layout works
10. ✅ No console errors

---

## 🔍 Debugging Tips

### If login doesn't work:
1. Check browser console for errors
2. Verify LocalStorage is enabled
3. Try clearing LocalStorage: `localStorage.clear()`

### If routes don't work:
1. Check browser console
2. Verify React Router is installed: `pnpm list react-router`
3. Check for TypeScript errors

### If charts don't render:
1. Verify Recharts is installed: `pnpm list recharts`
2. Check responsive container has parent with height
3. Open browser console for errors

### If access control doesn't work:
1. Check AuthContext is providing user
2. Verify ProtectedRoute is in routes.ts
3. Check role permissions in Layout.tsx

---

## 📝 Testing Checklist Summary

- [ ] Login page loads
- [ ] 5 different user logins work
- [ ] Role-based menus filter correctly
- [ ] Access denied for restricted routes
- [ ] All 7 pages accessible with correct role
- [ ] Dashboard charts render
- [ ] Search/filter functions work
- [ ] Logout works
- [ ] Session persists
- [ ] Mobile responsive
- [ ] No console errors

**Status: Ready for Testing** ✅
