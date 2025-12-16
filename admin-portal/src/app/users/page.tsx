'use client';

import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './users.module.css';

export default function UsersPage() {
    const userStats = [
        { label: 'System Admins', value: '4', icon: 'admin', color: 'admin' },
        { label: 'HR Personnel', value: '12', icon: 'hr', color: 'hr' },
        { label: 'IT Team', value: '8', icon: 'it', color: 'it' },
        { label: 'Candidates', value: '132', icon: 'candidate', color: 'candidate' },
    ];

    const users = [
        { name: 'Super Admin', email: 'admin@lokachakra.com', initials: 'SA', role: 'admin', status: 'active', lastLogin: '2 min ago' },
        { name: 'Sarah Johnson', email: 'sarah.j@lokachakra.com', initials: 'SJ', role: 'hr', status: 'active', lastLogin: '15 min ago' },
        { name: 'Tom Harris', email: 'tom.h@lokachakra.com', initials: 'TH', role: 'hr', status: 'active', lastLogin: '1 hour ago' },
        { name: 'Mike Wilson', email: 'mike.w@lokachakra.com', initials: 'MW', role: 'it', status: 'active', lastLogin: '30 min ago' },
        { name: 'John Smith', email: 'john.s@example.com', initials: 'JS', role: 'candidate', status: 'active', lastLogin: '5 min ago' },
        { name: 'Emily Chen', email: 'emily.c@example.com', initials: 'EC', role: 'candidate', status: 'active', lastLogin: '20 min ago' },
        { name: 'Michael Brown', email: 'michael.b@example.com', initials: 'MB', role: 'candidate', status: 'inactive', lastLogin: '2 days ago' },
        { name: 'Lisa Anderson', email: 'lisa.a@example.com', initials: 'LA', role: 'candidate', status: 'active', lastLogin: '1 hour ago' },
        { name: 'David Lee', email: 'david.l@example.com', initials: 'DL', role: 'candidate', status: 'active', lastLogin: '45 min ago' },
        { name: 'James Miller', email: 'james.m@example.com', initials: 'JM', role: 'candidate', status: 'active', lastLogin: '3 hours ago' },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="User Management" breadcrumb="Admin Portal / Users" />

            <main className={styles.main}>
                <div className={styles.content}>
                    <div className={styles.pageHeader}>
                        <h1 className={styles.pageTitle}>User Management</h1>
                        <div className={styles.headerActions}>
                            <button className="btn btn-secondary">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="7 10 12 15 17 10" />
                                    <line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                                Export
                            </button>
                            <button className="btn btn-primary">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="12" y1="5" x2="12" y2="19" />
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                                Add User
                            </button>
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className={styles.statsRow}>
                        {userStats.map((stat, index) => (
                            <div key={index} className={styles.statCard}>
                                <div className={`${styles.statIcon} ${styles[stat.color]}`}>
                                    {stat.icon === 'admin' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                                        </svg>
                                    )}
                                    {stat.icon === 'hr' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                        </svg>
                                    )}
                                    {stat.icon === 'it' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                                            <line x1="8" y1="21" x2="16" y2="21" />
                                            <line x1="12" y1="17" x2="12" y2="21" />
                                        </svg>
                                    )}
                                    {stat.icon === 'candidate' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                            <circle cx="12" cy="7" r="4" />
                                        </svg>
                                    )}
                                </div>
                                <div>
                                    <div className={styles.statValue}>{stat.value}</div>
                                    <div className={styles.statLabel}>{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Filters */}
                    <div className={styles.filters}>
                        <div className={styles.filterTabs}>
                            <button className={`${styles.filterTab} ${styles.active}`}>All Users</button>
                            <button className={styles.filterTab}>Admins</button>
                            <button className={styles.filterTab}>HR</button>
                            <button className={styles.filterTab}>IT Team</button>
                            <button className={styles.filterTab}>Candidates</button>
                        </div>
                        <input
                            type="text"
                            placeholder="Search users..."
                            className={styles.searchInput}
                        />
                    </div>

                    {/* Users Table */}
                    <div className={styles.tableContainer}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Last Login</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user, index) => (
                                    <tr key={index}>
                                        <td>
                                            <div className={styles.userCell}>
                                                <div className={styles.userAvatar}>{user.initials}</div>
                                                <div className={styles.userInfo}>
                                                    <span className={styles.userName}>{user.name}</span>
                                                    <span className={styles.userEmail}>{user.email}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`${styles.roleBadge} ${styles[user.role]}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>
                                            <div className={styles.statusCell}>
                                                <span className={`${styles.statusDot} ${styles[user.status]}`}></span>
                                                {user.status === 'active' ? 'Active' : 'Inactive'}
                                            </div>
                                        </td>
                                        <td>{user.lastLogin}</td>
                                        <td>
                                            <div className={styles.actions}>
                                                <button className={styles.actionBtn} title="View">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                        <circle cx="12" cy="12" r="3" />
                                                    </svg>
                                                </button>
                                                <button className={styles.actionBtn} title="Edit">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                                    </svg>
                                                </button>
                                                <button className={`${styles.actionBtn} ${styles.danger}`} title="Delete">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <polyline points="3 6 5 6 21 6" />
                                                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className={styles.pagination}>
                            <div className={styles.paginationInfo}>
                                Showing 1-10 of 156 users
                            </div>
                            <div className={styles.paginationBtns}>
                                <button className={styles.pageBtn}>Previous</button>
                                <button className={`${styles.pageBtn} ${styles.active}`}>1</button>
                                <button className={styles.pageBtn}>2</button>
                                <button className={styles.pageBtn}>3</button>
                                <button className={styles.pageBtn}>...</button>
                                <button className={styles.pageBtn}>16</button>
                                <button className={styles.pageBtn}>Next</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
