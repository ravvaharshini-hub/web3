'use client';

import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './reports.module.css';

export default function ReportsPage() {
    const stats = [
        { label: 'Total Onboardings', value: '248', color: 'primary', change: '+18%' },
        { label: 'Completed This Month', value: '42', color: 'success', change: '+12%' },
        { label: 'Avg. Completion Time', value: '4.2d', color: 'info', change: '-8%' },
        { label: 'Document Approval Rate', value: '94%', color: 'admin', change: '+3%' },
    ];

    const monthlyData = [
        { month: 'Jul', value: 32 },
        { month: 'Aug', value: 45 },
        { month: 'Sep', value: 38 },
        { month: 'Oct', value: 52 },
        { month: 'Nov', value: 48 },
        { month: 'Dec', value: 42 },
    ];

    const reports = [
        {
            title: 'Onboarding Completion',
            description: 'Candidate onboarding success metrics',
            icon: 'success',
            stats: [
                { value: '156', label: 'Completed', change: '+12', up: true },
                { value: '18', label: 'In Progress' },
                { value: '4', label: 'Pending' },
            ],
        },
        {
            title: 'IT Provisioning',
            description: 'Equipment and access allocation status',
            icon: 'warning',
            stats: [
                { value: '142', label: 'Completed', change: '+8', up: true },
                { value: '24', label: 'In Progress' },
                { value: '12', label: 'Pending' },
            ],
        },
        {
            title: 'Document Verification',
            description: 'HR document processing metrics',
            icon: 'info',
            stats: [
                { value: '234', label: 'Verified', change: '+15', up: true },
                { value: '8', label: 'Pending Review' },
                { value: '6', label: 'Rejected', change: '-2', up: false },
            ],
        },
        {
            title: 'System Activity',
            description: 'Overall system usage statistics',
            icon: 'admin',
            stats: [
                { value: '1.2k', label: 'Actions Today' },
                { value: '156', label: 'Active Users' },
                { value: '99.9%', label: 'Uptime' },
            ],
        },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Reports & Analytics" breadcrumb="Admin Portal / Reports" />

            <main className={styles.main}>
                <div className={styles.content}>
                    <div className={styles.pageHeader}>
                        <h1 className={styles.pageTitle}>Reports & Analytics</h1>
                        <div className={styles.headerActions}>
                            <select className="form-select" style={{ width: 'auto' }}>
                                <option>Last 30 Days</option>
                                <option>Last 7 Days</option>
                                <option>This Month</option>
                                <option>This Quarter</option>
                            </select>
                            <button className="btn btn-secondary">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="7 10 12 15 17 10" />
                                    <line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                                Export PDF
                            </button>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card">
                                <div className={`stat-icon ${stat.color}`}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="18" y1="20" x2="18" y2="10" />
                                        <line x1="12" y1="20" x2="12" y2="4" />
                                        <line x1="6" y1="20" x2="6" y2="14" />
                                    </svg>
                                </div>
                                <div className="stat-content">
                                    <h3>{stat.value}</h3>
                                    <span className="stat-label">{stat.label}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts Grid */}
                    <div className={styles.chartsGrid}>
                        {/* Bar Chart */}
                        <div className={styles.chartCard}>
                            <div className={styles.chartHeader}>
                                <h3 className={styles.chartTitle}>Monthly Onboarding Trend</h3>
                                <button className="btn btn-ghost btn-sm">View Details</button>
                            </div>
                            <div className={styles.barChart}>
                                {monthlyData.map((item, index) => (
                                    <div key={index} className={styles.barItem}>
                                        <span className={styles.barValue}>{item.value}</span>
                                        <div
                                            className={`${styles.bar} ${styles.primary}`}
                                            style={{ height: `${(item.value / 60) * 100}%` }}
                                        ></div>
                                        <span className={styles.barLabel}>{item.month}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Donut Chart */}
                        <div className={styles.chartCard}>
                            <div className={styles.chartHeader}>
                                <h3 className={styles.chartTitle}>Status Distribution</h3>
                            </div>
                            <div className={styles.donutContainer}>
                                <div className={styles.donutChart}>
                                    <div className={styles.donutRing}></div>
                                    <div className={styles.donutCenter}>
                                        <div className={styles.donutValue}>248</div>
                                        <div className={styles.donutLabel}>Total</div>
                                    </div>
                                </div>
                                <div className={styles.donutLegend}>
                                    <div className={styles.legendItem}>
                                        <div className={`${styles.legendDot} ${styles.success}`}></div>
                                        <span className={styles.legendText}>Completed</span>
                                        <span className={styles.legendValue}>35%</span>
                                    </div>
                                    <div className={styles.legendItem}>
                                        <div className={`${styles.legendDot} ${styles.warning}`}></div>
                                        <span className={styles.legendText}>In Progress</span>
                                        <span className={styles.legendValue}>15%</span>
                                    </div>
                                    <div className={styles.legendItem}>
                                        <div className={`${styles.legendDot} ${styles.info}`}></div>
                                        <span className={styles.legendText}>Pending IT</span>
                                        <span className={styles.legendValue}>25%</span>
                                    </div>
                                    <div className={styles.legendItem}>
                                        <div className={`${styles.legendDot} ${styles.admin}`}></div>
                                        <span className={styles.legendText}>New</span>
                                        <span className={styles.legendValue}>25%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Report Cards */}
                    <div className={styles.reportsGrid}>
                        {reports.map((report, index) => (
                            <div key={index} className={styles.reportCard}>
                                <div className={styles.reportHeader}>
                                    <div className={`${styles.reportIcon} ${styles[report.icon]}`}>
                                        {report.icon === 'success' && (
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                                <polyline points="22 4 12 14.01 9 11.01" />
                                            </svg>
                                        )}
                                        {report.icon === 'warning' && (
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                                                <line x1="8" y1="21" x2="16" y2="21" />
                                                <line x1="12" y1="17" x2="12" y2="21" />
                                            </svg>
                                        )}
                                        {report.icon === 'info' && (
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                <polyline points="14 2 14 8 20 8" />
                                                <line x1="16" y1="13" x2="8" y2="13" />
                                                <line x1="16" y1="17" x2="8" y2="17" />
                                            </svg>
                                        )}
                                        {report.icon === 'admin' && (
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                                            </svg>
                                        )}
                                    </div>
                                    <div className={styles.reportInfo}>
                                        <h3>{report.title}</h3>
                                        <p>{report.description}</p>
                                    </div>
                                </div>
                                <div className={styles.reportStats}>
                                    {report.stats.map((stat, idx) => (
                                        <div key={idx} className={styles.reportStat}>
                                            <span className={styles.reportStatValue}>{stat.value}</span>
                                            <span className={styles.reportStatLabel}>{stat.label}</span>
                                            {stat.change && (
                                                <span className={`${styles.reportStatChange} ${stat.up ? styles.up : styles.down}`}>
                                                    {stat.up ? '↑' : '↓'} {stat.change}
                                                </span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
