'use client';

import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../portal.module.css';
import empStyles from './employer.module.css';

export default function EmployerDashboard() {
    const stats = [
        { label: 'Active Jobs', value: '8', icon: 'briefcase', color: 'blue' },
        { label: 'Total Applicants', value: '156', icon: 'users', color: 'purple' },
        { label: 'Interviews Scheduled', value: '12', icon: 'calendar', color: 'green' },
        { label: 'Offers Pending', value: '3', icon: 'check', color: 'orange' },
    ];

    const recentApplicants = [
        { name: 'John Smith', role: 'Senior Frontend Developer', status: 'Interview', time: '2 hours ago', avatar: 'JS' },
        { name: 'Emily Chen', role: 'Full Stack Engineer', status: 'Review', time: '5 hours ago', avatar: 'EC' },
        { name: 'Michael Brown', role: 'DevOps Engineer', status: 'Applied', time: '1 day ago', avatar: 'MB' },
        { name: 'Sarah Wilson', role: 'Senior Frontend Developer', status: 'Offered', time: '1 day ago', avatar: 'SW' },
    ];

    const activeJobs = [
        { title: 'Senior Frontend Developer', applicants: 47, new: 5, status: 'Active' },
        { title: 'Full Stack Engineer', applicants: 32, new: 3, status: 'Active' },
        { title: 'DevOps Engineer', applicants: 28, new: 2, status: 'Active' },
        { title: 'UI/UX Designer', applicants: 19, new: 1, status: 'Paused' },
    ];

    const pipeline = [
        { stage: 'Applied', count: 89, color: '#64748b' },
        { stage: 'Screening', count: 34, color: '#3b82f6' },
        { stage: 'Interview', count: 18, color: '#8b5cf6' },
        { stage: 'Offer', count: 8, color: '#10b981' },
        { stage: 'Hired', count: 7, color: '#059669' },
    ];

    return (
        <div className={styles.portalLayout}>
            <Sidebar role="employer" />

            <main className={styles.portalContent}>
                {/* Welcome Card */}
                <div className={styles.welcomeCard}>
                    <div className={styles.welcomeContent}>
                        <div className={styles.welcomeText}>
                            <h2>Welcome back, Acme Inc! 🏢</h2>
                            <p>You have 15 new applicants and 5 interviews scheduled this week.</p>
                        </div>
                        <Link href="/employer/jobs/create" className="btn btn-primary">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            Post New Job
                        </Link>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.statCard}>
                            <div className={`${styles.statIcon} ${styles[stat.color]}`}>
                                {stat.icon === 'briefcase' && (
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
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
                                {stat.icon === 'calendar' && (
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                        <line x1="16" y1="2" x2="16" y2="6" />
                                        <line x1="8" y1="2" x2="8" y2="6" />
                                        <line x1="3" y1="10" x2="21" y2="10" />
                                    </svg>
                                )}
                                {stat.icon === 'check' && (
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                        <polyline points="22 4 12 14.01 9 11.01" />
                                    </svg>
                                )}
                            </div>
                            <div className={styles.statInfo}>
                                <h3>{stat.value}</h3>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.twoColumn}>
                    {/* Pipeline Overview */}
                    <div className={empStyles.pipelineCard}>
                        <div className={styles.sectionHeader}>
                            <h3 className={styles.sectionTitle}>Hiring Pipeline</h3>
                            <Link href="/employer/candidates" className="btn btn-ghost btn-sm">View All</Link>
                        </div>
                        <div className={empStyles.pipelineStages}>
                            {pipeline.map((stage, index) => (
                                <div key={index} className={empStyles.pipelineStage}>
                                    <div className={empStyles.stageCount} style={{ background: stage.color }}>
                                        {stage.count}
                                    </div>
                                    <div className={empStyles.stageLabel}>{stage.stage}</div>
                                </div>
                            ))}
                        </div>
                        <div className={empStyles.pipelineBar}>
                            {pipeline.map((stage, index) => (
                                <div
                                    key={index}
                                    className={empStyles.pipelineSegment}
                                    style={{
                                        width: `${(stage.count / 156) * 100}%`,
                                        background: stage.color
                                    }}
                                ></div>
                            ))}
                        </div>
                    </div>

                    {/* Active Jobs */}
                    <div className={empStyles.jobsCard}>
                        <div className={styles.sectionHeader}>
                            <h3 className={styles.sectionTitle}>Active Job Postings</h3>
                            <Link href="/employer/jobs" className="btn btn-ghost btn-sm">Manage</Link>
                        </div>
                        <div className={empStyles.jobsList}>
                            {activeJobs.map((job, index) => (
                                <div key={index} className={empStyles.jobItem}>
                                    <div className={empStyles.jobInfo}>
                                        <div className={empStyles.jobTitle}>{job.title}</div>
                                        <div className={empStyles.jobMeta}>
                                            {job.applicants} applicants
                                            {job.new > 0 && (
                                                <span className={empStyles.newBadge}>+{job.new} new</span>
                                            )}
                                        </div>
                                    </div>
                                    <span className={`badge ${job.status === 'Active' ? 'badge-success' : 'badge-pending'}`}>
                                        {job.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent Applicants */}
                <div className={empStyles.applicantsCard}>
                    <div className={styles.sectionHeader}>
                        <h3 className={styles.sectionTitle}>Recent Applicants</h3>
                        <Link href="/employer/candidates" className="btn btn-ghost btn-sm">View All</Link>
                    </div>
                    <div className={empStyles.applicantsList}>
                        {recentApplicants.map((applicant, index) => (
                            <div key={index} className={empStyles.applicantItem}>
                                <div className={empStyles.applicantAvatar}>{applicant.avatar}</div>
                                <div className={empStyles.applicantInfo}>
                                    <div className={empStyles.applicantName}>{applicant.name}</div>
                                    <div className={empStyles.applicantRole}>{applicant.role}</div>
                                </div>
                                <span className={`badge ${applicant.status === 'Offered' ? 'badge-success' :
                                        applicant.status === 'Interview' ? 'badge-interview' :
                                            applicant.status === 'Review' ? 'badge-pending' : 'badge-info'
                                    }`}>
                                    {applicant.status}
                                </span>
                                <span className={empStyles.applicantTime}>{applicant.time}</span>
                                <button className="btn btn-ghost btn-sm">View</button>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
