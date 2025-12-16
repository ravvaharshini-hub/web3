'use client';

import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './reports.module.css';

export default function ReportsPage() {
    const metrics = [
        { label: 'Total Provisioned', value: '156', change: '+18', trend: 'up' },
        { label: 'Avg. Completion Time', value: '2.3 days', change: '-0.5 days', trend: 'up' },
        { label: 'Assets in Use', value: '142', change: '+12', trend: 'up' },
        { label: 'Pending Tasks', value: '8', change: '+2', trend: 'down' },
    ];

    const recentActivities = [
        { action: 'Laptop assigned to Rahul Verma', time: '2 hours ago', type: 'success' },
        { action: 'Email created for Sneha Reddy', time: '3 hours ago', type: 'success' },
        { action: 'VPN access granted to Vikram Patel', time: '4 hours ago', type: 'info' },
        { action: 'New asset A-1208 added to inventory', time: '5 hours ago', type: 'info' },
        { action: 'GitHub access approved for Priya Sharma', time: '6 hours ago', type: 'success' },
        { action: 'Asset A-1205 sent for maintenance', time: '1 day ago', type: 'warning' },
    ];

    const topAssets = [
        { type: 'MacBook Pro M3', count: 45, percentage: 35 },
        { type: 'Dell XPS 15', count: 32, percentage: 25 },
        { type: 'MacBook Air M2', count: 28, percentage: 22 },
        { type: 'Dell Latitude', count: 23, percentage: 18 },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Reports & Analytics" breadcrumb="IT Portal / Reports" />

            <main className={styles.main}>
                <div className={styles.content}>
                    {/* Metrics */}
                    <div className={styles.metricsGrid}>
                        {metrics.map((metric, index) => (
                            <div key={index} className={styles.metricCard}>
                                <div className={styles.metricValue}>{metric.value}</div>
                                <div className={styles.metricLabel}>{metric.label}</div>
                                <div className={`${styles.metricChange} ${styles[metric.trend]}`}>
                                    {metric.trend === 'up' ? '↑' : '↓'} {metric.change}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.gridLayout}>
                        {/* Asset Distribution */}
                        <div className={styles.chartCard}>
                            <h3>Asset Distribution</h3>
                            <div className={styles.assetList}>
                                {topAssets.map((asset, index) => (
                                    <div key={index} className={styles.assetItem}>
                                        <div className={styles.assetInfo}>
                                            <span className={styles.assetType}>{asset.type}</span>
                                            <span className={styles.assetCount}>{asset.count} units</span>
                                        </div>
                                        <div className={styles.assetBar}>
                                            <div
                                                className={styles.assetBarFill}
                                                style={{ width: `${asset.percentage}%` }}
                                            ></div>
                                        </div>
                                        <span className={styles.assetPercent}>{asset.percentage}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Activity Log */}
                        <div className={styles.chartCard}>
                            <h3>Recent Activity</h3>
                            <div className={styles.activityList}>
                                {recentActivities.map((activity, index) => (
                                    <div key={index} className={styles.activityItem}>
                                        <div className={`${styles.activityDot} ${styles[activity.type]}`}></div>
                                        <div className={styles.activityContent}>
                                            <div className={styles.activityAction}>{activity.action}</div>
                                            <div className={styles.activityTime}>{activity.time}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
