'use client';

import { useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../../portal.module.css';
import jobStyles from './jobs.module.css';

type JobStatus = 'all' | 'active' | 'paused' | 'draft' | 'closed';

interface Job {
    id: string;
    title: string;
    department: string;
    location: string;
    type: string;
    applicants: number;
    views: number;
    posted: string;
    status: JobStatus;
}

export default function JobsPage() {
    const [filter, setFilter] = useState<JobStatus>('all');

    const jobs: Job[] = [
        { id: '1', title: 'Senior Frontend Developer', department: 'Engineering', location: 'San Francisco, CA', type: 'Full-time', applicants: 47, views: 892, posted: 'Nov 15, 2024', status: 'active' },
        { id: '2', title: 'Full Stack Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time', applicants: 32, views: 654, posted: 'Nov 20, 2024', status: 'active' },
        { id: '3', title: 'DevOps Engineer', department: 'Infrastructure', location: 'New York, NY', type: 'Full-time', applicants: 28, views: 521, posted: 'Nov 22, 2024', status: 'active' },
        { id: '4', title: 'UI/UX Designer', department: 'Design', location: 'Austin, TX', type: 'Full-time', applicants: 19, views: 412, posted: 'Nov 25, 2024', status: 'paused' },
        { id: '5', title: 'Product Manager', department: 'Product', location: 'Remote', type: 'Full-time', applicants: 0, views: 0, posted: 'Draft', status: 'draft' },
        { id: '6', title: 'Data Analyst', department: 'Analytics', location: 'Chicago, IL', type: 'Contract', applicants: 56, views: 1024, posted: 'Oct 1, 2024', status: 'closed' },
    ];

    const filteredJobs = filter === 'all' ? jobs : jobs.filter(job => job.status === filter);

    const statusConfig: Record<JobStatus, { label: string; class: string }> = {
        all: { label: 'All Jobs', class: '' },
        active: { label: 'Active', class: 'badge-success' },
        paused: { label: 'Paused', class: 'badge-pending' },
        draft: { label: 'Draft', class: 'badge-draft' },
        closed: { label: 'Closed', class: 'badge-error' },
    };

    return (
        <div className={styles.portalLayout}>
            <Sidebar role="employer" />

            <main className={styles.portalContent}>
                <div className={jobStyles.pageHeaderRow}>
                    <div>
                        <h1 className={styles.pageTitle}>Job Postings</h1>
                        <p className={styles.pageDescription}>Manage your job listings and track performance</p>
                    </div>
                    <Link href="/employer/jobs/create" className="btn btn-primary">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Create New Job
                    </Link>
                </div>

                {/* Filters */}
                <div className={jobStyles.filters}>
                    {(['all', 'active', 'paused', 'draft', 'closed'] as JobStatus[]).map((status) => (
                        <button
                            key={status}
                            className={`${jobStyles.filterBtn} ${filter === status ? jobStyles.active : ''}`}
                            onClick={() => setFilter(status)}
                        >
                            {statusConfig[status].label}
                            <span className={jobStyles.filterCount}>
                                {status === 'all' ? jobs.length : jobs.filter(j => j.status === status).length}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Jobs Table */}
                <div className="table-container">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Job Title</th>
                                <th>Department</th>
                                <th>Location</th>
                                <th>Applicants</th>
                                <th>Views</th>
                                <th>Posted</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredJobs.map((job) => (
                                <tr key={job.id}>
                                    <td>
                                        <div className={jobStyles.jobCell}>
                                            <span className={jobStyles.jobTitle}>{job.title}</span>
                                            <span className={jobStyles.jobType}>{job.type}</span>
                                        </div>
                                    </td>
                                    <td>{job.department}</td>
                                    <td>{job.location}</td>
                                    <td>
                                        <span className={jobStyles.applicantCount}>{job.applicants}</span>
                                    </td>
                                    <td>{job.views.toLocaleString()}</td>
                                    <td>{job.posted}</td>
                                    <td>
                                        <span className={`badge ${statusConfig[job.status].class}`}>
                                            {statusConfig[job.status].label}
                                        </span>
                                    </td>
                                    <td>
                                        <div className={jobStyles.actions}>
                                            <button className="btn btn-ghost btn-sm">Edit</button>
                                            <button className="btn btn-ghost btn-sm">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="1" />
                                                    <circle cx="19" cy="12" r="1" />
                                                    <circle cx="5" cy="12" r="1" />
                                                </svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredJobs.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                            </svg>
                        </div>
                        <h3 className="empty-state-title">No jobs found</h3>
                        <p className="empty-state-description">
                            {filter === 'all' ? "Create your first job posting to start hiring." : "No jobs match the current filter."}
                        </p>
                        {filter === 'all' && (
                            <Link href="/employer/jobs/create" className="btn btn-primary">Create Job</Link>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
