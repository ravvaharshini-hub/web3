'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './orientation.module.css';

interface OrientationSession {
    id: string;
    name: string;
    date: string;
    time: string;
    type: 'virtual' | 'in-person';
    location: string;
    attendees: { id: string; name: string; avatar: string }[];
    capacity: number;
}

export default function OrientationPage() {
    const [showScheduleModal, setShowScheduleModal] = useState(false);

    const sessions: OrientationSession[] = [
        {
            id: '1',
            name: 'New Hire Orientation',
            date: 'Dec 15, 2024',
            time: '9:00 AM - 12:00 PM',
            type: 'in-person',
            location: 'Conference Room A',
            attendees: [
                { id: '1', name: 'John Smith', avatar: 'JS' },
                { id: '2', name: 'Emily Chen', avatar: 'EC' },
                { id: '3', name: 'David Lee', avatar: 'DL' },
                { id: '4', name: 'Anna Kim', avatar: 'AK' },
                { id: '5', name: 'Robert Wilson', avatar: 'RW' },
            ],
            capacity: 10
        },
        {
            id: '2',
            name: 'Engineering Onboarding',
            date: 'Dec 18, 2024',
            time: '10:00 AM - 2:00 PM',
            type: 'virtual',
            location: 'Zoom Meeting',
            attendees: [
                { id: '1', name: 'Michael Brown', avatar: 'MB' },
                { id: '2', name: 'Sarah Wilson', avatar: 'SW' },
                { id: '3', name: 'James Miller', avatar: 'JM' },
            ],
            capacity: 15
        },
        {
            id: '3',
            name: 'New Hire Orientation',
            date: 'Dec 20, 2024',
            time: '9:00 AM - 12:00 PM',
            type: 'in-person',
            location: 'Conference Room B',
            attendees: [
                { id: '1', name: 'Lisa Anderson', avatar: 'LA' },
                { id: '2', name: 'Kevin Park', avatar: 'KP' },
                { id: '3', name: 'Nancy White', avatar: 'NW' },
                { id: '4', name: 'Tom Harris', avatar: 'TH' },
            ],
            capacity: 10
        },
    ];

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Orientation" breadcrumb="HR Portal / Orientation" />

            <main className={styles.main}>
                <div className={styles.content}>
                    {/* Page Header */}
                    <div className={styles.pageHeader}>
                        <div>
                            <h2>Orientation Sessions</h2>
                            <p className={styles.pageDesc}>Schedule and manage orientation sessions for new hires</p>
                        </div>
                        <button className="btn btn-primary" onClick={() => setShowScheduleModal(true)}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            Schedule Session
                        </button>
                    </div>

                    {/* Sessions Grid */}
                    <div className={styles.sessionsGrid}>
                        {sessions.map((session) => (
                            <div key={session.id} className={styles.sessionCard}>
                                <div className={styles.sessionHeader}>
                                    <div className={styles.dateBox}>
                                        <span className={styles.dateDay}>{session.date.split(' ')[1].replace(',', '')}</span>
                                        <span className={styles.dateMonth}>{session.date.split(' ')[0]}</span>
                                    </div>
                                    <div className={styles.sessionInfo}>
                                        <h3 className={styles.sessionName}>{session.name}</h3>
                                        <div className={styles.sessionTime}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <circle cx="12" cy="12" r="10" />
                                                <polyline points="12 6 12 12 16 14" />
                                            </svg>
                                            {session.time}
                                        </div>
                                    </div>
                                    <span className={`badge ${session.type === 'virtual' ? 'badge-info' : 'badge-success'}`}>
                                        {session.type === 'virtual' ? 'Virtual' : 'In-Person'}
                                    </span>
                                </div>

                                <div className={styles.sessionDetails}>
                                    <div className={styles.detailRow}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                        <span>{session.location}</span>
                                    </div>
                                    <div className={styles.detailRow}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                        </svg>
                                        <span>{session.attendees.length} / {session.capacity} attendees</span>
                                    </div>
                                </div>

                                <div className={styles.attendeesSection}>
                                    <div className={styles.attendeesLabel}>Attendees</div>
                                    <div className={styles.attendeesList}>
                                        {session.attendees.slice(0, 4).map((attendee) => (
                                            <div key={attendee.id} className={styles.attendeeAvatar} title={attendee.name}>
                                                {attendee.avatar}
                                            </div>
                                        ))}
                                        {session.attendees.length > 4 && (
                                            <div className={styles.moreAttendees}>
                                                +{session.attendees.length - 4}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className={styles.sessionActions}>
                                    <button className="btn btn-secondary btn-sm">Add Attendees</button>
                                    <button className="btn btn-ghost btn-sm">View Details</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
