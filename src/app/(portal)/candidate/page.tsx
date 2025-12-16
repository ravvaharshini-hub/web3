'use client';

import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../portal.module.css';

export default function CandidateDashboard() {
    const onboardingSteps = [
        { id: 1, label: 'Offer Accepted', completed: true },
        { id: 2, label: 'Documents', completed: true },
        { id: 3, label: 'Background Check', completed: false, active: true },
        { id: 4, label: 'IT Setup', completed: false },
        { id: 5, label: 'Orientation', completed: false },
        { id: 6, label: 'Day One Ready', completed: false },
    ];

    const recentActivity = [
        {
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
            ),
            title: 'Offer letter signed',
            meta: 'Senior Frontend Developer at TechCorp',
            time: '2 hours ago',
        },
        {
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                </svg>
            ),
            title: 'Documents uploaded',
            meta: 'ID verification and tax forms',
            time: '1 day ago',
        },
        {
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
            ),
            title: 'Message from HR',
            meta: 'Welcome to the team! Here\'s what to expect...',
            time: '1 day ago',
        },
        {
            icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                </svg>
            ),
            title: 'Background check initiated',
            meta: 'Expected completion: 3-5 business days',
            time: '2 days ago',
        },
    ];

    const recommendedJobs = [
        {
            logo: 'TC',
            title: 'Full Stack Engineer',
            company: 'TechCorp Inc.',
            tags: ['Remote', 'Full-time'],
        },
        {
            logo: 'IN',
            title: 'React Developer',
            company: 'InnovateTech',
            tags: ['Hybrid', 'Contract'],
        },
        {
            logo: 'DS',
            title: 'UI/UX Designer',
            company: 'DesignStudio',
            tags: ['On-site', 'Full-time'],
        },
    ];

    return (
        <div className={`${styles.portalLayout} ${styles.candidatePortal}`}>
            <Sidebar
                role="candidate"
                progress={{ current: 3, total: 6, label: 'Background Check' }}
            />

            <main className={styles.portalContent}>
                {/* Portal Link */}
                <div style={{
                    background: 'rgba(37, 99, 235, 0.1)',
                    border: '1px solid rgba(37, 99, 235, 0.3)',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    marginBottom: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                        Portal URL:
                    </span>
                    <a
                        href="/candidate"
                        style={{
                            color: 'var(--color-primary-light)',
                            fontWeight: 500,
                            fontSize: '0.875rem'
                        }}
                    >
                        http://localhost:3000/candidate
                    </a>
                </div>

                {/* Welcome Card */}
                <div className={styles.welcomeCard}>
                    <div className={styles.welcomeContent}>
                        <div className={styles.welcomeText}>
                            <h2>Welcome back, John! 👋</h2>
                            <p>Your onboarding is 33% complete. Complete your background check to continue.</p>
                        </div>
                        <Link href="/candidate/onboarding" className="btn btn-primary">
                            Continue Onboarding
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <div className={`${styles.statIcon} ${styles.blue}`}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                            </svg>
                        </div>
                        <div className={styles.statInfo}>
                            <h3>5</h3>
                            <span className={styles.statLabel}>Applications</span>
                        </div>
                    </div>

                    <div className={styles.statCard}>
                        <div className={`${styles.statIcon} ${styles.green}`}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                        </div>
                        <div className={styles.statInfo}>
                            <h3>1</h3>
                            <span className={styles.statLabel}>Active Offer</span>
                        </div>
                    </div>

                    <div className={styles.statCard}>
                        <div className={`${styles.statIcon} ${styles.purple}`}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                        </div>
                        <div className={styles.statInfo}>
                            <h3>3</h3>
                            <span className={styles.statLabel}>Messages</span>
                        </div>
                    </div>

                    <div className={styles.statCard}>
                        <div className={`${styles.statIcon} ${styles.orange}`}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                        </div>
                        <div className={styles.statInfo}>
                            <h3>Dec 15</h3>
                            <span className={styles.statLabel}>Start Date</span>
                        </div>
                    </div>
                </div>

                {/* Onboarding Progress */}
                <div className={styles.progressSection}>
                    <div className={styles.sectionHeader}>
                        <h3 className={styles.sectionTitle}>Onboarding Progress</h3>
                        <Link href="/candidate/onboarding" className="btn btn-ghost btn-sm">
                            View Details
                        </Link>
                    </div>
                    <div className={styles.progressSteps}>
                        {onboardingSteps.map((step) => (
                            <div
                                key={step.id}
                                className={`${styles.progressStep} ${step.completed ? styles.completed : ''} ${step.active ? styles.active : ''}`}
                            >
                                <div className={styles.stepCircle}>
                                    {step.completed ? (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    ) : (
                                        step.id
                                    )}
                                </div>
                                <span className={styles.stepLabel}>{step.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Two Column Layout */}
                <div className={styles.twoColumn}>
                    {/* Recent Activity */}
                    <div className={styles.activityCard}>
                        <div className={styles.sectionHeader}>
                            <h3 className={styles.sectionTitle}>Recent Activity</h3>
                            <button className="btn btn-ghost btn-sm">View All</button>
                        </div>
                        <div className={styles.activityList}>
                            {recentActivity.map((activity, index) => (
                                <div key={index} className={styles.activityItem}>
                                    <div className={styles.activityIcon}>{activity.icon}</div>
                                    <div className={styles.activityContent}>
                                        <div className={styles.activityTitle}>{activity.title}</div>
                                        <div className={styles.activityMeta}>{activity.meta}</div>
                                    </div>
                                    <span className={styles.activityTime}>{activity.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recommended Jobs */}
                    <div className={styles.jobsCard}>
                        <div className={styles.sectionHeader}>
                            <h3 className={styles.sectionTitle}>Recommended for You</h3>
                        </div>
                        <div className={styles.jobsList}>
                            {recommendedJobs.map((job, index) => (
                                <div key={index} className={styles.jobItem}>
                                    <div className={styles.jobLogo}>{job.logo}</div>
                                    <div className={styles.jobInfo}>
                                        <div className={styles.jobTitle}>{job.title}</div>
                                        <div className={styles.jobCompany}>{job.company}</div>
                                        <div className={styles.jobMeta}>
                                            {job.tags.map((tag, i) => (
                                                <span key={i} className={styles.jobTag}>{tag}</span>
                                            ))}
                                        </div>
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
