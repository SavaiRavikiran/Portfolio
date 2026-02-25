export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  readTime: string
  content: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'kubernetes-production-best-practices',
    title: 'Kubernetes in Production: Best Practices',
    excerpt: 'Lessons from running high-availability K8s clusters at scale—resource limits, health checks, and observability.',
    date: '2024-01-15',
    category: 'Kubernetes',
    readTime: '8 min read',
    content: `
      Running Kubernetes in production requires more than just deploying workloads. Here are practices that have helped maintain 99.9% uptime across multiple clusters.

      **Resource limits and requests**  
      Always set CPU and memory requests and limits for every container. This prevents noisy neighbors and helps the scheduler place pods correctly. Use Vertical Pod Autoscaler (VPA) or start with conservative values and tune based on metrics.

      **Health checks**  
      Implement liveness and readiness probes. Liveness restarts unhealthy containers; readiness keeps traffic away until the app is ready. Use the same endpoint for both only if startup is fast; otherwise separate them.

      **Observability**  
      Ship logs and metrics from the start. Prometheus + Grafana for metrics, and a centralized logging solution (e.g. Loki or ELK) make debugging and capacity planning much easier. Consider distributed tracing for microservices.

      **Security**  
      Run as non-root, use read-only root filesystems where possible, and adopt Pod Security Standards. Enable network policies and restrict RBAC to least privilege.
    `,
  },
  {
    slug: 'terraform-modules-reusability',
    title: 'Terraform Modules: Design for Reusability',
    excerpt: 'How to structure Terraform modules so teams can provision consistent infrastructure without duplication.',
    date: '2024-01-08',
    category: 'IaC',
    readTime: '6 min read',
    content: `
      Well-designed Terraform modules reduce duplication and enforce standards. Here’s a simple approach that scales.

      **Single responsibility**  
      Each module should do one thing: e.g. a VPC module, an EKS cluster module, or an RDS instance module. Avoid “mega modules” that create entire environments.

      **Sensible defaults, override when needed**  
      Expose variables for things that change between environments (e.g. instance size, enabled features). Use defaults for opinionated choices so callers don’t need to specify everything.

      **Outputs as contracts**  
      Output the IDs and attributes that other modules or applications need (e.g. VPC ID, subnet IDs, EKS cluster name). Treat outputs as the module’s API and keep them stable.

      **Versioning**  
      Pin module versions in root modules (e.g. git tags or Terraform Registry). This avoids surprise changes when someone runs terraform apply.
    `,
  },
  {
    slug: 'cicd-pipeline-optimization',
    title: 'CI/CD Pipeline Optimization: Cutting Build Time by 40%',
    excerpt: 'Concrete steps we took to speed up Jenkins and GitLab CI pipelines—caching, parallelization, and selective runs.',
    date: '2023-12-20',
    category: 'CI/CD',
    readTime: '7 min read',
    content: `
      Slow pipelines block developers and delay feedback. Here’s how we reduced pipeline duration significantly.

      **Caching**  
      Cache dependency directories (e.g. npm, Maven, pip) between runs. Use job-level or distributed caches and invalidate only when lockfiles or requirements change.

      **Parallelization**  
      Run independent jobs in parallel: lint, unit tests, integration tests, and build artifacts. Use matrix builds for multiple runtimes or versions where it makes sense.

      **Selective execution**  
      Skip unchanged modules in monorepos (path-based or change-based triggers). Run full pipelines only on main or release branches; use lighter checks on feature branches.

      **Smaller images**  
      Use multi-stage Docker builds and minimal base images. This speeds up build and push and reduces pull time in deployment.
    `,
  },
  {
    slug: 'prometheus-grafana-stack',
    title: 'Setting Up Prometheus and Grafana for Kubernetes',
    excerpt: 'A practical guide to deploying the Prometheus operator and Grafana for cluster and application metrics.',
    date: '2023-12-05',
    category: 'Observability',
    readTime: '10 min read',
    content: `
      Getting visibility into Kubernetes and application metrics doesn’t have to be complex. Here’s a minimal stack that works.

      **Prometheus Operator**  
      Use the Prometheus Operator to manage Prometheus and ServiceMonitor resources. It handles configuration, storage, and scaling. Deploy with Helm or the official kube-prometheus-stack.

      **ServiceMonitors**  
      Define ServiceMonitors for each application that exposes Prometheus metrics. Use consistent labels (e.g. app, team) so you can select targets and build dashboards by service.

      **Grafana**  
      Point Grafana to Prometheus as a data source. Use existing dashboards (e.g. Kubernetes cluster, node, pod) and customize for your SLIs: latency, error rate, throughput. Set up alerts in Grafana or Alertmanager.

      **Retention and storage**  
      Plan retention based on disk and query needs. For long-term analysis, consider remote write to a scalable storage backend (e.g. Thanos, Cortex) or object storage.
    `,
  },
  {
    slug: 'devsecops-shifting-left',
    title: 'DevSecOps: Shifting Security Left in CI/CD',
    excerpt: 'Integrating SAST, dependency scanning, and container image scanning into the pipeline without slowing developers down.',
    date: '2023-11-18',
    category: 'DevSecOps',
    readTime: '6 min read',
    content: `
      Security checks in CI/CD catch issues before production. The goal is to make them fast and actionable.

      **SAST**  
      Run static analysis (e.g. SonarQube, Semgrep) on every commit or PR. Focus on high-severity findings and keep rules tuned to avoid noise. Fail the build only on policy-critical issues.

      **Dependency scanning**  
      Scan dependencies for known vulnerabilities (e.g. npm audit, OWASP Dependency-Check, Snyk). Block or flag high/critical CVEs and track remediation. Use in both build and runtime where applicable.

      **Container image scanning**  
      Scan built images with Trivy or similar before pushing to registry. Enforce that only scanned images are deployed. Integrate with your registry and admission controls.

      **Culture**  
      Share clear ownership (who fixes what) and make results visible in the same tools developers use. Automate where possible so security becomes part of the normal flow.
    `,
  },
  {
    slug: 'aws-cost-optimization-tips',
    title: 'AWS Cost Optimization for DevOps Teams',
    excerpt: 'Practical ways to reduce cloud spend without sacrificing reliability—rightsizing, reservations, and cleanup.',
    date: '2023-11-01',
    category: 'Cloud',
    readTime: '5 min read',
    content: `
      Cloud bills can grow quickly. Here are levers that DevOps teams can pull to optimize cost.

      **Rightsizing**  
      Use CloudWatch (and optionally Cost Explorer) to see utilization. Downsize over-provisioned instances and scale up only where needed. Apply the same logic to RDS, ElastiCache, and other managed services.

      **Reserved capacity**  
      For steady-state workloads, use Reserved Instances or Savings Plans. Start with a small commitment and increase as usage stabilizes.

      **Lifecycle and cleanup**  
      Delete unused EBS volumes, snapshots, and old AMIs. Use S3 lifecycle rules and Intelligent-Tiering. Schedule non-production environments to run only during business hours where possible.

      **Tagging**  
      Enforce tags (e.g. team, project, environment) so you can attribute cost and set budgets. Use tag-based policies to prevent untagged resources.
    `,
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function getAllSlugs(): string[] {
  return blogPosts.map((p) => p.slug)
}
