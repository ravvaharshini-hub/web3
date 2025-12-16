import styles from "./QuickActions.module.css";

const actions = [
    {
        label: "Create Project",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                <line x1="12" y1="11" x2="12" y2="17" />
                <line x1="9" y1="14" x2="15" y2="14" />
            </svg>
        ),
        color: "primary",
    },
    {
        label: "Add User",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
        ),
        color: "success",
    },
    {
        label: "Generate Report",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
            </svg>
        ),
        color: "accent",
    },
    {
        label: "Schedule Meeting",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
        ),
        color: "secondary",
    },
];

export default function QuickActions() {
    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h3 className={styles.title}>Quick Actions</h3>
            </div>
            <div className={styles.actionGrid}>
                {actions.map((action, index) => (
                    <button
                        key={action.label}
                        className={`${styles.actionBtn} ${styles[action.color]}`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <span className={styles.actionIcon}>{action.icon}</span>
                        <span className={styles.actionLabel}>{action.label}</span>
                    </button>
                ))}
            </div>

            <div className={styles.progressSection}>
                <div className={styles.progressHeader}>
                    <span className={styles.progressLabel}>Monthly Goal</span>
                    <span className={styles.progressValue}>78%</span>
                </div>
                <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: "78%" }} />
                </div>
                <p className={styles.progressText}>
                    22% more to reach your monthly target
                </p>
            </div>
        </div>
    );
}
