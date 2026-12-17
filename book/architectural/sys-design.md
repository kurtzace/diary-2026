If you want to become GOAT-level with system design,learn these 21 concepts (save now):

1 System Design Concepts 101
↳ https://lnkd.in/eK87NkE5

2 Microservices Patterns
↳ https://lnkd.in/ehtUCF4R

3 How DNS Works
↳ https://lnkd.in/e8H3EGvp

4 How JWT Works
↳ https://lnkd.in/ek9_BTUc

5 How Does HTTPS Work
↳ https://lnkd.in/enM_pZYd

6 API Design Best Practices
↳ https://lnkd.in/eUEFzEC8

7 Redis Use Cases
↳ https://lnkd.in/ekJMjMG3

8 Distributed Systems 101
↳ https://lnkd.in/eZCC7KPx

9 How Message Queues Work
↳ https://lnkd.in/ezesi5N4

10 How Websockets Work
↳ https://lnkd.in/euHDJUfH

11 Frontend System Design Concepts
↳ https://lnkd.in/ehHuXpjx

12 How Databases Keep Passwords Securely
↳ https://lnkd.in/edd8-N5k

13 Modular Monolith Architecture
↳ https://lnkd.in/edUqkCKR

14 Saga Design Pattern
↳ https://lnkd.in/eFXC4-aJ

15 Microservices Lessons from Netflix
↳ https://lnkd.in/eZSM3CRB

16 How Consistent Hashing Works
↳ https://lnkd.in/eUP9DbCg

17 How Idempotent API Works
↳ https://lnkd.in/erMkqwq4

18 How RPC Actually Works
↳ https://lnkd.in/eScZS9F5

19 API Versioning - A Deep Dive
↳ https://lnkd.in/eg_fmBhu

20 How Bloom Filters Work
↳ https://lnkd.in/e2duES7s

21 How Service Discovery Works
↳ https://lnkd.in/eCYYwQfU


----

Opensource magazine: 

Apache camel , service integration like linkerd, Istio, 
api gateway: kong, envoy,


Architectural Layers in the Diagram (Figure 1: Hybrid Cloud Management Model)

• Unified Channels, Edge Devices & Agile Applications: The top-level user and device entry point, including web/mobile apps, IoT devices, and Agentic Interfaces (autonomous AI agents acting as human collaborators).
• Modernized Enterprise Application Portfolio: Core business application domains such as ERP, CRM, HR, microservices, and specialized apps.
• Integrated Service Fabric: The service mesh and API gateway foundation coordinating communication across services.
• Unified Enterprise Data Services & Fabric Layer (Data Gravity): Handles relational databases (e.g., PostgreSQL), NoSQL (Cassandra, Redis), data lakes (MinIO, Apache Hive), and data streaming (Apache Kafka) for real-time/event-driven architectures.
• Enterprise AI and Model Orchestration Layer: Manages model governance, training, serving, and inference services, featuring MLOps frameworks (Kubeflow, MLflow), model gateways, and prompt registries/caching (Valkey, KServe, vLLM).
• Enterprise Cloud Management & Governance (Control Plane): Provides self-service catalogs, provisioning, multi-cloud governance, policy-as-code (Open Policy Agent/Kyverno), and FinOps cost optimization.
• Enterprise Container Management Layer: Powered by GitOps, CI/CD pipelines, and observability tools.
• Hybrid Infrastructure & Edge Environments (Unified Foundation): Spans enterprise public clouds (AWS, Azure, GCP), enterprise private clouds, infrastructure-as-code (IaC), and edge tiers



Infrastructure & Container Management

• Kubernetes – Used as the foundational container orchestration system across different clusters (including OKD, RKE2).
• OpenTofu – Utilized for Infrastructure as Code (IaC) to ensure deployment environments are scripted and reproducible.
• KubeEdge & OpenYurt – Mentioned as examples for edge-tier container and infrastructure deployment.

🔄 DevOps & CI/CD Automation

• ArgoCD – Used for GitOps-driven deployment automation.
• Jenkins – Mentioned for traditional Continuous Integration and Deployment (CI/CD) pipelines.

📊 Observability & Monitoring

• Prometheus – Leveraged for metric gathering, monitoring, and cloud-agnostic instrumentation.
• Grafana – Used alongside monitoring systems for telemetry dashboarding and visualization.
• OpenTelemetry – Utilized for standardized metrics, tracing, and log collection across infrastructure layers.

🛡️ Security & Policy Automation

• Keycloak – Employed for zero-trust identity management and automated access control guardrails.
• OPA (Open Policy Agent) & Kyverno – Leveraged for programmatic policy-as-code automation and regulatory verification.

🧩 Event Bus & Standards

• Kafka – Implemented as the Event Bus engine handles change data capture (CDC) and life cycle events.


## knative



Concepts About Knative (from the text):

• What is Knative? An open-source, developer-focused serverless layer that builds on top of Kubernetes to add high-level features for running serverless and event-driven workloads.
• Core Components:
	• Serving: Manages request-based scaling (including scaling down to zero when inactive) and traffic routing/splitting between revisions.
	• Eventing: Provides building blocks for event-driven architectures, linking event producers, brokers, and consumers.
	• Build (Historical Background): Originally included container-building features that later split off into independent tools like Tekton.
• Why Teams Use Knative: It lets developers run serverless containers on Kubernetes across hybrid, multi-cloud, or private data centers without vendor lock-in to proprietary cloud functions (like AWS Lambda).


Key Topics Covered in the Selected Text:

• Networking and Ingress: How Knative manages external traffic using an ingress layer (like Istio or Kourier) and separates internal and external service communication.
• Autoscaling in the Real World: How Knative dynamically scales container instances based on request concurrency and balances lower concurrency (better response times) against higher concurrency (resource efficiency).
• Preventing Cold Starts: Techniques like maintaining a minimum number of warm container instances to avoid latency when traffic spikes from zero.
• Architectures Based on Events: Using brokers and triggers to enable event-driven architectures where services react to real-time events.
• Observability and Operations: The role of structured logging and Prometheus integration for tracking request rates, latency, and resource usage.
• Fixing Problems in Production: Utilizing Knative's revision-based deployment model to quickly roll back to an older, stable service revision when errors occur.


Topics Covered on the Page

• Standards for Pod Security (PSS): Rules that limit container permissions inside a cluster (such as root-level execution and unsafe capabilities) to improve security.
• Signing Images: A practice where container images are verified using signing tools to ensure they come from trusted, uncompromised sources.
• Policies for the Network: Network policies that control how services communicate internally, ensuring only authorized paths are allowed.
• Supply Chain Security: Automated scanning of container images and dependencies before deployment to catch vulnerabilities.
• Risks of Multi-Tenant Isolation: Challenges that arise when multiple teams or organizations share a cluster, where weak isolation can let workloads access resources they shouldn't.
• Knative and Serverless Platforms:
	• Compares open-source options like Knative (managed on Kubernetes) with proprietary serverless platforms like AWS Lambda.
	• Highlights scaling throughput, handling cold starts, managing performance budgets, and cost models.
	• Notes that Knative works well for teams that want serverless capabilities directly on their own Kubernetes clusters, whereas AWS Lambda offers faster setup with less infrastructure management.


------

Oracle Identity llm models 

<img src="https://i.ibb.co/ksSWKTMq/17934400783038187155056103168026.jpg" alt="17934400783038187155056103168026" border="0">


-----

# TODO
Safran IT standards?


# Spring microservices in action
https://github.com/carnellj
![alt text](image-1.png)

token schema
![alt text](image-2.png)


Log correlation, log aggregation, microservice tracing . Spring Cloud Sleuth adds corr/trace id. Papertail is a cloud-based logging platform used to aggregate logs in real time from different microservices into one queryable Db. 


Phoenix servers are designed to be stateless and immutable, making them ideal for microservices architecture. They support various features such as transports, RPC, schema registry, circuit breakers, sagas, and outbox patterns, providing a robust foundation for building microservices applications. Because the actual servers are constantly being torn down as part of the continous integration process, new servers are being started and torn down. This greatly decreases the change of configuration drift between environments.



![alt text](image-3.png)

## dos / donts
It’s better to start broad with your microservice and refactor to smaller services

## Microservice patterns

| Category | Pattern | Example technology shown |
| --- | --- | --- |
| Development | Core microservice patterns | Spring Boot |
| Development | Configuration management | Spring Cloud Config |
| Development | Asynchronous messaging | Spring Cloud Stream |
| Routing | Service discovery | Spring Cloud / Netflix Eurek/ Consul |
| Routing | Service routing | Spring Cloud / Netflix Zuul |
| Client resiliency | Client-side load balancing | Spring Cloud / Netflix Ribbon |
| Client resiliency | Circuit breaker | Spring Cloud / Netflix Hystrix |
| Client resiliency | Fallback | Spring Cloud / Netflix Hystrix |
| Client resiliency | Bulkhead | Spring Cloud / Netflix Hystrix |
| Build and deployment | Continuous integration | Travis CI |
| Build and deployment | Infrastructure as code | Docker |
| Build and deployment | Immutable servers | Docker |
| Build and deployment | Phoenix servers | Travis CI / Docker |

These patterns address different parts of a microservice system: building services, finding and routing to them, containing failures, and delivering repeatable deployments.

Zuul is a servicegateway that proxies service requests and makes sure that all calls to your microservices go through a single “front door” before the targeted service is invoked. 


### Hystrerix

```

@SpringBootApplication
@EnableCircuitBreaker
@EnableEurekaClient
...

@Service
public class DataService {
 @HystrixCommand(fallbackMethod = "getFallbackData", threadPoolKey = "helloThreadPool")
    public String fetchExternalData(String id) {  return restTemplate.getForObject("http://unreliable-service/api/data/" + id, String.class);  }
```

## Bean
1 Annotating a Java class with a @Component, @Service or @Repository annotation tag
2 Annotating a class with a @Configuration tag and then defining a constructor
method for each Spring Bean you want to build with a @Bean tag.


## rest
```
@RestController
@RequestMapping(value="/v1/organizations/{organizationId}/licenses")

class 

@RequestMapping(value="/{licenseId}",method = RequestMethod.GET)
public License getLicenses(
@PathVariable("organizationId") String organizationId,
@PathVariable("licenseId") String licenseId)...
```


## Heroku’s TwelveFactor Application manifesto (https://12factor.net/)

The Twelve-Factor App principles describe practices for building and operating portable, scalable services. Each factor has a short summary followed by its practical meaning:

1. **Codebase — Version code and provisioning.** Keep application code and server provisioning information in version control. Give each independently deployed microservice its own repository.
2. **Dependencies — Declare and pin every library.** Declare dependencies in the build system and pin versions so builds use known library versions consistently.
3. **Config — Keep deploy config out of code.** Keep environment-specific settings separate from source code, commonly in environment variables or a configuration service. Do not commit secrets or deployment config with application code.
4. **Backing services — Treat services as attached resources.** Access databases, message brokers, and other network services through configuration so one instance can be replaced by another without changing application code.
5. **Build, release, run — Separate build from runtime.** Build an immutable artifact, combine it with configuration to create a release, then run that release. Make code changes through a new build and deployment, never by editing a running release.
6. **Processes — Keep service processes stateless.** Store durable data in backing services, not in process memory or local files that disappear when an instance is replaced.
7. **Port binding — Serve directly on an exposed port.** Package the runtime with the service and let it bind to a port itself, without requiring a separate application server to host it.
8. **Concurrency — Scale out with more processes.** Scale by running more service instances or processes. Threads can still help within an instance, but should not be the only way to increase capacity.
9. **Disposability — Start fast and stop gracefully.** Make processes quick to start and able to shut down cleanly when stopped, so instances can be replaced or scaled on demand.
10. **Dev/prod parity — Keep environments closely aligned.** Reduce differences in infrastructure, dependencies, and deployment practices between development, testing, and production. Promote changes frequently after testing.
11. **Logs — Emit events to a central collector.** Write logs as an event stream, typically to standard output. Let the runtime or platform route and aggregate them; the service should not manage log storage itself.
12. **Admin processes — Script repeatable admin tasks.** Keep migrations and maintenance tasks in version control as repeatable scripts, and run the same script code across environments.

## config
Spring Cloud Config is a powerful tool for managing configuration

`@EnableConfigServer`

spring.cloud.config.server.git.uri=https://github.com/your-repo/config-repo

spring.cloud.config.server.git.clone-on-start=true


## disco
| Etcd | - raft

or

<artifactId>spring-boot-starter-actuator</artifactId>


Consul (swim protocol)
`<artifactId>spring-cloud-starter-consul-discovery</artifactId>`


`@EnableDiscoveryClient`

```
cloud:
  consul:
	host: localhost
	port: 8500
	discovery:
	instance-id: ${spring.application.name}:${random.value}
	health-check-path: /actuator/health
	health-check-interval: 10s

discoveryClient.getInstances("myApp")
.stream()
.findFirst()
.map(ServiceInstance::getUri)
.orElseThrow();
```



or

Eureka

`@EnableEurekaServer`

```
eureka:
client:
registerWithEureka: false
fetchRegistry: false


@Autowired
@Lazy
private EurekaClient eurekaClient;

@Value("${spring.application.name}")
private String appName;


---


eureka:
client:
serviceUrl:
defaultZone: ${EUREKA_URI:http://localhost:8761/eureka}

@FeignClient("spring-cloud-eureka-client")

@EnableFeignClients
```