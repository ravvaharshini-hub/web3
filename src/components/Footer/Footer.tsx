import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContent}>
                <div className={styles.footerGrid}>
                    <div className={styles.footerBrand}>
                        <Link href="/" className={styles.footerLogo}>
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
                        <p className={styles.footerDescription}>
                            Connecting talent with opportunities. The modern platform for talent engagement,
                            acquisition, and gig work management.
                        </p>
                        <div className={styles.socialLinks}>
                            <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                    <rect x="2" y="9" width="4" height="12" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                            </a>
                            <a href="#" className={styles.socialLink} aria-label="Twitter">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                                </svg>
                            </a>
                            <a href="#" className={styles.socialLink} aria-label="Facebook">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>For Candidates</h4>
                        <div className={styles.footerLinks}>
                            <Link href="/jobs" className={styles.footerLink}>Browse Jobs</Link>
                            <Link href="/register?role=candidate" className={styles.footerLink}>Create Profile</Link>
                            <Link href="/resources/resume" className={styles.footerLink}>Resume Tips</Link>
                            <Link href="/resources/interview" className={styles.footerLink}>Interview Prep</Link>
                        </div>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>For Employers</h4>
                        <div className={styles.footerLinks}>
                            <Link href="/register?role=employer" className={styles.footerLink}>Post a Job</Link>
                            <Link href="/pricing" className={styles.footerLink}>Pricing</Link>
                            <Link href="/solutions" className={styles.footerLink}>Solutions</Link>
                            <Link href="/enterprise" className={styles.footerLink}>Enterprise</Link>
                        </div>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>Company</h4>
                        <div className={styles.footerLinks}>
                            <Link href="/about" className={styles.footerLink}>About Us</Link>
                            <Link href="/contact" className={styles.footerLink}>Contact</Link>
                            <Link href="/blog" className={styles.footerLink}>Blog</Link>
                            <Link href="/careers" className={styles.footerLink}>Careers</Link>
                        </div>
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p className={styles.copyright}>
                        © {new Date().getFullYear()} Lokachakra. All rights reserved.
                    </p>
                    <div className={styles.footerBottomLinks}>
                        <Link href="/privacy" className={styles.footerBottomLink}>Privacy Policy</Link>
                        <Link href="/terms" className={styles.footerBottomLink}>Terms of Service</Link>
                        <Link href="/cookies" className={styles.footerBottomLink}>Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
