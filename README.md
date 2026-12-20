# AI-Powered HR Portal

A containerized HR management application built using React, FastAPI, and PostgreSQL, deployed on Kubernetes with Helm and Argo CD, with Prometheus and Grafana for monitoring.

## Project Overview

AI HR Portal is a web-based Human Resources management application that allows users to view employee information and interact with a basic HR assistant.

The project demonstrates application development, containerization, Kubernetes deployment, GitOps-based delivery, CI automation, and observability using open-source tools.

**Note:** The HR assistant currently uses rule-based responses. It is not connected to a Large Language Model (LLM).

## Architecture

```text
              User
               |
               v
        React Frontend
          (Nginx)
               |
               v
         FastAPI Backend
               |
               v
          PostgreSQL
               |
        Kubernetes Cluster
               |
       Helm + Argo CD
               |
        GitHub Repository

Monitoring:
FastAPI /metrics
       |
       v
ServiceMonitor
       |
       v
Prometheus
       |
       v
Grafana Dashboard
```

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| Containers | Docker |
| Orchestration | Kubernetes (Kind) |
| Package Management | Helm |
| GitOps | Argo CD |
| Monitoring | Prometheus |
| Visualization | Grafana |
| CI | GitHub Actions |
| Version Control | Git, GitHub |

## Features

- Employee records management and display.
- FastAPI backend with REST API endpoints.
- PostgreSQL database integration.
- Basic rule-based HR chatbot.
- Dockerized frontend and backend.
- Kubernetes Deployments and Services.
- Persistent PostgreSQL storage using PVC.
- Helm-based application deployment.
- GitOps synchronization using Argo CD.
- Prometheus metrics exposed through `/metrics`.
- ServiceMonitor-based Prometheus scraping.
- Grafana monitoring dashboard.
- GitHub Actions CI workflow.

## Repository Structure

```text
AI-HR-Portal/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── backend/
│   ├── Dockerfile
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   └── requirements.txt
│
├── frontend/
│   ├── Dockerfile
│   ├── src/
│   ├── package.json
│   └── nginx.conf
│
├── database/
├── kubernetes/
├── helm/
│   └── hr-portal/
│       ├── Chart.yaml
│       ├── values.yaml
│       └── templates/
│
├── argocd/
├── monitoring/
├── terraform/
├── docs/
└── hr-portal-backup.sql
```

## Local Development

### Prerequisites

- Docker Desktop
- Python
- Node.js and npm
- PostgreSQL
- kubectl
- Kind
- Helm
- Git

### Backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend API documentation:

`http://localhost:8000/docs`

### Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

## Kubernetes Deployment

The application is deployed locally using a Kind Kubernetes cluster.

Check cluster:

```powershell
kubectl get nodes
```

Check application resources:

```powershell
kubectl get pods -n hr-portal
kubectl get svc -n hr-portal
```

## Helm

The application Kubernetes resources are packaged in a Helm chart.

Validate the chart:

```powershell
helm lint .\helm\hr-portal
```

Render Kubernetes manifests:

```powershell
helm template hr-portal .\helm\hr-portal -n hr-portal
```

## Argo CD

Argo CD manages application deployment through the GitHub repository.

Application configuration:

`argocd/application.yaml`

The application source path is:

`helm/hr-portal`

## Monitoring and Observability

Prometheus collects backend metrics exposed through:

`/metrics`

The ServiceMonitor discovers the backend service in the `hr-portal` namespace.

Grafana provides visualization of application metrics, including:

- Total HTTP requests
- HTTP requests by endpoint
- HTTP request rate
- Average response time
- HTTP status codes
- Backend errors
- Backend target health
- Backend CPU usage
- Backend memory usage
- PostgreSQL pod readiness

## CI Pipeline

GitHub Actions workflow:

`.github/workflows/ci.yml`

The CI workflow builds the backend and frontend Docker images.

## Project Deployment Environment

- Kubernetes: Local Kind cluster
- Application namespace: `hr-portal`
- Monitoring namespace: `monitoring`
- Frontend service: NodePort `30081`
- Backend service: NodePort `30080`
- Backend metrics: `/metrics`

This is a local Kubernetes deployment, not a production AWS deployment.

## Future Improvements

- Implement Infrastructure as Code using Terraform.
- Add automated deployment through GitOps.
- Add application tests and security scanning.
- Improve HR chatbot using an actual LLM.
- Add authentication and role-based access control.
- Create additional monitoring alerts.

## Author

**Sairaj Singar**

MCA Student | Aspiring Cloud & DevOps Engineer

GitHub: https://github.com/sairaj-tech10
