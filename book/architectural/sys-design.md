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

```
`@EnableConfigServer`

spring.cloud.config.server.git.uri=https://github.com/your-repo/config-repo
searchPaths: licensingservice,organizationservice
spring.cloud.config.server.git.clone-on-start=true


<artifactId>spring-cloud-dependencies</artifactId>
<version>Camden.SR5</version>


<groupId>org.springframework.cloud</groupId>
<artifactId>spring-cloud-starter-config</artifactId>


<artifactId>spring-cloud-config-server</artifactId>


appname-env.yml


spring:
	cloud:
		config:
			server:
				native:
					searchLocations: file:///
```


client
```
<groupId>org.springframework.cloud</groupId>
<artifactId>spring-cloud-config-client</artifactId>

spring:
	application:
	name: licensingservice

	profiles:
	active:
	default

	cloud:
	config:
	uri: http://localhost:8888
```

java -Dspring.profiles.active=dev


 Spring Boot Actuator does offer a
@RefreshScope annotation that will allow a development team to access a /refresh
endpoint that will force the Spring Boot application to reread its application configuration. 


push-based mechanism: Rabbitmq


encrypt your sensitive properties easily. Spring Cloud Config supports using both symmetric (shared secret) and asymmetric encryption (public/private key): Oracle JCE jars . Automation : page 115


export ENCRYPT_KEY=IMSYMMETRIC

<artifactId>spring-security-rsa</artifactId>




## disco

Highly available, P2p, load balanced, Resilient (local cache), Fault-tolerant

<img src="https://i.ibb.co/6qKHCDp/image.png" alt="image" border="0">

multi-casting protocol
like the “gossip”2 or “infection-style”3 protocol to allow other nodes to “discover”
changes in the cluster.


altrernate Client-side(cache/load balancing ) : For the client-side load balancing you’ll use Spring
Cloud and Netflix’s Ribbon libraries.

### Eureka

```
<groupId>org.springframework.cloud</groupId>
<artifactId>spring-cloud-starter-eureka-server</artifactId>


eureka:
client:
registerWithEureka: false
fetchRegistry: false
server:
waitTimeInMsWhenSyncEmpty: 5


@SpringBootApplication
@EnableEurekaServer
```

service/client
```
spring:
application:
name: organizationservice

eureka:
instance:
preferIpAddress: true
client:
registerWithEureka: true
fetchRegistry: true
serviceUrl:
defaultZone: http://localhost:8761/eureka/


@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients



----

@Autowired
private DiscoveryClient discoveryClient;

List<ServiceInstance> instances =discoveryClient.getInstances("organizationservice");



```


http://
localhost:8761/eureka/apps/organizationservice


then ribbon

```
or

@LoadBalanced
@Bean
public RestTemplate getRestTemplate(){
return new RestTemplate();
}
ResponseEntity<Organization> restExchange =
restTemplate.exchange(
"http://organizationservice/v1/organizations/{organizationId}",
HttpMethod.GET,
null, Organization.class, organizationId);
return restExchange.getBody()


@FeignClient("organizationservice")
public interface OrganizationFeignClient {
@RequestMapping(
method= RequestMethod.GET,
value="/v1/organizations/{organizationId}",
consumes="application/json")
Organization getOrganization(
@PathVariable("organizationId") String organizationId);
}
```

### Others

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


## JPA
```
@javax.persistence.Entity
@Table(name = "licenses")
class
{
	@Id
@Column(name = "license_id", nullable = false)
}

---

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface LicenseRepository
extends CrudRepository<License,String>



---


in @Service

@Autowired
private LicenseRepository licenseRepository;
```


## circuit breakers, fallbacks, and bulkheads

Spring Cloud and Netflix Hystrix



Resource exhaustion is when a limited resource such as a thread pool or database connection
maxes out and the calling client must wait for that resource to become available


timeout to keep the service call
from hanging out forever. 


<img src="https://i.ibb.co/3mMmgjQJ/image.png" alt="image" border="0">

```
<dependency>
<groupId>com.netflix.hystrix</groupId>
<artifactId>hystrix-javanica</artifactI
<version>1.5.9</version>


@EnableCircuitBreaker 

@HystrixCommand(
commandProperties=
{@HystrixProperty(
name="execution.isolation.thread.timeoutInMilliseconds",
value="12000")})


@HystrixCommand(fallbackMethod = "buildFallbackLicenseList")


HystrixRuntimeException

@HystrixCommand(fallbackMethod = "buildFallbackLicenseList",
threadPoolKey = "licenseByOrgThreadPool",
threadPoolProperties =
{@HystrixProperty(name = "coreSize",value="30"),
@HystrixProperty(name="maxQueueSize", value="10")}


SynchronousQueue or LinkedBlockingQueue


10-second window
```

Hystrix trips the circuit after at least 10 calls in its rolling window when 75% fail, then waits 7 seconds before probing the service again. The 15-second metrics window is split into five 3-second buckets. Finer windows and more buckets improve detail but increase CPU and memory use.

<img src="https://i.ibb.co/7Jk7KG8Y/image.png" alt="image" border="0">

Default THREAD (Separate thread from a Hystrix thread pool (with queueing/scheduling/context switching).)

With SEMAPHORE-based isolation, Hystrix manages the distributed call protected
by the @HystrixCommand annotation without starting a new thread and will interrupt
the parent thread if the call times out. 

to pass info

```
 UserContextFilter implements Filter 

 @Override
public void doFilter(
ServletRequest servletRequest,
ServletResponse servletResponse,
FilterChain filterChain)

UserContextHolder
.getContext()
.setCorrelationId(
httpServletRequest.getHeader(UserContext.CORRELATION_ID) );

filterChain.doFilter(httpServletRequest, servletResponse);


UserContextHolder {
private static final ThreadLocal<UserContext> userContext
= new ThreadLocal<UserContext>();
public static final UserContext getContext(){


Custom 	HystrixConcurrencyStrategy if needed
```

page 176 is custom concurrency strategy



## routing
Zuul


 key behaviors such as security, logging, and tracking of users across

filter and router for all the microservice
calls in your application. This cross-cutting concern is called a services gateway. 


 single Policy Enforcement Point (PEP)

 Static routing—A service gateway places all service calls behind a single URL


 service gateway stateless


 `<artifactId>spring-cloud-starter-zuul</artifactId>`

  @EnableZuulProxy (@EnableZuulServer is used when you want to build your own routing service and not use any Zuul prebuilt capabilities. )


  ```
  eureka:
instance:
preferIpAddress: true
client:
registerWithEureka: true
fetchRegistry: true
serviceUrl:
defaultZone: http://localhost:8761/eureka/


zuul:
ignored-services: 'organizationservice'
prefix: /api

routes:
	organizationservice: /organization/**
	licensestatic:
		path: /licensestatic/**
		url: http://licenseservice-static:8081
  ```

  http://localhost:5555/organizationservice/v1/organizations/e254f8c-c442-4ebea82a-e2fc1d1ff78a
Your Zuul server is accessed via http://localhost:5555.


 http://localhost:5555/routes.


 Zuul will terminate and return an HTTP 500 error for any call that takes longer than one second to
process a request. (This is the Hystrix default.)

### Zuul filters

Zuul filters apply shared logic to requests routed through the gateway. **Pre-filters** run before the target service, often to validate authentication, authorization, or request headers. **Route filters** can change where a request goes, such as sending a small percentage of traffic to a newer service version. **Post-filters** run after the service responds and can log, handle errors, or remove sensitive data before returning the response.

#### Example filter chain

1. **`TrackingFilter` (pre-filter):** Ensures every incoming request has a correlation ID. Services can pass this ID along in their calls so logs from the whole request flow can be connected.
2. **`SpecialRoutesFilter` (route filter):** When a request reaches `run()`, it calls the SpecialRoutes service with the target service ID to look up an A/B routing record. If a record exists, `useSpecialRoute()` uses the configured route weight and a random number to decide whether to send the request to the alternate service. When selected, the filter builds the alternate URL from the request URI, configured endpoint, and service ID, then `forwardToSpecialRoute()` forwards the request. Requests that do not match a record or weight continue on the normal route. 

Page 214 The forwardToSpecialRoute invokes the alternative service

3. **`ResponseFilter` (post-filter):** Adds the correlation ID to the response header so the client can refer to the request when reporting an issue.


 Zuul, you have to extend the ZuulFilter class and then
override four methods: filterType(), filterOrder(), shouldFilter(), and
run(). 


```
public String getCorrelationId(){
RequestContext ctx = RequestContext.getCurrentContext();
if (ctx.getRequest() .getHeader(CORRELATION_ID) !=null) {
return ctx.getRequest() .getHeader(CORRELATION_ID);
}
else{
return ctx.getZuulRequestHeaders() .get(CORRELATION_ID);
}}
```


inject corr id to putgoing

```
UserContextInterceptor
implements ClientHttpRequestInterceptor {
@Override
public ClientHttpResponse intercept(
HttpRequest request, byte[] body,
ClientHttpRequestExecution execution)
throws IOException {
HttpHeaders headers = request.getHeaders();
headers.add(
UserContext.CORRELATION_ID,
UserContextHolder
.getContext()
.getCorrelationId());
headers.add(UserContext.AUTH_TOKEN,
UserContextHolder
.getContext()
.getAuthToken());
return execution.execute(request, body);
```


## Auth
you look at the following Spring tutorial:
https://spring.io/blog/2015/02/03/sso-with-oauth2-angular-js-and-springsecurity-part-v.


A resource owner—A resource owner defines what applications can call their service, which users are allowed to access the service, and what they can do with
the service. Each application registered by the resource owner will be given an
application name that identifies the application along with an application
secret key. 


A protected resource—This is the resource (in our case, a microservice)


<img src="https://i.ibb.co/6czXDxsK/image.png" alt="image" border="0">


The OAuth2 specification has four types of grants:
-  Password
-  Client credential
-  Authorization code
-  Implicit


```
<artifactId>spring-cloud-security</artifactId>
</dependency>
<dependency>
<groupId>org.springframework.security.oauth</groupId>
<artifactId>spring-security-oauth2</artifactId>

@EnableAuthorizationServer

@RequestMapping(value = { "/user" }, produces = "application/json")
public Map<String, Object> user(OAuth2Authentication user) {
Map<String, Object> userInfo = new HashMap<>();
userInfo.put(
"user",
user.getUserAuthentication()
.getPrincipal());
userInfo.put(
 "authorities",
AuthorityUtils.authorityListToSet(
user.getUserAuthentication()
.  getAuthorities()));
return userInfo;
}



OAuth2Config extends AuthorizationServerConfigurerAdapter

//Imports removed for conciseness
@Configuration
public class OAuth2Config extends AuthorizationServerConfigurerAdapter {
@Autowired
private AuthenticationManager authenticationManager;
@Autowired
private UserDetailsService userDetailsService;
@Override
public void configure(ClientDetailsServiceConfigurer clients) throws
Exception {
clients.inMemory()
.withClient("eagleeye")
.secret("...")
.authorizedGrantTypes(
 "refresh_token",
 "password",
 "client_credentials"
.scopes("webclient","mobileclient");
}
@Override
public void configure(
 AuthorizationServerEndpointsConfigurer endpoints)
throws Exception {
endpoints
.authenticationManager(authenticationManager)
.userDetailsService(userDetailsService);
}
}




 WebSecurityConfigurer
 extends
WebSecurityConfigurerAdapter 

@Override
protected void configure(
AuthenticationManagerBuilder auth)
 throws Exception {
auth.inMemoryAuthentication()
.withUser("john.carnell")
 .password("password1")
 .roles("USER")
.and()
...
```


/auth/oauth/token endpoint 


### protected resource part
<artifactId>spring-security-oauth2</artifactId>

```
security:
oauth2:
resource:
userInfoUri: http://localhost:8901/auth/user


@EnableResourceServer


@confi...


ResourceServerConfiguration extends
ResourceServerConfigurerAdapter {
@Override
public void configure(HttpSecurity http) throws Exception{
http.authorizeRequests().anyRequest().authenticated(); // http
.authorizeRequests()
.antMatchers(HttpMethod.DELETE, "/v1/organizations/**")
.hasRole("ADMIN")
.anyRequest()
.authenticated();
```



`zuul.sensitiveHeaders: Cookie,Set-Cookie`



```
@Bean
public OAuth2RestTemplate oauth2RestTemplate(
OAuth2ClientContext oauth2ClientContext,
OAuth2ProtectedResourceDetails details) {
return new OAuth2RestTemplate(details, oauth2ClientContext);
}


@Autowired
OAuth2RestTemplate restTemplate;


ResponseEntity<Organization> restExchange =
restTemplate.exchange(

"http://zuulserver:5555/api/organization
 /v1/organizations/{organizationId}",
HttpMethod.GET,
null, Organization.class, organizationId);
```


For both the authentication service and the two microservices (licensing and organization service) that are going to be protected by OAuth2, you’ll need to add a new
Spring Security dependency to their Maven pom.xml files to include the JWT OAuth2
libraries.

setup JWTTokenStoreConfig as seem om page 239


, http://jsonwebtoken.io, 



 JWTTokenEnhancer implements TokenEnhancer 

 ```
 @Override
public OAuth2AccessToken enhance(
OAuth2AccessToken accessToken,
 OAuth2Authentication authentication)
 {
Map<String, Object> additionalInfo = new HashMap<>();
String orgId = getOrgId(authentication.getName());
additionalInfo.put("organizationId", orgId);
((DefaultOAuth2AccessToken) accessToken)
.setAdditionalInformation(additionalInfo);
return accessToken;
 ```

### JWT summary

JSON Web Tokens (JWTs) are compact, Base64-encoded tokens that can travel in URLs or HTTP headers. The issuing authentication service signs a token so a receiving service can verify it and read its claims, such as user details and expiration, without calling the issuer for each request. The issuer can also include extra context in the token. A signature protects integrity; it does not encrypt the token contents.

## Distributed tracing and log aggregation

Spring Cloud Sleuth instruments service calls and propagates correlation IDs so traces can be collected in Zipkin. Zipkin visualizes a request across services and helps locate latency hotspots. Papertrail aggregates logs from multiple sources into a searchable central store.

### parsing
```
<dependency>
<groupId>io.jsonwebtoken</groupId>
<artifactId>jjwt</artifactId>
<version>0.7.0</version>
</dependency


Claims claims =
Jwts.parser()
 .setSigningKey(
 serviceConfig
.getJwtSigningKey()

.getBytes("UTF-8"))
.parseClaimsJws(authToken)
.getBody();
result = (String) claims.get("organizationId");
```


### practises

SSL

Locking down your outbound ports can prevent data from
being leaked off your service in the event that the service itself has been compromised

pvt vs public


## Event-driven architecture Spring Cloud Stream

Event Driven Architecture (EDA). It’s also known as Message
Driven Architecture (MDA)

caching - invalidating - 


 Apache Avro (https://
avro.apache.org/) if you need versioning


Apache Kafka project and RabbitMQ


<img src="https://i.ibb.co/wZw1vrQz/image.png" alt="image" border="0">

```
<dependency>
<groupId>org.springframework.cloud</groupId>
<artifactId>spring-cloud-stream</artifactId>

<dependency>
<groupId>org.springframework.cloud</groupId>
<artifactId>spring-cloud-starter-stream-kafka</artifactId>


@EnableBinding(Source.class)


@Component
public class SimpleSourceBean {
private Source source;


publishOrgChange(action,orgId)
{new OrganizationChangeModel(
OrganizationChangeModel.class.getTypeName(),
action,
orgId,
UserContext.getCorrelationId());
source
.output()
.send(
MessageBuilder
.withPayload(change)
.build());}



output:
	destination: orgChangeTopic
	content-type: application/json
kafka:
	binder:
		zkNodes: localhost
		brokers: localhos

```

### consumer


```
@EnableBinding(Sink.class)

Appl{}
@StreamListener(Sink.INPUT)
public void loggerSink(
OrganizationChangeModel orgChange) {



cloud:
stream:
bindings:
input:
destination: orgChangeTopic
content-type: application/json
group: licensingGroup
binder:
zkNodes: localhost
brokers: localhost
```


### redis
```

<groupId>org.springframework.data</groupId>
<artifactId>spring-data-redis</artifactId>
<version>1.7.4.RELEASE</version>


<groupId>redis.clients</groupId>
<artifactId>jedis</artifactId>
<version>2.9.0</version>

<groupId>org.apache.commons</groupId>
<artifactId>commons-pool2</artifactId>
<version>2.0</version>



@Bean
public JedisConnectionFactory jedisConnectionFactory() {
JedisConnectionFactory jedisConnFactory = new
JedisConnectionFactory();
jedisConnFactory.setHostName( serviceConfig.getRedisServer() );
jedisConnFactory.setPort( serviceConfig.getRedisPort() );
return jedisConnFactory;
}



@Repository
public class OrganizationRedisRepositoryImpl implements
OrganizationRedisRepository {
private static final String HASH_NAME="organization";
private RedisTemplate<String, Organization> redisTemplate;



hashOperations.put(HASH_NAME, org.getId(), org);
```


### Defining custom channels 
page 281

interface CustomChannels {
@Input("inboundOrgChanges")
SubscribableChannel orgs();


@OutputChannel(“outboundOrg”)
MessageChannel outboundOrg();




stream:
bindings:
inboundOrgChanges:
destination: orgChangeTopic
content-type: application/json
group: licensingGroup



@EnableBinding(CustomChannels.class)
public class OrganizationChangeHandler {
@StreamListener("inboundOrgChanges")
public void loggerSink(OrganizationChangeModel orgChange)


## distri tracing: Spring Cloud Sleuth and Zipkin

Spring Cloud Sleuth instruments service calls and propagates correlation IDs so trace data can be sent to Zipkin. Zipkin visualizes a request across services and helps find latency hotspots. Papertrail aggregates logs from multiple sources into a searchable central store.


```
<groupId>org.springframework.cloud</groupId>
<artifactId>spring-cloud-starter-sleuth</artifactId>
```


Trace line
1. Application name: The name of the
service being logged.
2. Trace ID: A unique identifier for the user’s
request that will be carried across all
service calls in that request.
3. Span ID: A unique identifier for a single segment in the overall
user request. For multi-service calls, there will be one span ID
for each service call in the user transaction.
4. Send to Zipkin: Flag indicating
whether the data will be sent
to the Zipkin server for tracing.

<img src="https://i.ibb.co/nqdtzCqv/image.png" alt="image" border="0">


Define a Logspout Docker container (https://github.com/gliderlabs/logspout) to capture standard out from all the Docker containers.


Papertrail allows you to send log data to it via a Syslog call (https://
en.wikipedia.org/wiki/Syslog). Syslog is a log messaging format that originated in
UNIX.



. The docker/common/dockercompose.yml file you need to modify should have the following entry added to it:

```
logspout:
	image: gliderlabs/logspout
	command: syslog://logs5.papertrailapp.com:21218
	volumes:
	- /var/run/docker.sock:/var/run/docker.sock
```


A much simpler solution is to write a Zuul “POST” filter that
will inject the trace ID in the HTTP response.

```
ResponseFilter extends ZuulFilter{
@Autowired
Tracer tracer;

@override
public Object run() {
RequestContext ctx = RequestContext.getCurrentContext();
ctx.getResponse()
 .addHeader("tmx-correlation-id",
 tracer.getCurrentSpan().traceIdString());
```


`<artifactId>spring-cloud-sleuth-zipkin</artifactId>`


@EnableZipkinStreamServer annotation simplifies the use of Zipkin with RabbitMQ and Kafka.


In-memory data
2 MySQL: http://mysql.com
3 Cassandra: http://cassandra.apache.org
4 Elasticsearch:


```
Span newSpan = tracer.createSpan("readLicensingDataFromRedis");
... do work
newSpan.tag("peer.service", "redis");
newSpan.logEvent(
org.springframework.cloud.sleuth.Span.CLIENT_RECV);
tracer.close(newSpan);
```


## Deploy
 Travis CI  .travis.yml 
```
language: java
jdk:
- oraclejdk8
cache:
directories:
- "$HOME/.m2"
sudo: required
services:
- docker
notifications:
email:
- youremail@gmail.com
on_success: always
on_failure: always
branches:
only:
- master
env:
global:
# Remove for conciseness
before_install:
- gem install travis -v 1.8.5 --no-rdoc --no-ri
- sudo curl -o /usr/local/bin/ecs-cli
 https://s3.amazonaws.com/amazon-ecs-cli/
 ecs-cli-linux-amd64-lates
```
To add an encrypted environment variable, you must encrypt the environment
variable using the travis


 ECR

 postfgres 5432


 ```
 ecs-cli configure --region us-west-1 \
--access-key $AWS_ACCESS_KEY \
--secret-key $AWS_SECRET_KEY \
--cluster spmia-tmx-dev

ecs-cli compose --file docker/common/docker-compose.yml up
 ```


 (http://martinfowler.com/bliki/PhoenixServer.html)


 Netflix’s Chaos Monkey (https://github.com/
Netflix/SimianArmy/wiki/Chaos-Monkey) to randomly select and kill servers. 


Maven/Spotify Docker Plugin (https://github.com/spotify/docker-maven-plugin)
—While we use vanilla Maven to compile, test, and package Java code, a key
Maven plug-in we use is Spotify’s Docker plugin


Ansible (https://github.com/ansible/ansible), Puppet (https://
github.com/puppetlabs/puppet), or Chef (https://github.com/chef/chef) to
install and configure the operating systems onto the virtual machine or container images being built.