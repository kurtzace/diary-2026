# Leadership Journey of Karan: Turning Ideas Into Outcomes

![cover image](diagrams/linkedin-leadership-cover.png)

> **A developer’s journey through product thinking, engineering leadership, and the work of building systems that serve people.**

I have spent more than 17 years moving between roles: developer, architect, product thinker, mentor, incident responder, entrepreneur, and the person carrying a parcel to a warehouse when a pickup failed. My job title did not always say “leader.” The work often required me to wear the hat anyway.

This is a story for engineering and product leaders, hiring teams, and developers considering their next step. It is about finding the human problem behind a technical request, bringing people together around an achievable plan, and staying accountable after the release.

**In brief:** I have helped teams discover customer needs, propose and deliver products, modernize platforms, improve reliability and security, mentor engineers, and apply AI to engineering workflows. I have usually led through technical ownership and influence rather than formal line-management authority. My aim is to bring those experiences together in senior product, engineering management, and principal-level engineering roles.

![Leadership connects people, product, technology, and business outcomes through a cycle of discovery, delivery, and learning](diagrams/leadership-overview.png)

## A journey of many hats

I began by asking a simple question: **why should technology make people work harder than necessary?** That question has followed me from student projects to financial services, security reporting, AI-assisted development, and a home-decor business.

My path includes TIBCO and teaching at California State University, Long Beach; client work through Infosys across banking, payments, and mobile applications; more than six years at Société Générale; and full-stack engineering at Cisco. I have worked with teams and stakeholders in India, the United States, Australia, France, and Côte d’Ivoire.

| Hat | What I try to make happen |
|---|---|
| **Product thinker** | Find the real user problem, test assumptions, and deliver a useful first version. |
| **Technical leader** | Make architecture choices that balance speed, security, resilience, and the team’s ability to operate them. |
| **Delivery leader** | Turn an idea into a roadmap, explicit decisions, owners, validation, and an outcome. |
| **People multiplier** | Share context, mentor, recognize contribution, and make knowledge easier to find. |
| **Operator** | Watch what happens after release, respond to problems, and turn learning into prevention. |
| **Business partner** | Understand the customer, costs, options, risk, and value—not only the implementation. |

![Career journey from student entrepreneurship through consulting, banking, cloud security, AI, and small-business operations](diagrams/career-journey.png)

These are responsibilities I have practiced, not a claim that I have held every associated executive title. Many of my strongest examples came from coordinating peers and specialists without being their line manager.

## Start with the person, not the feature

### Kurtzacebay: learning by watching sellers

The idea for Kurtzacebay came from a very ordinary inconvenience. I moved house several times and listed belongings on eBay and Craigslist. To make listings attractive, I spent time assembling HTML, images, and descriptions. My roommate in Long Beach sold Victorian-style garments and had his own collection of publishing and drag-and-drop tools to create listings.

I kept asking: why should a seller have to learn HTML to explain a product well?

For the CSULB Innovation Challenge, our team developed a prototype and a business plan for a mobile and desktop tool for sellers. The worksheet considered a specific customer segment, competitor offerings, possible pricing tiers, and startup costs. Those were proposals and assumptions, not proof of a successful business model. But the exercise taught me how to connect observation, market research, product design, and commercial reasoning.

The idea also changed my view of product discovery: sometimes the best requirement is a repeated frustration you can see in somebody’s day.

### YUP: take the workflow to the people who use it

At Société Générale, I worked on onboarding and document-processing initiatives supporting YUP. Visiting Côte d’Ivoire let me observe the bank’s workflow and discuss how customers and analysts used the onboarding process. An automated identity workflow had to fit a real operating environment: people needed to submit documents, and analysts needed usable evidence to continue their review.

One lesson was particularly important. Models trained on scanned documents faced a different input in mobile onboarding: photographs with uneven lighting, skew, and fingers in the frame. We needed to improve the surrounding workflow, not assume that a model validated on one kind of image would behave identically on another.

I owned the orchestration and worked on interfaces for document upload, tagging, preprocessing, and inference integration. The ML team owned model development. I supported preprocessing and post-processing with them, and used messaging to connect the inference workflow with application services. The team also considered how to request missing or unclear documents from users. We delivered an initial onboarding MVP as part of the wider project.

A related document-processing workflow addressed French energy certificates. Analysts needed to identify relevant values in a specific document type. We helped bring a document-tagging and training workflow into the team’s process, connecting operational users with the ML specialists who built the models.

### News screening: deliver value before the full pipeline exists

In another financial-services initiative, a prospective internal client needed a way to screen news at a scale that made a simple request-and-response design impractical. I helped with the proposal, scope, estimates, architecture, and delivery coordination. Our first release surfaced article metadata and fetched more detail when a user needed it; the MVP was delivered in about three months.

The team subsequently explored and built a batch-oriented data-processing workflow for much larger volumes, with machine-learning-assisted topic detection and a rules-based fallback. We worked with compliance specialists on the handling of data and on a path that used masked information. A separate vendor security review led to further validation and security improvements. The broader pipeline was a team effort, and I worked across the product, design, and implementation decisions with the people responsible for each part.

The lesson was to solve the immediate customer problem without pretending the first design would be the final one. A working MVP created an opportunity to learn while the team addressed the harder scaling and governance questions.

![Product discovery loop from observing a user and framing a problem to an MVP, feedback, and iteration](diagrams/customer-discovery.png)

**What I learned:** a model, API, or interface becomes useful only when the whole journey works for the person submitting information and the person acting on the result. Privacy and human review belong in that journey from the start.

## Make the next decision easier

A roadmap is a sequence of choices under uncertainty. I try to make those choices visible: what we know, what we do not, which dependencies matter, what we can ship safely, and what we will learn before making the next investment.

In a complex cross-team reporting initiative, I coordinated a core group of roughly six people and worked with additional product, design, data, platform, and test specialists. We needed a useful first release while dealing with dependencies and performance constraints. I initially explored a broader asynchronous design involving additional consumers and services. Other leads challenged the operational burden: every new service would also require ownership, monitoring, and response.

We agreed on an intermediate solution that redistributed orchestration, addressed the immediate rate-limiting problem, and avoided introducing the proposed service estate at that stage. Performance testing and discussions with specialists informed the decision. The longer-term alternatives remained options, not delivered components to be claimed as finished work.

I have changed my mind in architecture reviews elsewhere, too. In one resilience discussion I favored application-level fallback and caching. An enterprise architect proposed increasing infrastructure availability instead, avoiding source-code changes and their associated risk. I accepted the trade-off and contributed the infrastructure change.

![Architecture decision process balancing customer value, operational complexity, delivery risk, and evidence](diagrams/architecture-decisions.png)

A good decision is not the most elaborate design I can defend. It is the one the team can explain, test, operate, and revisit as evidence changes.

### Build for the team that will maintain it

That principle applies to technology selection. In a small business, Avnika and I moved between e-commerce platforms as our needs changed. The cheapest option was attractive at first. Later, we chose a more expensive platform because external developers and marketing partners were more familiar with it and could maintain the listings. The subscription price was only one part of the decision; availability of help, documentation, and long-term ownership mattered too.

The same thinking informs modernization at work. A migration is not automatically good because a language or framework is popular. I look at support, hiring, team experience, compatibility, risk, and the effort needed to prove that the replacement behaves as intended.

Across financial-services projects, I have helped move applications from older frameworks and virtual machines toward modern application stacks and containers. Shared authentication and messaging patterns also helped applications work together. The goal was to make the platform easier to evolve and support while protecting existing business workflows.

## Turn commitments into delivery

For YUP and other proposals, I helped break work down from epics into features, user stories, and tasks, with effort estimates linked to a delivery and billing discussion. In consulting proposals I also considered items that are easy to omit from an optimistic estimate: management overhead, buffers, resilience, and other non-functional requirements.

![Redacted backlog showing an epic, feature, user stories, tasks, and original effort estimates](diagrams/backlog-estimation-redacted.png)

*AI-assisted redaction of a supplied project screenshot. Identifying information and task descriptions are obscured; the hierarchy and example estimate values are retained.*

An estimate is a conversation, not a promise that uncertainty has disappeared. I use the breakdown to surface dependencies, identify a viable first release, negotiate scope, and explain what is needed to deliver with confidence.

That same habit shaped my work at Visa through Infosys: help turn an Excel-centered issuer-onboarding process into an application-oriented workflow, and automate tasks across the browser, command line, certificates, and related operations. The goal was to make a repeated process more consistent and easier for people to run.

In engineering teams I have helped facilitate stand-ups, clarify backlog items, follow up on customer-found defects, and coordinate dependencies. My weekly updates brought together delivery, risks, proposed workarounds, and specific requests for help. A useful escalation does more than announce that something is blocked; it shows the impact, the next action, and where a decision or contact can unblock the team.

![Delivery lifecycle connecting user needs, planning, implementation, validation, release, and operational feedback](diagrams/delivery-lifecycle.png)

### Make releases a team sport

I have helped organize testathons where developers explain their changes, prepare a shared integration release, and validate scenarios together across interfaces and services. I also worked with colleagues on automation for integration branches and cleanup, and introduced a practice of recording behavior as Given/When/Then scenarios in Jira Xray and connecting applicable scenarios to automated tests.

The value is not the meeting itself. It is the shared understanding: which change is included, which behavior has been tested, what remains open, who can investigate, and whether the evidence supports a release. A change record should make impact, scope, risk, validation, review, and rollback understandable to the people who depend on it.

## Own the hard days as well as the launch

I have made mistakes, including changes that contributed to production issues. One difficult period involved problems across different environments. I worked with specialists to understand the differences, document what happened, and improve how we reviewed and validated changes. We created a validation grid, shared the lessons in sessions with the relevant experts, and worked to make environment access and representative testing easier for the team.

In another case, an AI-assisted change introduced a typo in an area that was not covered by the same static checks as the rest of the project. We tightened the checks and improved release evidence. The important lesson was not that one person or tool was uniquely at fault. It was that our system needed a better way to catch that class of mistake.

My retrospective habit is straightforward: record the impact and timeline, explain how the issue was detected and resolved, examine contributing causes, identify what went well and what could improve, and give follow-up actions clear owners. I try to involve the people closest to the system and follow through on the resulting work.

![Learning loop from an incident through containment, timeline, contributing causes, owned actions, and verification](diagrams/incident-learning.png)

### Reliability must be demonstrated

I have contributed to dashboards, telemetry, alerting, performance testing, and recovery exercises. Monitoring is useful when it helps people answer questions: What is failing? Who is affected? Which dependency changed? Is the system recovering?

I have used load testing to compare alternatives and bring evidence to architecture discussions. I have also participated in continuity exercises involving recovery and traffic validation, working with colleagues to prepare environments, execute steps, and identify application issues exposed by the exercise. A written recovery plan is a starting point; a rehearsed and observed recovery tells us much more.

In an earlier Android field-service application, I worked on a performance initiative that improved page load time by approximately 30%. That experience reinforced the importance of measuring an experience that a real user can feel. The figure is a project-specific account, not a universal benchmark.

## Make privacy and security part of the design

Working on identity and document workflows taught me that data protection is a product and operational concern as well as a security requirement. A customer submitting proof of identity or income needs a clear, trustworthy process; a team handling that information needs appropriate access, controlled workflows, and a way to respond when something goes wrong.

I have worked on privacy-oriented processing, access decisions, security remediation, and cross-team reviews. In a financial-services project, an independent security review led to work on validation, static-analysis findings, and web-application security concerns. In other work, I helped address vulnerable dependencies and protect endpoints that did not need broad access.

I also explored privacy and compliance workflows in a hackathon. We combined existing tools and open-source components in a new workflow and explored possible intellectual-property protection. Discussions with legal specialists brought us back to an essential question: what is genuinely novel? The patent exploration did not reach completion, and I do not describe the project as a published paper or granted patent.

The lesson was useful even without a patent: document assumptions, seek specialist review, and be honest about what has and has not been established.

## Use AI to multiply judgment, not replace it

I am excited by AI because it can reduce the work that prevents people from solving meaningful problems. But an agent that produces an answer quickly is not automatically an agent that can be trusted.

I created an onboarding knowledge assistant that helped a team find answers across selected documents and recordings. I also worked with an intern, Ram, on a prompt-management prototype. Ram was instrumental in taking the initial idea toward a deployable solution. The work involved a shared prompt workflow and privacy-oriented controls; AI-based detection can help identify sensitive information, but it is not a guarantee that every instance will be caught.

With a colleague, I also worked on a change-review toolkit that examines supporting artifacts and dependencies for potential design and reliability risks. A reviewer can add context or challenge a finding before the final review. That feedback loop matters: a tool can draw attention to a concern, but the people who understand the system must be able to question its assessment.

My broader AI software-factory roadmap explores how specialized agents could support planning, development, testing, review, deployment, and operations. A knowledge repository and review agent were implemented; other capabilities remain ideas or initiatives for future rollout. I do not treat roadmap targets as achieved results.

My practical approach is to give agents a clear task, relevant context, bounded access, and a way to show their work. People define intent, examine evidence, make consequential decisions, and remain accountable. Automated checks, executable scenarios, code review, and operational feedback form the verification loop.

![AI-assisted engineering workflow with bounded context, human review, tests, security checks, and operational feedback](diagrams/ai-governance.png)

I have shared generic starting points for [repository instructions and engineering workflows](https://github.com/kurtzace/diary-2026/tree/main/productivity/agent-instructions). They are a small part of a larger AI development lifecycle that can also include specifications, tests, evaluations, observability, and deliberate human oversight.

## Leadership is measured in other people’s ability to act

I have conducted interviews, reviewed technical work, supported new joiners, shared documentation, and nominated colleagues for recognition. I try to give feedback that is specific enough to be useful: what a person did well, what they could improve, and what they might try next. I have had candidates come back for study material after difficult interviews; I value that they felt able to keep the conversation going.

As a mentor, I try to provide context and remove obstacles without taking over. Ram brought dedication, curiosity, and full-stack contributions to our shared project; his development and recognition meant a great deal to me. A new colleague also thanked me for the documentation and guidance that helped them find their way through an unfamiliar environment.

People called me the “Documentation Maven.” I take that as a responsibility: a runbook, onboarding guide, explainer video, brown bag, or clear pull-request comment should help the next person move forward without needing to ask the same question again. I have tried to hold at least one team brown bag each quarter and share across teams as well.

Building a team also means making room to celebrate the people in it. I have helped organize a Baby’s Day at the office, celebrated colleagues’ achievements and anniversaries, and tried to make birthdays feel personal. These moments help people connect beyond a project plan or a release deadline.

That habit led to a personal experiment: **Wishcraft**, a birthday-message generator. I fine-tuned a small Qwen3 0.6B model using examples of messages I had written over time, including messages from WhatsApp and Facebook. I trained it on my NVIDIA GTX 1650 laptop using QLoRA, PyTorch, Transformers, PEFT, TRL, and BitsAndBytes. The [model is on Hugging Face](https://huggingface.co/kurtzace/birthday-wish-qwen3-0.6B), and the [Wishcraft application is on GitHub](https://github.com/kurtzace/wishcraft-birthday-generator-app). Adapting the fine-tuned model for local browser inference with WebLLM is still in progress.

For me, the experiment connects two interests: using AI creatively and helping people feel remembered. A generated message is a starting point; I want a person to review it and make it appropriate for the recipient. Personal source messages should stay private, with attention to their provenance and permission.

I also encourage people to protect their health, learn continuously, and question repetitive work. Automating a task is valuable when it gives someone time back and makes the process safer—not when it hides ownership or creates another system nobody can maintain.

![People-development cycle linking context, supported ownership, feedback, celebrations, and knowledge sharing](diagrams/people-development.png)

### The Rotary project: deliver and hand over

For a Rotary website project, I worked with two to three interns to collect and organize material about community work, including education and health initiatives. We visited the office, gathered newsletters and existing documents, and divided the work across areas such as health, outreach, and fellowship. The site was implemented and I was paid for the work.

Later, club leadership changed and another company took over. We held a handover meeting and transferred the relevant documents and storage links. I learned that finishing well can mean enabling a different team to maintain what you started.

## A weekend education in business leadership

Between 2023 and 2025, my wife Avnika built a home-decor brand, Pretty Little Things. She owned manufacturing; I supported the business across technology and operations. Looking back while studying IT leadership, I realized how much of our weekend work involved the same questions a technology leader faces every day.

We worked on seller registrations and listings, e-commerce integrations, payments, marketing material, labels, exhibitions, vendor coordination, shipping paperwork, and customer fulfillment. I collaborated with another developer on a Shopify integration and produced brochures, online material, and stall assets. You can see examples in the [Pretty Little Things marketing portfolio](https://www.behance.net/gallery/163028741/Pretty-Little-Things-Marketing-Material).

When a marketplace pickup did not happen during a busy period, I sometimes drove to the Anekal warehouse myself and spent much of the weekend getting the parcels delivered. That was an operational contingency plan in its most literal form.

Sales through online marketplaces were modest, while exhibitions and stalls were important channels, particularly around Diwali. We recorded gross-sales figures in the ₹30,000–₹50,000 range and, separately, revenue above ₹1 lakh. These are **revenue figures, not profit**; the periods are not directly specified here. Costs, logistics, and the time behind each sale mattered as much as the number on the invoice.

![Small-business workflow from product creation and supplier coordination through channels, fulfillment, feedback, and financial decisions](diagrams/small-business.png)

The business taught me that strategy has to survive contact with a missed pickup, an unavailable contractor, a vendor delay, a customer question, and the next invoice. It also reminded me that the technical platform is there to support the people building the business.

## Entrepreneurship, learning, and sharing

TextToVoice began with another family problem. For my brother’s wedding, several functions and travel arrangements meant guests needed timely reminders. Some relatives did not see text messages. I built a voice-calling solution to help communicate where people needed to be. Microsoft BizSpark awarded credits for the project; I used roughly 20% of the awarded $150,000 in credits over a couple of years. Those credits were a resource for development and operation, not cash revenue.

Pragmatic Plumbware, a separate project focused on water management, won a Business Idea Challenge award organized by IAME. The team received ₹15,000. When an intellectual-property concern arose during the journey, I sought guidance from teachers and chose to share the project’s material openly. I learned to seek advice, understand options, and decide how I wanted others to benefit from the work.

I have attended more than 20 conferences and made a habit of spending at least two hours a week learning through courses, alongside hackathons, podcasts, and conversations with practitioners. I try to make that learning useful to others through brown bags, documentation, reusable prompts, and shared ideas. My [project portfolio](https://www.behance.net/karanbhandari) includes work beyond my day job; my Technology Icing podcast is another way I explore and share ideas.

### Personal projects: exploring beyond my day job

Personal projects have given me room to follow a question from an idea to a working experiment, often in a technology I was learning for the first time. Alongside Kurtzacebay, Pragmatic Plumbware, TextToVoice, and Wishcraft, my portfolio includes:

- **Languages and compilers:** [SIL — Simple Interpreted Language](https://www.behance.net/gallery/4389483/SIL-Simple-Interpreted-Language) and contributions to [LALP, a language for aggressive loop pipelining](https://www.behance.net/gallery/4248903/Extending-LALP%28Language-for-Aggressive-Loop-Pipelining%29).
- **Music discovery:** [Song Unearth for the web](https://www.behance.net/gallery/4734085/Song-Unearth-Web-App-%28Based-on-EchoNest7Digital-API%29) and a [Windows 8 application](https://www.behance.net/gallery/5658007/Native-windows-8-modernmetro-UI-Song-Unearth).
- **Mobile utilities:** an [iPhone grammar and plagiarism evaluator](https://www.behance.net/gallery/5717633/Native-iphone-application-Grammar-Plagiarism-Evaluator) and an [Android application for extracting images from web pages](https://www.behance.net/gallery/4765839/Extract-Image-From-Web-Page-Android-Application).

These projects range from product ideas to language and platform experiments. They reflect the curiosity and willingness to learn that I also bring to teams and customer problems.

## Work across borders with curiosity

Working across countries has taught me to ask questions before assuming that everyone has the same context. Teams can differ in how directly they give feedback, how they reach decisions, and how they protect personal time. The useful response is curiosity and clarity, not a rule about every person in a country.

On one client engagement, a gift led to a misunderstanding about corporate policy. I explained the cultural context I had intended, and my manager helped clarify the applicable training and limits. The experience made me more attentive to client policies and to checking expectations before acting on a familiar custom.

Travel has also broadened how I think about family, opportunity, work, and wellbeing. Different perspectives are an engineering advantage when we make room to listen to them.

## The work I want to do next

I want to help teams build platforms that are secure, resilient, observable, and easier to operate. I want to connect customer discovery and product priorities with architecture, delivery, and the people who maintain the result. I am especially interested in AI-assisted workflows that reduce repetitive work while keeping decisions understandable and accountable.

My leadership philosophy is simple: **use engineering to solve human problems.** Remove pain. Make people feel safe to ask, learn, disagree, and recover from mistakes. Build systems that give people more room to do meaningful work. Find commercial value in making life easier for each other.

The next role may combine product leadership, engineering management, and principal-level technical direction. Whatever the title, I want to bring the same habits: listen closely, make the trade-offs visible, help others succeed, deliver something useful, and keep learning when reality challenges the plan.

---

### Further reading

- [Cisco Secure Access: Monitor with reports](https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/monitor-with-reports-intro/monitor_secure_access_with_reports.html) — public product context.
- [Practical agent instructions for any codebase](https://github.com/kurtzace/diary-2026/tree/main/productivity/agent-instructions) — reusable public guidance.
- [Karan’s project portfolio](https://www.behance.net/karanbhandari) and [Pretty Little Things marketing work](https://www.behance.net/gallery/163028741/Pretty-Little-Things-Marketing-Material).

*Examples involving employers have been generalized where necessary. Personal project outcomes and recollections are my own; proposed designs and future plans are identified as such.*
