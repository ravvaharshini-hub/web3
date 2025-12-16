'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../../portal.module.css';
import appStyles from './applications.module.css';

type ApplicationStatus = 'all' | 'applied' | 'review' | 'interview' | 'offered' | 'rejected';

interface Application {
    id: string;
    jobTitle: string;
    company: string;
    logo: string;
    location: string;
    type: string;
    appliedDate: string;
    status: ApplicationStatus;
    salary: string;
}

export default function ApplicationsPage() {
    const [filter, setFilter] = useState<ApplicationStatus>('all');

    const applications: Application[] = [
        {
            id: '1',
            jobTitle: 'Senior Frontend Developer',
            company: 'TechCorp Inc.',
            logo: 'TC',
            location: 'San Francisco, CA',
            type: 'Full-time',
            appliedDate: 'Dec 1, 2024',
            status: 'offered',
            salary: '$150k - $180k',
        },
        {
            id: '2',
            jobTitle: 'Full Stack Engineer',
            company: 'InnovateTech',
            logo: 'IT',
            location: 'Remote',
            type: 'Full-time',
            appliedDate: 'Nov 28, 2024',
            status: 'interview',
            salary: '$130k - $160k',
        },
        {
            id: '3',
            jobTitle: 'React Developer',
            company: 'StartupXYZ',
            logo: 'SX',
            location: 'New York, NY',
            type: 'Contract',
            appliedDate: 'Nov 25, 2024',
            status: 'review',
            salary: '$80/hr',
        },
        {
            id: '4',
            jobTitle: 'UI Engineer',
            company: 'DesignCo',
            logo: 'DC',
            location: 'Austin, TX',
            type: 'Full-time',
            appliedDate: 'Nov 20, 2024',
            status: 'rejected',
            salary: '$120k - $140k',
        },
        {
            id: '5',
            jobTitle: 'Frontend Architect',
            company: 'Enterprise Solutions',
            logo: 'ES',
            location: 'Chicago, IL',
            type: 'Full-time',
            appliedDate: 'Nov 15, 2024',
            status: 'applied',
            salary: '$170k - $200k',
        },
    ];

    const filteredApplications = filter === 'all'
        ? applications
        : applications.filter(app => app.status === filter);

    const statusConfig: Record<ApplicationStatus, { label: string; class: string }> = {
        all: { label: 'All', class: '' },
        applied: { label: 'Applied', class: 'badge-info' },
        review: { label: 'In Review', class: 'badge-pending' },
        interview: { label: 'Interview', class: 'badge-interview' },
        offered: { label: 'Offered', class: 'badge-success' },
        rejected: { label: 'Rejected', class: 'badge-error' },
    };

    return (
        <div className={styles.portalLayout}>
            <Sidebar role="candidate" />

            <main className={styles.portalContent}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>My Applications</h1>
                    <p className={styles.pageDescription}>Track and manage all your job applications</p>
                </div>

                {/* Filters */}
                <div className={appStyles.filters}>
                    {(['all', 'applied', 'review', 'interview', 'offered', 'rejected'] as ApplicationStatus[]).map((status) => (
                        <button
                            key={status}
                            className={`${appStyles.filterBtn} ${filter === status ? appStyles.active : ''}`}
                            onClick={() => setFilter(status)}
                        >
                            {statusConfig[status].label}
                            {status !== 'all' && (
                                <span className={appStyles.filterCount}>
                                    {applications.filter(app => app.status === status).length}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Applications List */}
                <div className={appStyles.applicationsList}>
                    {filteredApplications.map((app) => (
                        <div key={app.id} className={appStyles.applicationCard}>
                            <div className={appStyles.cardHeader}>
                                <div className={appStyles.companyLogo}>{app.logo}</div>
                                <div className={appStyles.jobInfo}>
                                    <h3 className={appStyles.jobTitle}>{app.jobTitle}</h3>
                                    <p className={appStyles.companyName}>{app.company}</p>
                                </div>
                                <span className={`badge ${statusConfig[app.status].class}`}>
                                    {statusConfig[app.status].label}
                                </span>
                            </div>

                            <div className={appStyles.cardDetails}>
                                <div className={appStyles.detailItem}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                    {app.location}
                                </div>
                                <div className={appStyles.detailItem}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                                    </svg>
                                    {app.type}
                                </div>
                                <div className={appStyles.detailItem}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="12" y1="1" x2="12" y2="23" />
                                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                    </svg>
                                    {app.salary}
                                </div>
                                <div className={appStyles.detailItem}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                        <line x1="16" y1="2" x2="16" y2="6" />
                                        <line x1="8" y1="2" x2="8" y2="6" />
                                        <line x1="3" y1="10" x2="21" y2="10" />
                                    </svg>
                                    Applied {app.appliedDate}
                                </div>
                            </div>

                            <div className={appStyles.cardActions}>
                                <button className="btn btn-ghost btn-sm">View Details</button>
                                {app.status === 'offered' && (
                                    <button className="btn btn-primary btn-sm">View Offer</button>
                                )}
                                {app.status === 'interview' && (
                                    <button className="btn btn-success btn-sm">Schedule Interview</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {filteredApplications.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                            </svg>
                        </div>
                        <h3 className="empty-state-title">No applications found</h3>
                        <p className="empty-state-description">
                            No applications match the current filter.
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
}
