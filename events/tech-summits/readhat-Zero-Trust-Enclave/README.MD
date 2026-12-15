# The Zero-Trust Enclave: Securing Clusters, Workloads, and Citizen Data

The [24-page scan](https://1drv.ms/b/c/7f4164337edbe478/IQB7w2Cxh8GPRrVe8ipGF3n9AedyqqEXqzFtt4TdzQdkuPI?e=epcUPt) captures material from four sessions at the Confidential Computing Bangalore Community meetup on Saturday, December 5, 2026, in Bengaluru. The event notes in `about.md` identify the meetup as “The Zero-Trust Enclave: Securing Clusters, Workloads, and Citizen Data.” Rather than promising that a trusted cloud is possible, the slides focus on a narrower and more useful question: how can a workload keep data and secrets protected from the infrastructure running it—and how do you decide when that workload is safe to trust?

The agenda moves from attested Kubernetes workers to privacy-preserving data processing, secret delivery inside confidential containers, and finally the paravisor layer inside confidential VMs. The common mechanism is hardware-backed isolation; the common operational challenge is deciding when to release keys.

## In short

- Confidential VMs can move the confidentiality boundary away from the host, but do not make the host or the application disappear from the security model.
- Attestation, policy, and key release are the control plane around the protected workload.
- The slides are unusually candid about remaining risks: application leaks, broker outages, secret rotation, side channels, metadata, and compromised builds.

## Trusted Execution Clusters: An Overview — Nitesh Narayan Lal and Chirag Rao (Red Hat)

The first set of slides describes confidential Fedora CoreOS workers joining a Kubernetes workload cluster. A management cluster provisions the VMs; a registration service and Trustee handle attestation and secret delivery. A new worker starts with its disk locked, presents evidence, receives the required key material if it passes policy, and then joins the cluster.

The deck sketches several deployment shapes, from a confidential VM in a public cloud to a confidential Kubernetes node. It calls out full-cluster coverage—including control-plane nodes—as an open problem, and says the current attestation model relies heavily on Azure vTPM. It also lists broader hardware support, better debugging, non-disruptive upgrades, and support for other clouds as work still to do.

![Diagram of a confidential Fedora CoreOS worker joining an Azure workload cluster through registration and attestation services](./images/trusted-cluster-architecture.png)

*The slide shows the management and workload clusters, the locked first boot, attestation, and the transition to a ready worker.*

The most useful distinction here is between “a VM has confidential-computing hardware” and “the whole cluster has a trustworthy lifecycle.” The latter also depends on what gets measured, which policy is evaluated, how keys are delivered, and how upgrades preserve the trust chain.

The handwritten notes add an operator-level view: a Kubernetes custom resource and controller configure the cluster, while Trustee acts as the key-broker service. They call out a LUKS-encrypted root disk, a vTPM, and PCR measurements as part of the node’s trust story. The notes also contain an unclear PVC/TPM remark, so I have not treated that fragment as a firm conclusion.

## Privacy-Preserving Data Processing and Exchange: Future of Data DPI — Rohith Vaidyanathan (IISc)

Another presentation frames a bank sharing sensitive customer data with a vendor. Its example uses the roles in India’s Digital Personal Data Protection Act: the customer is the Data Principal, the bank the Data Fiduciary, and the vendor the Data Processor. The stated gap is that consent may be collected upstream, while controls over the data’s later use at the vendor are harder to enforce.

Section 8 of the Act assigns the Data Fiduciary responsibility for processing done on its behalf and requires a valid contract to engage a Data Processor. However, the Act’s commencement is phased: as of December 15, 2026, Section 8 is not yet in force; the government has scheduled it to take effect on May 13, 2027. The slide’s wording “DPDP-licensed consent manager” is also worth treating carefully: the 2025 Rules use “registered Consent Manager,” and the registration framework took effect in November 2026.

The proposed flow keeps datasets encrypted in a catalogue, obtains consent and a digital contract, and only releases the dataset key after the processing environment has produced acceptable attestation evidence. The processor then runs the analytics inside a trusted execution environment and returns a result. In this model, consent and technical enforcement are joined by policy and key release, rather than relying on a contract alone. This is a technical control proposal, not proof that consent is legally valid or that the workflow by itself establishes DPDP compliance.

![Flow diagram showing consent, encrypted datasets, a key-management service, attestation, and analytics inside a trusted execution environment](./images/consented-secure-computing-flow.png)

*The deck’s secure-computing flow makes the key-release decision the hinge between consent and processing.*

The slides also show a proposed distributed-training environment for NPCI: banks retain control of their encrypted data and keys, while an ingestion layer and Apache Ray coordinate confidential workers. This is presented as a proposal, not as evidence of a deployed production system.

![Proposed distributed-training architecture with bank-controlled encrypted data and confidential Ray workers](./images/distributed-training-proposal.png)

*The diagram labels the NPCI environment as proposed and shows separate data sources feeding confidential workers.*

The handwritten notes connect the bank-data scenario to NPCI fraud detection. That is a possible application noted by the attendee; the slides label the distributed-training design as proposed and do not establish that this specific deployment exists.

## Protecting Secrets in Confidential Containers with Secure Execution — Ajay Victor and Rohit Singh (IBM Confidential Computing Containers for Red Hat OpenShift)

A separate talk, titled “Protecting Secrets in Confidential Containers with IBM Secure Execution,” turns to a different trust problem: getting a secret into a container without exposing it to the host. The slides describe a confidential guest with a protected execution layer, an attestation agent, and Trustee services for policy checks and key release. The host can relay traffic, but should not be able to forge the evidence or read the released value.

![Sequence diagram showing an attested confidential guest requesting and receiving a sealed secret](./images/confidential-secret-release.png)

*The secret is released after evidence is checked; the slide notes that packets still cross the host.*

The notes also question whether RBAC is enough for container secrets. Kubernetes documents that Secret values are base64-encoded—not encrypted by that encoding—and are stored unencrypted by default unless encryption at rest is configured. Confidential execution can help protect data in use, but it does not replace cluster storage encryption or access controls.

## Demystifying the Paravisor: Building the Security Bridge for Confidential VMs — Mayank Kumar (Microsoft)

The final technical session turns to the paravisor: a protected virtualization layer inside the confidential VM, between the host hypervisor and the ordinary guest OS. The slides describe OpenHCL as moving selected security-sensitive services into this layer, including virtual TPM support and protected VM state. The aim is to preserve familiar guest interfaces while placing a hardware-enforced boundary around more privileged services.

The handwritten notes single out VM privilege levels—the slide labels VMPL0 as the most privileged—and OpenHCL’s role in handling guest-facing VMBus. These are architecture details from this session, not universal features of every confidential VM.

![OpenHCL architecture separating the guest OS from a protected virtualization layer](./images/openhcl-architecture.png)

*The architecture slide places OpenHCL and security services above the hardware hypervisor and below the guest OS.*

## The limits matter

The strongest part of this material is its explicit limits. Confidential computing can protect memory and CPU state from the host, but it does not automatically prevent:

- An application from logging or sending a secret elsewhere.
- A workload from becoming unavailable when the key broker or attestation service cannot be reached.
- A running guest from retaining an old secret until it exits; rotation may require resealing and restarting workloads.
- Side-channel leakage or revealing metadata such as which services communicate and when.
- A compromised build from being attested as the image you built, rather than the safe image you intended.

That is the right framing for the technology: hardware isolation changes the trust boundary; it does not remove the need for good application security, supply-chain controls, policy design, and operational recovery.

One attendee follow-up question is how Trustee’s attestation and key-release policies should connect to existing IAM and workload authorization. The notes raise this as an integration question, not as a verified capability.

## The ecosystem around it

The closing ecosystem slide places confidential computing alongside Kubernetes, Kata Containers, QEMU, KVM, Trustee-related projects, confidential containers, and other open-source components. The picture reinforces that this is a stack assembled across hardware, virtualization, orchestration, attestation, and key management—not a single feature switch.

![Confidential-computing ecosystem slide with Kubernetes, Kata Containers, QEMU, KVM, and related projects](./images/open-source-ecosystem.png)

*The ecosystem spans infrastructure, container runtimes, orchestration, and policy tooling.*

## Takeaway

The practical promise is controlled disclosure: keep data encrypted at rest and in transit, verify the environment that will process it, then release only the keys needed for the approved job. The hard work is making that decision meaningful across the entire lifecycle—from image build and boot through upgrades, secret rotation, and failure recovery.

This recap is based on the supplied slide photographs and handwritten attendee notes. Product and deployment details are described as the presentation’s claims unless linked to an independent reference below; ambiguous handwriting and unverified deployment ideas are identified as such.

## References

- [The Zero-Trust Enclave meetup page](https://www.meetup.com/confidential-computing-bangalore-community/events/317101247/) — event title and public listing. Session and speaker details are transcribed from the accompanying `about.md`.
- [Digital Personal Data Protection Act, 2023 — Ministry of Electronics and Information Technology](https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf) — definitions and Section 8.
- [Digital Personal Data Protection Rules, 2025 — MeitY](https://www.meity.gov.in/documents/act-and-policies/digital-personal-dataprotection-rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025) and [government commencement update](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2336151&lang=1&reg=3) — Consent Manager terminology, phased commencement, and implementation dates.
- [Confidential Containers Trustee Attestation Service](https://github.com/confidential-containers/trustee/blob/main/attestation-service/README.md) — evidence verification and policy evaluation.
- [Azure confidential VM guest attestation design](https://learn.microsoft.com/en-us/azure/confidential-computing/guest-attestation-confidential-virtual-machines-design) — vTPM evidence, PCR measurements, and attestation.
- [OpenHCL boot architecture](https://github.com/microsoft/openvmm/blob/main/Guide/src/reference/architecture/openhcl/boot.md) and [OpenHCL processes](https://github.com/microsoft/openvmm/blob/main/Guide/src/reference/architecture/openhcl/processes.md) — VTL2, paravisor, and VM-worker architecture.
- [OpenHCL VMBus relay and device interception](https://github.com/microsoft/openvmm/blob/main/Guide/src/reference/architecture/openhcl/vmbus.md) — OpenHCL’s guest-facing VMBus control plane.
- [Kubernetes Secrets good practices](https://kubernetes.io/docs/concepts/security/secrets-good-practices/) — base64 is encoding, not encryption; guidance on protecting Secret data.
