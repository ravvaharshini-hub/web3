import { redirect } from 'next/navigation';

export default function DashboardPage() {
    // Redirect to appropriate portal based on user role
    // For now, redirect to landing page
    redirect('/');
}
