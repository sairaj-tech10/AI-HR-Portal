terraform {
  required_providers {
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "~> 2.35"
    }
  }
}

provider "kubernetes" {
  config_path    = pathexpand("~/.kube/config")
  config_context = "kind-devops-lab"
}

resource "kubernetes_namespace" "devops_lab" {
  metadata {
    name = "terraform-devops-lab"

    labels = {
      managed-by = "terraform"
      project    = "ai-hr-portal"
    }
  }
}

resource "kubernetes_config_map" "project_config" {
  metadata {
    name      = "hr-portal-terraform-config"
    namespace = kubernetes_namespace.devops_lab.metadata[0].name
  }

  data = {
    PROJECT_NAME = "AI-HR-Portal"
    ENVIRONMENT  = "local"
    PLATFORM     = "Kubernetes"
    MANAGED_BY   = "Terraform"
  }
}