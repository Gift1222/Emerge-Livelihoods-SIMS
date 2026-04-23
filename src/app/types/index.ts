export type UserRole = 'Admin' | 'Employee';

export interface User {
  userId: string;
  fullName: string;
  email: string;
  role: UserRole;
  departmentId: string;
  department: string;
  isActive: boolean;
}

export interface Item {
  itemId: string;
  name: string;
  categoryId: string;
  category: string;
  sku: string;
  qtyOnHand: number;
  minQty: number;
  maxQty: number;
  locationId: string;
  location: string;
  unitCost?: number;
}

export interface Assignment {
  assignmentId: string;
  itemId: string;
  itemName: string;
  userId: string;
  userName: string;
  assignedDate: string;
  returnDate?: string;
  conditionAtIssue: string;
  status: 'Active' | 'Returned' | 'Overdue';
}

export interface ApprovalRequest {
  requestId: string;
  requestType: 'Assignment' | 'Procurement' | 'Disposal';
  requestedBy: string;
  itemName: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
  priority: 'Low' | 'Medium' | 'High';
  approvalReason?: string;
  approvedBy?: string;
  approvedDate?: string;
}

export interface Notification {
  notificationId: string;
  userId: string;
  message: string;
  type: 'approval' | 'rejection' | 'assignment' | 'general';
  isRead: boolean;
  createdAt: string;
  relatedRequestId?: string;
}

export interface ConditionCheck {
  checkId: string;
  itemName: string;
  inspector: string;
  checkDate: string;
  conditionRating: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Damaged';
  notes: string;
}

export interface DashboardStats {
  totalItems: number;
  totalAssignments: number;
  pendingApprovals: number;
  lowStockItems: number;
  overdueReturns: number;
  recentActivity: Array<{
    id: string;
    action: string;
    user: string;
    timestamp: string;
  }>;
}
