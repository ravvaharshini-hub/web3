'use client';

import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './page.module.css';

export default function Dashboard() {
    // Mock Data Syncing with HR/Candidate Modules
    const pendingRequests = [
        { id: '1', name: 'Sneha Reddy', role: 'QA Engineer', device: 'Laptop', hrName: 'Harika (HR)', status: 'Pending' },
        { id: '2', name: 'Rohit Kumar', role: 'Backend Developer', device: 'Laptop', hrName: 'Priya (HR)', status: 'Pending' },
        { id: '3', name: 'Anita Singh', role: 'UI Designer', device: 'MacBook Pro', hrName: 'Harika (HR)', status: 'Pending' },
    ];

    const inProgressTasks = [
        { id: '4', name: 'Rohit', device: 'Laptop', progress: 60 },
        { id: '5', name: 'Vikram Patel', device: 'MacBook Pro', progress: 75 },
    ];

    const completedTasks = [
        { id: '6', name: 'Rahul', device: 'Laptop', completedOn: '12-Aug' },
        { id: '7', name: 'Meena Iyer', device: 'Dell Laptop', completedOn: '07-Dec' },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="IT Dashboard" breadcrumb="IT Portal / Dashboard" />

            <main className={styles.main}>
                <div className={styles.content}>

                    {/* Stats Summary (CRM Style) */}
                    <div className={styles.statsGrid}>
                        <div className="stat-card">
                            <div className="stat-content">
                                <h3>{pendingRequests.length}</h3>
                                <span className="stat-label">Pending Requests</span>
                            </div>
                            <div className="stat-icon warning">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-content">
                                <h3>{inProgressTasks.length}</h3>
                                <span className="stat-label">In Progress</span>
                            </div>
                            <div className="stat-icon info">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v4" /><path d="m16.2 7.8 2.9-2.9" /><path d="M18 12h4" /><path d="m16.2 16.2 2.9 2.9" /><circle cx="12" cy="12" r="4" /></svg>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-content">
                                <h3>{completedTasks.length}</h3>
                                <span className="stat-label">Completed</span>
                            </div>
                            <div className="stat-icon success">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                            </div>
                        </div>
                    </div>

                    {/* Section A: Pending Requests */}
                    <div className={styles.sectionCard}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                Pending Requests
                                <span className={styles.badge}>{pendingRequests.length}</span>
                            </h2>
                        </div>
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Candidate</th>
                                        <th>Role</th>
                                        <th>Required Device</th>
                                        <th>Requested By HR</th>
                                        <th>Status</th>
                                        <th>View</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pendingRequests.map((req) => (
                                        <tr key={req.id}>
                                            <td className={styles.fwMedium}>{req.name}</td>
                                            <td>{req.role}</td>
                                            <td>{req.device}</td>
                                            <td>{req.hrName}</td>
                                            <td><span className="badge badge-warning">{req.status}</span></td>
                                            <td>
                                                <Link href={`/tasks/${req.id}`} className="btn btn-primary btn-sm">View</Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Section B: In Progress */}
                    <div className={styles.sectionCard}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                In Progress
                                <span className={`${styles.badge} ${styles.badgeInfo}`}>{inProgressTasks.length}</span>
                            </h2>
                        </div>
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Candidate</th>
                                        <th>Device</th>
                                        <th>Progress</th>
                                        <th>View</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {inProgressTasks.map((task) => (
                                        <tr key={task.id}>
                                            <td className={styles.fwMedium}>{task.name}</td>
                                            <td>{task.device}</td>
                                            <td>
                                                <div className={styles.progressRow}>
                                                    <div className="progress-bar" style={{ width: '120px' }}>
                                                        <div className="progress-fill" style={{ width: `${task.progress}%` }}></div>
                                                    </div>
                                                    <span className={styles.progressText}>{task.progress}%</span>
                                                </div>
                                            </td>
                                            <td>
                                                <Link href={`/tasks/${task.id}`} className="btn btn-ghost btn-sm">View</Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Section C: Completed */}
                    <div className={styles.sectionCard}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                Completed
                                <span className={`${styles.badge} ${styles.badgeSuccess}`}>{completedTasks.length}</span>
                            </h2>
                        </div>
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Candidate</th>
                                        <th>Device</th>
                                        <th>Completed On</th>
                                        <th>View</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {completedTasks.map((task) => (
                                        <tr key={task.id}>
                                            <td className={styles.fwMedium}>{task.name}</td>
                                            <td>{task.device}</td>
                                            <td>{task.completedOn}</td>
                                            <td>
                                                <Link href={`/tasks/${task.id}`} className="btn btn-ghost btn-sm">View</Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
