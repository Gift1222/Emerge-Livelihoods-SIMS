# SIMS - Stores & Inventory Management System
## Emerge Livelihoods

> **Frontend Mockup Implementation** - React + TypeScript  
> Based on Niyu Tech Consultants Architecture Document (April 2026)
>
> **Full Emerge Livelihoods Branding** ✨  
> Teal (#4C808A) • Dark Blue (#3B4167) • Verdana Font

---

## 🎯 What's Been Built

This is a **complete frontend mockup** of the SIMS with:

✅ **Full Role-Based Authentication System**  
✅ **7 Functional Pages with Real UI**  
✅ **5 User Roles with Different Permissions**  
✅ **Interactive Charts & Data Visualizations**  
✅ **Responsive Mobile-Friendly Design**  
✅ **Protected Routes & Access Control**

---

## 🚀 Quick Start

### 1. **Login**
Navigate to the application (should auto-open at `/login`)

### 2. **Choose a Role to Test**

| Role | Email | Password | Access |
|------|-------|----------|--------|
| **Admin** | admin@emergelivelihoods.org | admin123 | Everything |
| **Stores Officer** | john.kamau@emergelivelihoods.org | stores123 | Inventory, Assignments, Reports |
| **Approving Officer** | mary.wanjiru@emergelivelihoods.org | approver123 | Approvals, Reports |
| **Inspector** | grace.achieng@emergelivelihoods.org | inspector123 | Condition Checks |
| **Employee** | peter.omondi@emergelivelihoods.org | employee123 | Dashboard, Assignments |

### 3. **Explore the System**
- Navigate using the sidebar menu
- Try different user roles to see access control in action
- Test search and filter features
- View charts and statistics

---

## 📱 Pages Implemented

### 1. **Login Page** (`/login`)
- Emerge Livelihoods branding
- Email/password authentication
- Demo credentials display
- Error handling
- Session management

### 2. **Dashboard** (`/`)
- **KPI Cards**: Total Items, Assignments, Approvals, Low Stock, Overdue Returns
- **Charts**: Monthly trends (Line chart), Inventory distribution (Pie chart)
- **Alerts**: Low stock items list
- **Activity Feed**: Recent system actions

### 3. **Inventory Management** (`/inventory`)
- Complete item listing with details
- Search by name or SKU
- Filter by category
- Stock level indicators (progress bars)
- Low stock warnings
- Location tracking

### 4. **Asset Assignments** (`/assignments`)
- Assignment records with status
- Employee and item details
- Date tracking (assigned/returned)
- Status filtering (Active/Returned/Overdue)
- Condition at issue tracking

### 5. **Approval Workflows** (`/approvals`)
- Pending approval requests
- Approve/Reject actions (UI)
- Priority indicators (High/Medium/Low)
- Request types (Assignment/Procurement/Disposal)
- Status tracking
- Approval history

### 6. **Condition Monitoring** (`/condition`)
- Condition check records
- Rating system (Excellent → Damaged)
- Inspector notes
- Scheduled checks due
- Maintenance tracking
- Color-coded condition badges

### 7. **Reports & Analytics** (`/reports`)
- 4 Report templates
- Data visualizations (Bar charts, Pie charts)
- Export options (PDF/Excel - UI)
- Recent reports history
- Date range selection

### 8. **User Management** (`/users`) - Admin Only
- User listing with roles
- Department display
- Active/Inactive status
- Role-based badges
- Search and filter
- Permission overview

---

## 🔐 Role Permissions

| Module | Admin | Stores Officer | Approving Officer | Inspector | Employee |
|--------|-------|----------------|-------------------|-----------|----------|
| Dashboard | ✅ | ✅ | ✅ | ✅ | ✅ |
| Inventory | ✅ | ✅ | ❌ | ✅ | ❌ |
| Assignments | ✅ | ✅ | ✅ | ❌ | ✅ |
| Approvals | ✅ | ❌ | ✅ | ❌ | ❌ |
| Condition | ✅ | ✅ | ❌ | ✅ | ❌ |
| Reports | ✅ | ✅ | ✅ | ❌ | ❌ |
| Users | ✅ | ❌ | ❌ | ❌ | ❌ |

---

## 🛠️ Technology Stack

### Frontend (Implemented)
- **React 18** - UI framework
- **TypeScript 5** - Type safety
- **Tailwind CSS 3** - Styling
- **React Router 7** - Navigation (Data mode)
- **Recharts 2** - Charts
- **Lucide React** - Icons
- **Vite 5** - Build tool

### Branding & Design
- **Colors**: Emerge Livelihoods Teal (#4C808A) & Dark Blue (#3B4167)
- **Font**: Verdana (system font)
- **Logo**: Official Emerge Livelihoods branding
- **Components**: Custom `BrandButton` with brand colors

### Backend (Specified but Not Built)
The architecture document specifies:
- **ASP.NET Core 8** - Web API
- **C# 12** - Backend language
- **MS SQL Server 2022** - Database
- **Entity Framework Core 8** - ORM
- **SignalR** - Real-time updates
- **Hangfire** - Background jobs
- **Redis** - Caching
- **Azure Blob Storage** - File storage

> **Note**: This is a **frontend-only mockup**. Backend integration requires ASP.NET Core development.

---

## 📋 Files & Documentation

- **`PROJECT_SUMMARY.md`** - Complete implementation details
- **`ROLE_PERMISSIONS.md`** - Role permission matrix and security notes
- **`TESTING_GUIDE.md`** - Step-by-step testing instructions
- **`BRANDING.md`** - Emerge Livelihoods brand guidelines & color palette
- **`src/imports/SIMS_Software_Architecture.pdf`** - Original architecture document

---

## ✅ What Works

1. ✅ **Authentication** - Login with different user roles
2. ✅ **Role-Based Access** - Menu items filter by role
3. ✅ **Protected Routes** - Access denied for unauthorized routes
4. ✅ **Session Management** - Persists on page refresh
5. ✅ **Navigation** - All pages accessible with correct permissions
6. ✅ **Search & Filter** - Client-side filtering works
7. ✅ **Data Visualization** - Charts render properly
8. ✅ **Responsive Design** - Works on desktop/tablet/mobile
9. ✅ **Mock Data** - Realistic test data for all modules
10. ✅ **Logout** - Clears session and redirects

---

## ❌ What Doesn't Work (Expected)

1. ❌ **No Backend API** - Data is mocked, not from server
2. ❌ **No Database** - Changes don't persist
3. ❌ **Add/Edit Buttons** - UI only, don't save
4. ❌ **File Upload** - No actual file handling
5. ❌ **Email Notifications** - Requires backend
6. ❌ **PDF/Excel Export** - Requires backend
7. ❌ **Real-time Updates** - Requires SignalR backend
8. ❌ **Approvals** - Don't actually approve/reject
9. ❌ **Stock Updates** - Can't modify inventory
10. ❌ **User Creation** - Can't add new users

> **This is expected** - These features require the ASP.NET Core backend.

---

## 🧪 Testing Instructions

### Basic Test Flow

1. **Login as Admin**
   ```
   Email: admin@emergelivelihoods.org
   Password: admin123
   ```
   - Verify all 7 menu items visible
   - Navigate to Users page
   - Logout

2. **Login as Stores Officer**
   ```
   Email: john.kamau@emergelivelihoods.org
   Password: stores123
   ```
   - Verify Users menu NOT visible
   - Navigate to Inventory
   - Try accessing `/users` URL directly → Should show Access Denied

3. **Login as Approving Officer**
   ```
   Email: mary.wanjiru@emergelivelihoods.org
   Password: approver123
   ```
   - Navigate to Approvals
   - See pending requests with Approve/Reject buttons

4. **Test Access Control**
   - Login as Employee
   - Try accessing `/inventory` directly
   - Should show "Access Denied" page

See **`TESTING_GUIDE.md`** for comprehensive testing checklist.

---

## 🔄 Next Steps (For Backend Integration)

1. **ASP.NET Core Setup**
   - Create Web API project
   - Set up Entity Framework Core
   - Configure SQL Server database

2. **API Development**
   - Implement RESTful endpoints
   - Add JWT authentication
   - Create CRUD operations

3. **Frontend Integration**
   - Replace mock data with API calls
   - Add React Query for data fetching
   - Implement error handling

4. **Real-time Features**
   - Add SignalR for notifications
   - Live dashboard updates

5. **File Handling**
   - Azure Blob Storage integration
   - Image upload for condition checks

See **`PROJECT_SUMMARY.md`** → "Next Steps for Production" for full roadmap.

---

## 📊 Mock Data Included

- **5 Inventory Items** (Dell Laptop, HP Printer, Office Chair, Toyota Hilux, Radio)
- **4 Assignments** (Including overdue items)
- **4 Approval Requests** (2 Pending, 1 Approved, 1 Rejected)
- **3 Condition Checks** (Different condition ratings)
- **5 User Accounts** (One for each role)
- **Dashboard Statistics** (156 total items, 78 assignments, etc.)

---

## 🎨 Key Features

### Visual Design
- Clean, modern interface
- Color-coded status indicators
- Progress bars for stock levels
- Responsive grid layouts
- Mobile-friendly navigation

### User Experience
- Intuitive navigation
- Real-time search filtering
- Clear permission boundaries
- Helpful access denied messages
- Demo credentials on login page

### Technical Implementation
- TypeScript for type safety
- React Context for state management
- Protected routes with role checking
- LocalStorage for session persistence
- Component-based architecture

---

## 🐛 Troubleshooting

### Can't Login?
- Clear browser LocalStorage: `localStorage.clear()`
- Check credentials match exactly (case-sensitive)
- Open browser console for errors

### Access Denied?
- Check you're using the right role for that page
- See permission matrix above
- Admin has access to everything

### Charts Not Showing?
- Resize browser window
- Check browser console for errors
- Verify Recharts is installed

### Page Not Loading?
- Check URL is correct
- Verify you're logged in
- Try refreshing page

---

## 📞 Support

**For Implementation Questions:**
- Check `PROJECT_SUMMARY.md` for technical details
- See `TESTING_GUIDE.md` for functionality verification
- Review `ROLE_PERMISSIONS.md` for access control

**For Architecture Questions:**
- Refer to `src/imports/SIMS_Software_Architecture.pdf`

---

## 📄 License & Credits

- **Client**: Emerge Livelihoods
- **Architecture**: Niyu Tech Consultants
- **Implementation**: Claude Code (Anthropic)
- **Date**: April 2026

---

## ✨ Summary

This is a **fully functional frontend mockup** that demonstrates:

1. ✅ **Complete UI** for all 7 system modules
2. ✅ **Role-based authentication** with 5 user types
3. ✅ **Access control** on routes and navigation
4. ✅ **Data visualization** with interactive charts
5. ✅ **Responsive design** for all screen sizes
6. ✅ **Professional interface** matching enterprise standards

**Ready for backend integration with ASP.NET Core** as specified in the architecture document.

---

**Start exploring by logging in with any demo credentials above! 🚀**
