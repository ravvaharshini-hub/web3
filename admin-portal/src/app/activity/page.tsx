'use client';

import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './activity.module.css';

export default function ActivityPage() {
    const activityLogs = [
        { time: '2024-12-10 10:45:23', module: 'candidate', user: 'John Smith', initials: 'JS', action: 'Completed <strong>document upload</strong>', status: 'success' },
        { time: '2024-12-10 10:42:15', module: 'hr', user: 'Sarah Johnson', initials: 'SJ', action: 'Approved onboarding for <strong>Emily Chen</strong>', status: 'success' },
        { time: '2024-12-10 10:38:07', module: 'it', user: 'Mike Wilson', initials: 'MW', action: 'Allocated laptop to <strong>Michael Brown</strong>', status: 'success' },
        { time: '2024-12-10 10:35:42', module: 'candidate', user: 'Lisa Anderson', initials: 'LA', action: 'Signed <strong>offer letter</strong>', status: 'success' },
        { time: '2024-12-10 10:30:18', module: 'hr', user: 'Sarah Johnson', initials: 'SJ', action: 'Initiated background check for <strong>David Lee</strong>', status: 'pending' },
        { time: '2024-12-10 10:25:09', module: 'it', user: 'Mike Wilson', initials: 'MW', action: 'Created email account for <strong>James Miller</strong>', status: 'success' },
        { time: '2024-12-10 10:20:33', module: 'system', user: 'System', initials: 'SY', action: 'Automated backup completed', status: 'success' },
        { time: '2024-12-10 10:15:21', module: 'candidate', user: 'Emily Chen', initials: 'EC', action: 'Uploaded <strong>ID verification</strong> documents', status: 'success' },
        { time: '2024-12-10 10:10:44', module: 'hr', user: 'Tom Harris', initials: 'TH', action: 'Scheduled orientation for <strong>Dec 15 batch</strong>', status: 'success' },
        { time: '2024-12-10 10:05:12', module: 'it', user: 'Mike Wilson', initials: 'MW', action: 'VPN access granted to <strong>Sarah Kim</strong>', status: 'success' },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Activity Logs" breadcrumb="Admin Portal / Activity Logs" />

            <main className={styles.main}>
                <div className={styles.content}>
                    <div className={styles.pageHeader}>
                        <h1 className={styles.pageTitle}>Activity Logs</h1>
                        <button className="btn btn-secondary">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Export Logs
                        </button>
                    </div>

                    {/* Filters */}
                    <div className={styles.filters}>
                        <div className={styles.filterGroup}>
                            <span className={styles.filterLabel}>Module:</span>
                            <select className={styles.filterSelect}>
                                <option value="">All Modules</option>
                                <option value="candidate">Candidate</option>
                                <option value="hr">HR</option>
                                <option value="it">IT</option>
                                <option value="system">System</option>
                            </select>
                        </div>
                        <div className={styles.filterGroup}>
                            <span className={styles.filterLabel}>Status:</span>
                            <select className={styles.filterSelect}>
                                <option value="">All Status</option>
                                <option value="success">Success</option>
                                <option value="pending">Pending</option>
                                <option value="error">Error</option>
                            </select>
                        </div>
                        <div className={styles.filterGroup}>
                            <span className={styles.filterLabel}>Date:</span>
                            <select className={styles.filterSelect}>
                                <option value="today">Today</option>
                                <option value="week">This Week</option>
                                <option value="month">This Month</option>
                                <option value="custom">Custom Range</option>
                            </select>
                        </div>
                        <input
                            type="text"
                            placeholder="Search logs..."
                            className={styles.searchInput}
                        />
                    </div>

                    {/* Activity List */}
                    <div className={styles.activityList}>
                        {activityLogs.map((log, index) => (
                            <div key={index} className={styles.activityItem}>
                                <div className={styles.activityTime}>{log.time}</div>
                                <div className={styles.activityModule}>
                                    <span className={`${styles.moduleBadge} ${styles[log.module]}`}>
                                        {log.module}
                                    </span>
                                </div>
                                <div className={styles.activityUser}>
                                    <div className={styles.userAvatar}>{log.initials}</div>
                                    <span className={styles.userName}>{log.user}</span>
                                </div>
                                <div
                                    className={styles.activityAction}
                                    dangerouslySetInnerHTML={{ __html: log.action }}
                                />
                                <div className={styles.activityStatus}>
                                    <span className={`badge badge-${log.status}`}>
                                        {log.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className={styles.pagination}>
                        <div className={styles.paginationInfo}>
                            Showing 1-10 of 248 entries
                        </div>
                        <div className={styles.paginationBtns}>
                            <button className={styles.pageBtn}>Previous</button>
                            <button className={`${styles.pageBtn} ${styles.active}`}>1</button>
                            <button className={styles.pageBtn}>2</button>
                            <button className={styles.pageBtn}>3</button>
                            <button className={styles.pageBtn}>...</button>
                            <button className={styles.pageBtn}>25</button>
                            <button className={styles.pageBtn}>Next</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
