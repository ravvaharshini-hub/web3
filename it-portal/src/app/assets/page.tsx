'use client';

import { useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import styles from './assets.module.css';

interface Asset {
    id: string;
    assetId: string;
    serialNo: string;
    type: string;
    status: 'Available' | 'Assigned' | 'Maintenance';
    assignedTo: string; // Name or "—"
}

export default function AssetsPage() {
    const [assets, setAssets] = useState<Asset[]>([
        { id: '1', assetId: 'A-1201', serialNo: 'XYZ123', type: 'Laptop', status: 'Available', assignedTo: '—' },
        { id: '2', assetId: 'A-1202', serialNo: 'ABC456', type: 'Laptop', status: 'Assigned', assignedTo: 'Rohit' },
        { id: '3', assetId: 'A-1203', serialNo: 'M1-9988', type: 'MacBook', status: 'Available', assignedTo: '—' },
        { id: '4', assetId: 'A-1204', serialNo: 'M2-7766', type: 'MacBook', status: 'Assigned', assignedTo: 'Sneha' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedAsset, setSelectedAsset] = useState<string | null>(null);
    const [assignForm, setAssignForm] = useState({
        candidateName: '',
        assetSerial: '',
        accessories: {
            charger: true,
            mouse: false,
            bag: false,
        }
    });

    const openAssignModal = (asset: Asset) => {
        if (asset.status !== 'Available') return;
        setSelectedAsset(asset.id);
        setAssignForm({
            candidateName: '',
            assetSerial: asset.serialNo,
            accessories: { charger: true, mouse: false, bag: false }
        });
        setIsModalOpen(true);
    };

    const handleAssign = () => {
        if (!selectedAsset) return;
        setAssets(prev => prev.map(a =>
            a.id === selectedAsset
                ? { ...a, status: 'Assigned', assignedTo: assignForm.candidateName || 'Unknown' }
                : a
        ));
        setIsModalOpen(false);
        alert(`Asset ${assignForm.assetSerial} assigned to ${assignForm.candidateName}`);
    };

    return (
        <div className={styles.layout}>
            <Sidebar />
            <Header title="Asset Allocation" breadcrumb="IT Portal / Assets" />

            <main className={styles.main}>
                <div className={styles.content}>

                    <div className={styles.pageHeader}>
                        <h2 className={styles.pageTitle}>Asset Inventory</h2>
                        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                            Add Asset
                        </button>
                    </div>

                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Asset ID</th>
                                    <th>Serial No</th>
                                    <th>Type</th>
                                    <th>Status</th>
                                    <th>Assigned To</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {assets.map((asset) => (
                                    <tr key={asset.id}>
                                        <td className={styles.fwMedium}>{asset.assetId}</td>
                                        <td>{asset.serialNo}</td>
                                        <td>{asset.type}</td>
                                        <td>
                                            <span className={`badge ${asset.status === 'Available' ? 'badge-success' :
                                                    asset.status === 'Assigned' ? 'badge-info' : 'badge-warning'
                                                }`}>
                                                {asset.status}
                                            </span>
                                        </td>
                                        <td>{asset.assignedTo}</td>
                                        <td>
                                            {asset.status === 'Available' ? (
                                                <button
                                                    className="btn btn-sm btn-primary"
                                                    onClick={() => openAssignModal(asset)}
                                                >
                                                    Assign
                                                </button>
                                            ) : (
                                                <button className="btn btn-sm btn-ghost">Edit</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>
            </main>

            {/* Assign Asset Modal */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="modal-title">Assign Asset</h3>
                            <button className="modal-close" onClick={() => setIsModalOpen(false)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <label className="form-label">Candidate Name</label>
                                <select
                                    className="form-select"
                                    value={assignForm.candidateName}
                                    onChange={e => setAssignForm({ ...assignForm, candidateName: e.target.value })}
                                >
                                    <option value="">Select Candidate...</option>
                                    <option value="Sneha Reddy">Sneha Reddy</option>
                                    <option value="Rohit Kumar">Rohit Kumar</option>
                                    <option value="Rahul Verma">Rahul Verma</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Asset Serial Number</label>
                                <input
                                    className="form-input"
                                    value={assignForm.assetSerial}
                                    readOnly
                                    placeholder="Select from table or enter..."
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Accessories</label>
                                <div className={styles.checkboxGroup}>
                                    <label className={styles.checkboxLabel}>
                                        <input
                                            type="checkbox"
                                            checked={assignForm.accessories.charger}
                                            onChange={() => setAssignForm({
                                                ...assignForm,
                                                accessories: { ...assignForm.accessories, charger: !assignForm.accessories.charger }
                                            })}
                                        />
                                        Charger
                                    </label>
                                    <label className={styles.checkboxLabel}>
                                        <input
                                            type="checkbox"
                                            checked={assignForm.accessories.mouse}
                                            onChange={() => setAssignForm({
                                                ...assignForm,
                                                accessories: { ...assignForm.accessories, mouse: !assignForm.accessories.mouse }
                                            })}
                                        />
                                        Mouse
                                    </label>
                                    <label className={styles.checkboxLabel}>
                                        <input
                                            type="checkbox"
                                            checked={assignForm.accessories.bag}
                                            onChange={() => setAssignForm({
                                                ...assignForm,
                                                accessories: { ...assignForm.accessories, bag: !assignForm.accessories.bag }
                                            })}
                                        />
                                        Laptop Bag
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                            <button className="btn btn-primary" onClick={handleAssign}>Assign Asset</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
