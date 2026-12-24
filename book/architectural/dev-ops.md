Open Source For You, here are the specific software tools, frameworks, and services mentioned across different infrastructure categories:

🛠️ Infrastructure Software & Tools

• Virtualization & Cluster Management: Proxmox
• Container Orchestration: Kubernetes (including lightweight distributions like K3s or tools like Rancher)
• Distributed Storage: Ceph
• Observability & Monitoring: Prometheus and Grafana
• Ingress & Reverse Proxy: Traefik
• Configuration Management: Ansible
• Security & Threat Detection: Fail2Ban, Trivy, and Falco

🗄️ Database Extensions

• PostgreSQL Extensions: PostGIS and TimescaleDB

☁️ Cloud Platforms & Managed Services

• Hyper-Scale Cloud Providers: Amazon Web Services (AWS), Google Cloud Platform (GCP), and Microsoft Azure
• Alternative/VPS Providers: Hetzner and DigitalOcean
• Specific Managed Services: Amazon RDS, Google Kubernetes Engine (GKE), AWS Lambda, and Amazon S3




Backup Automation

• Restic: Used for creating secure, encrypted backups stored in remote locations.
• BorgBackup: An efficient deduplicating backup program used to automate and secure data copies.

Monitoring & System Health

• Prometheus: Provides real-time visibility, system monitoring, and alerting metrics.
• Grafana: A visualization and analytics platform paired with Prometheus or Loki to monitor infrastructure performance.

Log Centralization

• ELK Stack: A combination of Elasticsearch, Logstash, and Kibana used for collecting, parsing, and visualizing log data.
• Grafana Loki: A horizontally scalable, highly available log aggregation system.


## ai devops

```mermaid
flowchart TD
    subgraph Core["DevOps Loop"]
        direction TB
        Loop((("<b>DevOps Loop</b><br/>Continuous Lifecycle")))
        Auto["⚙️ <b>Automation</b>"]
        Cloud["☁️ <b>Cloud Native</b><br/>Kubernetes, Helm, GitOps"]
        CI["</> <b>Continuous Integration</b><br/>& Progressive Delivery"]
        Sec["🛡️ <b>Security Compliance</b><br/>SAST/DAST, SBOMs, Policy as Code"]

        Loop <--> Auto
        Loop <--> Cloud
        Loop <--> CI
        Loop <--> Sec
    end

    Rocket["🚀 <b>AI-Based Open Source Tools</b><br/>Code Gen, Test Creation, Incident Triage,<br/>Root-Cause Analysis & OpenTelemetry"]

    Rocket ==>|"Accelerates & Enhances"| Core

    subgraph Pillars["Modern DevOps Strategies"]
        direction LR
        P1["<b>Platform Engineering</b><br/>Internal Developer Platforms &<br/>Reusable Paved Roads"]
        P2["<b>Outcome Metrics</b><br/>DORA Delivery + Reliability,<br/>Security & Business Value"]
    end

    Core --> Pillars

    subgraph Goals["Key DevOps Outcomes"]
        direction LR
        G1["Improved Deployment Frequency"]
        G2["Faster Time to Market"]
        G3["Lower Failure Rates"]
        G4["Faster Crash Recovery"]
    end

    Pillars --> Goals

    style Loop fill:#e3f2fd,stroke:#1565c0,stroke-width:3px,color:#0d47a1
    style Rocket fill:#fff3e0,stroke:#ef6c00,stroke-width:2px,color:#e65100
    style Core fill:#f8fafc,stroke:#90a4ae,stroke-width:2px
```


<img src="https://i.ibb.co/dwmFYT2H/17968903343697472396900964284434.jpg" alt="17968903343697472396900964284434" border="0">


The selected section of the magazine breaks down DevOps lifecycle phases and the open-source tools used in each stage:
• Plan and discover: Covers architectural decisions, requirements gathering, issue tracking, and service/software catalogues (Backstage, Plane, OpenProject, Git, and Architecture Decision Records).
• Develop: Focuses on version control, local dev environments, and automated dependency updates (Git, Gitea, GitLab CE, and Renovate).
• Test: Checks software quality, functionality, performance, and runtime web security before release (JUnit, pytest, Playwright, Selenium, and OWASP ZAP).
• Secure: Adds "shift-left" security checks like container/IaC scanning, SBOM generation, and signing (Trivy, Syft, Grype, Cosign, Snyk Community, and Checkov).
• Package and registry: Stores and manages binaries, container images, Helm charts, and packages (Harbor, OCI Registries, and Nexus Repository OSS).
• Provision: Manages cloud and on-premises infrastructure as code (OpenTofu).
The selected section of the magazine page breaks down open-source tools and practices across key DevOps and cloud-native areas:

Deploy and Release

• Argo CD / Flux: GitOps tools for Kubernetes that sync cluster state with Git configurations, support pull-based zero-incoming-port setups, and allow quick rollbacks.
• Argo Rollouts: Progressive delivery controller for Kubernetes supporting canary, blue-green deployments, and automated metric analysis.
• Helm: Kubernetes package manager for parameterizing, packaging, versioning, and deploying microservice manifests.

Operate and Observe

• OpenTelemetry (OTel): Vendor-neutral framework with unified APIs, SDKs, and collectors for metrics, traces, and logs.
• Prometheus / Grafana: Prometheus collects time-series metrics; Grafana visualizes them through dashboards and alerts.
• Loki / Tempo / Jaeger / Alertmanager: Tools for log aggregation, distributed tracing, and alert routing/deduplication.
• Vector: High-performance log/metrics collector and forwarder written in Rust.

CI Automation and Cloud-Native Platform

• Jenkins / Tekton / GitLab CI: Automation engines for CI/CD tasks like compilation, testing, container creation, and security checks.
• Buildpacks / Kaniko: Build OCI-compliant container images without needing a root Docker daemon in CI environments.
• Kubernetes / Podman: Core container runtime and orchestration tools for scheduling, managing, and scaling microservices.

Cross-Cutting Dimensions

• OPA (Open Policy Agent) & Kyverno: Policy-as-code engines to validate, mutate, and enforce security guardrails across Kubernetes resources and pipelines.
• Kubecost & CloudZero: FinOps tools providing real-time cost visibility and resource allocation insights.
• DORA Metrics: Tracks delivery performance using deployment frequency (DF), lead time for changes (LTFC), change failure rate (CFR), and mean time to restore (MTTR).
• AI-Enabled DevOps: Highlights faster feedback loops, lower cognitive load via summarization, earlier defect detection, improved incident correlation, higher automation coverage, and better developer experience when paired with strong platform engineering.


# TODO
https://subscription.packtpub.com/book/cloud-and-networking/9781804611395/ Kubernetes
This page from Open Source For You (September 2026, p. 60) breaks down open-source DevOps tools, cloud-native platforms, governance practices, and the impact of AI on DevOps workflows.

Key Sections Covered

• Deploy, Release & Operate
	• Deployment & Packaging: Uses tools like Argo CD / Flux (GitOps continuous delivery), Argo Rollouts (progressive delivery like canary and blue-green), and Helm (Kubernetes package management).
	• Observability: Relies on OpenTelemetry (OTel) for standardized telemetry, Prometheus / Grafana for metrics and dashboards, Loki / Tempo / Jaeger / Alertmanager for logs, tracing, and alerts, and Vector for high-performance log/metrics collection.
• CI Automation & Cloud-Native Platform
	• CI/CD: Covers Jenkins, Tekton, and GitLab CI/CD for automated builds, testing, container creation, and security checks.
	• Image Builds & Orchestration: Highlights Buildpacks and Kaniko for rootless/daemonless OCI container builds, alongside Kubernetes and Podman for container runtime and orchestration.
• Cross-Cutting Dimensions
	• Policy & Governance: Mentions OPA (Open Policy Agent) and Kyverno for enforcing Kubernetes guardrails and policies.
	• FinOps & Metrics: Includes Kubecost and CloudZero for cloud cost/resource visibility, plus DORA metrics (Deployment Frequency, Lead Time for Changes, Change Failure Rate, and Mean Time to Restore) to track DevOps performance.
• AI-Enabled DevOps
	• Lists benefits such as faster feedback loops, reduced cognitive load, earlier defect detection, better incident correlation, higher automation coverage, and improved developer experience when paired with strong platform workflows.
How would you like to dive deeper into this page?
• Summarize a specific section (like observability, CI/CD, or DORA metrics)
• Explain any unfamiliar tool in plain terms
• Compare specific tools mentioned here for a project




## backstage
Backstage is an open-source framework for building internal developer portals. Originally created at Spotify and now a Cloud Native Computing Foundation (CNCF) incubation project, it centralizes services, tooling, and documentation in one place. [1] (https://backstage.io/), [2] (https://github.com/backstage/backstage)

Core Features

• Software Catalog: Tracks services, libraries, APIs, data pipelines, websites, and ownership in a central hub.
• Software Templates: Spins up new projects and repositories using standardized templates and automated workflows.
• TechDocs: Hosts technical documentation written in Markdown right alongside your code ("docs like code").
• Plugins & Search: Extends functionality with open-source or custom plugins (such as Kubernetes, CI/CD, and cost insights) and unified search. [1] (https://backstage.io/demos/), [2] (https://github.com/backstage/backstage), [3] (https://backstage.io/)

Key Trade-Offs

• Best for: Mid-to-large engineering teams dealing with tool sprawl, service discovery, and onboarding overhead. [1] (https://stackoverflow.blog/2022/12/21/i-spent-two-years-trying-to-do-what-backstage-does-for-free/), [2] (https://medium.com/@pramida.tumma/understanding-backstage-the-internal-developer-portal-framework-for-improved-developer-experience-328bd9a85764), [3] (https://kodekloud.com/blog/backstage-the-open-source-developer-portal-transforming-how-engineering-teams-ship-software/)
• Watch-outs: It acts as a portal and control layer rather than a full deployment engine on its own, and self-hosting requires ongoing TypeScript/Node.js maintenance. [1] (https://platformengineering.org/tools/backstage-io-spotify), [2] (https://medium.com/@pramida.tumma/understanding-backstage-the-internal-developer-portal-framework-for-improved-developer-experience-328bd9a85764)
You can explore the official Backstage Software Catalog and Developer Platform or browse the source code and setup guides on GitHub - backstage/backstage. [1] (https://backstage.io/), [2] (https://github.com/backstage/backstage)
Are you looking into Backstage for evaluating/adopting it at work, setting up and configuring a local instance, or exploring specific plugins? Let me know so I can tailor the next steps.


# K8s

[Mastering Kubernetes, Third Edition](https://subscription.packtpub.com)

Deis, OpenShift, and Eldarion
IBM IKS
Alibaba Cloud
DigitalOcean DKS
Oracle OKS
OVH Managed Kubernetes
Rackspace KaaS
https://static.packt-cdn.com/products/9781839211256/graphics/Images/B15559_01_01.png
master: API server, a scheduler, and a controller manager
cluster is a collection of hosts (nodes) that provide compute, memory, storage, and networking resources
Container Storage Interface (CSI),
The label key must adhere to a strict syntax. It has two parts: prefix and name. The prefix is optional. If it exists then it is separated from the name by a forward slash (/) and it must be a valid DNS sub-domain. The prefix must be 253 characters long at most. The name is mandatory and must be 63 characters long at most.
application container on the localhost. The main application container simply connects to Redis on localhost:6379 (Redis default port), but it connects to the ambassador running in the same pod, which filters the requests, and sends write requests to the real Redis master and read requests randomly to one of the read replicas.

The Istio service mesh uses the sidecar pattern to inject its proxies into each pod.

StatefulSet members have the following properties:

A stable hostname, available in DNS
An ordinal index
Stable storage linked to the ordinal and hostname


secrets in a pod are always stored in memory (tmpfs in the case of mounted secrets)

--runtime-config=batch/v1=false,batch/v2alpha=true



--runtime-config=batch/v1=false,batch/v2alpha=true

Container: core
CronJob: batch
DaemonSet: apps
Deployment: apps
Job: batch
Pod: core
ReplicaSet: apps
ReplicationController: core
StatefulSet: apps


other resources within the cluster, such as HorizontalPodAutoscaler for scaling workloads


application container on the localhost. The main application container simply connects to Redis on localhost:6379 (Redis default port), but it connects to the ambassador running in the same pod, which filters the requests, and sends write requests to the real Redis master and read requests randomly to one of the read replicas.


other resources within the cluster, such as HorizontalPodAutoscaler for scaling workloads

Container: core
CronJob: batch
DaemonSet: apps
Deployment: apps
Job: batch
Pod: core
ReplicaSet: apps
ReplicationController: core
StatefulSet: apps

Kube-scheduler is responsible for scheduling pods into nodes. This is a very complicated task as it needs to consider multiple interacting factors, such as the following:

Resource requirements
Service requirements
Hardware/software policy constraints
Node affinity and anti-affinity specifications
Pod affinity and anti-affinity specifications
Taints and tolerations
Data locality
Deadlines
When running Kubernetes with a cloud controller manager, you must set the Kube controller manager flag --cloud-provider to "external"


Kubernetes now supports several different runtimes:

- Docker (via a CRI shim)
- rkt (direct integration to be replaced with Rktlet)
- CRI-O
- Frakti (Kubernetes on the Hypervisor, previously Hypernetes)
- rktlet (CRI implementation for rkt)
- CRI-containerd
RuntimeService is responsible for managing pods and containers. Here is the gRPC/protobuf interface:
https://static.packt-cdn.com/products/9781839211256/graphics/Images/B15559_01_03.png
rkt
rkt is a container manager from CoreOS (the developers of the CoreOS Linux distro, etcd, flannel, and more). It is not developed anymore as CoreOS was acquired by Red Hat, who was later acquired by IBM. However, the legacy of rkt is the proliferation of multiple container runtimes beyond Docker
CRI-O
CRI-O is a Kubernetes incubator project. It is designed to provide an integration path between Kubernetes and OCI-compliant container runtimes like Docker
Hyper container has a lightweight VM (its own guest kernel) and it can run on bare metal.
Frakti
Frakti lets Kubernetes use hypervisors via the OCI-compliant runV project to run its pods and containers. Frakti lets Kubernetes use hypervisors via the OCI-compliant runV project to run its pods and containers. It's a lightweight, portable


Stackube (previously called Hypernetes) is a multi-tenant distribution that uses Hyper containers as well as some OpenStack components for authentication
Tekton, Argo CD, and Jenkins X.
modern approach to extending Kubernetes with more volume types is through the Container Storage Interface (CSI),
Replication controllers used to be central to many workflows, such as rolling updates and running one-off jobs.
StatefulSet members have the following properties:

A stable hostname, available in DNS
An ordinal index
Stable storage linked to the ordinal and hostname



label selectors

role = webserver, application != foo


role in (webserver, backend)



sidecar pattern
The sidecar pattern is about co-locating another container in a pod in addition to the main application container.


ambassador pattern
The ambassador pattern is about representing a remote service as if it were local and possibly enforcing some policy. Redis on localhost:6379 filters the requests, and sends write requests to the real Redis master


adapter pattern: An adapter container can be deployed in the same pod with the new application container and massage the output to match the old version until all consumers have been upgraded.

Multi-node patterns such as leader election, work queues, and scatter-gather 


A Hyper container has a lightweight VM (its own guest kernel) and it can run on bare metal. Instead of relying on Linux cgroups for isolation

### Kubernetes APIs
--runtime-config=batch/v1=false,batch/v2alpha=true


core resources: plus

- DaemonSets
- Deployments
- HorizontalPodAutoscalers
- Ingress
- Jobs
- ReplicaSets

workloads API
- Container: core
- CronJob: batch
- DaemonSet: apps
- Deployment: apps
- Job: batch
- Pod: core
- ReplicaSet: apps
- ReplicationController: core
- StatefulSet: apps


GET /api/v1/pods
```
pretty: If true, the output is pretty printed
labelSelector: A selector expression to limit the result
watch: If true, watch for changes and return a stream of events
resourceVersion: With watch, returns only events that occurred after that version
timeoutSeconds: Timeout for the list or watch operation
```


exposed externally using either a LoadBalancer or NodePort Service.



### Clusters
(not developers)

- Namespace: core
- Node: core
- PersistentVolume: core
- ResourceQuota: core
- Role: rbac.authorization.k8s.io
- RoleBinding: rbac.authorization.k8s.io
- ClusterRole: rbac.authorization.k8s.io
- ClusterRoleBinding: rbac.authorization.k8s.io
- NetworkPolicy: networking.k8s.io

## Install cluster
~/.kube/config

Minicube needs virtual box

Mac OS HyperKit

good alias

```
alias k='kubectl'
alias mk='/usr/local/bin/minikube'
mk start
k cluster-info
k get nodes
k create deployment echo --image=gcr.io/google_containers/echoserver:1.8
k expose deployment echo --type=NodePort --port=8080
mk ip
mk dashboard

```




### multinode KinD
no persistent storage , only docker support

uses kubeadm

`kind create cluster`


```
kind: Cluster
apiVersion: kind.sigs.k8s.io/v1alpha3
nodes:
- role: control-plane
- role: worker
- role: worker



kind create cluster --config kind-multi-node-config.yaml
```

### k3d multinode
k3s uses Flannel and CoreDNS

SQLite DB instead of etcd


containerd

`k3d create --workers 1`

fast

### cloud
instances, zones, clusters, and routes,

GKE

AWS: ECS or AWS Fargate (non Kube), EKS. Or kubeadm ec2 via Kops (Kubernetes Operations) project by minimal DNS configuration via route53 / S3 bucket for configuration

EKS: IAM based RBAC. AWS PrivateLink (master via VPC). eksctl tool 

AKS: K8 compat ( & alternate ACI like fargate). 

AKS-Engine

Alibaba container service for Kubernetes (ACK) - or ECI

Tencent Kubernetes engine (TKE) 

Huawei Cloud Container Engine (CCE)

Tencent Kubernetes engine (TKE)


Oracle Container Service 

IBM Openshift: Istio and Knative

Platform 9, but the offerings are not mature yet


Kubespray, which can deploy industrial-strength Kubernetes . It uses Ansible and can deploy Kubernetes on a large number of targets Clouds

KRIB is a Kubernetes installer for bare metal clusters that are provisioned using Digital Rebar Provision (DRP).

Rancher Kubernetes Engine (RKE) is a friendly Kubernetes installer that can install Kubernetes on bare-metal as well as virtualized servers. 

HA cluster from scratch using kubeadm: https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/high-availability/.


## HA

But, if it stores local state, including in memory, then hot swapping is not trivial. There are two main options:

- Give up on in-flight transactions
- Keep a hot replica in sync


leader election 

Idem: at-least-once semantics

replica sets auto heal

CoreOs:
```
systemctl enable docker
systemctl enable kublet
```

other operating systems, :  monit

etcd cluster: go for five, seven, or any other odd number of nodes

etcd operator is using Helm –  https://github.com/kubernetes/helm#install.

```
---
apiVersion: v1
kind: ServiceAccount
metadata:
  name: tiller
  namespace: kube-system
---
apiVersion: rbac.authorization.k8s.io/v1beta1
kind: ClusterRoleBinding
metadata:
  name: tiller
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: ClusterRole
  name: cluster-admin
subjects:
  - kind: ServiceAccount
    name: tiller
    namespace: kube-system



k apply

helm2 init --service-account tiller



apiVersion: "etcd.database.coreos.com/v1beta2"
kind: "EtcdCluster"
metadata:
  name: "example-etcd-cluster"
spec:
  size: 3
  version: "3.2.13"
```

`etcdctl cluster-health`


`/usr/local/bin/kube-scheduler --master=127.0.0.1:8080 --v=2 --leader-elect=true 1>>/var/log/kube-scheduler.log`

vertical pod autoscaler (VPA) is another autoscaler that operates on pods. Its job is to provide additional resources (CPU and memory) to pods that have too low limits. It is based on a CRD (custom resource definition) 

horizontal pod autoscaler (HPA) that can grow and shrink the number of pods needed to handle requests for a particular service. 


The CA (cluster autoscaler) will check for pending pods every 30 seconds, if needed - new node as well. remove nodes only after 10 minutes of not being used,

```
    spec:       serviceAccountName: cluster-autoscaler
      containers:       - image: k8s.gcr.io/cluster-autoscaler:v1.2.2
        name: cluster-autoscaler
        resources:
          limits:
            cpu: 100m
            memory: 300Mi
          requests:
            cpu: 100m
            memory: 300Mi
        command:
        - ./cluster-autoscaler
        - --v=4         - --stderrthreshold=info
        - --cloud-provider=aws
        - --skip-nodes-with-local-storage=false         - --nodes=2:5:eksctl-project-nodegroup-ng-name-NodeGroup-suffix
        env:         - name: AWS_REGION
          value: us-east-1         volumeMounts:         - name: ssl-certs
          mountPath: /etc/ssl/certs/ca-certificates.crt
          readOnly: true         imagePullPolicy: "Always"       volumes:       - name: ssl-certs
        hostPath:           path: "/etc/ssl/certs/ca-bundle.crt"

```

### Deployment
```
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
  labels:
    app: nginx
spec:
  replicas: 3   selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
      - name: nginx
        image: nginx:1.7.9         ports:
        - containerPort: 80

```


 update strategy, which defaults to rollingUpdate


 ```
 strategy:
    rollingUpdate:
      maxSurge: 25%
      maxUnavailable: 25%
    type: RollingUpdate

    or

:1
:1

 ```



 With a blue-green release, you prepare a full copy of your production environment with the new version. Now you have two copies, old (blue) and new (green).



 Canary deployments: deploy the new version and then only 10% of the requests will be routed by the service load balancer to the canary pod, while 90% of the requests will still be serviced by the current version.


### Bound cluster autoscaler growth

An attack or a faulty workload can create enough pending pods to keep the cluster autoscaler scaling up. Put a hard upper bound on each node group so that demand cannot grow the cluster without limit. For example, this node group has a minimum of 2 and a maximum of 5 nodes:

```yaml
# Cluster Autoscaler argument; replace the node group name with yours.
- --nodes=2:5:eksctl-project-nodegroup-ng-name-NodeGroup-suffix
```

Keep the cloud provider's node group or Auto Scaling Group maximum at 5 as well, so the infrastructure limit matches the autoscaler's limit. When the group reaches 5 nodes, additional pending pods remain pending instead of causing more nodes to be added. Choose the cap for the service's capacity and cost budget, and alert on sustained pending pods so an attack or runaway workload is investigated.

### Blue-green release with `kubectl`
costly and can cause you to run into problems like insufficient quota.
Run both versions at once and point the production Service at the blue Deployment first. Replace the example image names and container port with your application values:

```sh
kubectl create deployment web-blue --image=example/web:v1
kubectl expose deployment web-blue --name=web --port=80 --target-port=8080

# Deploy and check the green version while production still selects blue.
kubectl create deployment web-green --image=example/web:v2
kubectl rollout status deployment/web-green

# Switch the production Service to green.
kubectl patch service web --type=merge \
  -p '{"spec":{"selector":{"app":"web-green"}}}'

# Roll back by switching the Service selector back to blue.
kubectl patch service web --type=merge \
  -p '{"spec":{"selector":{"app":"web-blue"}}}'
```

### Canary with `kubectl`

For an approximate canary, give stable and canary pods the same `app=web` label and distinct `track` labels. Each Deployment must use its own `track` label in its selector and pod template; the Service selects only `app=web` so it sends traffic to both sets of ready pods.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-stable
spec:
  replicas: 9
  selector:
    matchLabels:
      app: web
      track: stable
  template:
    metadata:
      labels:
        app: web
        track: stable
    spec:
      containers:
        - name: web
          image: example/web:v1
          ports:
            - containerPort: 8080
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-canary
spec:
  replicas: 1
  selector:
    matchLabels:
      app: web
      track: canary
  template:
    metadata:
      labels:
        app: web
        track: canary
    spec:
      containers:
        - name: web
          image: example/web:v2
          ports:
            - containerPort: 8080
---
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 8080
```

Apply the manifest and check that both versions are ready:

```sh
kubectl apply -f web-release.yaml
kubectl rollout status deployment/web-stable
kubectl rollout status deployment/web-canary
kubectl get endpoints web
```

With 9 stable pods and 1 canary pod, Kubernetes Service traffic is roughly split 90/10 across the ready pod endpoints. It is not an exact request percentage because traffic can vary with connections and client behavior. For an exact weighted split, configure 90/10 routing in an ingress controller or service mesh that supports traffic weights.

### Rolling updates with `kubectl`

A rolling update replaces pods gradually while keeping the Deployment available. `maxSurge` sets how many extra pods Kubernetes may start during the update, and `maxUnavailable` sets how many desired replicas may be unavailable. This example keeps at least two of three replicas available and allows one extra pod during the rollout:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: example/web:v1
          ports:
            - containerPort: 8080
```

Apply the Deployment, update its image, and monitor progress. If the new version has a problem, undo the rollout:

```sh
kubectl apply -f web-deployment.yaml
kubectl set image deployment/web web=example/web:v2
kubectl rollout status deployment/web

# Revert to the previous Deployment revision if needed.
kubectl rollout undo deployment/web
```

### Backups and snapshots

Tools such as Heptio Velero (now Velero) can help with recovery by backing up Kubernetes resources and, where the storage provider supports it, creating snapshots of persistent volumes. For example, create a backup of a namespace and request volume snapshots:

```sh
velero backup create web-before-change \
  --include-namespaces web \
  --snapshot-volumes
velero backup describe web-before-change --details
```

Configure and verify the backup storage location and volume snapshot provider for the cluster first. A successful resource backup does not by itself guarantee that application data is consistent or that a restore will work; test restores and coordinate snapshots with applications that need write quiescence.


### Tests
Unit tests
Acceptance tests
Performance tests
Stress tests
Rollback tests
Data restore tests
Penetration tests


Service Level Objectives (SLOs) provide the specific, measurable performance targets—such as availability, response time, throughput, or quality—that define the level of service a customer can expect within a Service Level Agreement (SLA).


CAP
![alt text](image-4.png)


## Security
overlay networks Sandboxed

Discovering components: Discovering components

network policies, firewall rules, and software-defined networking (SDN).




### **Security challenges**

- Container isolation — containers share the host kernel, unlike VMs.
- Container escape — a compromised container may threaten the underlying node.
- Compromised container images and dependencies.
- Unauthorized access to Kubernetes API and etcd.
- Pod-to-pod communication and lateral movement.
- Privilege escalation through excessive permissions.
- Secrets management and credential leakage.
- Multi-tenancy and resource isolation.
- Denial of service through resource exhaustion.

Defense in depth: image → container → pod → node → network → control plane.

### **Hardening Kubernetes**

Minimize attack surface:

- Minimal host OS and container base images.
- Disable unnecessary services and ports.
- Run containers as non-root.
- Avoid privileged containers and unnecessary host mounts.
- Regularly patch Kubernetes, container runtimes and host OS.
- Use TLS for control-plane communication.
- Restrict access to etcd and kubelet APIs.
- Apply least privilege to users and service accounts.

### **Authentication, authorization and admission control**

Authentication and authorization apply to API requests, including communication between internal Kubernetes components.

#### **Authentication**

Two types of identities:

- Users — managed externally; Kubernetes has no native User resource.
- ServiceAccounts — namespace-scoped Kubernetes resources intended for workloads.

Authentication mechanisms: X.509 client certificates, bearer tokens, OIDC, authentication webhooks, bootstrap tokens.

API server flags:

```bash
--client-ca-file=/etc/kubernetes/pki/ca.crt
--token-auth-file=/path/to/tokens.csv
--enable-bootstrap-token-auth=true
--oidc-issuer-url=https://identity.example.com
--oidc-client-id=kubernetes
```

`--basic-auth-file` — legacy username/password authentication, removed in Kubernetes 1.19.

#### **Service accounts**

```bash
kubectl get sa -A
kubectl create serviceaccount custom-sa
kubectl get sa custom-sa -o yaml

kubectl create token custom-sa --duration=1h
```

Every namespace has a `default` service account.

Assign a dedicated service account to a pod:

```yaml
spec:
  serviceAccountName: custom-sa
  automountServiceAccountToken: false
```

Disable token mounting when the workload does not need Kubernetes API access.

Since Kubernetes 1.24, long-lived token Secrets are no longer automatically generated for every ServiceAccount. Prefer short-lived projected tokens.

#### **Kubeconfig**

```yaml
apiVersion: v1
kind: Config

clusters:
- name: production
  cluster:
    server: https://api.example.com:6443
    certificate-authority: ca.crt

users:
- name: developer
  user:
    client-certificate: client.crt
    client-key: client.key

contexts:
- name: production-dev
  context:
    cluster: production
    user: developer
    namespace: development

current-context: production-dev
```

```bash
kubectl config get-contexts
kubectl config current-context
kubectl config use-context production-dev
kubectl config view
```

### **Authorization**

API server authorization modes:

| Mode        | Purpose                        |
| ----------- | ------------------------------ |
| AlwaysAllow | Permits all requests           |
| AlwaysDeny  | Rejects all requests           |
| ABAC        | Attribute-based authorization  |
| RBAC        | Role-based authorization       |
| Node        | Restricts kubelet permissions  |
| Webhook     | External authorization service |

Typical configuration:

```bash
--authorization-mode=Node,RBAC
```

ABAC requires policy-file management. RBAC supports dynamic management through Kubernetes resources.

### **RBAC**

Subjects → Bindings → Permission definitions

- Role: permissions within a namespace.
- ClusterRole: cluster-scoped permissions or reusable permissions for namespaced resources.
- RoleBinding: grants permissions within a namespace.
- ClusterRoleBinding: grants permissions across the cluster.

RBAC permissions are additive. No explicit deny rules.

#### **Role and RoleBinding**

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: development
  name: pod-reader
rules:
- apiGroups: [""]
  resources: ["pods", "pods/log"]
  verbs: ["get", "watch", "list"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  namespace: development
  name: read-pods
subjects:
- kind: ServiceAccount
  name: custom-sa
  namespace: development
roleRef:
  kind: Role
  name: pod-reader
  apiGroup: rbac.authorization.k8s.io
```

Equivalent imperative commands:

```bash
kubectl create role pod-reader \
  --verb=get,list,watch \
  --resource=pods,pods/log \
  -n development

kubectl create rolebinding read-pods \
  --role=pod-reader \
  --serviceaccount=development:custom-sa \
  -n development
```

#### **Verify permissions**

```bash
kubectl auth can-i create deployments

kubectl auth can-i get secrets -n production

kubectl auth can-i --list -n development

kubectl auth can-i list pods \
  --as=system:serviceaccount:development:custom-sa \
  -n development
```

Impersonation using `--as` requires impersonation privileges.

Built-in ClusterRoles: `cluster-admin`, `admin`, `edit`, `view`.

Avoid wildcard permissions and unnecessary access to `secrets`, `pods/exec`, `bind`, `escalate` and `impersonate`.

### **Admission controllers**

Execute after authentication and authorization, before persistence.

- Mutating admission: modifies resource specifications.
- Validating admission: accepts or rejects resources.

Important admission plugins:

| Plugin                     | Purpose                           |
| -------------------------- | --------------------------------- |
| NamespaceLifecycle         | Enforces namespace lifecycle      |
| ResourceQuota              | Enforces resource quotas          |
| LimitRanger                | Enforces resource limits/defaults |
| ServiceAccount             | Configures workload identity      |
| NodeRestriction            | Restricts kubelet modifications   |
| AlwaysPullImages           | Forces image pulls                |
| PodSecurity                | Enforces Pod Security Standards   |
| MutatingAdmissionWebhook   | External mutation                 |
| ValidatingAdmissionWebhook | External validation               |

```bash
--enable-admission-plugins=NodeRestriction,ResourceQuota,PodSecurity
```

Additional modern policy mechanisms:

- Kyverno — Kubernetes-native YAML policies.
- OPA Gatekeeper — Rego-based policies.
- ValidatingAdmissionPolicy — native CEL-based validation without an external webhook.

### **Private container registries**

ImagePullSecrets provide registry credentials to the kubelet.

```bash
kubectl create secret docker-registry registry-secret \
  --docker-server=registry.example.com \
  --docker-username="$REGISTRY_USER" \
  --docker-password="$REGISTRY_PASSWORD" \
  -n development
```

```yaml
spec:
  containers:
  - name: web
    image: registry.example.com/web:v1
  imagePullSecrets:
  - name: registry-secret
```

Can also associate `imagePullSecrets` with a ServiceAccount.

The Secret must exist in the same namespace as the pod.

Modern image security tools: Trivy, Grype, Cosign, Syft, Docker Scout.

Prefer immutable image digests over mutable tags for production workloads.

### **SecurityContext**

SecurityContext controls privileges and operating-system-level isolation for pods and containers.

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: secure-pod
spec:
  automountServiceAccountToken: false

  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    runAsGroup: 10001
    fsGroup: 10001
    seccompProfile:
      type: RuntimeDefault

  containers:
  - name: app
    image: example/app:v1

    securityContext:
      privileged: false
      allowPrivilegeEscalation: false
      readOnlyRootFilesystem: true
      capabilities:
        drop:
        - ALL
```

Pod-level security context applies to applicable settings across containers. Container-level settings override overlapping pod-level settings.

| Property                 | Purpose                           |
| ------------------------ | --------------------------------- |
| runAsUser                | Linux UID                         |
| runAsGroup               | Linux GID                         |
| fsGroup                  | Group access to supported volumes |
| runAsNonRoot             | Prevent root execution            |
| privileged               | Grants elevated host privileges   |
| allowPrivilegeEscalation | Controls privilege elevation      |
| readOnlyRootFilesystem   | Prevents root filesystem writes   |
| capabilities             | Granular Linux privileges         |
| seLinuxOptions           | SELinux security labels           |
| seccompProfile           | Restricts system calls            |

Applications using a read-only root filesystem may need writable `emptyDir` volumes for temporary files.

### **Linux capabilities**

Break traditional root privileges into individual permissions.

Examples:

- `NET_BIND_SERVICE` — bind to privileged ports.
- `NET_ADMIN` — network administration.
- `SYS_ADMIN` — broad system administration privileges.
- `CHOWN` — change file ownership.
- `SYS_PTRACE` — trace processes.

Drop all capabilities and add back only those required.

```yaml
securityContext:
  capabilities:
    drop: ["ALL"]
    add: ["NET_BIND_SERVICE"]
```

### **AppArmor, SELinux and seccomp**

| Mechanism    | Restricts                                      |
| ------------ | ---------------------------------------------- |
| AppArmor     | Program access to files and other OS resources |
| SELinux      | Access based on security labels                |
| seccomp      | Linux system calls                             |
| Capabilities | Individual privileged operations               |
| cgroups      | Resource consumption                           |
| Namespaces   | Visibility and isolation of OS resources       |

#### **AppArmor**

Mandatory Access Control (MAC) mechanism.

Check whether enabled on the node:

```bash
cat /sys/module/apparmor/parameters/enabled

sudo aa-status

cat /sys/kernel/security/apparmor/profiles
```

Example profile:

```plaintext
#include <tunables/global>

profile k8s-deny-write flags=(attach_disconnected) {
  #include <abstractions/base>

  file,
  deny /** w,
}
```

Load a custom profile on the relevant nodes:

```bash
sudo apparmor_parser -r ./k8s-deny-write
```

Legacy Kubernetes annotation:

```yaml
metadata:
  annotations:
    container.apparmor.security.beta.kubernetes.io/app: localhost/k8s-deny-write
```

Modern Kubernetes configuration:

```yaml
securityContext:
  appArmorProfile:
    type: Localhost
    localhostProfile: k8s-deny-write
```

AppArmor profiles must be available on the nodes where the workload is scheduled.

#### **SELinux**

```yaml
securityContext:
  seLinuxOptions:
    level: "s0:c123,c456"
```

Depends on host OS support and configured SELinux policy.

#### **Seccomp**

```yaml
securityContext:
  seccompProfile:
    type: RuntimeDefault
```

Available types: `RuntimeDefault`, `Localhost`, `Unconfined`.

Prefer `RuntimeDefault` unless the workload requires a custom profile.

### **Pod Security Policies (PSP)**

The chapter describes PSP as a cluster-level mechanism to enforce acceptable pod security configurations.

Controls included privileged containers, host namespaces, hostPath volumes, Linux capabilities, root execution and filesystem permissions.

**PSP was removed in Kubernetes 1.25.**

Modern replacement: Pod Security Admission (PSA) with Pod Security Standards (PSS).

| Standard   | Purpose                               |
| ---------- | ------------------------------------- |
| Privileged | Unrestricted                          |
| Baseline   | Prevents common privilege escalation  |
| Restricted | Strong workload security requirements |

Three enforcement modes: `enforce`, `audit`, `warn`.

```bash
kubectl label namespace development \
  pod-security.kubernetes.io/enforce=baseline \
  pod-security.kubernetes.io/audit=restricted \
  pod-security.kubernetes.io/warn=restricted
```

Namespace enforcing restricted policies:

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: production
  labels:
    pod-security.kubernetes.io/enforce: restricted
    pod-security.kubernetes.io/audit: restricted
    pod-security.kubernetes.io/warn: restricted
```

PSA validates security standards but does not automatically mutate workloads to make them compliant.

For more granular/custom policies: Kyverno or OPA Gatekeeper.

### **Network policies**

By default, Kubernetes allows communication between pods, subject to the underlying network implementation.

NetworkPolicy provides L3/L4 traffic filtering using pod selectors, namespace selectors, IP blocks and ports.

Requires a CNI implementation supporting NetworkPolicy enforcement.

Examples: Calico, Cilium, Antrea, kube-router.

Flannel alone does not enforce Kubernetes NetworkPolicies.

#### **Default deny**

Start with denying ingress and egress, then explicitly allow required communication.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny
  namespace: production
spec:
  podSelector: {}
  policyTypes:
  - Ingress
  - Egress
```

`podSelector: {}` selects all pods within the namespace.

#### **Allow frontend to backend**

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: backend-ingress
  namespace: production
spec:
  podSelector:
    matchLabels:
      app: backend
  policyTypes:
  - Ingress
  ingress:
  - from:
    - podSelector:
        matchLabels:
          app: frontend
    ports:
    - protocol: TCP
      port: 8080
```

If frontend egress is also isolated, a corresponding egress policy is required.

#### **Cross-namespace policies**

```yaml
ingress:
- from:
  - namespaceSelector:
      matchLabels:
        kubernetes.io/metadata.name: frontend
    podSelector:
      matchLabels:
        app: web
  ports:
  - protocol: TCP
    port: 8080
```

`namespaceSelector` and `podSelector` within the same list entry represent AND.

Separate list entries represent OR.

#### **Allow DNS egress**

Default-deny egress also blocks DNS unless explicitly permitted.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-dns
  namespace: production
spec:
  podSelector: {}
  policyTypes:
  - Egress
  egress:
  - to:
    - namespaceSelector:
        matchLabels:
          kubernetes.io/metadata.name: kube-system
      podSelector:
        matchLabels:
          k8s-app: kube-dns
    ports:
    - protocol: UDP
      port: 53
    - protocol: TCP
      port: 53
```

Verify DNS pod labels and whether NodeLocal DNSCache is used before applying.

NetworkPolicy facts:

- Policies are additive.
- Both source egress and destination ingress must permit communication when both are isolated.
- Standard NetworkPolicy does not support HTTP path or header-based filtering.
- NetworkPolicy does not itself encrypt traffic.
- Service meshes and advanced CNIs provide additional L7 policies and mTLS capabilities.

```bash
kubectl get networkpolicy -A
kubectl describe networkpolicy backend-ingress -n production
```

NetworkPolicy recipes: [https://github.com/ahmetb/kubernetes-network-policy-recipes](https://github.com/ahmetb/kubernetes-network-policy-recipes?utm_source=chatgpt.com)

### **Secrets**

Secret data is Base64 encoded, not encrypted by default.

Secret types:

| Type                                | Purpose                    |
| ----------------------------------- | -------------------------- |
| Opaque                              | Generic credentials        |
| kubernetes.io/dockerconfigjson      | Registry credentials       |
| kubernetes.io/tls                   | TLS certificate and key    |
| kubernetes.io/basic-auth            | Basic authentication       |
| kubernetes.io/ssh-auth              | SSH credentials            |
| kubernetes.io/service-account-token | Legacy long-lived SA token |

#### **Creating secrets**

```bash
kubectl create secret generic app-secret \
  --from-file=username=./username.txt \
  --from-file=password=./password.txt

kubectl create secret tls app-tls \
  --cert=tls.crt \
  --key=tls.key
```

Declarative approach:

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: app-secret
type: Opaque
stringData:
  username: example-user
  password: example-password
```

`stringData` accepts plaintext and Kubernetes converts it into Base64-encoded `data`.

Do not commit plaintext or Base64-encoded credentials to Git.

#### **Mounting secrets as files**

```yaml
spec:
  containers:
  - name: app
    image: example/app:v1
    volumeMounts:
    - name: secret-volume
      mountPath: /mnt/secrets
      readOnly: true

  volumes:
  - name: secret-volume
    secret:
      secretName: app-secret
      defaultMode: 0400
```

Each Secret key becomes a file.

Ensure file ownership and permissions are compatible with the application's runtime UID.

#### **Secrets as environment variables**

```yaml
env:
- name: DB_PASSWORD
  valueFrom:
    secretKeyRef:
      name: app-secret
      key: password
```

Or import all keys:

```yaml
envFrom:
- secretRef:
    name: app-secret
```

Mounted Secret volumes are eventually updated when Secrets change, except when using `subPath` mounts. Environment variables require container restart to reflect changes.

### **Encryption at rest**

Protect Secret data stored in etcd using API server encryption configuration.

```yaml
apiVersion: apiserver.config.k8s.io/v1
kind: EncryptionConfiguration
resources:
- resources:
  - secrets
  providers:
  - aescbc:
      keys:
      - name: key1
        secret: <base64-encoded-32-byte-key>
  - identity: {}
```

API server:

```bash
--encryption-provider-config=/etc/kubernetes/encryption.yaml
```

Supported providers include `identity`, `aescbc`, `aesgcm`, `secretbox` and `kms`.

`identity` means no encryption. Provider ordering determines which provider encrypts new writes.

Enabling encryption does not automatically rewrite existing Secrets. Existing resources need migration, and all API servers must have compatible configurations.

Prefer KMS v2 with externally managed encryption keys where supported.

#### **External secrets management**

Modern alternatives:

| Tool                      | Purpose                                       |
| ------------------------- | --------------------------------------------- |
| HashiCorp Vault           | Centralized secrets and dynamic credentials   |
| External Secrets Operator | Synchronizes external secrets into Kubernetes |
| Secrets Store CSI Driver  | Mounts externally managed secrets             |
| AWS Secrets Manager       | AWS-managed secrets                           |
| Azure Key Vault           | Azure-managed secrets                         |
| Google Secret Manager     | GCP-managed secrets                           |
| Sealed Secrets            | Encrypted Secrets for GitOps                  |
| SOPS                      | Encrypted configuration files                 |

### **Multi-tenancy**

Shared clusters reduce infrastructure cost and operational overhead compared to maintaining a separate cluster for every deployment or team.

Namespaces provide logical resource separation, but are not a complete security boundary.

Multi-tenancy requires:

- Namespace-scoped RBAC.
- NetworkPolicies.
- ResourceQuota and LimitRange.
- Pod Security Admission.
- Separate ServiceAccounts and credentials.
- Tenant-specific monitoring and auditing.

For mutually untrusted tenants, consider dedicated clusters, sandboxed runtimes or virtual clusters.

#### **Namespaces**

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: development
```

```bash
kubectl create namespace development

kubectl get namespaces

kubectl get pods -n development

kubectl config set-context --current \
  --namespace=development
```

Namespace states: `Active`, `Terminating`.

New resources cannot be created in a terminating namespace.

Cluster-scoped resources include Nodes, PersistentVolumes, ClusterRoles, ClusterRoleBindings, StorageClasses and CRDs.

#### **ResourceQuota**

Limit aggregate resource consumption per namespace.

```yaml
apiVersion: v1
kind: ResourceQuota
metadata:
  name: team-quota
  namespace: development
spec:
  hard:
    requests.cpu: "4"
    requests.memory: 8Gi
    limits.cpu: "8"
    limits.memory: 16Gi
    pods: "20"
    services.loadbalancers: "2"
    persistentvolumeclaims: "5"
    requests.storage: 100Gi
```

#### **LimitRange**

Default and maximum resource allocations per container.

```yaml
apiVersion: v1
kind: LimitRange
metadata:
  name: container-limits
  namespace: development
spec:
  limits:
  - type: Container
    default:
      cpu: 500m
      memory: 512Mi
    defaultRequest:
      cpu: 100m
      memory: 128Mi
    max:
      cpu: "2"
      memory: 2Gi
```

```bash
kubectl get resourcequota -A
kubectl describe resourcequota -n development
kubectl get limitrange -A
```

ResourceQuota operates at namespace level; LimitRange operates at individual resource level.

#### **Namespace and context management**

[https://github.com/ahmetb/kubectx](https://github.com/ahmetb/kubectx?utm_source=chatgpt.com)

```bash
kubectx
kubectx production

kubens
kubens development
```

Avoid using cluster-admin credentials for routine namespace operations. Explicitly display the active context and namespace in the terminal prompt.

### **Additional modern security tools**

These supplement the chapter's original material.

| Tool            | Purpose                                 |
| --------------- | --------------------------------------- |
| kube-bench      | CIS Kubernetes benchmark                |
| Kubescape       | Kubernetes security posture             |
| Trivy           | Image, dependency and manifest scanning |
| Falco           | Runtime threat detection                |
| Tetragon        | eBPF-based runtime security             |
| Kyverno         | Admission and policy enforcement        |
| OPA Gatekeeper  | Policy as code                          |
| Cosign          | Container image signing                 |
| Syft            | SBOM generation                         |
| Grype           | Vulnerability scanning                  |
| gVisor          | Sandboxed container runtime             |
| Kata Containers | VM-backed container isolation           |
| Istio           | Service mesh, mTLS and authorization    |
| Cilium          | eBPF networking and security            |

### **Deprecated concepts from the chapter**

| Chapter-era mechanism                    | Modern alternative                            |
| ---------------------------------------- | --------------------------------------------- |
| PodSecurityPolicy                        | PSA, Kyverno, Gatekeeper                      |
| Basic authentication                     | OIDC, certificates                            |
| Automatically generated SA token Secrets | TokenRequest API, projected tokens            |
| AppArmor beta annotations                | `appArmorProfile`                             |
| Seccomp annotations                      | `seccompProfile`                              |
| Docker via dockershim                    | containerd, CRI-O                             |
| `kubectl run --generator`                | `kubectl run`                                 |
| Long-lived registry credentials          | Short-lived credentials, credential providers |

### **Production security checklist**

0 of 18 completedReset

API server and etcd protected with TLS

OIDC / external identity provider

Least-privilege RBAC

Dedicated workload ServiceAccounts

Short-lived credentials

Non-root containers

Read-only root filesystem

Drop unnecessary Linux capabilities

Seccomp and AppArmor / SELinux

Pod Security Admission

Default-deny NetworkPolicies

Image scanning and signature verification

Encryption at rest for Secrets

External secrets management

ResourceQuota and LimitRange

Kubernetes API audit logging

Runtime threat detection

Regular patching and CIS benchmark checks
### **Kubernetes resource model**

Kubernetes follows a declarative, desired-state model. Controllers continuously reconcile actual state with desired state.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  namespace: production
  labels:
    app: web
spec:
  replicas: 3
```

- `apiVersion` — API group and version.
- `kind` — resource type.
- `metadata` — name, namespace, UID, labels, annotations.
- `spec` — desired state.
- `status` — observed state, maintained by controllers.

```bash
kubectl api-resources
kubectl api-versions

kubectl explain deployment
kubectl explain deployment.spec --recursive

kubectl get deployment web -o yaml
```

#### **Resource relationships**

Controller ownership versus label-based Service selection.

### **Labels, selectors and annotations**

Labels identify and group resources. Annotations store non-identifying metadata consumed by tools and controllers.

```yaml
metadata:
  labels:
    app: hue
    component: music
    environment: production
    version: v2
  annotations:
    example.com/owner: platform-team
```

```bash
kubectl get pods --show-labels

kubectl get pods -l app=hue

kubectl get pods -l 'environment in (staging,production)'

kubectl get pods -l 'app=hue,component=music'

kubectl label pod hue-music version=v2 --overwrite

kubectl annotate pod hue-music example.com/owner=platform
```

Set-based selectors:

```yaml
selector:
  matchExpressions:
  - key: environment
    operator: In
    values:
    - production
    - staging
  - key: component
    operator: Exists
```

Operators: `In`, `NotIn`, `Exists`, `DoesNotExist`.

### **Designing the Hue platform**

The chapter uses Hue, a hypothetical platform, to demonstrate how different Kubernetes resources can be combined to build a distributed system.

The important architectural consideration is choosing resources based on workload characteristics rather than deploying everything as a Deployment.

| Requirement                         | Kubernetes resource    |
| ----------------------------------- | ---------------------- |
| Stateless microservices             | Deployment             |
| Stable network identity and storage | StatefulSet            |
| Internal service discovery          | ClusterIP              |
| External service exposure           | LoadBalancer / Ingress |
| Node-level monitoring               | DaemonSet              |
| One-time processing                 | Job                    |
| Scheduled processing                | CronJob                |
| Application configuration           | ConfigMap              |
| Credentials                         | Secret                 |
| Persistent data                     | PVC                    |
| Environment isolation               | Namespace              |
| Environment-specific manifests      | Kustomize              |

### **Separating internal and external services**

Expose the entry point; keep backend services internal.

#### **Internal service — ClusterIP**

```yaml
apiVersion: v1
kind: Service
metadata:
  name: hue-music
spec:
  type: ClusterIP
  selector:
    app: hue-music
  ports:
  - port: 80
    targetPort: 8080
```

```bash
kubectl expose deployment hue-music \
  --port=80 \
  --target-port=8080 \
  --type=ClusterIP
```

DNS resolution:

```plaintext
## Same namespace
hue-music

## Different namespace
hue-music.production

## Fully qualified DNS name
hue-music.production.svc.cluster.local
```

#### **External service — NodePort / LoadBalancer**

| Service type | Behavior                                 |
| ------------ | ---------------------------------------- |
| ClusterIP    | Internal virtual IP                      |
| NodePort     | Exposes a port on each node              |
| LoadBalancer | Integrates with a load balancer provider |
| ExternalName | DNS alias to an external hostname        |

Default NodePort range: `30000–32767`.

```yaml
spec:
  type: NodePort
  ports:
  - port: 80
    targetPort: 8080
    nodePort: 30080
```

LoadBalancer:

```yaml
spec:
  type: LoadBalancer
  ports:
  - port: 443
    targetPort: 8443
```

#### **Ingress**

Route multiple HTTP services through a common entry point instead of provisioning a load balancer for every service.

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: hue-ingress
spec:
  ingressClassName: nginx
  rules:
  - host: hue.example.com
    http:
      paths:
      - path: /music
        pathType: Prefix
        backend:
          service:
            name: hue-music
            port:
              number: 80
      - path: /fitness
        pathType: Prefix
        backend:
          service:
            name: hue-fitness
            port:
              number: 80
```

Requires an Ingress controller. The application must support the configured paths unless the controller performs URL rewriting.

Modern alternative: Gateway API — `GatewayClass`, `Gateway`, `HTTPRoute`, `GRPCRoute`.

### **Advanced scheduling**

Scheduler first filters unsuitable nodes, then scores feasible nodes and binds the pod to a selected node.

Scheduling decisions depend on resource requests, node labels, affinity, anti-affinity, taints, tolerations and topology constraints.

#### **Resource requests and limits**

```yaml
resources:
  requests:
    cpu: 250m
    memory: 256Mi
  limits:
    cpu: "1"
    memory: 512Mi
```

- Requests determine scheduling requirements.
- CPU limits can cause throttling.
- Memory limits can result in `OOMKilled`.
- `1000m` CPU = one CPU core.

#### **nodeSelector**

Simplest mechanism for assigning pods to specific nodes.

```bash
kubectl label node worker-1 workload=analytics
kubectl get nodes --show-labels
```

```yaml
spec:
  nodeSelector:
    workload: analytics
```

#### **Node affinity**

More expressive than `nodeSelector`.

```yaml
spec:
  affinity:
    nodeAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        nodeSelectorTerms:
        - matchExpressions:
          - key: workload
            operator: In
            values:
            - analytics
            - compute
```

Hard constraint:

`requiredDuringSchedulingIgnoredDuringExecution`

Soft constraint:

`preferredDuringSchedulingIgnoredDuringExecution`

```yaml
affinity:
  nodeAffinity:
    preferredDuringSchedulingIgnoredDuringExecution:
    - weight: 80
      preference:
        matchExpressions:
        - key: disk
          operator: In
          values:
          - ssd
```

`IgnoredDuringExecution` means a subsequent node-label change does not automatically evict the running pod.

#### **Pod affinity**

Co-locate related workloads to reduce network latency.

```yaml
affinity:
  podAffinity:
    requiredDuringSchedulingIgnoredDuringExecution:
    - labelSelector:
        matchLabels:
          app: redis
      topologyKey: kubernetes.io/hostname
```

#### **Pod anti-affinity**

Distribute replicas across nodes to reduce correlated failures.

```yaml
affinity:
  podAntiAffinity:
    requiredDuringSchedulingIgnoredDuringExecution:
    - labelSelector:
        matchLabels:
          app: hue-music
      topologyKey: kubernetes.io/hostname
```

**Pod affinity**

Co-location

**Pod anti-affinity**

Failure isolation

Strict anti-affinity can leave pods Pending when there are insufficient eligible nodes.

#### **Taints and tolerations**

Taints repel pods from nodes. Tolerations permit scheduling onto tainted nodes but do not guarantee placement.

```bash
kubectl taint nodes worker-1 \
  dedicated=analytics:NoSchedule
```

```yaml
spec:
  tolerations:
  - key: dedicated
    operator: Equal
    value: analytics
    effect: NoSchedule
```

| Effect           | Behavior                                      |
| ---------------- | --------------------------------------------- |
| NoSchedule       | Reject new non-tolerating pods                |
| PreferNoSchedule | Avoid scheduling where possible               |
| NoExecute        | Evict non-tolerating pods and reject new ones |

```yaml
tolerations:
- key: node.kubernetes.io/not-ready
  operator: Exists
  effect: NoExecute
  tolerationSeconds: 300
```

Remove a taint:

```bash
kubectl taint nodes worker-1 \
  dedicated=analytics:NoSchedule-
```

For dedicated nodes, combine taints/tolerations with node affinity.
https://youtu.be/tCNXLqacYfQ?si=d9J_Sb0XJ-hPXD9d
#### **Topology spread constraints**

Modern alternative for distributing replicas evenly across nodes or availability zones.

```yaml
spec:
  topologySpreadConstraints:
  - maxSkew: 1
    topologyKey: topology.kubernetes.io/zone
    whenUnsatisfiable: DoNotSchedule
    labelSelector:
      matchLabels:
        app: hue-music
```

`maxSkew` controls the permitted imbalance between eligible topology domains.

`ScheduleAnyway` makes spreading a preference rather than a strict requirement.

#### **Priority and preemption**

```yaml
apiVersion: scheduling.k8s.io/v1
kind: PriorityClass
metadata:
  name: critical-workload
value: 100000
globalDefault: false
preemptionPolicy: PreemptLowerPriority
description: Critical application workloads
```

```yaml
spec:
  priorityClassName: critical-workload
```

Higher-priority pods may cause lower-priority pods to be preempted when resources are insufficient.

#### **Troubleshooting scheduling**

```bash
kubectl get pods \
  --field-selector=status.phase=Pending

kubectl describe pod hue-music

kubectl describe node worker-1

kubectl get events --sort-by=.lastTimestamp

kubectl top nodes
kubectl top pods -A
```

Common causes: insufficient CPU/memory, unmatched affinity, untolerated taints, unbound PVCs and topology constraints.

### **Using namespaces to limit access**

Separate platform components by teams, environments, ownership and access requirements.

```bash
kubectl create namespace hue-production
kubectl create namespace hue-development
kubectl create namespace hue-analytics
```

```yaml
metadata:
  name: hue-music
  namespace: hue-production
```

Namespaces do not automatically prevent cross-namespace network communication.

Combine namespaces with RBAC, NetworkPolicy, ResourceQuota and LimitRange.

```bash
kubectl get all -n hue-production

kubectl config set-context --current \
  --namespace=hue-production
```

Note: `kubectl get all` does not actually list every resource type, such as Secrets, ConfigMaps and NetworkPolicies.

### **Kustomize — hierarchical cluster structures**

Kustomize enables environment-specific customization of Kubernetes manifests without duplicating entire YAML files or introducing template syntax.

Built into `kubectl` since Kubernetes 1.14.

#### **Directory structure**

```plaintext
hue/
├── base/
│   ├── deployment.yaml
│   ├── service.yaml
│   └── kustomization.yaml
└── overlays/
    ├── development/
    │   └── kustomization.yaml
    ├── staging/
    │   └── kustomization.yaml
    └── production/
        ├── kustomization.yaml
        └── resources-patch.yaml
```

#### **Base kustomization.yaml**

```yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
- deployment.yaml
- service.yaml
```

#### **Production overlay**

```yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
- ../../base

namespace: hue-production

namePrefix: prod-

replicas:
- name: hue-music
  count: 5

images:
- name: example/hue-music
  newName: registry.example.com/hue-music
  newTag: v2.1.0

patches:
- path: resources-patch.yaml
```

`resources-patch.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: hue-music
spec:
  template:
    spec:
      containers:
      - name: hue-music
        resources:
          requests:
            cpu: 500m
            memory: 512Mi
          limits:
            cpu: "2"
            memory: 2Gi
```

#### **Build and deploy**

```bash
## Generate final manifests
kubectl kustomize overlays/production

## Preview changes
kubectl diff -k overlays/production

## Deploy
kubectl apply -k overlays/production

## Delete
kubectl delete -k overlays/production
```

Standalone CLI:

```bash
kustomize build overlays/production
```

#### **ConfigMap and Secret generators**

```yaml
configMapGenerator:
- name: hue-config
  literals:
  - LOG_LEVEL=INFO
  - CACHE_ENABLED=true
  files:
  - application.properties

secretGenerator:
- name: hue-secret
  envs:
  - credentials.env
```

Kustomize appends a content-derived hash to generated resource names by default and updates recognized references in workloads.

A configuration change can therefore trigger a Deployment rollout.

Do not commit unencrypted `credentials.env` files to Git.

#### **JSON patches**

```yaml
patches:
- target:
    kind: Deployment
    name: hue-music
  patch: |-
    - op: replace
      path: /spec/replicas
      value: 5
```

JSON patch operations: `add`, `remove`, `replace`, `move`, `copy`, `test`.

#### **Helm vs Kustomize**

| Feature             | Helm                          | Kustomize                 |
| ------------------- | ----------------------------- | ------------------------- |
| Approach            | Templates                     | YAML transformations      |
| Configuration       | values.yaml                   | Overlays and patches      |
| Packaging           | Charts                        | Manifest directories      |
| Release management  | Built-in                      | External                  |
| Templating language | Go templates                  | None                      |
| Best suited for     | Reusable application packages | Environment customization |

Both are supported by GitOps platforms such as Argo CD and Flux.

### **Launching Jobs**

Deployment maintains continuously running workloads.

Job runs workloads until successful completion.

Use cases: database migrations, data processing, report generation, batch analytics, maintenance tasks.

#### **Basic Job**

```yaml
apiVersion: batch/v1
kind: Job
metadata:
  name: hue-report
spec:
  backoffLimit: 3
  activeDeadlineSeconds: 600
  ttlSecondsAfterFinished: 3600

  template:
    spec:
      restartPolicy: Never
      containers:
      - name: report
        image: busybox:1.36
        command:
        - sh
        - -c
        - echo "Generating report"
```

| Property                | Purpose                            |
| ----------------------- | ---------------------------------- |
| completions             | Required successful completions    |
| parallelism             | Desired concurrent pods            |
| backoffLimit            | Failure retry limit                |
| activeDeadlineSeconds   | Maximum execution duration         |
| ttlSecondsAfterFinished | Automatic cleanup after completion |
| restartPolicy           | Never or OnFailure                 |

```bash
kubectl apply -f job.yaml

kubectl get jobs
kubectl describe job hue-report

kubectl get pods -l job-name=hue-report

kubectl logs job/hue-report

kubectl wait --for=condition=complete \
  job/hue-report --timeout=600s
```

Imperative Job creation:

```bash
kubectl create job hue-report \
  --image=busybox:1.36 \
  -- echo "Generating report"
```

#### **Parallel Jobs**

```yaml
spec:
  completions: 10
  parallelism: 3
  backoffLimit: 4
```

**10 completions, parallelism = 3**

Illustrative execution; Kubernetes starts replacement work as capacity becomes available, not necessarily in synchronized batches.

Jobs may execute the same work more than once because of failures and retries.

Design jobs to be idempotent.

#### **Indexed Jobs**

Useful for deterministic partitioning of large workloads.

```yaml
spec:
  completions: 10
  parallelism: 3
  completionMode: Indexed

  template:
    spec:
      restartPolicy: Never
      containers:
      - name: worker
        image: busybox:1.36
        command:
        - sh
        - -c
        - echo "Processing partition $JOB_COMPLETION_INDEX"
```

Each completion receives an index from 0 to 9.

The application uses `JOB_COMPLETION_INDEX` to identify its assigned partition.

#### **Work queue pattern**

Instead of fixed partitions, multiple Job workers consume tasks from a shared queue.

Examples: RabbitMQ, Kafka, AWS SQS, Azure Service Bus, Redis.

Workers should acknowledge tasks only after successful processing and support duplicate delivery.

### **CronJobs**

CronJob creates Jobs according to a schedule.

```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: hue-daily-report
spec:
  schedule: "30 7 * * *"
  timeZone: "Asia/Kolkata"

  concurrencyPolicy: Forbid
  startingDeadlineSeconds: 300

  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 2

  jobTemplate:
    spec:
      backoffLimit: 3
      activeDeadlineSeconds: 600
      ttlSecondsAfterFinished: 3600

      template:
        spec:
          restartPolicy: Never
          containers:
          - name: report
            image: busybox:1.36
            command:
            - sh
            - -c
            - echo "Daily report"
```

Cron format — five fields:

```plaintext
┌──────── minute       (0–59)
│ ┌────── hour         (0–23)
│ │ ┌──── day of month (1–31)
│ │ │ ┌── month        (1–12)
│ │ │ │ ┌ day of week  (0–6)
│ │ │ │ │
30 7 * * *
```

**Common CronJob schedules**

Every 5 minutes

Every hour

Daily at 7:30 AM

Weekdays at 9 AM

Every Sunday at midnight

First day of every month

`{cron}`

&#x20;Copy

Concurrency policies:

| Policy  | Behavior                               |
| ------- | -------------------------------------- |
| Allow   | Concurrent Jobs permitted              |
| Forbid  | Skip execution while previous Job runs |
| Replace | Replace currently running Job          |

```bash
kubectl get cronjobs

## Trigger manually
kubectl create job hue-manual \
  --from=cronjob/hue-daily-report

## Suspend future executions
kubectl patch cronjob hue-daily-report \
  -p '{"spec":{"suspend":true}}'

## Resume
kubectl patch cronjob hue-daily-report \
  -p '{"spec":{"suspend":false}}'
```

CronJob scheduling is approximate; duplicate or missed executions are possible. Use idempotent processing.

### **Mixing non-cluster components**

Not every application dependency needs to run inside Kubernetes.

Examples: managed databases, legacy enterprise systems, external APIs, SaaS services, dedicated storage systems.

#### **ExternalName Service**

Provides a Kubernetes DNS alias for an external hostname.

```yaml
apiVersion: v1
kind: Service
metadata:
  name: hue-database
spec:
  type: ExternalName
  externalName: database.example.com
```

Applications use `hue-database` rather than hardcoding the external hostname.

ExternalName returns a DNS CNAME; it does not proxy traffic.

HTTP Host headers and TLS certificate validation may require additional configuration.

#### **Selectorless Service with EndpointSlice**

Useful when integrating external systems through manually managed IP addresses.

```yaml
apiVersion: v1
kind: Service
metadata:
  name: legacy-database
spec:
  ports:
  - name: postgres
    port: 5432
    targetPort: 5432
---
apiVersion: discovery.k8s.io/v1
kind: EndpointSlice
metadata:
  name: legacy-database-1
  labels:
    kubernetes.io/service-name: legacy-database
    endpointslice.kubernetes.io/managed-by: platform-team
addressType: IPv4
ports:
- name: postgres
  protocol: TCP
  port: 5432
endpoints:
- addresses:
  - "10.20.30.40"
  conditions:
    ready: true
```

The Service has no selector because the endpoints are not managed as Kubernetes pods.

```bash
kubectl get svc legacy-database

kubectl get endpointslices \
  -l kubernetes.io/service-name=legacy-database
```

The external endpoint must be reachable from the cluster network.

Modern Kubernetes prefers EndpointSlice over the legacy Endpoints API.

### **Liveness, readiness and startup probes**

One of the most important practical concepts in this chapter.

| Probe     | Question                         | Failure behavior                    |
| --------- | -------------------------------- | ----------------------------------- |
| Liveness  | Is the container healthy?        | Restart container                   |
| Readiness | Can it receive traffic?          | Remove from ready Service endpoints |
| Startup   | Has the application initialized? | Restart if startup fails repeatedly |

After startup succeeds, liveness and readiness operate independently.

#### **HTTP liveness probe**

The chapter uses a `/pulse` endpoint to verify that the Hue music service is alive.

```yaml
livenessProbe:
  httpGet:
    path: /pulse
    port: 8888
    httpHeaders:
    - name: X-Custom-Header
      value: ItsAlive

  initialDelaySeconds: 30
  periodSeconds: 10
  timeoutSeconds: 1
  failureThreshold: 3
```

HTTP status codes 200–399 indicate success.

#### **TCP probe**

Checks whether a TCP connection can be established.

```yaml
livenessProbe:
  tcpSocket:
    port: 8080
  periodSeconds: 10
```

A successful TCP connection does not guarantee that application logic is healthy.

#### **Exec probe**

Runs a command inside the container.

```yaml
readinessProbe:
  exec:
    command:
    - /usr/local/bin/checker
    - --full-check
    - --data-service=hue-multimedia-service

  initialDelaySeconds: 60
  timeoutSeconds: 5
```

Exit code `0` indicates success.

#### **gRPC probe**

Modern Kubernetes supports native gRPC health checking.

```yaml
livenessProbe:
  grpc:
    port: 50051
    service: liveness
  periodSeconds: 10
```

Application must implement the gRPC Health Checking Protocol.

#### **Startup probe**

Useful for JVM applications, large models, cache initialization and slow-starting services.

```yaml
startupProbe:
  httpGet:
    path: /health/startup
    port: 8080
  failureThreshold: 30
  periodSeconds: 10
```

Approximate startup allowance: 30 × 10 = 300 seconds.

Liveness and readiness checks do not run until the startup probe succeeds.

#### **Combined production configuration**

```yaml
containers:
- name: hue-music
  image: example/hue-music:v2
  ports:
  - containerPort: 8080

  startupProbe:
    httpGet:
      path: /health/startup
      port: 8080
    periodSeconds: 10
    failureThreshold: 30

  livenessProbe:
    httpGet:
      path: /health/live
      port: 8080
    periodSeconds: 10
    timeoutSeconds: 2
    failureThreshold: 3

  readinessProbe:
    httpGet:
      path: /health/ready
      port: 8080
    periodSeconds: 5
    timeoutSeconds: 2
    failureThreshold: 2
    successThreshold: 1
```

**Startup probe timing calculator**

periodSeconds

**10s**

failureThreshold

**30**

Approximate startup allowance

#### **Probe best practices**

Liveness should primarily check whether the application itself is functioning. Do not make liveness depend on an external database or downstream service; otherwise, a shared dependency outage can cause cascading restarts.

Readiness may check critical dependencies when their availability is necessary to serve requests.

Keep probes lightweight, with realistic timeouts and thresholds.

A readiness failure does not restart a container.

### **Init containers**

Init containers execute sequentially before regular application containers start.

Use cases: configuration generation, downloading assets, permissions setup, dependency checks and initialization tasks.

#### **Wait for a dependency**

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: hue-fitness
spec:
  initContainers:
  - name: wait-for-service
    image: busybox:1.36
    command:
    - sh
    - -c
    - |
      until nslookup hue-multimedia-service; do
        echo "Waiting for service"
        sleep 2
      done

  containers:
  - name: hue-fitness
    image: example/hue-fitness:v1
```

DNS resolution confirms service discovery, not application readiness. For real readiness, check the dependency's health endpoint.

Applications must still handle dependency failures after startup.

#### **Sharing data with init containers**

```yaml
spec:
  volumes:
  - name: shared-data
    emptyDir: {}

  initContainers:
  - name: initialize
    image: busybox:1.36
    command:
    - sh
    - -c
    - echo "initialized" > /shared/config.txt
    volumeMounts:
    - name: shared-data
      mountPath: /shared

  containers:
  - name: app
    image: example/app:v1
    volumeMounts:
    - name: shared-data
      mountPath: /app/config
```

Init containers and application containers share pod networking and can share volumes.

Regular init containers do not support liveness, readiness or startup probes.

#### **Troubleshooting init containers**

```bash
kubectl describe pod hue-fitness

kubectl logs hue-fitness -c wait-for-service

kubectl get pod hue-fitness \
  -o jsonpath='{.status.initContainerStatuses}'
```

Pod status examples:

```plaintext
Init:0/2
Init:1/2
Init:Error
Init:CrashLoopBackOff
```

Avoid running non-idempotent database migrations in every replica's init container. Prefer a coordinated Job.

### **Sidecar containers**

A sidecar provides supporting functionality alongside the primary application.

Examples: logging, service mesh proxy, configuration synchronization, certificate renewal.

Modern Kubernetes supports native sidecars using `initContainers` with `restartPolicy: Always`.

```yaml
spec:
  initContainers:
  - name: log-agent
    image: example/log-agent:v1
    restartPolicy: Always

  containers:
  - name: app
    image: example/app:v1
```

| Container type        | Lifecycle                             |
| --------------------- | ------------------------------------- |
| Init container        | Runs to completion before application |
| Application container | Runs primary workload                 |
| Sidecar               | Runs alongside application            |
| Ephemeral container   | Temporary debugging                   |

### **Pod readiness gates**

Readiness probes determine individual container readiness. Readiness gates extend pod readiness using custom conditions supplied by external controllers.

Use cases: load balancer registration, external infrastructure provisioning, service mesh integration and custom deployment orchestration.

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: hue-music
spec:
  readinessGates:
  - conditionType: hue.example.com/registered

  containers:
  - name: hue-music
    image: example/hue-music:v1
```

The pod is not Ready until all containers are ready and all configured readiness gate conditions are True.

Example observed status:

```yaml
status:
  conditions:
  - type: ContainersReady
    status: "True"

  - type: hue.example.com/registered
    status: "False"

  - type: Ready
    status: "False"
```

An external controller must update the custom condition through the Pod status API.

A missing custom condition is treated as False.

### **DaemonSets**

DaemonSet ensures that one pod runs on each eligible node.

Unlike Deployments, replica count is determined by eligible nodes rather than `spec.replicas`.

Use cases: Fluent Bit, Filebeat, Prometheus Node Exporter, CNI agents, CSI node plugins, security agents and node-level proxies.

The chapter uses a Hue statistics collection proxy.

```yaml
apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: hue-collect-proxy
spec:
  selector:
    matchLabels:
      app: hue-collect-proxy

  template:
    metadata:
      labels:
        app: hue-collect-proxy
    spec:
      containers:
      - name: collector
        image: example/hue-collect-proxy:v1
        resources:
          requests:
            cpu: 100m
            memory: 128Mi
          limits:
            memory: 256Mi
```

```bash
kubectl get daemonsets -A

kubectl describe daemonset hue-collect-proxy

kubectl rollout status daemonset/hue-collect-proxy

kubectl rollout restart daemonset/hue-collect-proxy
```

#### **Host namespace sharing**

The chapter demonstrates:

```yaml
spec:
  hostPID: true
  hostIPC: true
  hostNetwork: true
```

| Property    | Effect                        |
| ----------- | ----------------------------- |
| hostPID     | Shares host process namespace |
| hostIPC     | Shares host IPC namespace     |
| hostNetwork | Shares host network namespace |
| hostPath    | Mounts host filesystem paths  |

These settings significantly weaken workload isolation. Enable only what the node-level agent requires.

When using `hostNetwork: true`, cluster DNS resolution generally requires:

```yaml
dnsPolicy: ClusterFirstWithHostNet
```

#### **DaemonSet update strategy**

```yaml
spec:
  updateStrategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
```

Alternative: `OnDelete`, where existing pods must be deleted before the updated template takes effect.

### **Configuration management**

ConfigMaps separate configuration from application images.

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: hue-config
data:
  LOG_LEVEL: INFO
  CACHE_ENABLED: "true"
  application.yaml: |
    server:
      port: 8080
    cache:
      ttl: 300
```

Inject as environment variables:

```yaml
envFrom:
- configMapRef:
    name: hue-config
```

Inject individual keys:

```yaml
env:
- name: LOG_LEVEL
  valueFrom:
    configMapKeyRef:
      name: hue-config
      key: LOG_LEVEL
```

Mount as configuration files:

```yaml
volumeMounts:
- name: configuration
  mountPath: /etc/hue
  readOnly: true
```

```yaml
volumes:
- name: configuration
  configMap:
    name: hue-config
```

Mounted ConfigMaps are eventually refreshed, except `subPath` mounts. Applications must reload the files to consume updates.

Environment variables require container restart.

### **Pod lifecycle and graceful termination**

Additional practical consideration for production services.

```yaml
spec:
  terminationGracePeriodSeconds: 60

  containers:
  - name: app
    image: example/app:v1

    lifecycle:
      preStop:
        exec:
          command:
          - sh
          - -c
          - sleep 5
```

The grace period includes the time consumed by the `preStop` hook.

Application should handle `SIGTERM`, stop accepting new work, complete in-flight requests and close resources before exiting.

The sleep is an illustrative allowance for endpoint propagation, not a guaranteed connection-draining mechanism.

### **Evolving the Hue platform**

The chapter discusses extending Hue across enterprise, scientific and educational use cases.

The architectural takeaway is that Kubernetes provides reusable infrastructure primitives, while domain-specific behavior remains inside applications and controllers.

| Use case                        | Relevant resources                    |
| ------------------------------- | ------------------------------------- |
| Enterprise microservices        | Deployment, Service, Ingress          |
| Scientific batch processing     | Job, Indexed Job                      |
| GPU-intensive computation       | Node affinity, taints, device plugins |
| Scheduled analytics             | CronJob                               |
| Node-level telemetry            | DaemonSet                             |
| Multi-tenant platform           | Namespace, RBAC, quotas               |
| Environment customization       | Kustomize                             |
| External database integration   | ExternalName, EndpointSlice           |
| Dependency initialization       | Init containers                       |
| External readiness coordination | Readiness gates                       |

### **Important kubectl commands**

```bash
## Resource discovery
kubectl api-resources
kubectl explain pod.spec

## Labels and selectors
kubectl get pods -l app=hue
kubectl get pods --show-labels

## Scheduling
kubectl get nodes --show-labels
kubectl describe pod <pod>

## Service discovery
kubectl get svc -A
kubectl get endpointslices -A

## Jobs
kubectl get jobs,cronjobs -A

## DaemonSets
kubectl get ds -A

## Configuration
kubectl get cm -A

## Debugging
kubectl logs <pod> -c <container>
kubectl logs <pod> --previous
kubectl exec -it <pod> -- sh

## Temporary debugging container
kubectl debug -it <pod> --image=busybox:1.36

## Events
kubectl get events --sort-by=.lastTimestamp

## Kustomize
kubectl kustomize overlays/production
kubectl diff -k overlays/production
kubectl apply -k overlays/production

## Validate manifests against API server
kubectl apply --dry-run=server -f manifest.yaml
```

### **Important modern additions and replacements**

| Chapter-era concept                      | Modern equivalent or enhancement |
| ---------------------------------------- | -------------------------------- |
| Legacy Endpoints                         | EndpointSlice                    |
| Ingress beta APIs                        | networking.k8s.io/v1             |
| Ingress routing                          | Gateway API                      |
| Liveness and readiness only              | Startup probe                    |
| HTTP, TCP and Exec probes                | Native gRPC probes               |
| Pod anti-affinity                        | Topology spread constraints      |
| CronJob beta API                         | batch/v1                         |
| Basic parallel Jobs                      | Indexed Jobs                     |
| Manual Job cleanup                       | TTL-after-finished controller    |
| Traditional sidecars                     | Native sidecar containers        |
| Kustomize bases                          | `resources`                      |
| patchesStrategicMerge                    | Unified `patches`                |
| Debugging through application containers | Ephemeral containers             |

### **Key distinctions to remember**

| Concept A        | Concept B      | Difference                                          |
| ---------------- | -------------- | --------------------------------------------------- |
| Deployment       | Job            | Continuous execution vs completion                  |
| Job              | CronJob        | Immediate vs scheduled execution                    |
| Deployment       | DaemonSet      | Replica count vs eligible node count                |
| Liveness         | Readiness      | Restart vs traffic removal                          |
| Startup probe    | Init container | Application startup check vs prerequisite execution |
| Readiness probe  | Readiness gate | Container health vs additional pod conditions       |
| Node affinity    | Pod affinity   | Node attributes vs other pod locations              |
| Affinity         | Toleration     | Attract/select vs permit placement                  |
| ConfigMap        | Secret         | Configuration vs sensitive data                     |
| ClusterIP        | ExternalName   | Virtual service IP vs DNS alias                     |
| Helm             | Kustomize      | Templates and packaging vs overlays                 |
| Resource request | Resource limit | Scheduling allocation vs runtime constraint         |

## **Managing Storage — Kubernetes**


### **Kubernetes storage architecture**

Container writable layers are ephemeral. Data stored there can be lost when a container is recreated.

Volumes provide storage independent of the container lifecycle, while PersistentVolumes can survive pod deletion.

Application-to-storage relationship. StorageClass defines how dynamically provisioned storage is created.

| Resource                    | Purpose                         | Scope     |
| --------------------------- | ------------------------------- | --------- |
| Volume                      | Storage available to containers | Pod       |
| PersistentVolume (PV)       | Actual provisioned storage      | Cluster   |
| PersistentVolumeClaim (PVC) | Request for storage             | Namespace |
| StorageClass                | Provisioning configuration      | Cluster   |
| CSI driver                  | Storage backend integration     | Cluster   |
| VolumeSnapshot              | Point-in-time volume snapshot   | Namespace |

### **Volume types**

| Volume type           | Lifecycle / purpose                          |
| --------------------- | -------------------------------------------- |
| emptyDir              | Temporary storage shared within a pod        |
| hostPath              | Mount a directory from the host node         |
| local                 | Persistent storage tied to a particular node |
| nfs                   | Shared network filesystem                    |
| persistentVolumeClaim | Persistent storage abstraction               |
| configMap             | Configuration files                          |
| secret                | Sensitive configuration files                |
| downwardAPI           | Pod metadata                                 |
| projected             | Combine multiple volume sources              |
| csi                   | CSI-managed storage                          |
| ephemeral             | Dynamically provisioned pod-lifetime storage |

#### **emptyDir**

Created when a pod is assigned to a node. Survives individual container restarts but not pod deletion.

```yaml
spec:
  containers:
  - name: app
    image: nginx
    volumeMounts:
    - name: cache
      mountPath: /cache

  volumes:
  - name: cache
    emptyDir:
      sizeLimit: 1Gi
```

RAM-backed temporary storage:

```yaml
volumes:
- name: cache
  emptyDir:
    medium: Memory
    sizeLimit: 256Mi
```

Memory-backed `emptyDir` consumption counts toward container memory usage.

Use cases: caching, temporary files, init container output, sharing files between sidecars.

#### **hostPath**

```yaml
volumes:
- name: host-data
  hostPath:
    path: /var/data
    type: DirectoryOrCreate
```

Common types: `Directory`, `DirectoryOrCreate`, `File`, `FileOrCreate`, `Socket`, `BlockDevice`, `CharDevice`.

Node-specific storage. If a pod is rescheduled to another node, it may see different data.

Avoid for general production application persistence. Useful for node-level agents requiring access to host logs or files.

### **PersistentVolumes and PersistentVolumeClaims**

PV abstracts storage implementation. PVC abstracts application storage requirements.

Two provisioning mechanisms:

- Static provisioning — administrator creates PVs before workloads request storage.
- Dynamic provisioning — storage provisioner creates a PV in response to a PVC.

**Static provisioning**

**Dynamic provisioning**

#### **Static PersistentVolume**

The chapter demonstrates a hostPath-backed PV. Suitable for local testing or single-node clusters.

```yaml
apiVersion: v1
kind: PersistentVolume
metadata:
  name: dir-pv
spec:
  storageClassName: dir

  capacity:
    storage: 1Gi

  accessModes:
  - ReadWriteOnce

  persistentVolumeReclaimPolicy: Retain

  hostPath:
    path: /tmp/data
    type: DirectoryOrCreate
```

#### **PersistentVolumeClaim**

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: dir-pvc
spec:
  storageClassName: dir

  accessModes:
  - ReadWriteOnce

  resources:
    requests:
      storage: 1Gi
```

Kubernetes matches available PVs based on storage class, requested capacity, access modes, volume mode and any configured selectors.

```bash
kubectl apply -f pv.yaml
kubectl apply -f pvc.yaml

kubectl get pv
kubectl get pvc
kubectl describe pvc dir-pvc
```

#### **Mount PVC in a pod**

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: shell-pod
spec:
  containers:
  - name: app
    image: busybox:1.36
    command: ["sleep", "3600"]

    volumeMounts:
    - name: data
      mountPath: /data

  volumes:
  - name: data
    persistentVolumeClaim:
      claimName: dir-pvc
```

```bash
kubectl apply -f pod.yaml

kubectl exec shell-pod -- sh -c \
  'echo "Persistent data" > /data/test.txt'

kubectl exec shell-pod -- cat /data/test.txt
```

The PVC must exist in the same namespace as the pod.

### **PV access modes**

| Mode             | Abbreviation | Meaning                      |
| ---------------- | ------------ | ---------------------------- |
| ReadWriteOnce    | RWO          | Read/write by a single node  |
| ReadOnlyMany     | ROX          | Read-only by multiple nodes  |
| ReadWriteMany    | RWX          | Read/write by multiple nodes |
| ReadWriteOncePod | RWOP         | Read/write by a single pod   |

**RWO does not mean a single pod.** Multiple pods on the same node can potentially mount an RWO volume.

RWOP provides single-pod access and requires a compatible CSI driver.

Green pods can access the illustrated volume.

Access mode support depends on the storage driver and backend.

### **PV reclaim policies**

Determines what happens to underlying storage after its PVC is deleted.

| Policy  | Behavior                                                 |
| ------- | -------------------------------------------------------- |
| Retain  | Preserve storage for manual recovery                     |
| Delete  | Delete PV and underlying storage through the provisioner |
| Recycle | Legacy basic cleanup; deprecated                         |

```yaml
spec:
  persistentVolumeReclaimPolicy: Retain
```

Modify an existing PV:

```bash
kubectl patch pv my-pv \
  -p '{"spec":{"persistentVolumeReclaimPolicy":"Retain"}}'
```

For critical databases, consider `Retain` to reduce accidental storage deletion risk.

Dynamically provisioned PVs inherit their initial reclaim policy from the StorageClass.

#### **PV lifecycle**

Retained volumes require administrator intervention before reuse.

PV phases: `Available`, `Bound`, `Released`, `Failed`.

PVC phases: `Pending`, `Bound`, `Lost`.

### **Local PersistentVolumes**

Local volumes expose node-local disks through PV/PVC abstractions.

Unlike hostPath, local PVs explicitly declare node affinity, allowing the scheduler to account for storage location.

#### **StorageClass**

```yaml
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: <class-name>
provisioner: <driver>
parameters: <backend-specific-values>
reclaimPolicy: Retain
allowVolumeExpansion: true
volumeBindingMode: WaitForFirstConsumer
```

#### **Local PV**

```yaml
apiVersion: v1
kind: PersistentVolume
metadata:
  name: local-pv
spec:
  capacity:
    storage: 100Gi

  accessModes:
  - ReadWriteOnce

  persistentVolumeReclaimPolicy: Retain
  storageClassName: local-storage

  local:
    path: /mnt/disks/ssd1

  nodeAffinity:
    required:
      nodeSelectorTerms:
      - matchExpressions:
        - key: kubernetes.io/hostname
          operator: In
          values:
          - worker-1
```

#### **Local PVC**

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: local-storage-claim
spec:
  storageClassName: local-storage
  accessModes:
  - ReadWriteOnce
  resources:
    requests:
      storage: 100Gi
```

Local volumes provide low latency and high throughput, but data remains tied to the node. Node failure can make storage unavailable.

Suitable for distributed databases that implement their own replication.

### **Raw block volumes**

Two volume modes:

| Mode       | Behavior                                   |
| ---------- | ------------------------------------------ |
| Filesystem | Mount storage as a filesystem directory    |
| Block      | Expose a raw block device to the container |

Filesystem is the default.

Raw block devices are useful for applications managing their own storage layout.

PV:

```yaml
spec:
  capacity:
    storage: 10Gi
  accessModes:
  - ReadWriteOnce
  volumeMode: Block
```

PVC:

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: block-pvc
spec:
  storageClassName: block-storage
  accessModes:
  - ReadWriteOnce
  volumeMode: Block
  resources:
    requests:
      storage: 10Gi
```

Pod:

```yaml
spec:
  containers:
  - name: app
    image: example/database:v1

    volumeDevices:
    - name: block-data
      devicePath: /dev/xvda

  volumes:
  - name: block-data
    persistentVolumeClaim:
      claimName: block-pvc
```

Use `volumeDevices` rather than `volumeMounts` for raw block storage.

The PV and PVC volume modes must be compatible.

### **StorageClass**

StorageClass defines how storage is provisioned dynamically.

Applications request storage characteristics instead of explicitly configuring storage infrastructure.

Examples: SSD, HDD, high IOPS, encrypted storage, shared filesystem, local storage.

```yaml
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast-storage

provisioner: ebs.csi.aws.com

parameters:
  type: gp3
  encrypted: "true"
  fsType: ext4

reclaimPolicy: Retain
allowVolumeExpansion: true
volumeBindingMode: WaitForFirstConsumer
```

| Property             | Purpose                             |
| -------------------- | ----------------------------------- |
| provisioner          | Driver responsible for provisioning |
| parameters           | Backend-specific configuration      |
| reclaimPolicy        | Delete or Retain                    |
| allowVolumeExpansion | Allow increasing volume capacity    |
| volumeBindingMode    | When provisioning/binding occurs    |
| mountOptions         | Filesystem mount options            |
| allowedTopologies    | Restrict provisioning locations     |

#### **Volume binding modes**

- `Immediate` — provision or bind storage as soon as the PVC is created.
- `WaitForFirstConsumer` — delay provisioning until a consuming pod is scheduled.

`WaitForFirstConsumer` is particularly important for zonal storage such as AWS EBS and Azure Disk.

#### **Default StorageClass**

```bash
kubectl get storageclass
kubectl get sc
kubectl describe sc fast-storage
```

Mark a StorageClass as default:

```bash
kubectl patch storageclass fast-storage \
  -p '{"metadata":{"annotations":{
    "storageclass.kubernetes.io/is-default-class":"true"
  }}}'
```

PVC without `storageClassName` generally uses the default StorageClass.

```yaml
spec:
  storageClassName: ""
```

Explicit empty string disables default StorageClass assignment and dynamic provisioning for that claim.

#### **Dynamic provisioning**

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: dynamic-pvc
spec:
  storageClassName: fast-storage

  accessModes:
  - ReadWriteOnce

  resources:
    requests:
      storage: 20Gi
```

No manually created PV is required.

```bash
kubectl apply -f storageclass.yaml
kubectl apply -f pvc.yaml

kubectl get pv,pvc
```

With `WaitForFirstConsumer`, the PVC may remain Pending until a pod consumes it.

### **Volume expansion**

StorageClass must support expansion:

```yaml
allowVolumeExpansion: true
```

Increase PVC capacity:

```bash
kubectl patch pvc dynamic-pvc \
  -p '{"spec":{"resources":{"requests":{
    "storage":"50Gi"
  }}}}'
```

```bash
kubectl describe pvc dynamic-pvc
kubectl get pvc dynamic-pvc -w
```

Expansion depends on CSI driver and filesystem support.

Volumes generally cannot be shrunk through the PVC API. Do not manually modify PV capacity to perform expansion.

### **Public cloud storage — AWS, GCP, Azure**

The chapter uses several older in-tree storage plugins. Modern Kubernetes uses CSI drivers.

| Provider    | Block storage              | Shared filesystem |
| ----------- | -------------------------- | ----------------- |
| AWS         | EBS                        | EFS, FSx          |
| Azure       | Azure Managed Disk         | Azure Files       |
| GCP         | Persistent Disk, Hyperdisk | Filestore         |
| On-premises | Ceph RBD, SAN              | CephFS, NFS       |

#### **Block vs file vs object storage**

**Block**

Disk blocks

EBS, RBD, Azure Disk

**File**

Directories and files

NFS, EFS, CephFS

**Object**

Objects and keys

S3, Blob, GCS

Block storage is commonly used for databases and low-latency applications.

File storage is useful when multiple pods require shared filesystem access.

Object storage is generally accessed through APIs or SDKs. FUSE-based mounts are available but do not necessarily provide full POSIX filesystem semantics.

### **AWS EBS**

Elastic Block Store provides persistent block storage for EC2 instances.

Important characteristics:

- Normally restricted to a single availability zone.
- Commonly used with RWO access.
- Supports snapshots and encryption.
- Suitable for databases and stateful applications.
- Selected EBS types support Multi-Attach, subject to driver and application restrictions.

Modern provisioner: `ebs.csi.aws.com`.

#### **EBS StorageClass**

EBS values: `provisioner: ebs.csi.aws.com`; parameters `type: gp3`, `encrypted: "true"`, `iops: "3000"`, `throughput: "125"`, `fsType: ext4`.

#### **EBS volume types**

| Type | Purpose                   |
| ---- | ------------------------- |
| gp3  | General-purpose SSD       |
| gp2  | Older general-purpose SSD |
| io2  | Provisioned IOPS SSD      |
| io1  | Provisioned IOPS SSD      |
| st1  | Throughput-optimized HDD  |
| sc1  | Cold HDD                  |

#### **Existing EBS volume**

```yaml
apiVersion: v1
kind: PersistentVolume
metadata:
  name: existing-ebs
spec:
  capacity:
    storage: 100Gi

  accessModes:
  - ReadWriteOnce

  storageClassName: ""
  persistentVolumeReclaimPolicy: Retain

  csi:
    driver: ebs.csi.aws.com
    volumeHandle: vol-xxxxxxxxxxxxxxxxx
    fsType: ext4

  nodeAffinity:
    required:
      nodeSelectorTerms:
      - matchExpressions:
        - key: topology.kubernetes.io/zone
          operator: In
          values:
          - ap-south-1a
```

Ensure the volume ID, capacity, filesystem and availability zone match the existing EBS volume.

Legacy chapter configuration:

```yaml
awsElasticBlockStore:
  volumeID: vol-xxxxxxxx
  fsType: ext4
```

Use CSI instead for modern deployments.

### **AWS EFS**

Elastic File System provides shared NFS-based storage.

Unlike EBS, multiple nodes can mount the same filesystem.

Suitable for shared content, uploads, document repositories and applications requiring RWX storage.

#### **EFS CSI StorageClass**

EFS values: `provisioner: efs.csi.aws.com`; parameters `provisioningMode: efs-ap`, `fileSystemId: fs-xxxxxxxx`, `directoryPerms: "750"`. Shared RWX; PVC capacity is not a filesystem quota.

PVC:

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: efs-pvc
spec:
  storageClassName: efs-storage

  accessModes:
  - ReadWriteMany

  resources:
    requests:
      storage: 10Gi
```

EFS is elastic. The PVC's requested capacity does not impose a filesystem capacity quota.

Requires EFS mount targets, network connectivity, appropriate security groups and the EFS CSI driver.

### **Azure Disk**

Azure Managed Disk provides persistent block storage.

Modern provisioner: `disk.csi.azure.com`.

Azure Disk values: `provisioner: disk.csi.azure.com`; parameters `skuName: Premium_LRS`, `fsType: ext4`. Supports expansion and topology-aware binding.

Common storage SKUs:

| SKU             | Purpose                    |
| --------------- | -------------------------- |
| Standard_LRS    | Standard HDD               |
| StandardSSD_LRS | Standard SSD               |
| Premium_LRS     | Premium SSD                |
| Premium_ZRS     | Zone-redundant Premium SSD |
| PremiumV2_LRS   | Premium SSD v2             |
| UltraSSD_LRS    | High-performance disk      |

Availability and topology constraints depend on the region, VM type and disk SKU.

Legacy in-tree configuration:

```yaml
azureDisk:
  diskName: my-disk
  diskURI: /subscriptions/.../disks/my-disk
  kind: Managed
  fsType: ext4
```

Prefer Azure Disk CSI.

### **Azure Files**

Managed shared file storage supporting SMB and, for supported configurations, NFS.

Modern provisioner: `file.csi.azure.com`.

Azure Files values: `provisioner: file.csi.azure.com`; parameter `skuName: Standard_LRS`. Shared file storage commonly uses RWX.

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: shared-files
spec:
  storageClassName: azure-files

  accessModes:
  - ReadWriteMany

  resources:
    requests:
      storage: 100Gi
```

Legacy Azure File volume:

```yaml
azureFile:
  secretName: azure-storage-secret
  shareName: shared-data
  readOnly: false
```

Legacy Secret fields:

```yaml
data:
  azurestorageaccountname: <base64-account-name>
  azurestorageaccountkey: <base64-account-key>
```

Prefer supported identity-based access mechanisms where available, rather than distributing long-lived storage account keys.

### **GCP Persistent Disk**

Modern provisioner: `pd.csi.storage.gke.io`.

GCP PD values: `provisioner: pd.csi.storage.gke.io`; parameter `type: pd-balanced` (also `pd-standard`, `pd-ssd`, `pd-extreme`). Regional disks add `replication-type: regional-pd`.

Common disk types:

- `pd-standard` — HDD.
- `pd-balanced` — balanced SSD.
- `pd-ssd` — performance SSD.
- `pd-extreme` — high-performance storage.

Regional Persistent Disks provide replication across two zones.

```yaml
parameters:
  type: pd-balanced
  replication-type: regional-pd
```

Legacy in-tree configuration:

```yaml
gcePersistentDisk:
  pdName: my-disk
  fsType: ext4
```

### **GCP Filestore**

Managed NFS file storage for shared RWX access.

Filestore values: `provisioner: filestore.csi.storage.gke.io`; parameters `tier: standard`, `network: default`.

Supported tiers, minimum capacities and parameters depend on the GKE and Filestore configuration.

### **NFS**

Network File System provides shared filesystem storage across nodes.

```yaml
apiVersion: v1
kind: PersistentVolume
metadata:
  name: nfs-pv
spec:
  capacity:
    storage: 100Gi

  accessModes:
  - ReadWriteMany

  persistentVolumeReclaimPolicy: Retain
  storageClassName: nfs

  nfs:
    server: 10.20.30.40
    path: /exports/data
```

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: nfs-pvc
spec:
  storageClassName: nfs
  accessModes:
  - ReadWriteMany
  resources:
    requests:
      storage: 100Gi
```

Dynamic NFS provisioning using CSI:

Dynamic NFS values: `provisioner: nfs.csi.k8s.io`; parameters `server: 10.20.30.40`, `share: /exports/data`; mount option `nfsvers=4.1`. Requires a compatible NFS CSI driver and existing server.

Requires an existing NFS server and compatible NFS CSI driver.

PV capacity declarations do not automatically enforce quotas on a shared NFS directory.

### **GlusterFS**

Distributed scale-out filesystem that aggregates storage from multiple servers.

Important concepts:

- Brick — storage directory on a server.
- Trusted storage pool — collection of GlusterFS servers.
- Volume — logical aggregation of bricks.
- Distributed volume — distributes files across bricks.
- Replicated volume — maintains multiple copies.
- Dispersed volume — erasure-coded storage.

The chapter configures Kubernetes Endpoints and a Service to locate GlusterFS servers.

Legacy volume configuration:

```yaml
volumes:
- name: gluster-data
  glusterfs:
    endpoints: glusterfs-cluster
    path: data-volume
    readOnly: false
```

**The in-tree GlusterFS volume plugin was removed in Kubernetes 1.26.**

For new deployments, evaluate CephFS through Rook, NFS CSI or other maintained distributed storage systems.

### **Ceph**

Distributed storage platform providing block, file and object storage from a common underlying storage cluster.

#### **Ceph components**

| Component | Purpose                                      |
| --------- | -------------------------------------------- |
| RADOS     | Distributed object storage foundation        |
| OSD       | Stores data and handles replication/recovery |
| MON       | Maintains cluster maps and quorum            |
| MGR       | Cluster management and metrics               |
| MDS       | Filesystem metadata for CephFS               |
| CRUSH     | Algorithm for distributed data placement     |
| RBD       | RADOS Block Device                           |
| RGW       | S3-compatible object storage gateway         |

#### **Ceph RBD**

Block storage suitable for databases and stateful workloads.

Typically RWO for filesystem volumes.

Legacy chapter configuration:

```yaml
volumes:
- name: rbd-data
  rbd:
    monitors:
    - 10.0.0.10:6789
    - 10.0.0.11:6789
    pool: kubernetes
    image: database-volume
    fsType: ext4
    user: admin
    secretRef:
      name: ceph-secret
    readOnly: false
```

Legacy in-tree RBD and CephFS plugins were removed in Kubernetes 1.31. Use Ceph CSI.

#### **CephFS**

Distributed POSIX filesystem supporting shared access.

Suitable for RWX workloads.

Legacy configuration:

```yaml
volumes:
- name: cephfs-data
  cephfs:
    monitors:
    - 10.0.0.10:6789
    path: /
    user: admin
    secretRef:
      name: ceph-secret
    readOnly: false
```

#### **RBD vs CephFS**

| Feature         | RBD                     | CephFS                             |
| --------------- | ----------------------- | ---------------------------------- |
| Storage model   | Block                   | File                               |
| Typical access  | RWO                     | RWX                                |
| Filesystem      | Created on block device | Managed by Ceph                    |
| Metadata server | Not required            | Required                           |
| Use cases       | Databases, VM disks     | Shared files, content repositories |

### **Rook — Kubernetes-native Ceph management**

Rook is an operator that deploys and manages Ceph through Kubernetes CRDs.

It handles storage orchestration, provisioning, monitoring, scaling and recovery.

Important Rook CRDs:

```plaintext
CephCluster
CephBlockPool
CephFilesystem
CephObjectStore
CephObjectStoreUser
```

#### **CephCluster**

Illustrative configuration excerpt, after installing the Rook operator:

```yaml
apiVersion: ceph.rook.io/v1
kind: CephCluster
metadata:
  name: rook-ceph
  namespace: rook-ceph
spec:
  mon:
    count: 3
    allowMultiplePerNode: false

  mgr:
    count: 2

  storage:
    useAllNodes: false
    useAllDevices: false

    nodes:
    - name: worker-1
      devices:
      - name: sdb

    - name: worker-2
      devices:
      - name: sdb

    - name: worker-3
      devices:
      - name: sdb
```

Use the complete cluster manifest matching the installed Rook version, including a supported Ceph image and data directory configuration.

Only select dedicated, verified storage devices. Ceph initialization can modify disk contents.

#### **CephBlockPool**

```yaml
apiVersion: ceph.rook.io/v1
kind: CephBlockPool
metadata:
  name: replicated-pool
  namespace: rook-ceph
spec:
  failureDomain: host

  replicated:
    size: 3
```

Replication factor 3 means three copies of each object.

Approximately 3 TiB of raw storage is required for 1 TiB of logical replicated data, excluding overhead and free-space reserves.

#### **Rook RBD StorageClass**

```yaml
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: rook-ceph-block

provisioner: rook-ceph.rbd.csi.ceph.com

parameters:
  clusterID: rook-ceph
  pool: replicated-pool
  imageFormat: "2"
  imageFeatures: layering

  csi.storage.k8s.io/provisioner-secret-name: rook-csi-rbd-provisioner
  csi.storage.k8s.io/provisioner-secret-namespace: rook-ceph

  csi.storage.k8s.io/node-stage-secret-name: rook-csi-rbd-node
  csi.storage.k8s.io/node-stage-secret-namespace: rook-ceph

  csi.storage.k8s.io/controller-expand-secret-name: rook-csi-rbd-provisioner
  csi.storage.k8s.io/controller-expand-secret-namespace: rook-ceph

  csi.storage.k8s.io/fstype: ext4

reclaimPolicy: Retain
allowVolumeExpansion: true
```

#### **CephFilesystem**

```yaml
apiVersion: ceph.rook.io/v1
kind: CephFilesystem
metadata:
  name: shared-filesystem
  namespace: rook-ceph
spec:
  metadataPool:
    replicated:
      size: 3

  dataPools:
  - name: replicated
    failureDomain: host
    replicated:
      size: 3

  metadataServer:
    activeCount: 1
    activeStandby: true
```

CephFS CSI provisioner:

```yaml
provisioner: rook-ceph.cephfs.csi.ceph.com
```

Configure the filesystem name, data pool and corresponding CSI credentials in the StorageClass.

#### **Ceph administration**

From a configured Rook toolbox:

```bash
ceph status
ceph health detail
ceph osd tree
ceph df
ceph osd pool ls
ceph fs status
```

```bash
kubectl get cephcluster -n rook-ceph
kubectl get cephblockpool -n rook-ceph
kubectl get cephfilesystem -n rook-ceph
kubectl get pods -n rook-ceph
```



### **Flocker**

The chapter discusses Flocker as a clustered container data volume manager.

Its purpose was to coordinate persistent storage movement when containers were rescheduled across nodes.

Architecture included a control service, dataset agents and storage backend integrations.

Legacy configuration:

```yaml
volumes:
- name: application-data
  flocker:
    datasetName: my-flocker-vol
```

Flocker is discontinued, and its Kubernetes volume plugin was removed in Kubernetes 1.25.

Modern alternatives: CSI-based storage, Rook-Ceph, Longhorn, OpenEBS, Portworx and managed cloud disks.

### **Enterprise storage integration**

Enterprise environments frequently use existing SAN, NAS and distributed storage systems rather than provisioning all storage within Kubernetes.

#### **Storage protocols**

| Protocol      | Storage model | Transport      |
| ------------- | ------------- | -------------- |
| NFS           | File          | TCP/IP         |
| SMB           | File          | TCP/IP         |
| iSCSI         | Block         | TCP/IP         |
| Fibre Channel | Block         | FC fabric      |
| NVMe-oF       | Block         | Network fabric |
| S3            | Object        | HTTP/HTTPS     |

#### **iSCSI**

Internet Small Computer Systems Interface transports SCSI commands over IP networks.

Important parameters:

- Target portal — storage server address and port, typically 3260.
- IQN — iSCSI Qualified Name.
- LUN — Logical Unit Number.
- CHAP — authentication mechanism.
- Multipath — multiple paths to storage for resilience.

Chapter-era configuration:

```yaml
volumes:
- name: iscsi-volume
  iscsi:
    targetPortal: 10.20.30.40:3260
    iqn: iqn.2001-04.com.example:storage
    lun: 0
    fsType: ext4
    readOnly: false
```

Requires appropriate node-side iSCSI utilities, network connectivity and storage target configuration.

For new enterprise deployments, prefer the storage vendor's maintained CSI driver.

#### **Enterprise storage platforms**

| Platform                     | Kubernetes integration               |
| ---------------------------- | ------------------------------------ |
| NetApp ONTAP                 | Trident CSI                          |
| Dell PowerStore / PowerScale | Dell CSI drivers                     |
| Pure Storage                 | Portworx / supported CSI integration |
| VMware vSphere               | vSphere CSI                          |
| HPE storage                  | HPE CSI                              |
| IBM Storage                  | IBM CSI drivers                      |
| Ceph                         | Ceph CSI                             |
| Longhorn                     | Longhorn CSI                         |
| OpenEBS                      | OpenEBS storage engines              |

### **Projected volumes**

Projected volumes combine multiple volume sources into a single directory.

Supported sources include Secrets, ConfigMaps, Downward API and ServiceAccount tokens.

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: projected-pod
spec:
  containers:
  - name: app
    image: busybox:1.36
    command: ["sleep", "3600"]

    volumeMounts:
    - name: combined-config
      mountPath: /projected-volume
      readOnly: true

  volumes:
  - name: combined-config
    projected:
      defaultMode: 0440

      sources:
      - secret:
          name: app-secret
          items:
          - key: password
            path: credentials/password

      - configMap:
          name: app-config
          items:
          - key: application.yaml
            path: config/application.yaml

      - downwardAPI:
          items:
          - path: metadata/pod-name
            fieldRef:
              fieldPath: metadata.name

          - path: metadata/namespace
            fieldRef:
              fieldPath: metadata.namespace

      - serviceAccountToken:
          path: token
          audience: my-api
          expirationSeconds: 3600
```

Resulting directory:

```plaintext
/projected-volume/
├── credentials/
│   └── password
├── config/
│   └── application.yaml
├── metadata/
│   ├── pod-name
│   └── namespace
└── token
```

Projected ServiceAccount tokens are short-lived and rotated by the kubelet.

Applications must reload rotated credentials rather than indefinitely caching them.

### **Downward API**

Expose pod and container metadata without requiring Kubernetes API access.

#### **Environment variables**

```yaml
env:
- name: POD_NAME
  valueFrom:
    fieldRef:
      fieldPath: metadata.name

- name: POD_NAMESPACE
  valueFrom:
    fieldRef:
      fieldPath: metadata.namespace

- name: POD_IP
  valueFrom:
    fieldRef:
      fieldPath: status.podIP

- name: NODE_NAME
  valueFrom:
    fieldRef:
      fieldPath: spec.nodeName
```

Container resource information:

```yaml
env:
- name: CPU_LIMIT
  valueFrom:
    resourceFieldRef:
      resource: limits.cpu
      divisor: 1m

- name: MEMORY_LIMIT
  valueFrom:
    resourceFieldRef:
      resource: limits.memory
      divisor: 1Mi
```

Useful for logging, metrics, application identity and resource-aware application configuration.

### **FlexVolume**

Legacy out-of-tree storage plugin mechanism.

FlexVolume drivers were executable programs installed on Kubernetes nodes and invoked by kubelet or relevant control-plane components.

```yaml
volumes:
- name: external-data
  flexVolume:
    driver: example.com/storage
    fsType: ext4
    options:
      volumeID: my-volume
```

Limitations:

- Requires driver installation on host filesystems.
- Executable-based interface.
- Driver-specific dependencies.
- Less standardized lifecycle management.
- Limited support for newer storage capabilities.

FlexVolume was deprecated in Kubernetes 1.23.

**CSI is the preferred replacement.**

### **Container Storage Interface — CSI**

CSI is an industry-standard gRPC interface between container orchestrators and storage providers.

Allows storage vendors to develop drivers independently of Kubernetes core releases.

#### **CSI components**

| Component             | Responsibility                                 |
| --------------------- | ---------------------------------------------- |
| CSI controller plugin | Provision, delete, attach, expand and snapshot |
| CSI node plugin       | Stage, mount and unmount storage               |
| external-provisioner  | Watches PVCs and invokes CSI provisioning      |
| external-attacher     | Coordinates volume attachment                  |
| external-resizer      | Coordinates volume expansion                   |
| external-snapshotter  | Coordinates snapshots                          |
| node-driver-registrar | Registers driver with kubelet                  |
| livenessprobe         | Monitors CSI driver health                     |

CSI controller commonly runs as a Deployment or StatefulSet.

CSI node plugin commonly runs as a DaemonSet.

#### **CSI gRPC interfaces**

**Identity service**

```plaintext
GetPluginInfo
GetPluginCapabilities
Probe
```

**Controller service**

```plaintext
CreateVolume
DeleteVolume
ControllerPublishVolume
ControllerUnpublishVolume
ControllerExpandVolume
CreateSnapshot
DeleteSnapshot
```

**Node service**

```plaintext
NodeStageVolume
NodeUnstageVolume
NodePublishVolume
NodeUnpublishVolume
NodeGetInfo
NodeGetVolumeStats
NodeExpandVolume
```

Not every CSI driver implements every optional capability.

#### **Volume provisioning lifecycle**

Typical attachable-volume lifecycle. Some drivers do not require attachment or staging.

#### **CSI resources and debugging**

```bash
kubectl get csidrivers

kubectl get csinodes

kubectl get volumeattachments

kubectl get csistoragecapacities -A

kubectl describe csidriver ebs.csi.aws.com
```

Important Kubernetes resources:

- `CSIDriver` — driver capabilities and integration behavior.
- `CSINode` — CSI drivers available on a node.
- `VolumeAttachment` — attachment state for attachable volumes.
- `CSIStorageCapacity` — topology-aware storage capacity information.

### **Volume snapshots**

A snapshot captures storage state at a particular point in time.

Requires a compatible CSI driver, snapshot CRDs and snapshot controller.

Three resources:

| Resource              | Scope     | Purpose                        |
| --------------------- | --------- | ------------------------------ |
| VolumeSnapshotClass   | Cluster   | Snapshot driver and policies   |
| VolumeSnapshot        | Namespace | User request for a snapshot    |
| VolumeSnapshotContent | Cluster   | Actual snapshot representation |

Similar relationship to StorageClass, PVC and PV.

#### **VolumeSnapshotClass**

```yaml
apiVersion: snapshot.storage.k8s.io/v1
kind: VolumeSnapshotClass
metadata:
  name: ebs-snapshot

driver: ebs.csi.aws.com
deletionPolicy: Retain
```

`deletionPolicy` controls whether the underlying snapshot is deleted or retained when its associated snapshot resources are removed.

#### **Create snapshot**

```yaml
apiVersion: snapshot.storage.k8s.io/v1
kind: VolumeSnapshot
metadata:
  name: database-snapshot
spec:
  volumeSnapshotClassName: ebs-snapshot

  source:
    persistentVolumeClaimName: database-pvc
```

```bash
kubectl apply -f snapshotclass.yaml
kubectl apply -f snapshot.yaml

kubectl get volumesnapshots

kubectl get volumesnapshotcontents

kubectl describe volumesnapshot database-snapshot
```

Wait until the snapshot is ready:

```bash
kubectl wait \
  --for=jsonpath='{.status.readyToUse}'=true \
  volumesnapshot/database-snapshot \
  --timeout=300s
```

#### **Restore volume from snapshot**

Create a new PVC referencing the snapshot.

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: restored-database
spec:
  storageClassName: ebs-gp3

  dataSource:
    name: database-snapshot
    kind: VolumeSnapshot
    apiGroup: snapshot.storage.k8s.io

  accessModes:
  - ReadWriteOnce

  resources:
    requests:
      storage: 100Gi
```

Mount `restored-database` in the replacement workload.

The requested capacity must satisfy the snapshot's restore size and driver requirements.

Snapshots do not automatically guarantee application consistency. Coordinate database flushing, filesystem freezing or application-native backup mechanisms where necessary.

### **Volume cloning**

Create a new PVC directly from an existing PVC without explicitly creating a snapshot resource.

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: cloned-database
spec:
  storageClassName: ebs-gp3

  dataSource:
    kind: PersistentVolumeClaim
    name: database-pvc

  accessModes:
  - ReadWriteOnce

  resources:
    requests:
      storage: 100Gi
```

Requirements:

- CSI driver supports cloning.
- Source PVC is Bound.
- Source and destination are normally in the same namespace.
- Volume modes must match.
- Destination capacity must be at least the source capacity.
- Source and destination storage classes must be compatible with the driver.

The chapter mentions the `VolumePVCDataSource` feature gate. Cloning is now a stable Kubernetes capability, although actual support depends on the CSI driver.

#### **Snapshot vs clone vs backup**

| Feature               | Snapshot                    | Clone                  | Backup                             |
| --------------------- | --------------------------- | ---------------------- | ---------------------------------- |
| Purpose               | Point-in-time state         | New independent volume | Recoverable copy                   |
| Immediately mountable | No                          | Yes, once provisioned  | Usually requires restore           |
| Backend dependency    | Usually same backend        | Usually same backend   | Can be independent                 |
| Disaster recovery     | Limited by location/backend | Limited                | Suitable when independently stored |
| Typical use           | Rollback                    | Testing, staging       | Long-term recovery                 |

A snapshot stored in the same failure domain is not a complete disaster recovery strategy.

Modern backup tools: Velero, Kasten K10, Trilio and application-native database backups.

### **Generic ephemeral volumes**

Modern addition to the chapter.

Dynamically provision persistent-volume-backed storage with a lifecycle tied to the pod.

```yaml
spec:
  containers:
  - name: worker
    image: example/worker:v1

    volumeMounts:
    - name: scratch
      mountPath: /scratch

  volumes:
  - name: scratch
    ephemeral:
      volumeClaimTemplate:
        spec:
          accessModes:
          - ReadWriteOnce

          storageClassName: fast-storage

          resources:
            requests:
              storage: 20Gi
```

Useful when temporary workloads need storage characteristics unavailable through `emptyDir`.

The generated PVC is owned by the pod and is normally garbage-collected with it. Underlying storage cleanup depends on reclaim policy.

### **StatefulSet storage**

Relevant extension to the chapter and foundation for the next chapter on stateful applications.

Each StatefulSet replica can receive its own PVC through `volumeClaimTemplates`.

```yaml
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: database
spec:
  serviceName: database
  replicas: 3

  selector:
    matchLabels:
      app: database

  template:
    metadata:
      labels:
        app: database
    spec:
      containers:
      - name: database
        image: example/database:v1

        volumeMounts:
        - name: data
          mountPath: /var/lib/database

  volumeClaimTemplates:
  - metadata:
      name: data
    spec:
      storageClassName: fast-storage

      accessModes:
      - ReadWriteOnce

      resources:
        requests:
          storage: 100Gi
```

Each replica has stable storage identity. StatefulSet does not itself replicate database contents.

Generated PVC names:

```plaintext
data-database-0
data-database-1
data-database-2
```

By default, StatefulSet PVCs are retained when replicas are scaled down or the StatefulSet is deleted.

Modern retention configuration:

```yaml
spec:
  persistentVolumeClaimRetentionPolicy:
    whenDeleted: Retain
    whenScaled: Retain
```

StatefulSets are great for applications that require one or more of the following:

- Stable, unique network identifiers
- Stable, persistent storage
- Ordered, graceful deployment and scaling
- Ordered, graceful deletion and termination
### **Storage performance and capacity planning**

Important storage metrics:

| Metric            | Meaning                            |
| ----------------- | ---------------------------------- |
| IOPS              | Input/output operations per second |
| Throughput        | Data transferred per second        |
| Latency           | Time to complete an I/O operation  |
| Queue depth       | Outstanding I/O requests           |
| Capacity          | Total storage space                |
| Inode utilization | Filesystem metadata consumption    |
| Durability        | Probability of retaining data      |
| Availability      | Ability to access storage          |

Approximate relationship:

\\[ \text{Throughput}=\text{IOPS}\times\text{I/O size} \\]

Storage performance tools: `fio`, `iostat`, `iotop`, Prometheus, Grafana and cloud-native monitoring.

Useful Prometheus metrics, where supported:

```promql
kubelet_volume_stats_capacity_bytes

kubelet_volume_stats_used_bytes

kubelet_volume_stats_available_bytes

kubelet_volume_stats_inodes_free
```

PVC utilization percentage:

```promql
100 *
kubelet_volume_stats_used_bytes
/
kubelet_volume_stats_capacity_bytes
```

### **Modern Kubernetes storage platforms**

| Platform          | Primary storage capabilities     |
| ----------------- | -------------------------------- |
| Rook-Ceph         | Distributed block, file, object  |
| Longhorn          | Distributed replicated block     |
| OpenEBS           | Local and replicated block       |
| Portworx          | Enterprise distributed storage   |
| LINSTOR / Piraeus | Replicated block storage         |
| NFS CSI           | Shared file storage              |
| AWS EBS CSI       | Managed block                    |
| AWS EFS CSI       | Managed shared file              |
| Azure Disk CSI    | Managed block                    |
| Azure Files CSI   | Managed shared file              |
| GCP PD CSI        | Managed block                    |
| GCP Filestore CSI | Managed shared file              |
| NetApp Trident    | Enterprise block and file        |
| vSphere CSI       | VMware-backed persistent storage |
| MinIO             | S3-compatible object storage     |

### **Troubleshooting Kubernetes storage**

#### **PVC remains Pending**

```bash
kubectl describe pvc database-pvc

kubectl get pv

kubectl get sc

kubectl get events --sort-by=.lastTimestamp
```

Common causes: no matching PV, missing StorageClass, CSI driver failure, unsupported access mode, insufficient capacity or `WaitForFirstConsumer`.

#### **Pod stuck in ContainerCreating**

```bash
kubectl describe pod database-0

kubectl get volumeattachments

kubectl get pods -A | grep csi
```

Common causes: failed attachment, filesystem mount errors, network connectivity, missing credentials or unavailable storage backend.

#### **Multi-Attach error**

Occurs when a volume restricted to single-node attachment is requested by workloads on different nodes.

```bash
kubectl get pods -o wide

kubectl get volumeattachments

kubectl describe pv my-pv
```

Check whether the old workload has terminated and the previous attachment has been safely released.

Avoid force-detaching a disk while another node may still be writing to it.

#### **Volume topology mismatch**

Pod scheduled in a different availability zone from the storage volume.

```bash
kubectl get nodes \
  -L topology.kubernetes.io/zone

kubectl get pv my-pv -o yaml

kubectl describe pod database-0
```

Use `WaitForFirstConsumer` for topology-constrained storage.

#### **Volume permissions**

```yaml
spec:
  securityContext:
    runAsUser: 10001
    runAsGroup: 10001
    fsGroup: 10001
    fsGroupChangePolicy: OnRootMismatch
```

`fsGroupChangePolicy` can reduce unnecessary recursive ownership changes on large supported volumes.

Behavior depends on filesystem and CSI driver support.

### **Important kubectl commands**

```bash
## Storage resources
kubectl get pv
kubectl get pvc -A
kubectl get sc

## Inspect resources
kubectl describe pv my-pv
kubectl describe pvc my-pvc
kubectl describe sc fast-storage

## CSI
kubectl get csidrivers
kubectl get csinodes
kubectl get volumeattachments

## Snapshots
kubectl get volumesnapshots -A
kubectl get volumesnapshotcontents
kubectl get volumesnapshotclasses

## Check volume usage inside container
kubectl exec my-pod -- df -h
kubectl exec my-pod -- df -i
kubectl exec my-pod -- mount
kubectl exec my-pod -- du -sh /data

## PVC capacity
kubectl get pvc my-pvc \
  -o jsonpath='{.status.capacity.storage}'

## PVC to PV mapping
kubectl get pvc my-pvc \
  -o jsonpath='{.spec.volumeName}'

## Storage-related events
kubectl get events --sort-by=.lastTimestamp

## Validate configuration
kubectl apply --dry-run=server -f storage.yaml
```

### **Deprecated storage mechanisms from the chapter**

| Chapter-era mechanism        | Modern alternative              |
| ---------------------------- | ------------------------------- |
| awsElasticBlockStore         | AWS EBS CSI                     |
| gcePersistentDisk            | GCP PD CSI                      |
| azureDisk                    | Azure Disk CSI                  |
| azureFile                    | Azure Files CSI                 |
| GlusterFS in-tree plugin     | CephFS, NFS CSI                 |
| Ceph RBD in-tree plugin      | Ceph RBD CSI                    |
| CephFS in-tree plugin        | CephFS CSI                      |
| Flocker                      | CSI-managed distributed storage |
| FlexVolume                   | CSI                             |
| Recycle reclaim policy       | Retain or Delete                |
| StorageClass beta annotation | `storageClassName`              |
| Snapshot beta APIs           | `snapshot.storage.k8s.io/v1`    |
| Volume cloning feature gate  | Stable PVC `dataSource`         |
| Manual storage management    | Operators and CSI provisioning  |

### **Key distinctions to remember**

| Concept A    | Concept B            | Difference                                   |
| ------------ | -------------------- | -------------------------------------------- |
| PV           | PVC                  | Storage resource vs storage request          |
| StorageClass | PV                   | Provisioning policy vs provisioned storage   |
| Static       | Dynamic              | Pre-created vs on-demand storage             |
| RWO          | RWOP                 | Single node vs single pod                    |
| RWO          | RWX                  | Single-node vs multi-node read/write         |
| hostPath     | local PV             | Host mount vs scheduler-aware local storage  |
| emptyDir     | PVC                  | Pod-lifetime vs persistent storage           |
| Filesystem   | Block                | Mounted directory vs raw device              |
| Retain       | Delete               | Preserve vs remove underlying storage        |
| EBS          | EFS                  | Block vs shared file storage                 |
| Azure Disk   | Azure Files          | Block vs shared file storage                 |
| Ceph RBD     | CephFS               | Block vs distributed filesystem              |
| Rook         | Ceph                 | Storage operator vs storage engine           |
| FlexVolume   | CSI                  | Legacy executable vs standardized gRPC       |
| Snapshot     | Clone                | Point-in-time copy vs new usable volume      |
| Snapshot     | Backup               | Backend recovery point vs recoverable backup |
| Immediate    | WaitForFirstConsumer | Early vs topology-aware binding              |

### **Production storage checklist**

0 of 15 completedReset

Choose appropriate block, file or object storage

Use a maintained CSI driver

Select correct access mode (RWO/RWX/RWOP)

Use topology-aware volume binding

Configure storage encryption

Set appropriate reclaim policy

Enable volume expansion where supported

Configure storage requests and namespace quotas

Monitor capacity, IOPS, throughput and latency

Configure snapshots and independent backups

Test application-consistent restoration

Verify storage permissions and workload identity

Plan for node and availability-zone failures

Validate database replication and recovery

Avoid deprecated in-tree storage plugins


### cassandra
Cassandra allocates the data to a set of nodes (node ring) based on a distributed hash table (DHT) algorithm. The cluster nodes talk to each other via a gossip protocol and learn quickly about the overall state of the cluster (what nodes joined and what nodes left or are unavailable). 

## Horizontal Pod Autoscaler (HPA)

An HPA adjusts a workload's replica count using metrics such as CPU or memory utilization. The Metrics Server must be installed, and containers need resource requests for utilization targets to work. HPA supports resource metrics for memory as well as CPU.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx
spec:
  replicas: 2
  selector:
    matchLabels: { app: nginx }
  template:
    metadata:
      labels: { app: nginx }
    spec:
      containers:
        - name: nginx
          image: nginx:1.27
          resources:
            requests: { cpu: 100m, memory: 64Mi }
            limits: { cpu: 500m, memory: 256Mi }
          ports:
            - containerPort: 80
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: nginx
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: nginx
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: { type: Utilization, averageUtilization: 70 }
    - type: Resource
      resource:
        name: memory
        target: { type: Utilization, averageUtilization: 80 }
```

```sh
kubectl apply -f nginx-hpa.yaml
kubectl get hpa nginx --watch
kubectl describe hpa nginx
```

## Kubemark

Kubemark is a Kubernetes scalability testing tool. It runs lightweight “hollow” nodes that register with the control plane and simulate node and pod scale without running real application containers. Use it to measure control-plane behavior at large scale; it does not measure application performance or real worker capacity. A typical setup creates a hollow-node image and a Kubemark cluster configured to point at the target API server. Follow the version-matched Kubernetes Kubemark guide because setup flags and manifests are release-specific.

## Kubernetes Operators

An Operator is a controller that watches custom resources and continually reconciles actual state toward the desired state. It packages operational knowledge such as installation, failover, backup, and upgrades. Operators commonly use a CRD to add a resource type and a controller to act on it.

The CustomResourceDefinition (CRD) registers a user-defined type with the Kubernetes API. After it is installed, users can create instances of that type, called custom resources (CRs):

```yaml
apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: databases.example.com
spec:
  group: example.com
  scope: Namespaced
  names:
    plural: databases
    singular: database
    kind: Database
    shortNames: [db]
  versions:
    - name: v1
      served: true
      storage: true
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              properties:
                replicas: { type: integer, minimum: 1 }
                storage: { type: string }
                backupEnabled: { type: boolean }
              required: [replicas, storage]
```

Once the CRD is registered, this custom resource is an instance of the user-defined `Database` type:

```yaml
apiVersion: example.com/v1
kind: Database
metadata:
  name: orders
spec:
  replicas: 3
  storage: 20Gi
  backupEnabled: true
```

For example, a database Operator could create a StatefulSet and PVCs from this `Database` resource, then monitor health and replace failed members. The CRD defines the API; the controller implementation supplies the behavior. Install an Operator from a trusted source and review the permissions it requests.

## Knative: Serving and Eventing

Knative adds serverless workload and event-routing APIs to Kubernetes.

- **Knative Serving** deploys request-driven services, manages revisions, supports traffic splits between revisions, and can scale workloads down to zero when configured.
- **Knative Eventing** connects event sources to consumers using event brokers, channels, and triggers. It supports CloudEvents and can route events to Knative or ordinary Kubernetes services.

A minimal Serving service:

```yaml
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: hello
spec:
  template:
    spec:
      containers:
        - image: ghcr.io/knative/helloworld-go
          env:
            - name: TARGET
              value: Kubernetes
```

The Knative Serving controller creates and manages the underlying revision and routing resources. Eventing sources and broker APIs depend on installed Eventing components and extensions.

## Envoy, Linkerd, and AWS App Mesh

**Envoy** is a high-performance proxy often used as a sidecar or gateway. It handles service traffic and can provide routing, retries, timeouts, TLS, and telemetry. Envoy is a data-plane proxy; by itself it does not provide a complete Kubernetes service-mesh control plane.

**Linkerd** is a Kubernetes service mesh that adds lightweight proxies to workloads and provides service identity, encrypted service-to-service traffic, metrics, and traffic policy. Linkerd’s control plane configures its proxies. A basic install and injection flow is:

```sh
linkerd install --crds | kubectl apply -f -
linkerd install | kubectl apply -f -
kubectl annotate namespace default linkerd.io/inject=enabled
kubectl rollout restart deployment -n default
linkerd check
```

**AWS App Mesh** is an AWS service mesh whose data plane uses Envoy. AWS has announced App Mesh support will end on September 30, 2026, so account for that date when choosing or operating it. It is mainly relevant to existing deployments planning migration.

## Istio: simple traffic management

Istio configures Envoy proxies to provide service-to-service traffic management, security, and telemetry. After installing Istio and enabling sidecar injection for a namespace, deploy two versions of an application behind one Kubernetes Service. A `DestinationRule` defines version subsets; a `VirtualService` sends traffic to them. This example routes 90% to v1 and 10% to v2:

```yaml
apiVersion: networking.istio.io/v1
kind: DestinationRule
metadata:
  name: web
spec:
  host: web
  subsets:
    - name: v1
      labels: { version: v1 }
    - name: v2
      labels: { version: v2 }
---
apiVersion: networking.istio.io/v1
kind: VirtualService
metadata:
  name: web
spec:
  hosts: [web]
  http:
    - route:
        - destination: { host: web, subset: v1 }
          weight: 90
        - destination: { host: web, subset: v2 }
          weight: 10
```

```sh
kubectl apply -f web-routing.yaml
kubectl get virtualservice,destinationrule
```

The workload pods need matching `version` labels, and the Kubernetes Service must select both versions. Istio applies request-level route weights through Envoy, unlike a plain Service that distributes connections across pod endpoints. Weights are proportions over traffic, not a promise that every small sample contains exactly 90/10 requests.


## Networking
Project Calico: A layer 3 virtual network
Weave: A multi-host Docker network
Contiv networking: Policy-based networking
Cilium: BPF and XDP for containers
Multus: A multi plugin
CNI-Genie: A generic CNI network plugin
Flannel: A network fabric for containers, designed for Kubernetes
Infoblox: Enterprise IP address management for containers
Silk: A CNI plugin designed for Cloud Foundry
Linen: A CNI plugin designed for overlay networks with Open vSwitch and that fits in an SDN/OpenFlow network environment
SR-IOV: A CNI plugin that supports I/O virtualization
ovn-kubernetes: A CNI plugin built on Open vSwitch (OVS) and Open Virtual Networking (OVN)
DANM: A CNI-compliant networking solution for TelCo workloads running on Kubernetes
## KEDA event-driven autoscaling

KEDA adds event-source scalers to Kubernetes. A `ScaledObject` connects a workload to an event source and creates or manages an HPA. Set replica limits so a backlog cannot scale the workload without bounds. Install KEDA and configure workload identity or `TriggerAuthentication` with the least-privilege permissions required by the source; do not put cloud credentials directly in the manifest.

### Scale a worker from an AWS SQS queue

This example assumes the KEDA operator can authenticate to AWS using workload identity. `queueLength` is the target number of queued or in-flight messages per replica.

```yaml
apiVersion: keda.sh/v1alpha1
kind: ScaledObject
metadata:
  name: orders-worker
spec:
  scaleTargetRef:
    name: orders-worker
  minReplicaCount: 0
  maxReplicaCount: 20
  triggers:
    - type: aws-sqs-queue
      authenticationRef:
        name: aws-workload-identity
      metadata:
        queueURL: https://sqs.us-east-1.amazonaws.com/123456789012/orders
        awsRegion: us-east-1
        queueLength: "10"
```

### Other event sources

- **Azure Event Hubs:** use KEDA's `azure-eventhub` scaler. Configure the Event Hub namespace/name, consumer group, checkpoint storage, and an `unprocessedEventThreshold`; KEDA scales from the unprocessed event backlog. Authentication can use Azure Workload Identity or a `TriggerAuthentication` backed by Kubernetes secrets.
- **S3:** a common pattern is S3 event notifications publishing object-created events to SQS, then scaling workers with the SQS example above. KEDA's SQS scaler reacts to that queue backlog. For scaling on CloudWatch metrics, use the `aws-cloudwatch` scaler; S3 does not use the SQS trigger directly.
- **Azure Blob Storage:** KEDA has an `azure-blob` scaler that can scale based on the count of matching blobs in a container.

Keep a finite `maxReplicaCount`, size the trigger threshold for worker throughput, and monitor queue age/backlog as well as replica count. Source permissions, checkpoint behavior, and metadata fields depend on the KEDA scaler and version.


## Kube packing Helm

Helm2:Tiller server-managing releases. 


Helm 3: brew install kubernetes-helm

Helm Hub (https://hub.helm.sh/) 

helm search repo mariadb


helm install -f mariadb-config.yaml mariadb bitnami/mariadb

```
mariadbRootPassword: ...
mariadbDatabase: ...

```

helm create ...
## Gardener

[Gardener](https://gardener.cloud/) is an open-source Kubernetes management system for creating and operating Kubernetes clusters across cloud providers and other infrastructure. It separates cluster management into:

- **Garden**: the management API and control plane for cluster lifecycle.
- **Seed**: a Kubernetes cluster that hosts managed shoot control planes.
- **Shoot**: a user-facing Kubernetes cluster, including its control plane and worker nodes.

Gardener automates cluster creation, upgrades, maintenance, monitoring, and deletion through Kubernetes APIs. It is useful when an organization needs a consistent way to operate many clusters across infrastructure providers. A `Shoot` resource describes a cluster; the Gardener controllers reconcile the requested configuration. See the [Gardener documentation](https://gardener.cloud/docs/) for architecture and provider-specific setup.

Example: request a small local Shoot cluster. Real cloud Shoots also need a configured CloudProfile and provider credentials, and their `provider` settings vary by infrastructure:

```yaml
apiVersion: core.gardener.cloud/v1beta1
kind: Shoot
metadata:
  name: local-demo
  namespace: garden-local
spec:
  cloudProfile:
    name: local
  region: local
  provider:
    type: local
  kubernetes:
    version: "1.31.1" # Choose a version supported by the Gardener installation.
```

```sh
kubectl apply -f shoot.yaml
kubectl get shoots -n garden-local --watch
```

## Crossplane

[Crossplane](https://docs.crossplane.io/latest/) is a control plane framework for platform engineering. It extends Kubernetes APIs so teams can define infrastructure and platform services declaratively. Providers manage external resources, while Compositions combine resources into higher-level APIs that application teams can request.

For example, a platform team could publish a `PostgresInstance` API that provisions a managed database, networking, and credentials behind one request. A Crossplane Composite Resource Definition (XRD) defines that API, and a Composition maps it to provider-managed resources. This is infrastructure composition and lifecycle management; Kubernetes Operators generally encode operational behavior for a particular application or system.

Example: an XRD defines a namespaced `XDatabase` API, then a user creates an instance. A Composition (omitted here) maps each request to provider resources:

```yaml
apiVersion: apiextensions.crossplane.io/v2
kind: CompositeResourceDefinition
metadata:
  name: xdatabases.platform.example.org
spec:
  scope: Namespaced
  group: platform.example.org
  names:
    kind: XDatabase
    plural: xdatabases
  versions:
    - name: v1alpha1
      served: true
      referenceable: true
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              properties:
                size:
                  type: string
              required: [size]
```

```yaml
apiVersion: platform.example.org/v1alpha1
kind: XDatabase
metadata:
  name: orders-db
  namespace: default
spec:
  size: small
```
