'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../../portal.module.css';
import profileStyles from './profile.module.css';

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState('personal');

    return (
        <div className={styles.portalLayout}>
            <Sidebar role="candidate" />

            <main className={styles.portalContent}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>My Profile</h1>
                    <p className={styles.pageDescription}>Manage your personal information and preferences</p>
                </div>

                <div className={profileStyles.profileContainer}>
                    {/* Profile Header */}
                    <div className={profileStyles.profileHeader}>
                        <div className={profileStyles.avatarSection}>
                            <div className={profileStyles.avatar}>JD</div>
                            <button className={profileStyles.avatarEdit}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 20h9" />
                                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                                </svg>
                            </button>
                        </div>
                        <div className={profileStyles.headerInfo}>
                            <h2>John Doe</h2>
                            <p>Senior Frontend Developer</p>
                            <div className={profileStyles.headerMeta}>
                                <span>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                    San Francisco, CA
                                </span>
                                <span>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                    john.doe@email.com
                                </span>
                            </div>
                        </div>
                        <div className={profileStyles.profileCompletion}>
                            <div className={profileStyles.completionLabel}>Profile Strength</div>
                            <div className={profileStyles.completionBar}>
                                <div className={profileStyles.completionFill} style={{ width: '85%' }}></div>
                            </div>
                            <div className={profileStyles.completionPercent}>85% Complete</div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className={profileStyles.tabs}>
                        {['personal', 'experience', 'skills', 'documents'].map((tab) => (
                            <button
                                key={tab}
                                className={`${profileStyles.tab} ${activeTab === tab ? profileStyles.active : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className={profileStyles.tabContent}>
                        {activeTab === 'personal' && (
                            <form className={profileStyles.form}>
                                <div className={profileStyles.formGrid}>
                                    <div className="form-group">
                                        <label className="form-label">First Name</label>
                                        <input type="text" className="form-input" defaultValue="John" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Last Name</label>
                                        <input type="text" className="form-input" defaultValue="Doe" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email</label>
                                        <input type="email" className="form-input" defaultValue="john.doe@email.com" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Phone</label>
                                        <input type="tel" className="form-input" defaultValue="+1 (555) 123-4567" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Location</label>
                                        <input type="text" className="form-input" defaultValue="San Francisco, CA" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">LinkedIn</label>
                                        <input type="url" className="form-input" defaultValue="linkedin.com/in/johndoe" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Bio</label>
                                    <textarea className="form-textarea" rows={4} defaultValue="Passionate frontend developer with 8+ years of experience building scalable web applications. Specialized in React, TypeScript, and modern CSS." />
                                </div>
                                <div className={profileStyles.formActions}>
                                    <button type="button" className="btn btn-secondary">Cancel</button>
                                    <button type="submit" className="btn btn-primary">Save Changes</button>
                                </div>
                            </form>
                        )}

                        {activeTab === 'experience' && (
                            <div className={profileStyles.experienceList}>
                                <div className={profileStyles.experienceItem}>
                                    <div className={profileStyles.expLogo}>TC</div>
                                    <div className={profileStyles.expInfo}>
                                        <h4>Senior Frontend Developer</h4>
                                        <p className={profileStyles.expCompany}>TechStartup Inc.</p>
                                        <p className={profileStyles.expDates}>Jan 2021 - Present · 3 yrs</p>
                                        <p className={profileStyles.expDescription}>Led frontend architecture for the main product, implemented design system, mentored junior developers.</p>
                                    </div>
                                    <button className="btn btn-ghost btn-sm">Edit</button>
                                </div>
                                <div className={profileStyles.experienceItem}>
                                    <div className={profileStyles.expLogo}>WC</div>
                                    <div className={profileStyles.expInfo}>
                                        <h4>Frontend Developer</h4>
                                        <p className={profileStyles.expCompany}>WebCompany LLC</p>
                                        <p className={profileStyles.expDates}>Jun 2018 - Dec 2020 · 2 yrs 7 mos</p>
                                        <p className={profileStyles.expDescription}>Developed responsive web applications using React and Vue.js.</p>
                                    </div>
                                    <button className="btn btn-ghost btn-sm">Edit</button>
                                </div>
                                <button className="btn btn-outline" style={{ width: '100%' }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="12" y1="5" x2="12" y2="19" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                    Add Experience
                                </button>
                            </div>
                        )}

                        {activeTab === 'skills' && (
                            <div className={profileStyles.skillsSection}>
                                <div className={profileStyles.skillsList}>
                                    {['React', 'TypeScript', 'JavaScript', 'Next.js', 'CSS/SCSS', 'Node.js', 'GraphQL', 'Git'].map((skill) => (
                                        <div key={skill} className={profileStyles.skillTag}>
                                            {skill}
                                            <button className={profileStyles.skillRemove}>×</button>
                                        </div>
                                    ))}
                                </div>
                                <div className={profileStyles.addSkill}>
                                    <input type="text" className="form-input" placeholder="Add a skill..." />
                                    <button className="btn btn-primary">Add</button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'documents' && (
                            <div className={profileStyles.documentsList}>
                                <div className={profileStyles.documentItem}>
                                    <div className={profileStyles.docIcon}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <polyline points="14 2 14 8 20 8" />
                                        </svg>
                                    </div>
                                    <div className={profileStyles.docInfo}>
                                        <div className={profileStyles.docName}>Resume_JohnDoe.pdf</div>
                                        <div className={profileStyles.docMeta}>Uploaded Dec 1, 2024 · 245 KB</div>
                                    </div>
                                    <button className="btn btn-ghost btn-sm">Download</button>
                                </div>
                                <button className="btn btn-outline" style={{ width: '100%' }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                        <polyline points="17 8 12 3 7 8" />
                                        <line x1="12" y1="3" x2="12" y2="15" />
                                    </svg>
                                    Upload Document
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
