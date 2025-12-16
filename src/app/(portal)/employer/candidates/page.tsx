'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../../portal.module.css';
import candStyles from './candidates.module.css';

type Stage = 'all' | 'applied' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';

interface Candidate {
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: string;
    stage: Stage;
    appliedDate: string;
    rating: number;
    skills: string[];
}

export default function CandidatesPage() {
    const [activeStage, setActiveStage] = useState<Stage>('all');

    const candidates: Candidate[] = [
        { id: '1', name: 'John Smith', email: 'john.smith@email.com', avatar: 'JS', role: 'Senior Frontend Developer', stage: 'interview', appliedDate: 'Dec 1, 2024', rating: 4, skills: ['React', 'TypeScript', 'Node.js'] },
        { id: '2', name: 'Emily Chen', email: 'emily.chen@email.com', avatar: 'EC', role: 'Full Stack Engineer', stage: 'screening', appliedDate: 'Dec 2, 2024', rating: 5, skills: ['Python', 'React', 'AWS'] },
        { id: '3', name: 'Michael Brown', email: 'm.brown@email.com', avatar: 'MB', role: 'DevOps Engineer', stage: 'applied', appliedDate: 'Dec 3, 2024', rating: 3, skills: ['Docker', 'Kubernetes', 'CI/CD'] },
        { id: '4', name: 'Sarah Wilson', email: 'sarah.w@email.com', avatar: 'SW', role: 'Senior Frontend Developer', stage: 'offer', appliedDate: 'Nov 28, 2024', rating: 5, skills: ['React', 'Vue', 'CSS'] },
        { id: '5', name: 'David Lee', email: 'david.lee@email.com', avatar: 'DL', role: 'UI/UX Designer', stage: 'interview', appliedDate: 'Dec 1, 2024', rating: 4, skills: ['Figma', 'UI Design', 'Prototyping'] },
        { id: '6', name: 'Lisa Anderson', email: 'lisa.a@email.com', avatar: 'LA', role: 'Full Stack Engineer', stage: 'hired', appliedDate: 'Nov 15, 2024', rating: 5, skills: ['Java', 'Spring', 'React'] },
    ];

    const stages: { key: Stage; label: string; count: number; color: string }[] = [
        { key: 'applied', label: 'Applied', count: candidates.filter(c => c.stage === 'applied').length, color: '#64748b' },
        { key: 'screening', label: 'Screening', count: candidates.filter(c => c.stage === 'screening').length, color: '#3b82f6' },
        { key: 'interview', label: 'Interview', count: candidates.filter(c => c.stage === 'interview').length, color: '#8b5cf6' },
        { key: 'offer', label: 'Offer', count: candidates.filter(c => c.stage === 'offer').length, color: '#f59e0b' },
        { key: 'hired', label: 'Hired', count: candidates.filter(c => c.stage === 'hired').length, color: '#10b981' },
    ];

    const filteredCandidates = activeStage === 'all'
        ? candidates
        : candidates.filter(c => c.stage === activeStage);

    const stageConfig: Record<Stage, { label: string; class: string }> = {
        all: { label: 'All', class: '' },
        applied: { label: 'Applied', class: 'badge-info' },
        screening: { label: 'Screening', class: 'badge-pending' },
        interview: { label: 'Interview', class: 'badge-interview' },
        offer: { label: 'Offer', class: 'badge-pending' },
        hired: { label: 'Hired', class: 'badge-success' },
        rejected: { label: 'Rejected', class: 'badge-error' },
    };

    return (
        <div className={styles.portalLayout}>
            <Sidebar role="employer" />

            <main className={styles.portalContent}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>Candidate Pipeline</h1>
                    <p className={styles.pageDescription}>Track and manage candidates through your hiring process</p>
                </div>

                {/* Pipeline Overview */}
                <div className={candStyles.pipelineOverview}>
                    {stages.map((stage) => (
                        <button
                            key={stage.key}
                            className={`${candStyles.stageCard} ${activeStage === stage.key ? candStyles.active : ''}`}
                            onClick={() => setActiveStage(stage.key)}
                            style={{ '--stage-color': stage.color } as React.CSSProperties}
                        >
                            <div className={candStyles.stageCount}>{stage.count}</div>
                            <div className={candStyles.stageLabel}>{stage.label}</div>
                        </button>
                    ))}
                </div>

                {/* Filter Bar */}
                <div className={candStyles.filterBar}>
                    <div className={candStyles.filterLeft}>
                        <button
                            className={`${candStyles.filterBtn} ${activeStage === 'all' ? candStyles.active : ''}`}
                            onClick={() => setActiveStage('all')}
                        >
                            All Candidates ({candidates.length})
                        </button>
                    </div>
                    <div className={candStyles.filterRight}>
                        <div className={candStyles.searchBox}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input type="text" placeholder="Search candidates..." />
                        </div>
                    </div>
                </div>

                {/* Candidates Grid */}
                <div className={candStyles.candidatesGrid}>
                    {filteredCandidates.map((candidate) => (
                        <div key={candidate.id} className={candStyles.candidateCard}>
                            <div className={candStyles.cardHeader}>
                                <div className={candStyles.avatar}>{candidate.avatar}</div>
                                <div className={candStyles.candidateInfo}>
                                    <h4>{candidate.name}</h4>
                                    <p>{candidate.role}</p>
                                </div>
                                <span className={`badge ${stageConfig[candidate.stage].class}`}>
                                    {stageConfig[candidate.stage].label}
                                </span>
                            </div>

                            <div className={candStyles.cardBody}>
                                <div className={candStyles.rating}>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg
                                            key={star}
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill={star <= candidate.rating ? 'currentColor' : 'none'}
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            className={star <= candidate.rating ? candStyles.starFilled : candStyles.starEmpty}
                                        >
                                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                        </svg>
                                    ))}
                                </div>
                                <div className={candStyles.skills}>
                                    {candidate.skills.slice(0, 3).map((skill, i) => (
                                        <span key={i} className={candStyles.skillTag}>{skill}</span>
                                    ))}
                                </div>
                                <div className={candStyles.appliedDate}>
                                    Applied {candidate.appliedDate}
                                </div>
                            </div>

                            <div className={candStyles.cardActions}>
                                <button className="btn btn-ghost btn-sm">View Profile</button>
                                <button className="btn btn-primary btn-sm">Move Stage</button>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredCandidates.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>
                        <h3 className="empty-state-title">No candidates found</h3>
                        <p className="empty-state-description">
                            No candidates in this stage yet.
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
}
