import React, { useState } from 'react';
import {
  Server,
  Box,
  Layers,
  Terminal,
  Cloud,
  FileCode2,
  CheckCircle,
  Copy,
  X,
} from 'lucide-react';

export default function DevOpsInfraModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('architecture');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const k8sManifestSnippet = `apiVersion: apps/v1
kind: Deployment
metadata:
  name: skillforge-gateway
  labels:
    app: skillforge-gateway
spec:
  replicas: 2
  selector:
    matchLabels:
      app: skillforge-gateway
  template:
    metadata:
      labels:
        app: skillforge-gateway
    spec:
      containers:
      - name: gateway
        image: skillforge/gateway:1.0.0
        ports:
        - containerPort: 5000
        livenessProbe:
          httpGet:
            path: /health
            port: 5000
          initialDelaySeconds: 15
        resources:
          limits:
            cpu: "500m"
            memory: "256Mi"`;

  const terraformSnippet = `resource "aws_eks_cluster" "skillforge_cluster" {
  name     = "skillforge-prod-cluster"
  role_arn = aws_iam_role.cluster.arn
  version  = "1.29"

  vpc_config {
    subnet_ids = aws_subnet.private[*].id
  }

  tags = {
    Environment = "production"
    SDG_Project = "UN-SDG-4-Education"
    Platform    = "SkillForge"
  }
}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">DevOps, Docker, K8s & Terraform Specifications</h3>
              <p className="text-xs text-slate-400">14 Looplearn Training Modules Complete Technical Verification</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-800 px-6 bg-slate-950/20 text-xs">
          {[
            { id: 'architecture', label: 'Microservices Topology', icon: Layers },
            { id: 'docker', label: 'Docker Compose', icon: Box },
            { id: 'k8s', label: 'Kubernetes Manifests', icon: Server },
            { id: 'terraform', label: 'Terraform IaC', icon: Cloud },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-4 flex items-center space-x-2 border-b-2 font-medium transition ${
                  isActive
                    ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-slate-300">
          {activeTab === 'architecture' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <h4 className="font-bold text-white mb-2 text-sm">System Component Architecture</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                    <span className="font-bold text-emerald-400">1. Frontend Service (:3000)</span>
                    <p className="text-slate-400">React 18, Vite, Tailwind CSS, Lucide Icons single-page web app.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                    <span className="font-bold text-cyan-400">2. Central API Gateway (:5000)</span>
                    <p className="text-slate-400">Express reverse proxy routing requests across internal microservices.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                    <span className="font-bold text-purple-400">3. Auth Service (:5001)</span>
                    <p className="text-slate-400">JWT Token issue, Bcrypt hashing, Role-Based Access Control.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                    <span className="font-bold text-amber-400">4. Core Profile & Quiz Service (:5002)</span>
                    <p className="text-slate-400">Student skills database, assessments, question bank, mentor hub.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                    <span className="font-bold text-emerald-400">5. Python OOP Service (:8000)</span>
                    <p className="text-slate-400">FastAPI microservice running SkillAnalyzer, SkillGapCalculator, and RoadmapGenerator.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                    <span className="font-bold text-indigo-400">6. AI & RAG Agent Service (:5003)</span>
                    <p className="text-slate-400">Knowledge retrieval grounding + 4-Tool Autonomous Career Planning Agent.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'docker' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-mono">docker-compose.yml configuration</span>
                <span className="text-emerald-400 font-mono">6 Multi-Tier Services</span>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] overflow-x-auto text-emerald-300">
{`version: '3.8'

services:
  frontend:
    build: { context: ., dockerfile: docker/Dockerfile.frontend }
    ports: ["3000:80"]
    depends_on: [api-gateway]

  api-gateway:
    build: { context: ., dockerfile: docker/Dockerfile.gateway }
    ports: ["5000:5000"]
    environment:
      - AUTH_SERVICE_URL=http://auth-service:5001
      - CORE_SERVICE_URL=http://core-service:5002
      - AI_SERVICE_URL=http://ai-service:5003
      - PYTHON_SERVICE_URL=http://python-service:8000

  auth-service:
    build: { context: ., dockerfile: docker/Dockerfile.auth }
    ports: ["5001:5001"]

  core-service:
    build: { context: ., dockerfile: docker/Dockerfile.core }
    ports: ["5002:5002"]

  python-service:
    build: { context: ., dockerfile: docker/Dockerfile.python }
    ports: ["8000:8000"]

  ai-service:
    build: { context: ., dockerfile: docker/Dockerfile.ai }
    ports: ["5003:5003"]
    depends_on: [python-service]`}
              </pre>
            </div>
          )}

          {activeTab === 'k8s' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-mono">Production Kubernetes Manifest</span>
                <button
                  onClick={() => handleCopy(k8sManifestSnippet)}
                  className="flex items-center space-x-1 text-xs text-slate-400 hover:text-white"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copied ? 'Copied!' : 'Copy YAML'}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] overflow-x-auto text-cyan-300">
                {k8sManifestSnippet}
              </pre>
            </div>
          )}

          {activeTab === 'terraform' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-mono">Terraform EKS & VPC Resource Module</span>
                <button
                  onClick={() => handleCopy(terraformSnippet)}
                  className="flex items-center space-x-1 text-xs text-slate-400 hover:text-white"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copied ? 'Copied!' : 'Copy HCL'}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] overflow-x-auto text-purple-300">
                {terraformSnippet}
              </pre>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
}
