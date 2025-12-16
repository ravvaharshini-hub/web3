'use client';

import { useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './detail.module.css';

interface ChecklistItem {
    id: string;
    task: string;
    completed: boolean;
}

export default function TaskDetailPage({ params }: { params: { id: string } }) {
    // 1. Candidate Info Data
    const candidate = {
        name: 'Sneha Reddy',
        role: 'QA Engineer',
        joiningDate: 'Dec 15, 2024',
        hrContact: 'Harika (HR)',
        image: 'SR',
        docStatus: 'Verified', // Verified or Pending
    };

    // 2. Checklist State
    const [checklist, setChecklist] = useState<ChecklistItem[]>([
        { id: '1', task: 'Allocate Laptop', completed: false },
        { id: '2', task: 'Create Email ID', completed: false },
        { id: '3', task: 'Create System Login', completed: false },
        { id: '4', task: 'Assign Access Tools', completed: false },
        { id: '5', task: 'Add Tracking ID', completed: false },
    ]);

    // 3. Form Fields State
    const [laptopDetails, setLaptopDetails] = useState({ model: '', serial: '', remarks: '' });
    const [email, setEmail] = useState('');
    const [systemLogin, setSystemLogin] = useState('');
    const [accessTools, setAccessTools] = useState({
        vpn: false,
        slack: false,
        github: false,
        companyPortal: false,
        adminConsole: false,
    });
    const [shipment, setShipment] = useState({ trackingId: '', courier: '', deliveryDate: '' });

    // Mock Asset Data for Laptop Dropdown
    const laptopOptions = [
        { model: 'MacBook Pro M3', serial: 'MBP-M3-001' },
        { model: 'Dell XPS 15', serial: 'DXPS-15-002' },
        { model: 'Lenovo ThinkPad X1', serial: 'LTP-X1-003' },
    ];

    const handleLaptopSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedModel = e.target.value;
        const selectedAsset = laptopOptions.find(opt => opt.model === selectedModel);
        setLaptopDetails({
            ...laptopDetails,
            model: selectedModel,
            serial: selectedAsset ? selectedAsset.serial : '',
        });
    };

    const toggleTask = (id: string) => {
        setChecklist(prev => prev.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        ));
    };

    // Mock Sync Actions
    const handleSaveProgress = () => {
        console.log('Progress Saved:', { checklist, laptopDetails, email, systemLogin, accessTools, shipment });
        alert('Progress Saved to Server (Mock)');
    };

    const handleMarkCompleted = () => {
        const allCompleted = checklist.map(t => ({ ...t, completed: true }));
        setChecklist(allCompleted);
        alert('All tasks marked completed. Syncing with HR & Candidate Portals...');
    };

    const progress = Math.round((checklist.filter(c => c.completed).length / checklist.length) * 100);

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Task Detail" breadcrumb={`IT Portal / Tasks / ${candidate.name}`} />

            <main className={styles.main}>
                <div className={styles.content}>
                    <Link href="/" className={styles.backLink}>← Back to Dashboard</Link>

                    <div className={styles.gridContainer}>
                        {/* Left Column: Candidate Info */}
                        <div className={styles.candidateCard}>
                            <div className={styles.avatarLarge}>{candidate.image}</div>
                            <h2 className={styles.candidateName}>{candidate.name}</h2>
                            <p className={styles.candidateRole}>{candidate.role}</p>

                            <div className={styles.divider}></div>

                            <div className={styles.infoRow}>
                                <span className={styles.label}>Joining Date</span>
                                <span className={styles.value}>{candidate.joiningDate}</span>
                            </div>
                            <div className={styles.infoRow}>
                                <span className={styles.label}>HR Contact</span>
                                <span className={styles.value}>{candidate.hrContact}</span>
                            </div>
                            <div className={styles.infoRow}>
                                <span className={styles.label}>Document Status</span>
                                <span className={`badge ${candidate.docStatus === 'Verified' ? 'badge-success' : 'badge-warning'}`}>
                                    {candidate.docStatus}
                                </span>
                            </div>

                            <div className={styles.progressSection}>
                                <div className={styles.label}>Provisioning Progress</div>
                                <div className="progress-bar" style={{ marginTop: '8px' }}>
                                    <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                                </div>
                                <div style={{ textAlign: 'right', fontSize: '0.75rem', marginTop: '4px', color: 'var(--text-secondary)' }}>
                                    {progress}% Completed
                                </div>
                            </div>
                        </div>

                        {/* Right Column: IT Checklist */}
                        <div className={styles.checklistContainer}>
                            <h3 className={styles.sectionTitle}>IT Checklist (Dynamic)</h3>

                            {/* 1. Allocate Laptop */}
                            <div className={styles.taskItem}>
                                <div className={styles.taskHeader}>
                                    <label className={styles.checkboxLabel}>
                                        <input type="checkbox" checked={checklist[0].completed} onChange={() => toggleTask('1')} />
                                        Allocate Laptop
                                    </label>
                                    <span className={`badge ${checklist[0].completed ? 'badge-success' : 'badge-pending'}`}>
                                        {checklist[0].completed ? 'Done' : 'Pending'}
                                    </span>
                                </div>
                                <div className={styles.taskContent}>
                                    <div className="form-group">
                                        <label className="form-label">Choose Device</label>
                                        <select className="form-select" value={laptopDetails.model} onChange={handleLaptopSelect}>
                                            <option value="">Select Laptop...</option>
                                            {laptopOptions.map(opt => (
                                                <option key={opt.model} value={opt.model}>{opt.model}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Serial Number</label>
                                        <input className="form-input" value={laptopDetails.serial} readOnly placeholder="Auto-filled" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Remarks</label>
                                        <input className="form-input" value={laptopDetails.remarks} onChange={e => setLaptopDetails({ ...laptopDetails, remarks: e.target.value })} placeholder="Any remarks..." />
                                    </div>
                                </div>
                            </div>

                            {/* 2. Email ID */}
                            <div className={styles.taskItem}>
                                <div className={styles.taskHeader}>
                                    <label className={styles.checkboxLabel}>
                                        <input type="checkbox" checked={checklist[1].completed} onChange={() => toggleTask('2')} />
                                        Create Email ID
                                    </label>
                                    <span className={`badge ${checklist[1].completed ? 'badge-success' : 'badge-pending'}`}>
                                        {checklist[1].completed ? 'Done' : 'Pending'}
                                    </span>
                                </div>
                                <div className={styles.taskContent}>
                                    <div className="form-group">
                                        <label className="form-label">Email Address</label>
                                        <input className="form-input" value={email} onChange={e => setEmail(e.target.value)} placeholder="firstname.lastname@company.com" />
                                    </div>
                                </div>
                            </div>

                            {/* 3. System Login */}
                            <div className={styles.taskItem}>
                                <div className={styles.taskHeader}>
                                    <label className={styles.checkboxLabel}>
                                        <input type="checkbox" checked={checklist[2].completed} onChange={() => toggleTask('3')} />
                                        Create System Login
                                    </label>
                                    <span className={`badge ${checklist[2].completed ? 'badge-success' : 'badge-pending'}`}>
                                        {checklist[2].completed ? 'Done' : 'Pending'}
                                    </span>
                                </div>
                                <div className={styles.taskContent}>
                                    <div className="form-group">
                                        <label className="form-label">System Username</label>
                                        <input className="form-input" value={systemLogin} onChange={e => setSystemLogin(e.target.value)} placeholder="domain\username" />
                                    </div>
                                </div>
                            </div>

                            {/* 4. Access Tools */}
                            <div className={styles.taskItem}>
                                <div className={styles.taskHeader}>
                                    <label className={styles.checkboxLabel}>
                                        <input type="checkbox" checked={checklist[3].completed} onChange={() => toggleTask('4')} />
                                        Assign Access Tools
                                    </label>
                                    <span className={`badge ${checklist[3].completed ? 'badge-success' : 'badge-pending'}`}>
                                        {checklist[3].completed ? 'Done' : 'Pending'}
                                    </span>
                                </div>
                                <div className={styles.taskContent}>
                                    <div className={styles.checkboxGroup}>
                                        <label><input type="checkbox" checked={accessTools.vpn} onChange={() => setAccessTools({ ...accessTools, vpn: !accessTools.vpn })} /> VPN Access</label>
                                        <label><input type="checkbox" checked={accessTools.slack} onChange={() => setAccessTools({ ...accessTools, slack: !accessTools.slack })} /> Slack</label>
                                        <label><input type="checkbox" checked={accessTools.github} onChange={() => setAccessTools({ ...accessTools, github: !accessTools.github })} /> GitHub</label>
                                        <label><input type="checkbox" checked={accessTools.companyPortal} onChange={() => setAccessTools({ ...accessTools, companyPortal: !accessTools.companyPortal })} /> Company Portal</label>
                                        <label><input type="checkbox" checked={accessTools.adminConsole} onChange={() => setAccessTools({ ...accessTools, adminConsole: !accessTools.adminConsole })} /> Admin Console</label>
                                    </div>
                                </div>
                            </div>

                            {/* 5. Shipment Details */}
                            <div className={styles.taskItem}>
                                <div className={styles.taskHeader}>
                                    <label className={styles.checkboxLabel}>
                                        <input type="checkbox" checked={checklist[4].completed} onChange={() => toggleTask('5')} />
                                        Shipment / Delivery Details
                                    </label>
                                    <span className={`badge ${checklist[4].completed ? 'badge-success' : 'badge-pending'}`}>
                                        {checklist[4].completed ? 'Done' : 'Pending'}
                                    </span>
                                </div>
                                <div className={styles.taskContent}>
                                    <div className={styles.grid2}>
                                        <div className="form-group">
                                            <label className="form-label">Tracking ID</label>
                                            <input className="form-input" value={shipment.trackingId} onChange={e => setShipment({ ...shipment, trackingId: e.target.value })} placeholder="Tracking Number" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Courier Name</label>
                                            <input className="form-input" value={shipment.courier} onChange={e => setShipment({ ...shipment, courier: e.target.value })} placeholder="FedEx / DHL" />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Expected Delivery</label>
                                        <input type="date" className="form-input" value={shipment.deliveryDate} onChange={e => setShipment({ ...shipment, deliveryDate: e.target.value })} />
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className={styles.actionsFooter}>
                                <button className="btn btn-secondary" onClick={handleSaveProgress}>Save Progress</button>
                                <button className="btn btn-success" onClick={handleMarkCompleted}>Mark All Completed</button>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
