'use client';

import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './page.module.css';

export default function Dashboard() {
  const stats = [
    { label: 'Pending Documents', value: '8', icon: 'document', color: 'warning' },
    { label: 'Awaiting Approval', value: '12', icon: 'users', color: 'primary' },
    { label: 'Active Onboardings', value: '24', icon: 'progress', color: 'info' },
    { label: 'Completed This Week', value: '7', icon: 'check', color: 'success' },
  ];

  const pendingActions = [
    { type: 'document', title: 'ID Verification Required', candidate: 'John Smith', time: '2 hours ago' },
    { type: 'document', title: 'Tax Form W-4 Missing', candidate: 'Emily Chen', time: '3 hours ago' },
    { type: 'approval', title: 'Profile Ready for Approval', candidate: 'Michael Brown', time: '5 hours ago' },
    { type: 'task', title: 'Create IT Access Request', candidate: 'Sarah Wilson', time: '1 day ago' },
    { type: 'document', title: 'Background Check Authorization', candidate: 'David Lee', time: '1 day ago' },
  ];

  const recentActivity = [
    { text: '<strong>John Smith</strong> signed offer letter', time: '10 minutes ago', type: 'success' },
    { text: 'Documents approved for <strong>Lisa Anderson</strong>', time: '1 hour ago', type: 'success' },
    { text: '<strong>Emily Chen</strong> uploaded tax forms', time: '2 hours ago', type: 'info' },
    { text: 'Background check completed for <strong>James Miller</strong>', time: '3 hours ago', type: 'success' },
    { text: 'IT task created for <strong>Sarah Wilson</strong>', time: '5 hours ago', type: 'warning' },
    { text: 'Orientation scheduled for Dec 15 batch', time: '1 day ago', type: 'info' },
  ];

  const upcomingOrientations = [
    { day: '15', month: 'Dec', name: 'New Hire Orientation', time: '9:00 AM', count: 5 },
    { day: '18', month: 'Dec', name: 'Engineering Onboarding', time: '10:00 AM', count: 3 },
    { day: '20', month: 'Dec', name: 'New Hire Orientation', time: '9:00 AM', count: 4 },
  ];

  return (
    <div className={styles.layout}>
      <Sidebar />
      <Header title="Dashboard" breadcrumb="HR Portal / Dashboard" />

      <main className={styles.main}>
        <div className={styles.content}>
          {/* Stats Grid */}
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className={`stat-icon ${stat.color}`}>
                  {stat.icon === 'document' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  )}
                  {stat.icon === 'users' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  )}
                  {stat.icon === 'progress' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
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

          {/* Pending Actions Queue */}
          <div className={styles.actionQueue}>
            <div className={styles.queueHeader}>
              <h2 className={styles.queueTitle}>
                Pending Actions
                <span className={styles.queueCount}>{pendingActions.length}</span>
              </h2>
              <Link href="/documents" className="btn btn-ghost btn-sm">View All</Link>
            </div>
            <div className={styles.queueList}>
              {pendingActions.map((action, index) => (
                <div key={index} className={styles.queueItem}>
                  <div className={`${styles.queueIcon} ${styles[action.type]}`}>
                    {action.type === 'document' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                    )}
                    {action.type === 'approval' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="8.5" cy="7" r="4" />
                        <polyline points="17 11 19 13 23 9" />
                      </svg>
                    )}
                    {action.type === 'task' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                        <line x1="8" y1="21" x2="16" y2="21" />
                        <line x1="12" y1="17" x2="12" y2="21" />
                      </svg>
                    )}
                  </div>
                  <div className={styles.queueContent}>
                    <div className={styles.queueItemTitle}>{action.title}</div>
                    <div className={styles.queueItemMeta}>{action.candidate} • {action.time}</div>
                  </div>
                  <div className={styles.queueItemAction}>
                    <button className="btn btn-primary btn-sm">Review</button>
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
                <button className="btn btn-ghost btn-sm">View All</button>
              </div>
              <div className={styles.activityList}>
                {recentActivity.map((activity, index) => (
                  <div key={index} className={styles.activityItem}>
                    <div className={`${styles.activityDot} ${styles[activity.type]}`}></div>
                    <div className={styles.activityContent}>
                      <div
                        className={styles.activityText}
                        dangerouslySetInnerHTML={{ __html: activity.text }}
                      />
                      <div className={styles.activityTime}>{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Orientations */}
            <div className={styles.orientationCard}>
              <div className={styles.orientationHeader}>
                <h2 className={styles.orientationTitle}>Upcoming Orientations</h2>
                <Link href="/orientation" className="btn btn-ghost btn-sm">View All</Link>
              </div>
              <div className={styles.orientationList}>
                {upcomingOrientations.map((orientation, index) => (
                  <div key={index} className={styles.orientationItem}>
                    <div className={styles.orientationDate}>
                      <span className={styles.orientationDay}>{orientation.day}</span>
                      <span className={styles.orientationMonth}>{orientation.month}</span>
                    </div>
                    <div className={styles.orientationInfo}>
                      <div className={styles.orientationName}>{orientation.name}</div>
                      <div className={styles.orientationMeta}>{orientation.time}</div>
                    </div>
                    <span className={styles.orientationCount}>{orientation.count} candidates</span>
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
