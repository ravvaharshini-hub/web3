'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './Header.module.css';

interface HeaderProps {
    isLoggedIn?: boolean;
    userRole?: 'candidate' | 'employer';
    userName?: string;
}

export default function Header({ isLoggedIn = false, userRole, userName }: HeaderProps) {
    const [showNotifications, setShowNotifications] = useState(false);

    return (
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                <div className={styles.logoIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a10 10 0 0 1 10 10" />
                        <path d="M12 2a10 10 0 0 0-10 10" />
                        <circle cx="12" cy="12" r="4" />
                    </svg>
                </div>
                <span className={styles.logoText}>Lokachakra</span>
            </Link>

            {!isLoggedIn && (
                <nav className={styles.nav}>
                    <Link href="/#features" className={styles.navLink}>Features</Link>
                    <Link href="/#how-it-works" className={styles.navLink}>How It Works</Link>
                    <Link href="/#for-employers" className={styles.navLink}>For Employers</Link>
                    <Link href="/#for-candidates" className={styles.navLink}>For Candidates</Link>
                </nav>
            )}

            {isLoggedIn && userRole && (
                <nav className={styles.nav}>
                    {userRole === 'candidate' ? (
                        <>
                            <Link href="/candidate" className={styles.navLink}>Dashboard</Link>
                            <Link href="/candidate/applications" className={styles.navLink}>Applications</Link>
                            <Link href="/candidate/offers" className={styles.navLink}>Offers</Link>
                            <Link href="/candidate/messages" className={styles.navLink}>Messages</Link>
                        </>
                    ) : (
                        <>
                            <Link href="/employer" className={styles.navLink}>Dashboard</Link>
                            <Link href="/employer/jobs" className={styles.navLink}>Jobs</Link>
                            <Link href="/employer/candidates" className={styles.navLink}>Candidates</Link>
                            <Link href="/employer/analytics" className={styles.navLink}>Analytics</Link>
                        </>
                    )}
                </nav>
            )}

            <div className={styles.headerRight}>
                {isLoggedIn ? (
                    <>
                        <button
                            className={styles.notificationBtn}
                            onClick={() => setShowNotifications(!showNotifications)}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className={styles.notificationDot}></span>
                        </button>

                        <div className={styles.userMenu}>
                            <div className={styles.userAvatar}>
                                {userName ? userName.charAt(0).toUpperCase() : 'U'}
                            </div>
                            <div>
                                <div className={styles.userName}>{userName || 'User'}</div>
                                <div className={styles.userRole}>
                                    {userRole === 'candidate' ? 'Candidate' : 'Employer'}
                                </div>
                            </div>
                            <svg className={styles.chevron} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </div>
                    </>
                ) : (
                    <div className={styles.authButtons}>
                        <Link href="/login" className="btn btn-ghost">Log In</Link>
                        <Link href="/register" className="btn btn-primary">Get Started</Link>
                    </div>
                )}
            </div>
        </header>
    );
}
