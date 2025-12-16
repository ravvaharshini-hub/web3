'use client';

import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../../portal.module.css';
import analyticsStyles from './analytics.module.css';

export default function AnalyticsPage() {
    const metrics = [
        { label: 'Total Applications', value: '1,247', change: '+12%', trend: 'up' },
        { label: 'Avg. Time to Hire', value: '23 days', change: '-5 days', trend: 'up' },
        { label: 'Offer Acceptance Rate', value: '78%', change: '+3%', trend: 'up' },
        { label: 'Cost per Hire', value: '$4,320', change: '-8%', trend: 'up' },
    ];

    const funnelData = [
        { stage: 'Applications', count: 1247, percent: 100 },
        { stage: 'Screened', count: 523, percent: 42 },
        { stage: 'Interviewed', count: 187, percent: 15 },
        { stage: 'Offers Made', count: 48, percent: 4 },
        { stage: 'Hired', count: 37, percent: 3 },
    ];

    const sourceData = [
        { source: 'LinkedIn', applications: 456, hires: 12, color: '#0077b5' },
        { source: 'Indeed', applications: 312, hires: 8, color: '#2164f3' },
        { source: 'Company Website', applications: 234, hires: 9, color: '#10b981' },
        { source: 'Referrals', applications: 156, hires: 6, color: '#8b5cf6' },
        { source: 'Other', applications: 89, hires: 2, color: '#64748b' },
    ];

    const recentHires = [
        { name: 'Lisa Anderson', role: 'Full Stack Engineer', date: 'Dec 5, 2024', source: 'LinkedIn' },
        { name: 'James Miller', role: 'DevOps Engineer', date: 'Dec 2, 2024', source: 'Referral' },
        { name: 'Anna Kim', role: 'Product Designer', date: 'Nov 28, 2024', source: 'Indeed' },
    ];

    return (
        <div className={styles.portalLayout}>
            <Sidebar role="employer" />

            <main className={styles.portalContent}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>Hiring Analytics</h1>
                    <p className={styles.pageDescription}>Track your recruitment performance and insights</p>
                </div>

                {/* Key Metrics */}
                <div className={analyticsStyles.metricsGrid}>
                    {metrics.map((metric, index) => (
                        <div key={index} className={analyticsStyles.metricCard}>
                            <div className={analyticsStyles.metricLabel}>{metric.label}</div>
                            <div className={analyticsStyles.metricValue}>{metric.value}</div>
                            <div className={`${analyticsStyles.metricChange} ${analyticsStyles[metric.trend]}`}>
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

                <div className={analyticsStyles.chartsGrid}>
                    {/* Hiring Funnel */}
                    <div className={analyticsStyles.chartCard}>
                        <h3 className={analyticsStyles.chartTitle}>Hiring Funnel</h3>
                        <div className={analyticsStyles.funnel}>
                            {funnelData.map((item, index) => (
                                <div key={index} className={analyticsStyles.funnelItem}>
                                    <div className={analyticsStyles.funnelLabel}>
                                        <span>{item.stage}</span>
                                        <span>{item.count.toLocaleString()}</span>
                                    </div>
                                    <div className={analyticsStyles.funnelBar}>
                                        <div
                                            className={analyticsStyles.funnelFill}
                                            style={{ width: `${item.percent}%` }}
                                        ></div>
                                    </div>
                                    <div className={analyticsStyles.funnelPercent}>{item.percent}%</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Source Performance */}
                    <div className={analyticsStyles.chartCard}>
                        <h3 className={analyticsStyles.chartTitle}>Application Sources</h3>
                        <div className={analyticsStyles.sourceList}>
                            {sourceData.map((item, index) => (
                                <div key={index} className={analyticsStyles.sourceItem}>
                                    <div
                                        className={analyticsStyles.sourceColor}
                                        style={{ background: item.color }}
                                    ></div>
                                    <div className={analyticsStyles.sourceInfo}>
                                        <div className={analyticsStyles.sourceName}>{item.source}</div>
                                        <div className={analyticsStyles.sourceStats}>
                                            {item.applications} applications · {item.hires} hires
                                        </div>
                                    </div>
                                    <div className={analyticsStyles.sourceBar}>
                                        <div
                                            className={analyticsStyles.sourceBarFill}
                                            style={{
                                                width: `${(item.applications / 456) * 100}%`,
                                                background: item.color
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent Hires */}
                <div className={analyticsStyles.recentCard}>
                    <h3 className={analyticsStyles.chartTitle}>Recent Hires</h3>
                    <div className={analyticsStyles.hiresList}>
                        {recentHires.map((hire, index) => (
                            <div key={index} className={analyticsStyles.hireItem}>
                                <div className={analyticsStyles.hireAvatar}>
                                    {hire.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className={analyticsStyles.hireInfo}>
                                    <div className={analyticsStyles.hireName}>{hire.name}</div>
                                    <div className={analyticsStyles.hireRole}>{hire.role}</div>
                                </div>
                                <div className={analyticsStyles.hireMeta}>
                                    <div className={analyticsStyles.hireDate}>{hire.date}</div>
                                    <div className={analyticsStyles.hireSource}>via {hire.source}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
