# AI-Powered HR Portal

A containerized HR management application built with **React, FastAPI, PostgreSQL, Docker, Kubernetes, Helm, Argo CD, Terraform, Prometheus and Grafana**.

This project demonstrates how an application can be developed, containerized, deployed to Kubernetes, managed using GitOps, and monitored using Prometheus and Grafana.

## Project Overview

The AI-Powered HR Portal is a web application for managing employee information and providing basic HR-related assistance.

The project includes:
- Employee management through a REST API.
- PostgreSQL database integration.
- A basic HR chatbot interface.
- Docker containerization.
- Kubernetes deployment using Kind.
- Helm-based application management.
- GitOps deployment using Argo CD.
- Infrastructure configuration using Terraform.
- Application monitoring using Prometheus and Grafana.
- CI workflow using GitHub Actions.

**Note:** The chatbot currently uses rule-based responses. It is not connected to a real AI/LLM service.

## Architecture

```mermaid
flowchart TD
    U[User] --> F[React Frontend]
    F --> B[FastAPI Backend]
    B --> DB[(PostgreSQL)]

    B --> M[/Prometheus Metrics]
    M --> P[Prometheus]
    P --> G[Grafana]

    GH[GitHub Repository] --> A[Argo CD]
    A --> K[Kind Kubernetes Cluster]

    T[Terraform] --> K
    H[Helm Chart] --> K

    K --> F
    K --> B
    K --> DB
```

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| Containerization | Docker |
| Orchestration | Kubernetes (Kind) |
| Package Management | Helm |
| GitOps | Argo CD |
| Infrastructure as Code | Terraform |
| Monitoring | Prometheus |
| Visualization | Grafana |
| CI | GitHub Actions |
| Version Control | Git, GitHub |

## Features

### Application
- Employee records management.
- REST API built with FastAPI.
- PostgreSQL database connectivity.
- Basic HR chatbot interface.
- Frontend and backend containerization.

### DevOps Implementation
- Docker images for frontend and backend.
- Kubernetes Deployments and Services.
- PostgreSQL persistent storage using PVC.
- Helm chart for application resources.
- Argo CD application synchronization from GitHub.
- Terraform-managed Kubernetes Namespace and ConfigMap.
- Prometheus metrics exposed by FastAPI.
- ServiceMonitor integration with Prometheus.
- Grafana dashboard for application and infrastructure monitoring.
- GitHub Actions workflow for building application images.

## Monitoring and Observability

Prometheus collects backend metrics through the `/metrics` endpoint.

Monitoring includes:
- Total HTTP requests.
- HTTP request rate.
- Requests by endpoint.
- Average response time.
- HTTP status codes.
- Backend error monitoring.
- Backend CPU and memory usage.
- Backend target health.
- PostgreSQL Pod health.

Grafana is used to visualize these metrics through the **AI HR Portal Monitoring** dashboard.

The project uses an existing local kube-prometheus monitoring stack.

## Kubernetes Deployment

The application is deployed locally on a Kind Kubernetes cluster.

**Namespace:** `hr-portal`

**Services:**

| Service | Port |
|---|---:|
| Frontend | 30081 |
| Backend | 30080 |
| PostgreSQL | 5432 |

### Access the application

Start frontend port forwarding:

```powershell
kubectl port-forward svc/hr-frontend -n hr-portal 8082:80
```

Open:

`http://localhost:8082`

### Backend API

Start backend port forwarding:

```powershell
kubectl port-forward svc/hr-backend -n hr-portal 8001:8000
```

API health endpoint:

`http://localhost:8001/health`

Swagger API documentation:

`http://localhost:8001/docs`

## Helm

The application Kubernetes resources are packaged in a Helm chart.

Chart location:

```text
helm/hr-portal/
```

Useful commands:

```powershell
helm lint .\helm\hr-portal
```

```powershell
helm list -n hr-portal
```

## Argo CD – GitOps

Argo CD manages the application deployment using the GitHub repository as the source of truth.

**Repository:** `sairaj-tech10/AI-HR-Portal`

**Branch:** `main`

**Application path:** `helm/hr-portal`

**Target namespace:** `hr-portal`

Application status was verified as `Synced` and `Healthy`.

## Terraform – Infrastructure as Code

Terraform is used to manage local Kubernetes resources.

Implemented resources:
- Kubernetes Namespace.
- Kubernetes ConfigMap.

Terraform configuration:

```text
terraform/main.tf
```

Useful commands:

```powershell
terraform -chdir=terraform init
```

```powershell
terraform -chdir=terraform validate
```

```powershell
terraform -chdir=terraform plan
```

```powershell
terraform -chdir=terraform apply
```

**Scope:** Terraform currently manages resources inside the local Kind cluster. It does not provision AWS infrastructure or create the Kind cluster itself.

## CI Pipeline – GitHub Actions

Workflow location:

```text
.github/workflows/ci.yml
```

The workflow builds the backend and frontend Docker images.

## Repository Structure

```text
AI-HR-Portal/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── argocd/
│   └── application.yaml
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
│   ├── nginx.conf
│   ├── package.json
│   └── src/
│
├── helm/
│   └── hr-portal/
│       ├── Chart.yaml
│       ├── values.yaml
│       └── templates/
│
├── kubernetes/
│   ├── backend.yaml
│   ├── frontend.yaml
│   └── postgres.yaml
│
├── terraform/
│   └── main.tf
│
└── README.md
```

## Project Environment

| Component | Environment |
|---|---|
| Kubernetes | Local Kind cluster |
| Application namespace | `hr-portal` |
| Monitoring namespace | `monitoring` |
| GitOps | Argo CD |
| Infrastructure management | Terraform |
| Database | PostgreSQL with persistent volume |

This is currently a **local Kubernetes-based DevOps project**, not a production AWS deployment.

## Future Improvements

- Deploy the application on AWS.
- Implement real AI/LLM integration for the HR chatbot.
- Add authentication and role-based access control.
- Add automated application testing.
- Improve CI/CD with image publishing and automated deployment.
- Add security and container image scanning.
- Expand monitoring and alerting.

## Author

**Sairaj Singar**

MCA Student | Aspiring Cloud & DevOps Engineer

GitHub: https://github.com/sairaj-tech10

Project Repository: https://github.com/sairaj-tech10/AI-HR-Portal