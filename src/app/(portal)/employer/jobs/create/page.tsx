'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from '../../../portal.module.css';
import createStyles from './create.module.css';

export default function CreateJobPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: '',
        department: '',
        location: '',
        locationType: 'onsite',
        employmentType: 'fulltime',
        salaryMin: '',
        salaryMax: '',
        description: '',
        requirements: '',
        benefits: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate saving
        router.push('/employer/jobs');
    };

    return (
        <div className={styles.portalLayout}>
            <Sidebar role="employer" />

            <main className={styles.portalContent}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>Create Job Posting</h1>
                    <p className={styles.pageDescription}>Fill in the details to create a new job listing</p>
                </div>

                <form className={createStyles.form} onSubmit={handleSubmit}>
                    <div className={createStyles.formCard}>
                        <h3 className={createStyles.sectionTitle}>Basic Information</h3>

                        <div className={createStyles.formGrid}>
                            <div className="form-group">
                                <label className="form-label">Job Title *</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="e.g., Senior Frontend Developer"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Department</label>
                                <select
                                    className="form-select"
                                    value={formData.department}
                                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                >
                                    <option value="">Select department</option>
                                    <option value="engineering">Engineering</option>
                                    <option value="design">Design</option>
                                    <option value="product">Product</option>
                                    <option value="marketing">Marketing</option>
                                    <option value="sales">Sales</option>
                                    <option value="hr">Human Resources</option>
                                </select>
                            </div>
                        </div>

                        <div className={createStyles.formGrid}>
                            <div className="form-group">
                                <label className="form-label">Location</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="e.g., San Francisco, CA"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Location Type</label>
                                <div className={createStyles.radioGroup}>
                                    {['onsite', 'remote', 'hybrid'].map((type) => (
                                        <label key={type} className={createStyles.radioLabel}>
                                            <input
                                                type="radio"
                                                name="locationType"
                                                value={type}
                                                checked={formData.locationType === type}
                                                onChange={(e) => setFormData({ ...formData, locationType: e.target.value })}
                                            />
                                            {type.charAt(0).toUpperCase() + type.slice(1)}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className={createStyles.formGrid}>
                            <div className="form-group">
                                <label className="form-label">Employment Type</label>
                                <select
                                    className="form-select"
                                    value={formData.employmentType}
                                    onChange={(e) => setFormData({ ...formData, employmentType: e.target.value })}
                                >
                                    <option value="fulltime">Full-time</option>
                                    <option value="parttime">Part-time</option>
                                    <option value="contract">Contract</option>
                                    <option value="freelance">Freelance</option>
                                    <option value="internship">Internship</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Salary Range (Annual)</label>
                                <div className={createStyles.salaryInputs}>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="Min"
                                        value={formData.salaryMin}
                                        onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                                    />
                                    <span>to</span>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="Max"
                                        value={formData.salaryMax}
                                        onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={createStyles.formCard}>
                        <h3 className={createStyles.sectionTitle}>Job Details</h3>

                        <div className="form-group">
                            <label className="form-label">Job Description *</label>
                            <textarea
                                className="form-textarea"
                                rows={6}
                                placeholder="Describe the role, responsibilities, and what success looks like..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Requirements</label>
                            <textarea
                                className="form-textarea"
                                rows={4}
                                placeholder="List the required skills, experience, and qualifications..."
                                value={formData.requirements}
                                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Benefits & Perks</label>
                            <textarea
                                className="form-textarea"
                                rows={3}
                                placeholder="Highlight the benefits package and company perks..."
                                value={formData.benefits}
                                onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className={createStyles.formActions}>
                        <button type="button" className="btn btn-ghost" onClick={() => router.back()}>
                            Cancel
                        </button>
                        <button type="button" className="btn btn-secondary">
                            Save as Draft
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Publish Job
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
}
