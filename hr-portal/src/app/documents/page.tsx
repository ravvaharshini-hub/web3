'use client';

import { useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './documents.module.css';

type DocStatus = 'all' | 'pending' | 'approved' | 'rejected' | 'resubmit';

interface Document {
    id: string;
    type: string;
    candidate: string;
    candidateId: string;
    uploadedAt: string;
    status: DocStatus;
    notes?: string;
}

export default function DocumentsPage() {
    const [activeTab, setActiveTab] = useState<DocStatus>('pending');

    const documents: Document[] = [
        { id: '1', type: 'Government ID', candidate: 'John Smith', candidateId: 'c1', uploadedAt: 'Dec 8, 2024', status: 'pending' },
        { id: '2', type: 'W-4 Tax Form', candidate: 'Emily Chen', candidateId: 'c2', uploadedAt: 'Dec 8, 2024', status: 'pending' },
        { id: '3', type: 'Background Check Authorization', candidate: 'David Lee', candidateId: 'c3', uploadedAt: 'Dec 7, 2024', status: 'pending' },
        { id: '4', type: 'Direct Deposit Form', candidate: 'John Smith', candidateId: 'c1', uploadedAt: 'Dec 8, 2024', status: 'pending' },
        { id: '5', type: 'Government ID', candidate: 'Lisa Anderson', candidateId: 'c4', uploadedAt: 'Dec 6, 2024', status: 'approved' },
        { id: '6', type: 'W-4 Tax Form', candidate: 'Lisa Anderson', candidateId: 'c4', uploadedAt: 'Dec 6, 2024', status: 'approved' },
        { id: '7', type: 'Emergency Contact Form', candidate: 'Michael Brown', candidateId: 'c5', uploadedAt: 'Dec 5, 2024', status: 'rejected', notes: 'Incomplete information' },
        { id: '8', type: 'I-9 Form', candidate: 'Sarah Wilson', candidateId: 'c6', uploadedAt: 'Dec 4, 2024', status: 'resubmit', notes: 'Missing signature' },
    ];

    const filteredDocs = activeTab === 'all' ? documents : documents.filter(d => d.status === activeTab);

    const statusConfig: Record<DocStatus, { label: string; class: string }> = {
        all: { label: 'All', class: '' },
        pending: { label: 'Pending Review', class: 'badge-pending' },
        approved: { label: 'Approved', class: 'badge-approved' },
        rejected: { label: 'Rejected', class: 'badge-rejected' },
        resubmit: { label: 'Needs Resubmission', class: 'badge-info' },
    };

    const counts = {
        all: documents.length,
        pending: documents.filter(d => d.status === 'pending').length,
        approved: documents.filter(d => d.status === 'approved').length,
        rejected: documents.filter(d => d.status === 'rejected').length,
        resubmit: documents.filter(d => d.status === 'resubmit').length,
    };

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Document Verification" breadcrumb="HR Portal / Documents" />

            <main className={styles.main}>
                <div className={styles.content}>
                    {/* Page Header */}
                    <div className={styles.pageHeader}>
                        <div>
                            <h2>Document Queue</h2>
                            <p className={styles.pageDesc}>Review and verify candidate documents</p>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className={styles.tabs}>
                        {(['pending', 'approved', 'rejected', 'resubmit', 'all'] as DocStatus[]).map((status) => (
                            <button
                                key={status}
                                className={`${styles.tab} ${activeTab === status ? styles.active : ''}`}
                                onClick={() => setActiveTab(status)}
                            >
                                {status === 'resubmit' ? 'Needs Resubmission' : status.charAt(0).toUpperCase() + status.slice(1)}
                                <span className={styles.tabCount}>{counts[status]}</span>
                            </button>
                        ))}
                    </div>

                    {/* Documents Table */}
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Document Type</th>
                                    <th>Candidate</th>
                                    <th>Uploaded</th>
                                    <th>Status</th>
                                    <th>Notes</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredDocs.map((doc) => (
                                    <tr key={doc.id}>
                                        <td>
                                            <div className={styles.docType}>
                                                <div className={styles.docIcon}>
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                        <polyline points="14 2 14 8 20 8" />
                                                    </svg>
                                                </div>
                                                {doc.type}
                                            </div>
                                        </td>
                                        <td>
                                            <Link href={`/candidates/${doc.candidateId}`} className={styles.candidateLink}>
                                                {doc.candidate}
                                            </Link>
                                        </td>
                                        <td>{doc.uploadedAt}</td>
                                        <td>
                                            <span className={`badge ${statusConfig[doc.status].class}`}>
                                                {statusConfig[doc.status].label}
                                            </span>
                                        </td>
                                        <td className={styles.notesCell}>{doc.notes || '-'}</td>
                                        <td>
                                            <div className={styles.actions}>
                                                <button className="btn btn-secondary btn-sm">View</button>
                                                {doc.status === 'pending' && (
                                                    <>
                                                        <button className="btn btn-success btn-sm">Approve</button>
                                                        <button className="btn btn-ghost btn-sm">Reject</button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredDocs.length === 0 && (
                        <div className="empty-state">
                            <div className="empty-state-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" />
                                </svg>
                            </div>
                            <h3 className="empty-state-title">No documents found</h3>
                            <p className="empty-state-description">No documents match the selected filter.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
