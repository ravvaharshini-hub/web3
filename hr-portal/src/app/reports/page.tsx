'use client';

import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './reports.module.css';

export default function ReportsPage() {
    const metrics = [
        { label: 'Total Onboardings', value: '156', change: '+12%', trend: 'up' },
        { label: 'Avg. Completion Time', value: '8.5 days', change: '-2 days', trend: 'up' },
        { label: 'Document Approval Rate', value: '94%', change: '+3%', trend: 'up' },
        { label: 'Task Completion Rate', value: '87%', change: '+5%', trend: 'up' },
    ];

    const stageBreakdown = [
        { stage: 'Documents', count: 24, percent: 30 },
        { stage: 'Approval', count: 18, percent: 23 },
        { stage: 'IT Setup', count: 15, percent: 19 },
        { stage: 'Orientation', count: 12, percent: 15 },
        { stage: 'Completed', count: 10, percent: 13 },
    ];

    const recentCompletions = [
        { name: 'James Miller', role: 'Software Engineer', completedDate: 'Dec 5, 2024', duration: '7 days' },
        { name: 'Lisa Anderson', role: 'Marketing Manager', completedDate: 'Dec 3, 2024', duration: '9 days' },
        { name: 'Kevin Park', role: 'Data Analyst', completedDate: 'Dec 1, 2024', duration: '6 days' },
        { name: 'Nancy White', role: 'Product Designer', completedDate: 'Nov 28, 2024', duration: '8 days' },
    ];

    const documentStats = [
        { type: 'Government ID', approved: 145, pending: 8, rejected: 3 },
        { type: 'W-4 Tax Form', approved: 142, pending: 12, rejected: 2 },
        { type: 'Direct Deposit', approved: 138, pending: 15, rejected: 3 },
        { type: 'I-9 Form', approved: 140, pending: 11, rejected: 5 },
        { type: 'Background Check', approved: 148, pending: 6, rejected: 2 },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Reports & Analytics" breadcrumb="HR Portal / Reports" />

            <main className={styles.main}>
                <div className={styles.content}>
                    {/* Page Header */}
                    <div className={styles.pageHeader}>
                        <div>
                            <h2>Onboarding Analytics</h2>
                            <p className={styles.pageDesc}>Track performance metrics and onboarding progress</p>
                        </div>
                        <button className="btn btn-secondary">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Export Report
                        </button>
                    </div>

                    {/* Metrics Grid */}
                    <div className={styles.metricsGrid}>
                        {metrics.map((metric, index) => (
                            <div key={index} className={styles.metricCard}>
                                <div className={styles.metricValue}>{metric.value}</div>
                                <div className={styles.metricLabel}>{metric.label}</div>
                                <div className={`${styles.metricChange} ${styles[metric.trend]}`}>
                                    {metric.trend === 'up' ? (
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="18 15 12 9 6 15" />
                                        </svg>
                                    ) : (
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="6 9 12 15 18 9" />
                                        </svg>
                                    )}
                                    {metric.change} vs last month
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.chartsGrid}>
                        {/* Stage Breakdown */}
                        <div className={styles.chartCard}>
                            <h3 className={styles.chartTitle}>Current Pipeline Breakdown</h3>
                            <div className={styles.stageList}>
                                {stageBreakdown.map((item, index) => (
                                    <div key={index} className={styles.stageItem}>
                                        <div className={styles.stageInfo}>
                                            <span className={styles.stageName}>{item.stage}</span>
                                            <span className={styles.stageCount}>{item.count}</span>
                                        </div>
                                        <div className={styles.stageBar}>
                                            <div
                                                className={styles.stageBarFill}
                                                style={{ width: `${item.percent}%` }}
                                            ></div>
                                        </div>
                                        <span className={styles.stagePercent}>{item.percent}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Completions */}
                        <div className={styles.chartCard}>
                            <h3 className={styles.chartTitle}>Recent Completions</h3>
                            <div className={styles.completionsList}>
                                {recentCompletions.map((person, index) => (
                                    <div key={index} className={styles.completionItem}>
                                        <div className={styles.completionAvatar}>
                                            {person.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div className={styles.completionInfo}>
                                            <div className={styles.completionName}>{person.name}</div>
                                            <div className={styles.completionRole}>{person.role}</div>
                                        </div>
                                        <div className={styles.completionMeta}>
                                            <div className={styles.completionDate}>{person.completedDate}</div>
                                            <div className={styles.completionDuration}>{person.duration}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Document Stats Table */}
                    <div className={styles.tableCard}>
                        <h3 className={styles.chartTitle}>Document Verification Stats</h3>
                        <div className="table-container" style={{ border: 'none' }}>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Document Type</th>
                                        <th>Approved</th>
                                        <th>Pending</th>
                                        <th>Rejected</th>
                                        <th>Approval Rate</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {documentStats.map((doc, index) => {
                                        const total = doc.approved + doc.pending + doc.rejected;
                                        const rate = ((doc.approved / total) * 100).toFixed(0);
                                        return (
                                            <tr key={index}>
                                                <td className="font-medium">{doc.type}</td>
                                                <td><span className="badge badge-success">{doc.approved}</span></td>
                                                <td><span className="badge badge-pending">{doc.pending}</span></td>
                                                <td><span className="badge badge-error">{doc.rejected}</span></td>
                                                <td>
                                                    <div className={styles.rateCell}>
                                                        <div className="progress-bar" style={{ width: '80px' }}>
                                                            <div className="progress-fill" style={{ width: `${rate}%` }}></div>
                                                        </div>
                                                        <span>{rate}%</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
