'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './tasks.module.css';

type TaskStatus = 'all' | 'pending' | 'in-progress' | 'completed';
type TaskType = 'laptop' | 'email' | 'badge' | 'parking' | 'software' | 'other';

interface Task {
    id: string;
    type: TaskType;
    title: string;
    candidate: string;
    assignedTo: string;
    department: string;
    status: TaskStatus;
    dueDate: string;
    createdAt: string;
}

export default function TasksPage() {
    const [activeStatus, setActiveStatus] = useState<TaskStatus>('pending');
    const [showCreateModal, setShowCreateModal] = useState(false);

    const tasks: Task[] = [
        { id: '1', type: 'laptop', title: 'Provision MacBook Pro', candidate: 'John Smith', assignedTo: 'IT Team', department: 'IT', status: 'pending', dueDate: 'Dec 12, 2024', createdAt: 'Dec 8, 2024' },
        { id: '2', type: 'email', title: 'Create Email Account', candidate: 'John Smith', assignedTo: 'IT Team', department: 'IT', status: 'pending', dueDate: 'Dec 12, 2024', createdAt: 'Dec 8, 2024' },
        { id: '3', type: 'badge', title: 'Create Access Badge', candidate: 'Sarah Wilson', assignedTo: 'Facilities', department: 'Admin', status: 'in-progress', dueDate: 'Dec 10, 2024', createdAt: 'Dec 6, 2024' },
        { id: '4', type: 'software', title: 'Install Dev Tools', candidate: 'Sarah Wilson', assignedTo: 'IT Team', department: 'IT', status: 'in-progress', dueDate: 'Dec 11, 2024', createdAt: 'Dec 6, 2024' },
        { id: '5', type: 'parking', title: 'Assign Parking Spot', candidate: 'Lisa Anderson', assignedTo: 'Facilities', department: 'Admin', status: 'completed', dueDate: 'Dec 8, 2024', createdAt: 'Dec 5, 2024' },
        { id: '6', type: 'email', title: 'Create Email Account', candidate: 'Lisa Anderson', assignedTo: 'IT Team', department: 'IT', status: 'completed', dueDate: 'Dec 8, 2024', createdAt: 'Dec 5, 2024' },
    ];

    const filteredTasks = activeStatus === 'all' ? tasks : tasks.filter(t => t.status === activeStatus);

    const typeIcons: Record<TaskType, React.ReactNode> = {
        laptop: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="2" y1="20" x2="22" y2="20" /></svg>,
        email: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
        badge: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><circle cx="12" cy="14" r="3" /></svg>,
        parking: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M9 17V7h4a3 3 0 0 1 0 6H9" /></svg>,
        software: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
        other: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>,
    };

    const statusTabs: { key: TaskStatus; label: string }[] = [
        { key: 'pending', label: 'Pending' },
        { key: 'in-progress', label: 'In Progress' },
        { key: 'completed', label: 'Completed' },
        { key: 'all', label: 'All Tasks' },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="IT/Admin Tasks" breadcrumb="HR Portal / Tasks" />

            <main className={styles.main}>
                <div className={styles.content}>
                    {/* Page Header */}
                    <div className={styles.pageHeader}>
                        <div>
                            <h2>Task Management</h2>
                            <p className={styles.pageDesc}>Create and track IT and Admin tasks for onboarding</p>
                        </div>
                        <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            Create Task
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className={styles.tabs}>
                        {statusTabs.map((tab) => (
                            <button
                                key={tab.key}
                                className={`${styles.tab} ${activeStatus === tab.key ? styles.active : ''}`}
                                onClick={() => setActiveStatus(tab.key)}
                            >
                                {tab.label}
                                <span className={styles.tabCount}>
                                    {tab.key === 'all' ? tasks.length : tasks.filter(t => t.status === tab.key).length}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Tasks Grid */}
                    <div className={styles.tasksGrid}>
                        {filteredTasks.map((task) => (
                            <div key={task.id} className={styles.taskCard}>
                                <div className={styles.taskHeader}>
                                    <div className={`${styles.taskIcon} ${styles[task.type]}`}>
                                        {typeIcons[task.type]}
                                    </div>
                                    <span className={`badge ${task.status === 'completed' ? 'badge-success' :
                                            task.status === 'in-progress' ? 'badge-info' : 'badge-pending'
                                        }`}>
                                        {task.status === 'in-progress' ? 'In Progress' : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                                    </span>
                                </div>
                                <h4 className={styles.taskTitle}>{task.title}</h4>
                                <div className={styles.taskMeta}>
                                    <div className={styles.metaItem}>
                                        <span className={styles.metaLabel}>For:</span>
                                        <span>{task.candidate}</span>
                                    </div>
                                    <div className={styles.metaItem}>
                                        <span className={styles.metaLabel}>Assigned:</span>
                                        <span>{task.assignedTo}</span>
                                    </div>
                                    <div className={styles.metaItem}>
                                        <span className={styles.metaLabel}>Due:</span>
                                        <span>{task.dueDate}</span>
                                    </div>
                                </div>
                                <div className={styles.taskActions}>
                                    {task.status === 'pending' && (
                                        <button className="btn btn-primary btn-sm">Start</button>
                                    )}
                                    {task.status === 'in-progress' && (
                                        <button className="btn btn-success btn-sm">Complete</button>
                                    )}
                                    <button className="btn btn-ghost btn-sm">View Details</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredTasks.length === 0 && (
                        <div className="empty-state">
                            <div className="empty-state-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                            </div>
                            <h3 className="empty-state-title">No tasks found</h3>
                            <p className="empty-state-description">No tasks match the selected filter.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
