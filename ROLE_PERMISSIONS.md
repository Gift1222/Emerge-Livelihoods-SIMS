# SIMS Role-Based Access Control

This document outlines the role-based permissions implemented in the Stores & Inventory Management System.

## User Roles

### 1. **Admin**
- **Full System Access**
- Can access all modules
- User management capabilities
- System configuration

**Access:**
- ✅ Dashboard
- ✅ Inventory Management
- ✅ Asset Assignments
- ✅ Approval Workflows
- ✅ Condition Monitoring
- ✅ Reports & Analytics
- ✅ User Management

---

### 2. **Stores Officer**
- **Inventory & Asset Management**
- Create and manage inventory items
- Issue and track assignments
- Generate reports

**Access:**
- ✅ Dashboard
- ✅ Inventory Management
- ✅ Asset Assignments
- ❌ Approval Workflows
- ✅ Condition Monitoring
- ✅ Reports & Analytics
- ❌ User Management

---

### 3. **Approving Officer**
- **Approval Authority**
- Review and approve/reject requests
- View assignments and reports
- No inventory modification rights

**Access:**
- ✅ Dashboard
- ❌ Inventory Management
- ✅ Asset Assignments (View Only)
- ✅ Approval Workflows
- ❌ Condition Monitoring
- ✅ Reports & Analytics
- ❌ User Management

---

### 4. **Inspector**
- **Condition Monitoring**
- Conduct asset inspections
- Record condition checks
- View inventory status

**Access:**
- ✅ Dashboard
- ✅ Inventory Management (View Only)
- ❌ Asset Assignments
- ❌ Approval Workflows
- ✅ Condition Monitoring
- ❌ Reports & Analytics
- ❌ User Management

---

### 5. **Employee**
- **Limited Access**
- View own assignments
- Dashboard access
- No administrative capabilities

**Access:**
- ✅ Dashboard
- ❌ Inventory Management
- ✅ Asset Assignments (Own Records Only)
- ❌ Approval Workflows
- ❌ Condition Monitoring
- ❌ Reports & Analytics
- ❌ User Management

---

## Demo Login Credentials

### Admin Account
- **Email:** admin@emergelivelihoods.org
- **Password:** admin123
- **Role:** Admin
- **Department:** IT

### Stores Officer Account
- **Email:** john.kamau@emergelivelihoods.org
- **Password:** stores123
- **Role:** Stores Officer
- **Department:** Logistics

### Approving Officer Account
- **Email:** mary.wanjiru@emergelivelihoods.org
- **Password:** approver123
- **Role:** Approving Officer
- **Department:** Administration

### Employee Account
- **Email:** peter.omondi@emergelivelihoods.org
- **Password:** employee123
- **Role:** Employee
- **Department:** Field Operations

### Inspector Account
- **Email:** grace.achieng@emergelivelihoods.org
- **Password:** inspector123
- **Role:** Inspector
- **Department:** Logistics

---

## Implementation Notes

### Frontend Authentication
- **Technology:** React Context API
- **Storage:** LocalStorage (for demo purposes)
- **Token:** Session-based (mocked)

### Navigation Protection
- Routes are protected using `ProtectedRoute` component
- Navigation menu dynamically filters based on user role
- Unauthorized access redirects to 403 Access Denied page

### Backend Integration (Future)
When integrating with the ASP.NET Core backend:
1. Replace mock authentication with JWT tokens
2. Implement secure HTTP-only cookies for refresh tokens
3. Add role claims to JWT payload
4. Server-side validation of permissions on all endpoints
5. Use ASP.NET Core Identity for user management
6. Implement `[Authorize(Roles = "...")]` attributes on controllers

---

## Security Considerations

⚠️ **IMPORTANT:** This is a frontend mockup with simulated authentication.

For production deployment with ASP.NET Core backend:
- Enable HTTPS/TLS 1.2+
- Implement JWT with RS256 signing
- Use secure HTTP-only cookies
- Add CSRF protection
- Implement account lockout (5 failed attempts)
- Add password complexity requirements
- Enable audit logging
- Use ASP.NET Core Identity password hashing (PBKDF2)

---

## Testing Role Permissions

1. **Login as Admin** - Verify all menu items visible
2. **Login as Stores Officer** - Verify no Users or Approvals menu
3. **Login as Approving Officer** - Verify access to Approvals only
4. **Login as Inspector** - Verify access to Condition Monitoring
5. **Login as Employee** - Verify limited dashboard and assignments access

Try accessing protected routes directly via URL to test access denial.
