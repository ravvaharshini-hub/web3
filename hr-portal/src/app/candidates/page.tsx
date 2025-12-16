'use client';

import { useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './candidates.module.css';

type Stage = 'all' | 'documents' | 'approval' | 'it-setup' | 'orientation' | 'completed';

interface Candidate {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: string;
    stage: Stage;
    progress: number;
    startDate: string;
    documentsStatus: 'pending' | 'complete' | 'issues';
}

export default function CandidatesPage() {
    const [activeStage, setActiveStage] = useState<Stage>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const candidates: Candidate[] = [
        { id: '1', name: 'John Smith', email: 'john.smith@email.com', avatar: 'JS', role: 'Senior Frontend Developer', stage: 'documents', progress: 25, startDate: 'Dec 15, 2024', documentsStatus: 'pending' },
        { id: '2', name: 'Emily Chen', email: 'emily.chen@email.com', avatar: 'EC', role: 'Full Stack Engineer', stage: 'documents', progress: 40, startDate: 'Dec 15, 2024', documentsStatus: 'issues' },
        { id: '3', name: 'Michael Brown', email: 'm.brown@email.com', avatar: 'MB', role: 'DevOps Engineer', stage: 'approval', progress: 50, startDate: 'Dec 18, 2024', documentsStatus: 'complete' },
        { id: '4', name: 'Sarah Wilson', email: 'sarah.w@email.com', avatar: 'SW', role: 'Product Designer', stage: 'it-setup', progress: 65, startDate: 'Dec 15, 2024', documentsStatus: 'complete' },
        { id: '5', name: 'David Lee', email: 'david.lee@email.com', avatar: 'DL', role: 'Data Analyst', stage: 'documents', progress: 15, startDate: 'Dec 20, 2024', documentsStatus: 'pending' },
        { id: '6', name: 'Lisa Anderson', email: 'lisa.a@email.com', avatar: 'LA', role: 'Marketing Manager', stage: 'orientation', progress: 85, startDate: 'Dec 12, 2024', documentsStatus: 'complete' },
        { id: '7', name: 'James Miller', email: 'james.m@email.com', avatar: 'JM', role: 'Software Engineer', stage: 'completed', progress: 100, startDate: 'Dec 5, 2024', documentsStatus: 'complete' },
    ];

    const stages: { key: Stage; label: string; count: number }[] = [
        { key: 'all', label: 'All Candidates', count: candidates.length },
        { key: 'documents', label: 'Documents', count: candidates.filter(c => c.stage === 'documents').length },
        { key: 'approval', label: 'Approval', count: candidates.filter(c => c.stage === 'approval').length },
        { key: 'it-setup', label: 'IT Setup', count: candidates.filter(c => c.stage === 'it-setup').length },
        { key: 'orientation', label: 'Orientation', count: candidates.filter(c => c.stage === 'orientation').length },
        { key: 'completed', label: 'Completed', count: candidates.filter(c => c.stage === 'completed').length },
    ];

    const filteredCandidates = candidates
        .filter(c => activeStage === 'all' || c.stage === activeStage)
        .filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.email.toLowerCase().includes(searchQuery.toLowerCase()));

    const stageLabels: Record<Stage, string> = {
        all: 'All',
        documents: 'Documents',
        approval: 'Awaiting Approval',
        'it-setup': 'IT Setup',
        orientation: 'Orientation',
        completed: 'Completed',
    };

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Candidates" breadcrumb="HR Portal / Candidates" />

            <main className={styles.main}>
                <div className={styles.content}>
                    {/* Pipeline Stats */}
                    <div className={styles.pipeline}>
                        {stages.map((stage) => (
                            <button
                                key={stage.key}
                                className={`${styles.pipelineStage} ${activeStage === stage.key ? styles.active : ''}`}
                                onClick={() => setActiveStage(stage.key)}
                            >
                                <span className={styles.stageCount}>{stage.count}</span>
                                <span className={styles.stageLabel}>{stage.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Search and Filters */}
                    <div className={styles.toolbar}>
                        <div className={styles.searchBox}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search candidates..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Candidates Table */}
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Candidate</th>
                                    <th>Role</th>
                                    <th>Stage</th>
                                    <th>Progress</th>
                                    <th>Start Date</th>
                                    <th>Documents</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredCandidates.map((candidate) => (
                                    <tr key={candidate.id}>
                                        <td>
                                            <div className={styles.candidateCell}>
                                                <div className={styles.avatar}>{candidate.avatar}</div>
                                                <div>
                                                    <div className={styles.candidateName}>{candidate.name}</div>
                                                    <div className={styles.candidateEmail}>{candidate.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{candidate.role}</td>
                                        <td>
                                            <span className={`badge ${candidate.stage === 'completed' ? 'badge-success' : 'badge-info'}`}>
                                                {stageLabels[candidate.stage]}
                                            </span>
                                        </td>
                                        <td>
                                            <div className={styles.progressCell}>
                                                <div className="progress-bar" style={{ width: '100px' }}>
                                                    <div className="progress-fill" style={{ width: `${candidate.progress}%` }}></div>
                                                </div>
                                                <span>{candidate.progress}%</span>
                                            </div>
                                        </td>
                                        <td>{candidate.startDate}</td>
                                        <td>
                                            <span className={`badge ${candidate.documentsStatus === 'complete' ? 'badge-success' :
                                                    candidate.documentsStatus === 'pending' ? 'badge-pending' : 'badge-error'
                                                }`}>
                                                {candidate.documentsStatus === 'complete' ? 'Complete' :
                                                    candidate.documentsStatus === 'pending' ? 'Pending' : 'Issues'}
                                            </span>
                                        </td>
                                        <td>
                                            <Link href={`/candidates/${candidate.id}`} className="btn btn-secondary btn-sm">
                                                View Details
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredCandidates.length === 0 && (
                        <div className="empty-state">
                            <div className="empty-state-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                </svg>
                            </div>
                            <h3 className="empty-state-title">No candidates found</h3>
                            <p className="empty-state-description">No candidates match your search criteria.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
