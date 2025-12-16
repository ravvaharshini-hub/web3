'use client';

import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../../portal.module.css';
import onboardStyles from './onboarding.module.css';

interface OnboardingStep {
    id: number;
    title: string;
    description: string;
    status: 'completed' | 'active' | 'pending';
    items?: { label: string; completed: boolean }[];
}

export default function OnboardingPage() {
    const steps: OnboardingStep[] = [
        {
            id: 1,
            title: 'Offer Accepted',
            description: 'You have successfully signed and accepted your offer letter.',
            status: 'completed',
            items: [
                { label: 'Review offer letter', completed: true },
                { label: 'Digital signature', completed: true },
                { label: 'Confirm start date', completed: true },
            ],
        },
        {
            id: 2,
            title: 'Document Submission',
            description: 'Submit required documents for employment verification.',
            status: 'completed',
            items: [
                { label: 'Government ID', completed: true },
                { label: 'Tax forms (W-4)', completed: true },
                { label: 'Direct deposit information', completed: true },
                { label: 'Emergency contact', completed: true },
            ],
        },
        {
            id: 3,
            title: 'Background Check',
            description: 'Background verification is in progress.',
            status: 'active',
            items: [
                { label: 'Identity verification', completed: true },
                { label: 'Employment history', completed: false },
                { label: 'Education verification', completed: false },
                { label: 'Reference checks', completed: false },
            ],
        },
        {
            id: 4,
            title: 'IT Setup',
            description: 'Your equipment and accounts will be prepared.',
            status: 'pending',
            items: [
                { label: 'Email account creation', completed: false },
                { label: 'Laptop assignment', completed: false },
                { label: 'Software access', completed: false },
                { label: 'VPN setup', completed: false },
            ],
        },
        {
            id: 5,
            title: 'Orientation',
            description: 'Complete your onboarding orientation.',
            status: 'pending',
            items: [
                { label: 'Company policies review', completed: false },
                { label: 'Team introduction', completed: false },
                { label: 'Benefits enrollment', completed: false },
                { label: 'Training schedule', completed: false },
            ],
        },
        {
            id: 6,
            title: 'Day One Ready',
            description: 'You are all set to start your new role!',
            status: 'pending',
            items: [
                { label: 'First day checklist', completed: false },
                { label: 'Meet your manager', completed: false },
                { label: 'Team welcome', completed: false },
            ],
        },
    ];

    const completedSteps = steps.filter(s => s.status === 'completed').length;
    const progressPercent = (completedSteps / steps.length) * 100;

    return (
        <div className={styles.portalLayout}>
            <Sidebar
                role="candidate"
                progress={{ current: completedSteps + 1, total: steps.length, label: steps.find(s => s.status === 'active')?.title || '' }}
            />

            <main className={styles.portalContent}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>Onboarding Journey</h1>
                    <p className={styles.pageDescription}>Track your progress towards Day One at TechCorp Inc.</p>
                </div>

                {/* Progress Overview */}
                <div className={onboardStyles.progressOverview}>
                    <div className={onboardStyles.progressInfo}>
                        <div className={onboardStyles.progressLabel}>
                            <span className={onboardStyles.progressText}>Your Progress</span>
                            <span className={onboardStyles.progressPercent}>{Math.round(progressPercent)}% Complete</span>
                        </div>
                        <div className="progress-bar">
                            <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
                        </div>
                    </div>
                    <div className={onboardStyles.startDate}>
                        <div className={onboardStyles.startDateLabel}>Start Date</div>
                        <div className={onboardStyles.startDateValue}>December 15, 2024</div>
                    </div>
                </div>

                {/* What to Expect */}
                <div className={onboardStyles.expectCard}>
                    <h3>What to Expect Next</h3>
                    <p>
                        Your background check is currently in progress and typically takes 3-5 business days.
                        Once completed, we'll automatically move forward with your IT setup. You'll receive
                        an email notification when each step is completed.
                    </p>
                    <div className={onboardStyles.contactInfo}>
                        <span>Questions? Contact your HR representative:</span>
                        <a href="mailto:hr@techcorp.com">Sarah Johnson (sarah.johnson@techcorp.com)</a>
                    </div>
                </div>

                {/* Steps Timeline */}
                <div className={onboardStyles.timeline}>
                    {steps.map((step, index) => (
                        <div
                            key={step.id}
                            className={`${onboardStyles.timelineItem} ${onboardStyles[step.status]}`}
                        >
                            <div className={onboardStyles.timelineMarker}>
                                <div className={onboardStyles.markerCircle}>
                                    {step.status === 'completed' ? (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    ) : (
                                        step.id
                                    )}
                                </div>
                                {index < steps.length - 1 && <div className={onboardStyles.markerLine}></div>}
                            </div>

                            <div className={onboardStyles.timelineContent}>
                                <div className={onboardStyles.stepHeader}>
                                    <h4 className={onboardStyles.stepTitle}>{step.title}</h4>
                                    <span className={`badge ${step.status === 'completed' ? 'badge-success' : step.status === 'active' ? 'badge-pending' : 'badge-draft'}`}>
                                        {step.status === 'completed' ? 'Completed' : step.status === 'active' ? 'In Progress' : 'Pending'}
                                    </span>
                                </div>
                                <p className={onboardStyles.stepDescription}>{step.description}</p>

                                {step.items && (
                                    <div className={onboardStyles.stepItems}>
                                        {step.items.map((item, i) => (
                                            <div
                                                key={i}
                                                className={`${onboardStyles.stepItem} ${item.completed ? onboardStyles.completed : ''}`}
                                            >
                                                <div className={onboardStyles.itemCheckbox}>
                                                    {item.completed && (
                                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                                            <polyline points="20 6 9 17 4 12" />
                                                        </svg>
                                                    )}
                                                </div>
                                                {item.label}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
