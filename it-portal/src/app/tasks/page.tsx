'use client';

import { useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './tasks.module.css';

type TaskStatus = 'all' | 'pending' | 'in-progress' | 'completed';

interface Task {
    id: string;
    candidate: string;
    avatar: string;
    role: string;
    joiningDate: string;
    hrContact: string;
    documentsVerified: boolean;
    status: TaskStatus;
    progress: number;
    device: string;
}

export default function TasksPage() {
    const [activeTab, setActiveTab] = useState<TaskStatus>('pending');

    const tasks: Task[] = [
        { id: '1', candidate: 'Sneha Reddy', avatar: 'SR', role: 'QA Engineer', joiningDate: 'Dec 15, 2024', hrContact: 'Harika', documentsVerified: true, status: 'pending', progress: 0, device: 'MacBook Pro' },
        { id: '2', candidate: 'Rohit Kumar', avatar: 'RK', role: 'Backend Developer', joiningDate: 'Dec 15, 2024', hrContact: 'Priya', documentsVerified: true, status: 'pending', progress: 0, device: 'Dell Laptop' },
        { id: '3', candidate: 'Anita Singh', avatar: 'AS', role: 'UI Designer', joiningDate: 'Dec 18, 2024', hrContact: 'Harika', documentsVerified: false, status: 'pending', progress: 0, device: 'MacBook Pro' },
        { id: '4', candidate: 'Vikram Patel', avatar: 'VP', role: 'DevOps Engineer', joiningDate: 'Dec 12, 2024', hrContact: 'Priya', documentsVerified: true, status: 'in-progress', progress: 75, device: 'MacBook Pro' },
        { id: '5', candidate: 'Priya Sharma', avatar: 'PS', role: 'Product Manager', joiningDate: 'Dec 12, 2024', hrContact: 'Harika', documentsVerified: true, status: 'in-progress', progress: 40, device: 'Dell Laptop' },
        { id: '6', candidate: 'Rahul Verma', avatar: 'RV', role: 'Software Engineer', joiningDate: 'Dec 5, 2024', hrContact: 'Priya', documentsVerified: true, status: 'completed', progress: 100, device: 'MacBook Pro' },
        { id: '7', candidate: 'Meena Iyer', avatar: 'MI', role: 'Data Analyst', joiningDate: 'Dec 3, 2024', hrContact: 'Harika', documentsVerified: true, status: 'completed', progress: 100, device: 'Dell Laptop' },
    ];

    const filteredTasks = activeTab === 'all' ? tasks : tasks.filter(t => t.status === activeTab);

    const tabs: { key: TaskStatus; label: string; count: number }[] = [
        { key: 'pending', label: 'Pending', count: tasks.filter(t => t.status === 'pending').length },
        { key: 'in-progress', label: 'In Progress', count: tasks.filter(t => t.status === 'in-progress').length },
        { key: 'completed', label: 'Completed', count: tasks.filter(t => t.status === 'completed').length },
        { key: 'all', label: 'All Tasks', count: tasks.length },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Provisioning Tasks" breadcrumb="IT Portal / Tasks" />

            <main className={styles.main}>
                <div className={styles.content}>
                    <div className={styles.pageHeader}>
                        <div>
                            <h2>All Provisioning Tasks</h2>
                            <p className={styles.pageDesc}>Manage IT provisioning for new hires</p>
                        </div>
                    </div>

                    <div className={styles.tabs}>
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                className={`${styles.tab} ${activeTab === tab.key ? styles.active : ''}`}
                                onClick={() => setActiveTab(tab.key)}
                            >
                                {tab.label}
                                <span className={styles.tabCount}>{tab.count}</span>
                            </button>
                        ))}
                    </div>

                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Candidate</th>
                                    <th>Role</th>
                                    <th>Joining Date</th>
                                    <th>Device</th>
                                    <th>HR Contact</th>
                                    <th>Documents</th>
                                    <th>Progress</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTasks.map((task) => (
                                    <tr key={task.id}>
                                        <td>
                                            <div className={styles.candidateCell}>
                                                <div className="avatar avatar-sm">{task.avatar}</div>
                                                <span className={styles.candidateName}>{task.candidate}</span>
                                            </div>
                                        </td>
                                        <td>{task.role}</td>
                                        <td>{task.joiningDate}</td>
                                        <td>{task.device}</td>
                                        <td>{task.hrContact}</td>
                                        <td>
                                            <span className={`badge ${task.documentsVerified ? 'badge-success' : 'badge-pending'}`}>
                                                {task.documentsVerified ? 'Verified' : 'Pending'}
                                            </span>
                                        </td>
                                        <td>
                                            <div className={styles.progressCell}>
                                                <div className="progress-bar" style={{ width: '80px' }}>
                                                    <div className="progress-fill" style={{ width: `${task.progress}%` }}></div>
                                                </div>
                                                <span>{task.progress}%</span>
                                            </div>
                                        </td>
                                        <td>
                                            <Link
                                                href={`/tasks/${task.id}`}
                                                className={`btn btn-sm ${task.status === 'completed' ? 'btn-ghost' : 'btn-primary'}`}
                                            >
                                                {task.status === 'completed' ? 'View' : task.status === 'in-progress' ? 'Continue' : 'Start'}
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
