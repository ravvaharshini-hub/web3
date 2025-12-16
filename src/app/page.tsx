'use client';

import Link from 'next/link';
import { useState } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import styles from './page.module.css';

export default function Home() {
    const [activeTab, setActiveTab] = useState<'candidate' | 'employer'>('candidate');

    const candidateSteps = [
        { title: 'Create Your Profile', description: 'Build a compelling profile showcasing your skills, experience, and career goals.' },
        { title: 'Discover Opportunities', description: 'Browse curated job listings and gig opportunities that match your expertise.' },
        { title: 'Apply & Connect', description: 'Submit applications and connect directly with hiring managers.' },
        { title: 'Track Progress', description: 'Monitor your applications and onboarding journey in real-time.' },
    ];

    const employerSteps = [
        { title: 'Post Your Jobs', description: 'Create detailed job postings with requirements, compensation, and work type.' },
        { title: 'Review Candidates', description: 'Browse qualified applicants and manage your talent pipeline efficiently.' },
        { title: 'Make Offers', description: 'Extend offers digitally with automated workflows and compliance.' },
        { title: 'Onboard Seamlessly', description: 'Guide new hires through a personalized onboarding experience.' },
    ];

    const features = [
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
            ),
            title: 'Smart Matching',
            description: 'AI-powered algorithm matches candidates with the perfect opportunities based on skills and preferences.',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                </svg>
            ),
            title: 'Progress Tracking',
            description: 'Real-time visibility into application status, onboarding steps, and what comes next.',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <path d="M12 18v-6" />
                    <path d="M9 15l3 3 3-3" />
                </svg>
            ),
            title: 'Digital Signatures',
            description: 'Streamlined offer acceptance with secure digital signatures and document management.',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
            ),
            title: 'Instant Communication',
            description: 'Built-in messaging with automated acknowledgements and personalized notifications.',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
            ),
            title: 'Analytics Dashboard',
            description: 'Comprehensive insights into hiring metrics, candidate pipeline, and team performance.',
        },
        {
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
            ),
            title: 'Secure & Compliant',
            description: 'Enterprise-grade security with compliance tools for background checks and documentation.',
        },
    ];

    const testimonials = [
        {
            quote: "Lokachakra transformed our hiring process. The progress tracking feature keeps candidates engaged and reduces drop-off significantly.",
            name: "Sarah Chen",
            role: "Head of Talent at TechCorp",
            initials: "SC",
        },
        {
            quote: "As a freelancer, I love how transparent the platform is. I always know where I stand in the application process.",
            name: "Marcus Johnson",
            role: "Full-Stack Developer",
            initials: "MJ",
        },
        {
            quote: "The onboarding workflow saved us countless hours. New hires feel welcomed and informed from day one.",
            name: "Emily Rodriguez",
            role: "HR Director at ScaleUp Inc",
            initials: "ER",
        },
    ];

    return (
        <main className={styles.main}>
            <Header />

            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroBackground}>
                    <div className={styles.heroOrb1}></div>
                    <div className={styles.heroOrb2}></div>
                    <div className={styles.heroOrb3}></div>
                </div>

                <div className={styles.badge}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    The Future of Talent Engagement
                </div>

                <h1 className={styles.heroTitle}>
                    Connect <span className={styles.gradient}>Talent</span> with{' '}
                    <span className={styles.gradient}>Opportunity</span>
                </h1>

                <p className={styles.heroSubtitle}>
                    The modern platform for talent acquisition, freelancing, and gig work.
                    Streamline your hiring process with smart matching, real-time progress tracking,
                    and seamless onboarding experiences.
                </p>

                <div className={styles.heroButtons}>
                    <Link href="/register?role=candidate" className={styles.primaryBtn}>
                        Find Opportunities
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </Link>
                    <Link href="/register?role=employer" className={styles.secondaryBtn}>
                        Hire Talent
                    </Link>
                </div>

                <div className={styles.heroStats}>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>50K+</div>
                        <div className={styles.statLabel}>Active Candidates</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>2,500+</div>
                        <div className={styles.statLabel}>Companies Hiring</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>95%</div>
                        <div className={styles.statLabel}>Satisfaction Rate</div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className={styles.features}>
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionBadge}>Features</span>
                    <h2 className={styles.sectionTitle}>Everything You Need to Succeed</h2>
                    <p className={styles.sectionDescription}>
                        Powerful tools designed to make talent engagement effortless for both candidates and employers.
                    </p>
                </div>

                <div className={styles.featureGrid}>
                    {features.map((feature, index) => (
                        <div key={index} className={styles.featureCard}>
                            <div className={styles.featureIcon}>{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className={styles.howItWorks}>
                <div className={styles.howItWorksContent}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>How It Works</span>
                        <h2 className={styles.sectionTitle}>Simple, Streamlined, Effective</h2>
                        <p className={styles.sectionDescription}>
                            Get started in minutes and experience a modern approach to talent engagement.
                        </p>
                    </div>

                    <div className={styles.tabs}>
                        <button
                            className={`${styles.tab} ${activeTab === 'candidate' ? styles.active : ''}`}
                            onClick={() => setActiveTab('candidate')}
                        >
                            For Candidates
                        </button>
                        <button
                            className={`${styles.tab} ${activeTab === 'employer' ? styles.active : ''}`}
                            onClick={() => setActiveTab('employer')}
                        >
                            For Employers
                        </button>
                    </div>

                    <div className={styles.steps}>
                        {(activeTab === 'candidate' ? candidateSteps : employerSteps).map((step, index) => (
                            <div key={index} className={styles.step}>
                                <div className={styles.stepNumber}>{index + 1}</div>
                                <h4>{step.title}</h4>
                                <p>{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className={styles.testimonials}>
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionBadge}>Testimonials</span>
                    <h2 className={styles.sectionTitle}>Loved by Teams Worldwide</h2>
                    <p className={styles.sectionDescription}>
                        See what candidates and employers are saying about Lokachakra.
                    </p>
                </div>

                <div className={styles.testimonialGrid}>
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className={styles.testimonialCard}>
                            <p className={styles.testimonialQuote}>"{testimonial.quote}"</p>
                            <div className={styles.testimonialAuthor}>
                                <div className={styles.authorAvatar}>{testimonial.initials}</div>
                                <div>
                                    <div className={styles.authorName}>{testimonial.name}</div>
                                    <div className={styles.authorRole}>{testimonial.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.cta}>
                <div className={styles.ctaCard}>
                    <h2>Ready to Transform Your Talent Journey?</h2>
                    <p>Join thousands of candidates and companies already using Lokachakra.</p>
                    <div className={styles.ctaButtons}>
                        <Link href="/register" className={styles.primaryBtn}>
                            Get Started Free
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </Link>
                        <Link href="/contact" className={styles.secondaryBtn}>
                            Contact Sales
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
