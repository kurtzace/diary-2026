# Cisco
Currently serving on Cisco's Cybersecurity SSE/Umbrella Reporting Plane as a full-stack developer working across Java, React, ML and DevOps. Developed Activity Search screens and supporting backend services; contributed to Protected DNS reporting, GDPR capabilities and PII cleaning for log exports. Built two MCPs with FastMCP and supported migration and modernization work involving AWS RDS, React and Java versions. Additional work includes release automation, observability and AI-assisted developer tools.

#### Highlights 2026
1. **Reporting Screens** - connectivity logs, event correlation and security reporting
2. **AI Developer Tools** - MCP, Amazon Bedrock and developer productivity
3. **Quality and Release Automation** - engineering quality and leadership

#### Reporting Screens (2024-2026)
Built and enhanced customer-facing reporting experiences across Connectivity Logs, Events Correlation and Activity Search, DNS Security Reporting, Umbrella and Secure Access reporting, Security Insights, and network security reports. Delivered search, filtering, event correlation, threat and activity drilldowns, network-field support, and CSV export improvements.
**Common tech stack:** React.
**Additional technologies across projects:** JavaScript, Redux, Redux-Saga, React Query, REST APIs, Clojure, ClickHouse, Java, Spring Boot, Kafka, Avro, AWS.

#### Log Export, Privacy & Management (2024-2026)
Built privacy-protected DNS, proxy and firewall log processing and self-service export configuration, including schema updates, retention, storage lifecycle, access controls, localization and integration testing.
**Tech:** Java, Kotlin, Spring, AWS S3, Kafka, Avro, Terraform, Docker, Kubernetes, Jenkins, LocalStack.

#### Observability & Reliability Engineering (2024-2026)
Improved reporting performance and reliability through monitoring, error tracking, alerting, telemetry, load testing, diagnostics and API recovery during dependency outages.
**Tech:** Java, Spring Boot, Resilience4j, Python, Locust, Prometheus, OpenSearch, Splunk, PagerDuty, AWS Lambda.

#### Release, Quality & CI/CD Automation (2024-2026)
Led cross-team release validation and automated change inventories, release preparation, branch cleanup, dependency maintenance and CI checks; improved test coverage and reduced manual release effort.
**Tech:** Python, Jenkins, GitHub Actions, GitHub/Jira APIs, Jest, SonarQube, Bash, Docker, Kubernetes.

#### AI-Powered Developer Onboarding
Created a retrieval-augmented knowledge discovery and developer onboarding assistant using MCP to reduce onboarding effort and context switching.
**Tech stack:** Python, FastMCP, Amazon Bedrock Knowledge Bases, Titan embeddings, Lambda, S3, MCP, GitHub, Confluence, Webex, REST APIs.

#### Prompt Management
Prototyped a UI and MCP-integrated solution for discovering, sharing and reusing prompts, with shared libraries, versioning, search and tagging for code generation, testing, reviews and troubleshooting.
**Tech stack:** Amazon Bedrock Prompt Management, MCP, Node.js, Express, REST, GraphQL, React, Docker, Kubernetes, Amazon ECR, GitHub.

#### News Analysis - Hackathon
Developed a prototype that preprocesses news, detects companies and entities, performs sentiment analysis and presents summarized insights for faster research and decision-making.
**Tech stack:** Python, spaCy, NLP, sentiment analysis, AWS, React.

#### Backend Modernization
Built JSON/CSV compatibility checks and AI-assisted filter-test automation; expanded comparison testing to surface compatibility gaps.
**Tech stack:** Java, Clojure, Python, LangGraph, Amazon Bedrock, ClickHouse, Jenkins, S3.

#### Data Loss Prevention
Delivered storage configuration and validation workflows for data loss prevention evidence; integrated policy APIs and reusable state management.
**Tech stack:** React, Redux, REST APIs, AWS S3.

#### AI Code Review
**Stack:** Amazon Bedrock, Claude, GitHub, Jenkins.

#### AI-Assisted Bug Investigation - Hackathon
 Prototyped workflows that assess bug reports and gather supporting evidence for human review **Stack:** Langflow, Jira webhooks, Confluence, Splunk, browser automation.

##### Secure Connectivity & Dependency Maintenance
Improved encrypted service connectivity, upgraded dependencies and supported deployment validation.
**Tech:** Java, Kotlin, Bouncy Castle, AWS RDS, EKS, Helm, Terraform, Jenkins.

#### AI Compliance Assistant - Hackathon Prototype
Prototyped a compliance FAQ assistant and reporting concept; explored anonymization and synthetic activity data and created UX wireframes.
**Tech:** Amazon Lex, Amazon Kendra, Python, Figma.

#### AI-Assisted UI Generation - Prototype
Built an LLM preprocessing pipeline using component documentation to generate component-aware UI code; evaluated outputs and documented potential improvements.
**Tech:** LLMs, React, Storybook, Jupyter notebooks.

#### Public Cisco References

- [Cisco Secure Access Help: Events Report](https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/events-report-intro/events-report-overview.html) - Event correlation, search, filters, time ranges, event details and CSV export.
- [Cisco Secure Access Help: Monitor Secure Access with Reports](https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/monitor-with-reports-intro/monitor_secure_access_with_reports.html) - Activity Search, Connectivity Logs, security activity, data loss prevention reporting and CSV exports.
- [Cisco DevNet: Cloud Security API](https://developer.cisco.com/docs/cloud-security/) - Public Secure Access and Umbrella APIs for reporting, dashboard integrations and threat investigation.

References checked November 17, 2026. Generic engineering and prototype descriptions are self-reported, not verified by these references; public technology names alone do not establish that an employer-specific implementation is approved for disclosure.

#### Cisco Technical Stack

- **Frontend:** JavaScript, React, Redux, Redux-Saga, React Query, Storybook.
- **Backend:** Java, Kotlin, Clojure, Python, Node.js, Express, Spring Boot, REST APIs, GraphQL, Resilience4j.
- **AI:** Amazon Bedrock, Bedrock Knowledge Bases, Bedrock Prompt Management, Claude, Titan embeddings, MCP, FastMCP, LangGraph, spaCy, Amazon Lex, Amazon Kendra, Jupyter notebooks.
- **Data & Messaging:** ClickHouse, Redis, DynamoDB, AWS RDS, OpenSearch, Kafka, Avro, LMDB, Chronicle Queue, Caffeine.
- **DevOps & Cloud:** AWS S3, Lambda, EC2, EKS, ECR, Docker, Kubernetes, Helm, Terraform, Ansible, Jenkins, GitHub Actions, Concourse, Gradle, Bash.
- **Testing & Quality:** Jest, Locust, Puppeteer, Lighthouse CI, SonarQube, LocalStack.
- **Observability:** Splunk, Splunk RUM, Prometheus, Amplitude, PagerDuty.
- **Collaboration & Design:** GitHub, Jira, Confluence, Webex, Figma.

## Star
I found two strong, evidence-backed stories. The duplicated form can use one per entry.

### 1. Orlok Java migration: parity, quality, and release safety

**Situation**  
Cisco was migrating the high-throughput Reporting/Orlok API from Clojure to Java/Spring Boot. The service powers customer log search, CSV exports, filters, and reporting analytics; a behavior mismatch could affect production customers across US and EU.

**Action**  
Built and extended an AWS/S3-backed parity-validation workflow that captured real, anonymized production request patterns and replayed them safely against both implementations. Added filter-expression test generation, Jenkins automation, Stage routing support, test evidence, monitoring dashboards, and detailed failure classification. Investigated discrepancies rather than treating raw failure counts as defects—for example, distinguishing CSV quoting and response-message differences from genuine data mismatches. Coordinated Java, React/UI, EKS/CDK, DevOps, automation, and QA stakeholders to make INT testing and rollout evidence usable.

**Result**  
Validated **18,342 endpoints**, achieving **95.3% parity** in a follow-up run. A larger run processed **123,004 endpoints** and reached **96.0% pass rate** after fixes. Reduced an initial set of 167 apparent failures to **11 cases requiring substantive review**, showing that most were comparison/reporting artifacts rather than product regressions. The work produced reusable Jenkins, S3, monitoring, and test assets for a safer phased production rollout.

### 2. Full-stack delivery and DevOps automation for Reporting releases

**Situation**  
Reporting releases involved multiple React microapps, Java/API services, AWS infrastructure, Jenkins pipelines, change governance, and production validation. Manual testathon preparation and cross-repository coordination created delays and release risk.

**Action**  
Delivered across the stack: React reporting and Security Insights functionality, Java/Orlok API changes, AWS/EKS routing and observability, S3 export validation, and CI/CD release readiness. Built Testathon Automation capabilities for PR tracking, Jenkins auto-merging, branch cleanup, and change-ticket collection. Led validation across UI behavior, API payloads, CSV exports, scheduled reports, customer organization types, and production telemetry. Used AI-assisted development and agent workflows with human review, tests, and deployment evidence.

**Result**  
Automated cleanup of **88 stale branches and 35 PRs** in one run, eliminated a recurring **30-minute governance meeting**, and saved an estimated **2+ hours per testathon cycle**. Across the documented review period, delivered **5 major customer-facing capabilities**, coordinated **12+ testathon cycles**, closed **30+ production/sustenance issues**, and recorded approximately **1,031 GitHub Copilot-assisted hours saved** across Q4 FY26 and Q1 FY27 work.


# Socgen

## Technical Expert / Consultant Technical Lead (akin to Architect)

### Example 1: Modernising legacy applications and onboarding platforms

#### Situation
At Société Générale, I supported multiple applications built on legacy .NET and Angular technologies. The teams needed to modernise these systems while continuing to support client onboarding, loan verification and transaction-fraud workflows. The environment also involved AWS, RabbitMQ, Docker, Kubernetes and Service Fabric, which increased integration and deployment complexity.

#### Action
I helped migrate applications from older .NET versions to .NET Core 2–6 and AngularJS to Angular 9–14. I contributed to AWS-based onboarding pipelines using EC2, Cognito, DynamoDB, S3, Elasticsearch and CodeBuild. I also containerised .NET, Python and Angular applications using Docker and Kubernetes, and helped establish messaging and microservice integrations using RabbitMQ, Redis, Vault and Consul.

#### Result
The organisation gained a more modern and deployable technology foundation across several client applications. I supported onboarding initiatives for Senegal and Ivory Coast, contributed across .NET versions 2–6 and Angular versions 9–14, and enabled applications to run within containerised and AWS-based environments. My contribution was recognised through a Société Générale special award and Star of the Quarter recognition.

### Example 2: Building scalable screening, reporting and security solutions

#### Situation
The bank needed to process and screen large volumes of entity data while also providing secure reporting and monitoring applications. The challenge involved integrating multiple data sources and enterprise technologies while meeting requirements for authentication, access control, fraud monitoring and reliable client-facing interfaces.

#### Action
I developed bulk-screening capabilities using Python, pandas, requests and NLP techniques. I created Angular interfaces for transaction-fraud monitoring, screening and onboarding. I also implemented APIs and OpenID Connect security, developed React reporting widgets, and worked with Oracle, PostgreSQL, Elasticsearch and SSAS cubes. In addition, I helped introduce Microsoft Cognitive containers into the enterprise UCP and DTR environment.

#### Result
The teams obtained reusable screening, reporting and monitoring capabilities across multiple banking applications. I contributed to bulk data processing, secure API access and cognitive-service adoption, while working across both frontend and backend systems. The experience strengthened my role as a technical expert and consultant working across architecture, integration, security and delivery.