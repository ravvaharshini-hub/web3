import styles from "./StatsCard.module.css";

interface StatsCardProps {
    title: string;
    value: string;
    change: number;
    icon: "users" | "revenue" | "sessions" | "conversion";
    color: "primary" | "success" | "accent" | "secondary";
}

const icons = {
    users: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    ),
    revenue: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
    ),
    sessions: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
    ),
    conversion: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
        </svg>
    ),
};

export default function StatsCard({ title, value, change, icon, color }: StatsCardProps) {
    const isPositive = change >= 0;

    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <div className={`${styles.iconWrapper} ${styles[color]}`}>{icons[icon]}</div>
                <div className={`${styles.changeIndicator} ${isPositive ? styles.positive : styles.negative}`}>
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        style={{ transform: isPositive ? "rotate(0)" : "rotate(180deg)" }}
                    >
                        <polyline points="18 15 12 9 6 15" />
                    </svg>
                    <span>{Math.abs(change)}%</span>
                </div>
            </div>
            <div className={styles.cardBody}>
                <h4 className={styles.title}>{title}</h4>
                <p className={styles.value}>{value}</p>
            </div>
            <div className={`${styles.cardGlow} ${styles[color]}`} />
        </div>
    );
}
