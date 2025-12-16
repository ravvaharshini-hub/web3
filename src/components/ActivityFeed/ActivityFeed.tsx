import styles from "./ActivityFeed.module.css";

const activities = [
    {
        id: 1,
        user: "John Doe",
        action: "created a new project",
        target: "Marketing Campaign",
        time: "2 minutes ago",
        avatar: "JD",
        type: "create",
    },
    {
        id: 2,
        user: "Sarah Smith",
        action: "completed task",
        target: "User Research",
        time: "15 minutes ago",
        avatar: "SS",
        type: "complete",
    },
    {
        id: 3,
        user: "Mike Johnson",
        action: "commented on",
        target: "Q4 Report",
        time: "1 hour ago",
        avatar: "MJ",
        type: "comment",
    },
    {
        id: 4,
        user: "Emily Davis",
        action: "uploaded",
        target: "Design Assets",
        time: "3 hours ago",
        avatar: "ED",
        type: "upload",
    },
    {
        id: 5,
        user: "Alex Wilson",
        action: "joined team",
        target: "Development",
        time: "5 hours ago",
        avatar: "AW",
        type: "join",
    },
];

const typeIcons: Record<string, JSX.Element> = {
    create: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
    ),
    complete: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
        </svg>
    ),
    comment: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
    ),
    upload: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
    ),
    join: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="8.5" cy="7" r="4" />
            <line x1="20" y1="8" x2="20" y2="14" />
            <line x1="23" y1="11" x2="17" y2="11" />
        </svg>
    ),
};

export default function ActivityFeed() {
    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h3 className={styles.title}>Recent Activity</h3>
                <button className={styles.viewAllBtn}>View All</button>
            </div>
            <div className={styles.activityList}>
                {activities.map((activity, index) => (
                    <div
                        key={activity.id}
                        className={styles.activityItem}
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className={styles.avatar}>
                            <span>{activity.avatar}</span>
                        </div>
                        <div className={styles.activityContent}>
                            <p className={styles.activityText}>
                                <strong>{activity.user}</strong> {activity.action}{" "}
                                <span className={styles.target}>{activity.target}</span>
                            </p>
                            <span className={styles.activityTime}>{activity.time}</span>
                        </div>
                        <div className={`${styles.typeIcon} ${styles[activity.type]}`}>
                            {typeIcons[activity.type]}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
