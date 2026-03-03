import React from 'react';
import { Link } from 'react-router-dom';
import RevealText from '../components/RevealText';

export default function About() {
    return (
        <div className="page-wrapper">
            <div className="insights-page">
                <RevealText>
                    <span className="section-label label-light">About</span>
                    <h1>CardioSense</h1>
                    <p className="assessment-desc">
                        An AI-powered cardiovascular risk assessment platform built with
                        ensemble machine learning for reliable, transparent health predictions.
                    </p>
                </RevealText>

                <RevealText>
                    <div className="insight-card">
                        <h3>Project Overview</h3>
                        <p>
                            CardioSense is a full-stack machine learning project designed to predict
                            the likelihood of cardiovascular disease using clinical and lifestyle data.
                            The system processes 11 medical features — including blood pressure, cholesterol,
                            glucose levels, and smoking habits — through five independent ML algorithms.
                        </p>
                    </div>
                </RevealText>

                <RevealText>
                    <div className="insight-card">
                        <h3>Technology Stack</h3>
                        <p>
                            <strong>Frontend:</strong> React + Vite with Framer Motion for scroll animations<br />
                            <strong>Backend:</strong> FastAPI (Python) serving the trained ML pipeline<br />
                            <strong>ML Models:</strong> Scikit-learn — Logistic Regression, Decision Tree,
                            Naive Bayes, KNN, SVM<br />
                            <strong>Dataset:</strong> 70,000+ cardiovascular patient records (cleaned & preprocessed)
                        </p>
                    </div>
                </RevealText>

                <RevealText>
                    <div className="insight-card">
                        <h3>How It Works</h3>
                        <p>
                            1. The user fills in clinical data through a multi-step form.<br />
                            2. The data is sent to the FastAPI backend via REST API.<br />
                            3. The trained pipeline preprocesses the input and runs it through the model.<br />
                            4. Prediction probability and risk classification are returned instantly.<br />
                            5. The frontend displays individual model-level breakdowns for transparency.
                        </p>
                    </div>
                </RevealText>

                <RevealText>
                    <div className="insight-card">
                        <h3>Disclaimer</h3>
                        <p>
                            This tool is built for educational and demonstration purposes.
                            It is <strong>not</strong> a substitute for professional medical advice,
                            diagnosis, or treatment. Always consult a qualified healthcare provider
                            for medical concerns. The model's predictions are based on statistical patterns
                            and may not accurately reflect individual risk.
                        </p>
                    </div>
                </RevealText>

                <RevealText>
                    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                        <Link to="/assessment" className="btn btn-primary">Start Assessment →</Link>
                    </div>
                </RevealText>
            </div>
        </div>
    );
}
