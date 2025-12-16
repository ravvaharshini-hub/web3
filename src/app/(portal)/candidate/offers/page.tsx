'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../../portal.module.css';
import offerStyles from './offers.module.css';

interface Offer {
    id: string;
    jobTitle: string;
    company: string;
    logo: string;
    salary: string;
    startDate: string;
    expiresIn: string;
    status: 'pending' | 'accepted' | 'declined';
    benefits: string[];
}

export default function OffersPage() {
    const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
    const [showSignModal, setShowSignModal] = useState(false);

    const offers: Offer[] = [
        {
            id: '1',
            jobTitle: 'Senior Frontend Developer',
            company: 'TechCorp Inc.',
            logo: 'TC',
            salary: '$165,000/year',
            startDate: 'December 15, 2024',
            expiresIn: '5 days',
            status: 'pending',
            benefits: ['Health Insurance', '401(k) Match', 'Unlimited PTO', 'Remote Work', 'Stock Options'],
        },
    ];

    const handleAcceptOffer = (offerId: string) => {
        setSelectedOffer(offerId);
        setShowSignModal(true);
    };

    return (
        <div className={styles.portalLayout}>
            <Sidebar role="candidate" />

            <main className={styles.portalContent}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>My Offers</h1>
                    <p className={styles.pageDescription}>Review and accept job offers</p>
                </div>

                {offers.length > 0 ? (
                    <div className={offerStyles.offersList}>
                        {offers.map((offer) => (
                            <div key={offer.id} className={offerStyles.offerCard}>
                                <div className={offerStyles.offerHeader}>
                                    <div className={offerStyles.companyLogo}>{offer.logo}</div>
                                    <div className={offerStyles.offerInfo}>
                                        <h2 className={offerStyles.jobTitle}>{offer.jobTitle}</h2>
                                        <p className={offerStyles.companyName}>{offer.company}</p>
                                    </div>
                                    <span className={`badge ${offer.status === 'pending' ? 'badge-pending' : offer.status === 'accepted' ? 'badge-success' : 'badge-error'}`}>
                                        {offer.status === 'pending' ? 'Pending Decision' : offer.status === 'accepted' ? 'Accepted' : 'Declined'}
                                    </span>
                                </div>

                                <div className={offerStyles.offerDetails}>
                                    <div className={offerStyles.detailCard}>
                                        <div className={offerStyles.detailIcon}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <line x1="12" y1="1" x2="12" y2="23" />
                                                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className={offerStyles.detailLabel}>Compensation</div>
                                            <div className={offerStyles.detailValue}>{offer.salary}</div>
                                        </div>
                                    </div>

                                    <div className={offerStyles.detailCard}>
                                        <div className={offerStyles.detailIcon}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                                <line x1="16" y1="2" x2="16" y2="6" />
                                                <line x1="8" y1="2" x2="8" y2="6" />
                                                <line x1="3" y1="10" x2="21" y2="10" />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className={offerStyles.detailLabel}>Start Date</div>
                                            <div className={offerStyles.detailValue}>{offer.startDate}</div>
                                        </div>
                                    </div>

                                    <div className={offerStyles.detailCard}>
                                        <div className={offerStyles.detailIcon}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <circle cx="12" cy="12" r="10" />
                                                <polyline points="12 6 12 12 16 14" />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className={offerStyles.detailLabel}>Expires In</div>
                                            <div className={offerStyles.detailValue}>{offer.expiresIn}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className={offerStyles.benefitsSection}>
                                    <h4>Benefits Package</h4>
                                    <div className={offerStyles.benefitsList}>
                                        {offer.benefits.map((benefit, index) => (
                                            <div key={index} className={offerStyles.benefitItem}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                                    <polyline points="22 4 12 14.01 9 11.01" />
                                                </svg>
                                                {benefit}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {offer.status === 'pending' && (
                                    <div className={offerStyles.offerActions}>
                                        <button className="btn btn-secondary">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                <polyline points="14 2 14 8 20 8" />
                                            </svg>
                                            View Full Offer Letter
                                        </button>
                                        <button className="btn btn-ghost">Decline Offer</button>
                                        <button
                                            className="btn btn-success"
                                            onClick={() => handleAcceptOffer(offer.id)}
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                                <polyline points="22 4 12 14.01 9 11.01" />
                                            </svg>
                                            Accept & Sign
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                        </div>
                        <h3 className="empty-state-title">No offers yet</h3>
                        <p className="empty-state-description">
                            When you receive job offers, they'll appear here.
                        </p>
                    </div>
                )}

                {/* Sign Modal */}
                {showSignModal && (
                    <div className={`modal-overlay open`}>
                        <div className="modal">
                            <div className="modal-header">
                                <h3 className="modal-title">Accept Offer</h3>
                                <button className="modal-close" onClick={() => setShowSignModal(false)}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="18" y1="6" x2="6" y2="18" />
                                        <line x1="6" y1="6" x2="18" y2="18" />
                                    </svg>
                                </button>
                            </div>
                            <div className="modal-body">
                                <p style={{ marginBottom: 'var(--spacing-lg)' }}>
                                    By signing below, you confirm that you accept the offer from TechCorp Inc.
                                    for the position of Senior Frontend Developer.
                                </p>
                                <div className={offerStyles.signatureBox}>
                                    <div className={offerStyles.signaturePlaceholder}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M12 19l7-7 3 3-7 7-3-3z" />
                                            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                                            <path d="M2 2l7.586 7.586" />
                                            <circle cx="11" cy="11" r="2" />
                                        </svg>
                                        Click to add your signature
                                    </div>
                                </div>
                                <label className="form-checkbox" style={{ marginTop: 'var(--spacing-md)' }}>
                                    <input type="checkbox" />
                                    I have read and agree to the terms of the offer letter
                                </label>
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowSignModal(false)}>
                                    Cancel
                                </button>
                                <button className="btn btn-success">
                                    Sign & Accept Offer
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
