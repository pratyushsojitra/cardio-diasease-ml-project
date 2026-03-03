import React from 'react';
import RevealText from '../components/RevealText';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
    PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    AreaChart, Area, LineChart, Line, ScatterChart, Scatter, ZAxis,
    RadialBarChart, RadialBar, Treemap, ComposedChart,
} from 'recharts';

const COLORS = ['#8b2252', '#c04040', '#e05050', '#d4746a', '#a89e98', '#10b981', '#3b82f6', '#f59e0b'];

// ===== DATA =====
const accuracyData = [
    { name: 'Random Forest', accuracy: 73.2, cv: 72.8 },
    { name: 'XGBoost', accuracy: 73.5, cv: 73.1 },
    { name: 'Gradient Boost', accuracy: 72.9, cv: 72.5 },
    { name: 'Logistic Reg', accuracy: 72.1, cv: 71.8 },
    { name: 'Decision Tree', accuracy: 65.4, cv: 64.2 },
    { name: 'Naive Bayes', accuracy: 62.8, cv: 62.1 },
    { name: 'KNN', accuracy: 69.5, cv: 68.9 },
    { name: 'SVM', accuracy: 72.3, cv: 71.9 },
];

const featureImportance = [
    { name: 'ap_hi', value: 0.28 },
    { name: 'age', value: 0.22 },
    { name: 'cholesterol', value: 0.15 },
    { name: 'weight', value: 0.10 },
    { name: 'ap_lo', value: 0.08 },
    { name: 'glucose', value: 0.06 },
    { name: 'height', value: 0.04 },
    { name: 'smoke', value: 0.03 },
    { name: 'active', value: 0.02 },
    { name: 'alco', value: 0.01 },
    { name: 'gender', value: 0.01 },
];

const classDistribution = [
    { name: 'No Disease', value: 34979 },
    { name: 'Has Disease', value: 35021 },
];

const radarData = [
    { metric: 'Accuracy', RF: 73, XGB: 74, LR: 72, SVM: 72 },
    { metric: 'Precision', RF: 74, XGB: 75, LR: 71, SVM: 73 },
    { metric: 'Recall', RF: 71, XGB: 72, LR: 73, SVM: 70 },
    { metric: 'F1 Score', RF: 72, XGB: 73, LR: 72, SVM: 71 },
    { metric: 'AUC', RF: 79, XGB: 80, LR: 78, SVM: 78 },
    { metric: 'Speed', RF: 65, XGB: 70, LR: 95, SVM: 40 },
];

const ageDistribution = [
    { age: '30-35', healthy: 4200, disease: 1800 },
    { age: '35-40', healthy: 5100, disease: 3100 },
    { age: '40-45', healthy: 5800, disease: 4500 },
    { age: '45-50', healthy: 5200, disease: 5800 },
    { age: '50-55', healthy: 4800, disease: 6200 },
    { age: '55-60', healthy: 4100, disease: 6900 },
    { age: '60-65', healthy: 3200, disease: 5500 },
];

const bpVsRisk = [
    { systolic: 110, diastolic: 70, risk: 15, z: 10 },
    { systolic: 120, diastolic: 80, risk: 22, z: 15 },
    { systolic: 130, diastolic: 85, risk: 35, z: 20 },
    { systolic: 140, diastolic: 90, risk: 55, z: 30 },
    { systolic: 150, diastolic: 95, risk: 68, z: 35 },
    { systolic: 160, diastolic: 100, risk: 78, z: 40 },
    { systolic: 170, diastolic: 105, risk: 85, z: 45 },
    { systolic: 180, diastolic: 110, risk: 92, z: 50 },
];

const trainTestComparison = [
    { name: 'Random Forest', train: 99.2, test: 73.2 },
    { name: 'XGBoost', train: 82.1, test: 73.5 },
    { name: 'Gradient Boost', train: 80.5, test: 72.9 },
    { name: 'Logistic Reg', train: 72.5, test: 72.1 },
    { name: 'Decision Tree', train: 99.8, test: 65.4 },
    { name: 'Naive Bayes', train: 63.0, test: 62.8 },
    { name: 'KNN', train: 78.2, test: 69.5 },
    { name: 'SVM', train: 72.8, test: 72.3 },
];

const errorRateData = accuracyData.map(d => ({ name: d.name, error: (100 - d.accuracy).toFixed(1) }));

const radialData = [
    { name: 'XGBoost', value: 73.5, fill: '#8b2252' },
    { name: 'Random Forest', value: 73.2, fill: '#c04040' },
    { name: 'SVM', value: 72.3, fill: '#e05050' },
    { name: 'Logistic Reg', value: 72.1, fill: '#d4746a' },
    { name: 'KNN', value: 69.5, fill: '#a89e98' },
    { name: 'Decision Tree', value: 65.4, fill: '#f59e0b' },
    { name: 'Naive Bayes', value: 62.8, fill: '#10b981' },
];

const treemapData = [
    { name: 'ap_hi (28%)', size: 28, fill: '#8b2252' },
    { name: 'age (22%)', size: 22, fill: '#c04040' },
    { name: 'cholesterol (15%)', size: 15, fill: '#e05050' },
    { name: 'weight (10%)', size: 10, fill: '#d4746a' },
    { name: 'ap_lo (8%)', size: 8, fill: '#a89e98' },
    { name: 'glucose (6%)', size: 6, fill: '#10b981' },
    { name: 'others (11%)', size: 11, fill: '#3b82f6' },
];

const tooltipStyle = {
    backgroundColor: '#1a0d0d',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '6px',
    color: '#f5f0ed',
    fontSize: '0.8rem',
};

export default function Insights() {
    return (
        <div className="page-wrapper">
            <div className="insights-page">
                <RevealText>
                    <span className="section-label label-accent">Data Insights</span>
                    <h1>Model Architecture</h1>
                    <p className="assessment-desc">
                        Explore the algorithms, dataset features, and evaluation metrics behind CardioSense's
                        8-model ensemble prediction engine through 10 interactive visualizations.
                    </p>
                </RevealText>

                <div className="charts-grid">
                    {/* 1. Model Accuracy Comparison - Bar */}
                    <RevealText>
                        <div className="chart-card chart-card-full">
                            <h4>1 — Model Accuracy Comparison</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={accuracyData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="name" tick={{ fill: '#a89e98', fontSize: 11 }} angle={-20} textAnchor="end" height={60} />
                                    <YAxis domain={[55, 80]} tick={{ fill: '#a89e98', fontSize: 11 }} />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Legend />
                                    <Bar dataKey="accuracy" name="Test Accuracy" fill="#8b2252" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="cv" name="Cross-Val" fill="#c04040" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </RevealText>

                    {/* 2. Feature Importance - Horizontal Bar */}
                    <RevealText>
                        <div className="chart-card">
                            <h4>2 — Feature Importance</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={featureImportance} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis type="number" tick={{ fill: '#a89e98', fontSize: 11 }} />
                                    <YAxis dataKey="name" type="category" tick={{ fill: '#a89e98', fontSize: 11 }} width={80} />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Bar dataKey="value" fill="#8b2252" radius={[0, 4, 4, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </RevealText>

                    {/* 3. Class Distribution - Pie */}
                    <RevealText>
                        <div className="chart-card">
                            <h4>3 — Class Distribution</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie data={classDistribution} cx="50%" cy="50%" outerRadius={100} innerRadius={50} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                        {classDistribution.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                                    </Pie>
                                    <Tooltip contentStyle={tooltipStyle} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </RevealText>

                    {/* 4. Radar - Multi-Model Performance */}
                    <RevealText>
                        <div className="chart-card">
                            <h4>4 — Multi-Metric Model Radar</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <RadarChart data={radarData}>
                                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                    <PolarAngleAxis dataKey="metric" tick={{ fill: '#a89e98', fontSize: 10 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#a89e98', fontSize: 9 }} />
                                    <Radar name="Random Forest" dataKey="RF" stroke="#8b2252" fill="#8b2252" fillOpacity={0.3} />
                                    <Radar name="XGBoost" dataKey="XGB" stroke="#c04040" fill="#c04040" fillOpacity={0.2} />
                                    <Radar name="Logistic Reg" dataKey="LR" stroke="#e05050" fill="#e05050" fillOpacity={0.1} />
                                    <Legend />
                                    <Tooltip contentStyle={tooltipStyle} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </RevealText>

                    {/* 5. Age vs Risk - Area */}
                    <RevealText>
                        <div className="chart-card">
                            <h4>5 — Age Group Disease Distribution</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <AreaChart data={ageDistribution}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="age" tick={{ fill: '#a89e98', fontSize: 11 }} />
                                    <YAxis tick={{ fill: '#a89e98', fontSize: 11 }} />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Legend />
                                    <Area type="monotone" dataKey="healthy" name="Healthy" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.4} />
                                    <Area type="monotone" dataKey="disease" name="Disease" stackId="1" stroke="#dc2626" fill="#dc2626" fillOpacity={0.4} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </RevealText>

                    {/* 6. BP vs Risk - Scatter */}
                    <RevealText>
                        <div className="chart-card">
                            <h4>6 — Blood Pressure vs Risk Score</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <ScatterChart>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="systolic" name="Systolic BP" tick={{ fill: '#a89e98', fontSize: 11 }} />
                                    <YAxis dataKey="risk" name="Risk %" tick={{ fill: '#a89e98', fontSize: 11 }} />
                                    <ZAxis dataKey="z" range={[50, 400]} />
                                    <Tooltip contentStyle={tooltipStyle} cursor={{ strokeDasharray: '3 3' }} />
                                    <Scatter data={bpVsRisk} fill="#8b2252" />
                                </ScatterChart>
                            </ResponsiveContainer>
                        </div>
                    </RevealText>

                    {/* 7. Train vs Test - Line */}
                    <RevealText>
                        <div className="chart-card chart-card-full">
                            <h4>7 — Training vs Testing Accuracy (Overfitting Detection)</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <ComposedChart data={trainTestComparison}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="name" tick={{ fill: '#a89e98', fontSize: 11 }} angle={-20} textAnchor="end" height={60} />
                                    <YAxis domain={[50, 100]} tick={{ fill: '#a89e98', fontSize: 11 }} />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Legend />
                                    <Bar dataKey="train" name="Train Accuracy" fill="rgba(139,34,82,0.3)" />
                                    <Line type="monotone" dataKey="test" name="Test Accuracy" stroke="#e05050" strokeWidth={2} dot={{ fill: '#e05050', r: 5 }} />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </div>
                    </RevealText>

                    {/* 8. Error Rate - Bar (inverted) */}
                    <RevealText>
                        <div className="chart-card">
                            <h4>8 — Model Error Rate</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={errorRateData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="name" tick={{ fill: '#a89e98', fontSize: 10 }} angle={-30} textAnchor="end" height={70} />
                                    <YAxis tick={{ fill: '#a89e98', fontSize: 11 }} />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Bar dataKey="error" name="Error %" fill="#dc2626" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </RevealText>

                    {/* 9. Radial Bar - Ranked Accuracy */}
                    <RevealText>
                        <div className="chart-card">
                            <h4>9 — Ranked Model Accuracy (Radial)</h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <RadialBarChart cx="50%" cy="50%" innerRadius="15%" outerRadius="90%" data={radialData} startAngle={180} endAngle={0}>
                                    <RadialBar minAngle={15} background clockWise dataKey="value" label={{ fill: '#f5f0ed', fontSize: 10, position: 'insideStart' }} />
                                    <Legend iconSize={10} layout="horizontal" verticalAlign="bottom" />
                                    <Tooltip contentStyle={tooltipStyle} />
                                </RadialBarChart>
                            </ResponsiveContainer>
                        </div>
                    </RevealText>

                    {/* 10. Treemap - Feature Weight Distribution */}
                    <RevealText>
                        <div className="chart-card chart-card-full">
                            <h4>10 — Feature Weight Treemap</h4>
                            <ResponsiveContainer width="100%" height={250}>
                                <Treemap
                                    data={treemapData}
                                    dataKey="size"
                                    aspectRatio={4 / 3}
                                    stroke="rgba(255,255,255,0.1)"
                                    content={({ x, y, width, height, name, fill }) => (
                                        <g>
                                            <rect x={x} y={y} width={width} height={height} fill={fill} rx={4} opacity={0.85} />
                                            {width > 60 && height > 25 && (
                                                <text x={x + width / 2} y={y + height / 2} textAnchor="middle" dominantBaseline="central" fill="white" fontSize={11} fontWeight={600}>
                                                    {name}
                                                </text>
                                            )}
                                        </g>
                                    )}
                                />
                            </ResponsiveContainer>
                        </div>
                    </RevealText>
                </div>

                {/* Algorithm Table */}
                <RevealText>
                    <div className="insight-card" style={{ marginTop: '3rem' }}>
                        <h3>Algorithm Comparison Table</h3>
                        <table className="algo-table">
                            <thead>
                                <tr><th>Algorithm</th><th>Type</th><th>Strengths</th><th>Limitations</th></tr>
                            </thead>
                            <tbody>
                                <tr><td style={{ fontWeight: 600 }}>Random Forest</td><td>Tree-based</td><td>Robust, handles non-linear data</td><td>Computationally heavy</td></tr>
                                <tr><td style={{ fontWeight: 600 }}>XGBoost</td><td>Boosting</td><td>High accuracy, regularized</td><td>Complex hyperparameters</td></tr>
                                <tr><td style={{ fontWeight: 600 }}>Gradient Boosting</td><td>Boosting</td><td>Sequential error correction</td><td>Slow training</td></tr>
                                <tr><td style={{ fontWeight: 600 }}>Logistic Regression</td><td>Linear</td><td>Fast, interpretable</td><td>Linear decision boundary</td></tr>
                                <tr><td style={{ fontWeight: 600 }}>Decision Tree</td><td>Tree-based</td><td>Visual, simple</td><td>Prone to overfitting</td></tr>
                                <tr><td style={{ fontWeight: 600 }}>Naive Bayes</td><td>Probabilistic</td><td>Very fast, small data</td><td>Feature independence assumption</td></tr>
                                <tr><td style={{ fontWeight: 600 }}>KNN</td><td>Instance-based</td><td>No training phase</td><td>Slow on large datasets</td></tr>
                                <tr><td style={{ fontWeight: 600 }}>SVM</td><td>Kernel</td><td>High-dimensional effective</td><td>Computationally expensive</td></tr>
                            </tbody>
                        </table>
                    </div>
                </RevealText>
            </div>
        </div>
    );
}
