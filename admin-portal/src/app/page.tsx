'use client';

import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './page.module.css';

export default function Dashboard() {
    const stats = [
        { label: 'Total Users', value: '156', icon: 'users', color: 'primary', change: '+12' },
        { label: 'Active Candidates', value: '42', icon: 'candidate', color: 'info', change: '+5' },
        { label: 'Pending IT Requests', value: '18', icon: 'it', color: 'warning', change: '-3' },
        { label: 'Completed Today', value: '24', icon: 'check', color: 'success', change: '+8' },
    ];

    const modules = [
        {
            id: 'candidate',
            name: 'Candidate Portal',
            description: 'Job applications and onboarding progress',
            status: 'online',
            activeUsers: 42,
            pendingTasks: 15,
        },
        {
            id: 'hr',
            name: 'HR Portal',
            description: 'Onboarding and document management',
            status: 'online',
            activeUsers: 8,
            pendingTasks: 23,
        },
        {
            id: 'it',
            name: 'IT Portal',
            description: 'Equipment and access provisioning',
            status: 'warning',
            activeUsers: 5,
            pendingTasks: 18,
        },
    ];

    const recentActivity = [
        { module: 'candidate', text: '<strong>John Smith</strong> completed document upload', time: '2 min ago', type: 'success' },
        { module: 'hr', text: '<strong>Sarah Johnson</strong> approved onboarding for Emily Chen', time: '8 min ago', type: 'hr' },
        { module: 'it', text: 'Laptop allocated to <strong>Michael Brown</strong>', time: '15 min ago', type: 'it' },
        { module: 'candidate', text: '<strong>Lisa Anderson</strong> signed offer letter', time: '32 min ago', type: 'success' },
        { module: 'hr', text: 'Background check initiated for <strong>David Lee</strong>', time: '45 min ago', type: 'hr' },
        { module: 'it', text: 'Email account created for <strong>James Miller</strong>', time: '1 hour ago', type: 'it' },
    ];

    const systemHealth = [
        { name: 'Auth Portal', status: 'healthy', uptime: '99.9%' },
        { name: 'Candidate Portal', status: 'healthy', uptime: '99.8%' },
        { name: 'HR Portal', status: 'healthy', uptime: '99.9%' },
        { name: 'IT Portal', status: 'warning', uptime: '98.5%' },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Admin Dashboard" breadcrumb="Admin Portal / Dashboard" />

            <main className={styles.main}>
                <div className={styles.content}>
                    {/* Stats Grid */}
                    <div className={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card">
                                <div className={`stat-icon ${stat.color}`}>
                                    {stat.icon === 'users' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                        </svg>
                                    )}
                                    {stat.icon === 'candidate' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                            <circle cx="12" cy="7" r="4" />
                                        </svg>
                                    )}
                                    {stat.icon === 'it' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                                            <line x1="8" y1="21" x2="16" y2="21" />
                                            <line x1="12" y1="17" x2="12" y2="21" />
                                        </svg>
                                    )}
                                    {stat.icon === 'check' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                            <polyline points="22 4 12 14.01 9 11.01" />
                                        </svg>
                                    )}
                                </div>
                                <div className="stat-content">
                                    <h3>{stat.value}</h3>
                                    <span className="stat-label">{stat.label}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Module Status Cards */}
                    <div className={styles.modulesSection}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Module Status</h2>
                            <button className="btn btn-ghost btn-sm">View All</button>
                        </div>
                        <div className={styles.modulesGrid}>
                            {modules.map((module) => (
                                <div key={module.id} className={`${styles.moduleCard} ${styles[module.id]}`}>
                                    <div className={styles.moduleHeader}>
                                        <div className={`${styles.moduleIcon} ${styles[module.id]}`}>
                                            {module.id === 'candidate' && (
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                    <circle cx="12" cy="7" r="4" />
                                                </svg>
                                            )}
                                            {module.id === 'hr' && (
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                                    <circle cx="9" cy="7" r="4" />
                                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                                </svg>
                                            )}
                                            {module.id === 'it' && (
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                                                    <line x1="8" y1="21" x2="16" y2="21" />
                                                    <line x1="12" y1="17" x2="12" y2="21" />
                                                </svg>
                                            )}
                                        </div>
                                        <div className={styles.moduleStatus}>
                                            <span className={`${styles.statusDot} ${styles[module.status]}`}></span>
                                            {module.status === 'online' ? 'Online' : 'Degraded'}
                                        </div>
                                    </div>
                                    <h3 className={styles.moduleName}>{module.name}</h3>
                                    <p className={styles.moduleDesc}>{module.description}</p>
                                    <div className={styles.moduleStats}>
                                        <div className={styles.moduleStat}>
                                            <span className={styles.moduleStatValue}>{module.activeUsers}</span>
                                            <span className={styles.moduleStatLabel}>Active Users</span>
                                        </div>
                                        <div className={styles.moduleStat}>
                                            <span className={styles.moduleStatValue}>{module.pendingTasks}</span>
                                            <span className={styles.moduleStatLabel}>Pending Tasks</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Dashboard Grid */}
                    <div className={styles.dashboardGrid}>
                        {/* Activity Feed */}
                        <div className={styles.activityCard}>
                            <div className={styles.activityHeader}>
                                <h2 className={styles.activityTitle}>Recent Activity</h2>
                                <Link href="/activity" className="btn btn-ghost btn-sm">View All</Link>
                            </div>
                            <div className={styles.activityList}>
                                {recentActivity.map((activity, index) => (
                                    <div key={index} className={styles.activityItem}>
                                        <div className={`${styles.activityIcon} ${styles[activity.type]}`}>
                                            {activity.type === 'success' && (
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <polyline points="20 6 9 17 4 12" />
                                                </svg>
                                            )}
                                            {activity.type === 'hr' && (
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                    <polyline points="14 2 14 8 20 8" />
                                                </svg>
                                            )}
                                            {activity.type === 'it' && (
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                                                    <line x1="8" y1="21" x2="16" y2="21" />
                                                    <line x1="12" y1="17" x2="12" y2="21" />
                                                </svg>
                                            )}
                                        </div>
                                        <div className={styles.activityContent}>
                                            <div
                                                className={styles.activityText}
                                                dangerouslySetInnerHTML={{ __html: activity.text }}
                                            />
                                            <div className={styles.activityMeta}>
                                                <span className={styles.activityModule}>{activity.module.toUpperCase()}</span>
                                                <span>{activity.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className={styles.quickActionsCard}>
                            <h2 className={styles.quickActionsTitle}>Quick Actions</h2>
                            <div className={styles.quickActionsList}>
                                <button className={styles.quickAction}>
                                    <div className={styles.quickActionIcon}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                            <circle cx="8.5" cy="7" r="4" />
                                            <line x1="20" y1="8" x2="20" y2="14" />
                                            <line x1="23" y1="11" x2="17" y2="11" />
                                        </svg>
                                    </div>
                                    Add New User
                                </button>
                                <button className={styles.quickAction}>
                                    <div className={styles.quickActionIcon}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <line x1="18" y1="20" x2="18" y2="10" />
                                            <line x1="12" y1="20" x2="12" y2="4" />
                                            <line x1="6" y1="20" x2="6" y2="14" />
                                        </svg>
                                    </div>
                                    Generate Report
                                </button>
                                <button className={styles.quickAction}>
                                    <div className={styles.quickActionIcon}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                                        </svg>
                                    </div>
                                    View Activity Logs
                                </button>
                                <button className={styles.quickAction}>
                                    <div className={styles.quickActionIcon}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="3" />
                                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                                        </svg>
                                    </div>
                                    System Settings
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* System Health */}
                    <div className={styles.systemHealthCard}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>System Health</h2>
                            <span className="text-sm text-muted">Last checked: 2 min ago</span>
                        </div>
                        <div className={styles.healthGrid}>
                            {systemHealth.map((service, index) => (
                                <div key={index} className={styles.healthItem}>
                                    <div className={`${styles.healthIndicator} ${styles[service.status]}`}></div>
                                    <div className={styles.healthInfo}>
                                        <h4>{service.name}</h4>
                                        <span>Uptime: {service.uptime}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
