'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// Types
export interface Task {
    id: string;
    candidate: string;
    role: string;
    device: string;
    hrContact: string;
    status: 'Pending' | 'In Progress' | 'Completed';
    progress: number;
    completedOn?: string;
    avatar: string;
    joiningDate?: string;
    docsVerified?: boolean;
}

export interface Asset {
    id: string;
    assetId: string;
    serialNo: string;
    type: string;
    status: 'Available' | 'Assigned' | 'Maintenance';
    assignedTo: string;
}

interface ITSyncContextType {
    pendingRequests: Task[];
    inProgressTasks: Task[];
    completedTasks: Task[];
    assets: Asset[];
    startTask: (id: string) => void;
    updateTaskProgress: (id: string, progress: number) => void;
    completeTask: (id: string) => void;
    assignAsset: (assetId: string, candidateName: string) => void;
}

const ITSyncContext = createContext<ITSyncContextType | undefined>(undefined);

export function ITSyncProvider({ children }: { children: React.ReactNode }) {
    // Mock Initial Data
    const [tasks, setTasks] = useState<Task[]>([
        { id: '1', candidate: 'Sneha Reddy', role: 'QA Engineer', device: 'Laptop', hrContact: 'Harika (HR)', status: 'Pending', progress: 0, avatar: 'SR', joiningDate: 'Dec 15, 2024', docsVerified: true },
        { id: '2', candidate: 'Rohit Kumar', role: 'Backend Developer', device: 'Laptop', hrContact: 'Priya (HR)', status: 'Pending', progress: 0, avatar: 'RK', joiningDate: 'Dec 15, 2024', docsVerified: true },
        { id: '3', candidate: 'Anita Singh', role: 'UI Designer', device: 'MacBook Pro', hrContact: 'Harika (HR)', status: 'Pending', progress: 0, avatar: 'AS', joiningDate: 'Dec 18, 2024', docsVerified: false },
        { id: '4', candidate: 'Vikram Patel', role: 'DevOps', device: 'MacBook Pro', hrContact: 'Priya (HR)', status: 'In Progress', progress: 75, avatar: 'VP', joiningDate: 'Dec 12, 2024', docsVerified: true },
        { id: '5', candidate: 'Rohit', role: 'Product Manager', device: 'Laptop', hrContact: 'Harika (HR)', status: 'In Progress', progress: 60, avatar: 'R', joiningDate: 'Dec 12, 2024', docsVerified: true },
        { id: '6', candidate: 'Rahul', role: 'Engineer', device: 'Laptop', hrContact: 'Priya (HR)', status: 'Completed', progress: 100, completedOn: '12-Aug', avatar: 'R', joiningDate: 'Dec 5, 2024', docsVerified: true },
        { id: '7', candidate: 'Meena Iyer', role: 'Analyst', device: 'Dell Laptop', hrContact: 'Harika (HR)', status: 'Completed', progress: 100, completedOn: '07-Dec', avatar: 'MI', joiningDate: 'Dec 3, 2024', docsVerified: true },
    ]);

    const [assets, setAssets] = useState<Asset[]>([
        { id: '1', assetId: 'A-1201', serialNo: 'XYZ123', type: 'Laptop', status: 'Available', assignedTo: '—' },
        { id: '2', assetId: 'A-1202', serialNo: 'ABC456', type: 'Laptop', status: 'Assigned', assignedTo: 'Rohit' },
        { id: '3', assetId: 'A-1203', serialNo: 'M1-9988', type: 'MacBook', status: 'Available', assignedTo: '—' },
        { id: '4', assetId: 'A-1204', serialNo: 'M2-7766', type: 'MacBook', status: 'Assigned', assignedTo: 'Sneha' },
    ]);

    // Derived State
    const pendingRequests = tasks.filter(t => t.status === 'Pending');
    const inProgressTasks = tasks.filter(t => t.status === 'In Progress');
    const completedTasks = tasks.filter(t => t.status === 'Completed');

    // Actions
    const startTask = (id: string) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'In Progress', progress: 10 } : t));
    };

    const updateTaskProgress = (id: string, progress: number) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, progress } : t));
    };

    const completeTask = (id: string) => {
        const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
        setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'Completed', progress: 100, completedOn: today } : t));
    };

    const assignAsset = (assetId: string, candidateName: string) => {
        setAssets(prev => prev.map(a => a.id === assetId ? { ...a, status: 'Assigned', assignedTo: candidateName } : a));
    };

    return (
        <ITSyncContext.Provider value={{
            pendingRequests,
            inProgressTasks,
            completedTasks,
            assets,
            startTask,
            updateTaskProgress,
            completeTask,
            assignAsset
        }}>
            {children}
        </ITSyncContext.Provider>
    );
}

export function useITSync() {
    const context = useContext(ITSyncContext);
    if (context === undefined) {
        throw new Error('useITSync must be used within an ITSyncProvider');
    }
    return context;
}
