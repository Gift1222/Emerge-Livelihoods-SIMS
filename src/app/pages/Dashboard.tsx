import { useAuth } from '../context/AuthContext';
import AdminDashboard from './dashboards/AdminDashboard';
import EmployeeDashboard from './dashboards/EmployeeDashboard';

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="p-6">
      {user.role === 'Admin' && <AdminDashboard />}
      {user.role === 'Employee' && <EmployeeDashboard />}
    </div>
  );
}
