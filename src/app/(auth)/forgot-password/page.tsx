'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from '../auth.module.css';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className={styles.authPage}>
            <div className={styles.authBackground}>
                <div className={styles.authOrb1}></div>
                <div className={styles.authOrb2}></div>
            </div>

            <div className={styles.authCard}>
                <div className={styles.authHeader}>
                    <Link href="/" className={styles.logo}>
                        <div className={styles.logoIcon}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 2a10 10 0 0 1 10 10" />
                                <path d="M12 2a10 10 0 0 0-10 10" />
                                <circle cx="12" cy="12" r="4" />
                            </svg>
                        </div>
                        <span className={styles.logoText}>Lokachakra</span>
                    </Link>

                    {!submitted ? (
                        <>
                            <h1 className={styles.authTitle}>Reset your password</h1>
                            <p className={styles.authSubtitle}>
                                Enter your email and we'll send you a link to reset your password
                            </p>
                        </>
                    ) : (
                        <div className={styles.successMessage}>
                            <div className={styles.successIcon}>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                            </div>
                            <h2 className={styles.successTitle}>Check your email</h2>
                            <p className={styles.successText}>
                                We've sent a password reset link to <strong>{email}</strong>
                            </p>
                        </div>
                    )}
                </div>

                {!submitted ? (
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <Link href="/login" className={styles.backLink}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="19" y1="12" x2="5" y2="12" />
                                <polyline points="12 19 5 12 12 5" />
                            </svg>
                            Back to login
                        </Link>

                        <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Email Address</label>
                            <div className={styles.inputWithIcon}>
                                <svg className={styles.inputIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                <input
                                    type="email"
                                    className={styles.formInput}
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            Send Reset Link
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </button>
                    </form>
                ) : (
                    <div className={styles.form}>
                        <button
                            type="button"
                            className={styles.submitBtn}
                            onClick={() => setSubmitted(false)}
                        >
                            Resend Email
                        </button>

                        <div className={styles.authFooter} style={{ marginTop: 'var(--spacing-lg)', paddingTop: 0, border: 'none' }}>
                            <p>
                                <Link href="/login">Back to login</Link>
                            </p>
                        </div>
                    </div>
                )}

                {!submitted && (
                    <div className={styles.authFooter}>
                        <p>Don't have an account? <Link href="/register">Create account</Link></p>
                    </div>
                )}
            </div>
        </div>
    );
}
