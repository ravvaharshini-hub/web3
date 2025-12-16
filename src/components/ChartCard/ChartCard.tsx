"use client";

import styles from "./ChartCard.module.css";

interface ChartCardProps {
    title: string;
    type: "area" | "bar";
}

export default function ChartCard({ title, type }: ChartCardProps) {
    // Sample data for visualization
    const areaData = [20, 35, 45, 30, 55, 40, 65, 50, 70, 60, 80, 75];
    const barData = [45, 62, 38, 75, 55, 88, 42, 58, 72, 48, 95, 68];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const maxValue = Math.max(...(type === "area" ? areaData : barData));

    return (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h3 className={styles.title}>{title}</h3>
                <div className={styles.controls}>
                    <button className={`${styles.tab} ${styles.active}`}>Monthly</button>
                    <button className={styles.tab}>Weekly</button>
                    <button className={styles.tab}>Daily</button>
                </div>
            </div>

            <div className={styles.chartContainer}>
                {type === "area" ? (
                    <svg className={styles.chart} viewBox="0 0 400 200" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="rgba(99, 102, 241, 0.4)" />
                                <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
                            </linearGradient>
                            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#6366f1" />
                                <stop offset="100%" stopColor="#ec4899" />
                            </linearGradient>
                        </defs>
                        {/* Grid lines */}
                        {[0, 1, 2, 3, 4].map((i) => (
                            <line
                                key={i}
                                x1="0"
                                y1={40 + i * 40}
                                x2="400"
                                y2={40 + i * 40}
                                stroke="rgba(255,255,255,0.05)"
                                strokeWidth="1"
                            />
                        ))}
                        {/* Area fill */}
                        <path
                            d={`M 0 200 ${areaData.map((v, i) => `L ${(i / (areaData.length - 1)) * 400} ${200 - (v / maxValue) * 160}`).join(" ")} L 400 200 Z`}
                            fill="url(#areaGradient)"
                            className={styles.areaPath}
                        />
                        {/* Line */}
                        <path
                            d={`M ${areaData.map((v, i) => `${(i / (areaData.length - 1)) * 400} ${200 - (v / maxValue) * 160}`).join(" L ")}`}
                            fill="none"
                            stroke="url(#lineGradient)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={styles.linePath}
                        />
                        {/* Data points */}
                        {areaData.map((v, i) => (
                            <circle
                                key={i}
                                cx={(i / (areaData.length - 1)) * 400}
                                cy={200 - (v / maxValue) * 160}
                                r="5"
                                fill="var(--color-primary)"
                                stroke="var(--bg-primary)"
                                strokeWidth="2"
                                className={styles.dataPoint}
                            />
                        ))}
                    </svg>
                ) : (
                    <svg className={styles.chart} viewBox="0 0 400 200" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#6366f1" />
                                <stop offset="100%" stopColor="#4f46e5" />
                            </linearGradient>
                        </defs>
                        {/* Grid lines */}
                        {[0, 1, 2, 3, 4].map((i) => (
                            <line
                                key={i}
                                x1="0"
                                y1={40 + i * 40}
                                x2="400"
                                y2={40 + i * 40}
                                stroke="rgba(255,255,255,0.05)"
                                strokeWidth="1"
                            />
                        ))}
                        {/* Bars */}
                        {barData.map((v, i) => {
                            const barWidth = 24;
                            const gap = (400 - barData.length * barWidth) / (barData.length + 1);
                            const x = gap + i * (barWidth + gap);
                            const height = (v / maxValue) * 160;
                            return (
                                <rect
                                    key={i}
                                    x={x}
                                    y={200 - height}
                                    width={barWidth}
                                    height={height}
                                    rx="4"
                                    fill="url(#barGradient)"
                                    className={styles.bar}
                                    style={{ animationDelay: `${i * 0.05}s` }}
                                />
                            );
                        })}
                    </svg>
                )}
                <div className={styles.xAxis}>
                    {months.map((month) => (
                        <span key={month}>{month}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
