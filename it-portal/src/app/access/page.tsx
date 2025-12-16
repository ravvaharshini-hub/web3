'use client';

import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './access.module.css';

export default function AccessPage() {
    const accessRequests = [
        { id: '1', candidate: 'Vikram Patel', avatar: 'VP', role: 'DevOps Engineer', service: 'AWS Console', status: 'pending', requestedBy: 'Harika (HR)', date: 'Dec 9, 2024' },
        { id: '2', candidate: 'Sneha Reddy', avatar: 'SR', role: 'QA Engineer', service: 'GitHub', status: 'approved', requestedBy: 'Priya (HR)', date: 'Dec 8, 2024' },
        { id: '3', candidate: 'Priya Sharma', avatar: 'PS', role: 'Product Manager', service: 'Jira Admin', status: 'pending', requestedBy: 'Harika (HR)', date: 'Dec 8, 2024' },
        { id: '4', candidate: 'Rohit Kumar', avatar: 'RK', role: 'Backend Developer', service: 'Database Access', status: 'approved', requestedBy: 'Priya (HR)', date: 'Dec 7, 2024' },
    ];

    const services = [
        { name: 'VPN', users: 45, icon: '🔐' },
        { name: 'Slack', users: 52, icon: '💬' },
        { name: 'GitHub', users: 38, icon: '🐙' },
        { name: 'AWS Console', users: 12, icon: '☁️' },
        { name: 'Jira', users: 48, icon: '📋' },
        { name: 'Company Portal', users: 55, icon: '🏢' },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Access Management" breadcrumb="IT Portal / Access" />

            <main className={styles.main}>
                <div className={styles.content}>
                    {/* Services Overview */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Services Overview</h2>
                        <div className={styles.servicesGrid}>
                            {services.map((service, index) => (
                                <div key={index} className={styles.serviceCard}>
                                    <span className={styles.serviceIcon}>{service.icon}</span>
                                    <div className={styles.serviceInfo}>
                                        <h4>{service.name}</h4>
                                        <p>{service.users} active users</p>
                                    </div>
                                    <button className="btn btn-ghost btn-sm">Manage</button>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Access Requests */}
                    <section className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Access Requests</h2>
                        </div>
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Candidate</th>
                                        <th>Role</th>
                                        <th>Service</th>
                                        <th>Requested By</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {accessRequests.map((request) => (
                                        <tr key={request.id}>
                                            <td>
                                                <div className={styles.candidateCell}>
                                                    <div className="avatar avatar-sm">{request.avatar}</div>
                                                    <span>{request.candidate}</span>
                                                </div>
                                            </td>
                                            <td>{request.role}</td>
                                            <td><span className={styles.serviceName}>{request.service}</span></td>
                                            <td>{request.requestedBy}</td>
                                            <td>{request.date}</td>
                                            <td>
                                                <span className={`badge ${request.status === 'approved' ? 'badge-success' : 'badge-pending'}`}>
                                                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                                </span>
                                            </td>
                                            <td>
                                                {request.status === 'pending' ? (
                                                    <div className={styles.actions}>
                                                        <button className="btn btn-success btn-sm">Approve</button>
                                                        <button className="btn btn-ghost btn-sm">Deny</button>
                                                    </div>
                                                ) : (
                                                    <button className="btn btn-ghost btn-sm">Revoke</button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
