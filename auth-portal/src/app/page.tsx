'use client';

import Link from 'next/link';
import styles from './page.module.css';

interface RoleCard {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    href: string;
    color: string;
}

export default function HomePage() {
    const roles: RoleCard[] = [
        {
            id: 'admin',
            title: 'Admin Portal',
            description: 'System administration and user management',
            href: '/login/admin',
            color: '#4F46E5',
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                </svg>
            ),
        },
        {
            id: 'hr',
            title: 'HR Portal',
            description: 'Onboarding and document management',
            href: '/login/hr',
            color: '#0D9488',
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
        },
        {
            id: 'candidate',
            title: 'Candidate Portal',
            description: 'Job applications and onboarding progress',
            href: '/login/candidate',
            color: '#2563EB',
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                </svg>
            ),
        },
        {
            id: 'it',
            title: 'IT Team Portal',
            description: 'Equipment and access provisioning',
            href: '/login/it',
            color: '#7C3AED',
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
            ),
        },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                {/* Logo */}
                <div className={styles.logoSection}>
                    <div className="logo">
                        <div className="logo-icon">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 2a10 10 0 0 1 10 10" />
                                <path d="M12 2a10 10 0 0 0-10 10" />
                                <circle cx="12" cy="12" r="4" />
                            </svg>
                        </div>
                        <span className="logo-text">Lokachakra</span>
                    </div>
                </div>

                {/* Header */}
                <div className={styles.header}>
                    <h1>Welcome to Lokachakra</h1>
                    <p>Select your portal to continue</p>
                </div>

                {/* Role Cards */}
                <div className={styles.cardsGrid}>
                    {roles.map((role) => (
                        <Link
                            key={role.id}
                            href={role.href}
                            className={styles.roleCard}
                            style={{ '--role-color': role.color } as React.CSSProperties}
                        >
                            <div className={styles.cardIcon}>
                                {role.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{role.title}</h3>
                            <p className={styles.cardDescription}>{role.description}</p>
                            <div className={styles.cardArrow}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Footer */}
                <div className={styles.footer}>
                    <p>© 2024 Lokachakra. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
}
