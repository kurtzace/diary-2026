## Career roadmap ideas

### Cybersecurity career landscape

Cybersecurity work draws on several areas: governance, risk, and compliance (GRC); threat management; cloud security; security operations; incident response; security assessment and auditing; and penetration testing. Career paths combine managerial and technical skills in different proportions.

#### Career paths

**Managerial and governance roles**

- Chief information security officer (CISO)
- Security manager
- Data privacy officer
- Risk management professional

**Technical and operational roles**

- Cybersecurity analyst
- Penetration tester (ethical hacker)
- Security architect
- Cloud security specialist
- Incident responder
- Network specialist
- Identity and access management specialist
- Security consultant
- Cybersecurity researcher or investigator
- Forensics and incident management specialists

### In-demand role notes

| Role | Responsibilities | Skills and certifications in the notes |
| --- | --- | --- |
| Cybersecurity analyst | Monitor and analyze network traffic, investigate incidents, and implement security measures | SIEM and network analysis tools, IDS/IPS; Security+, SSCP, GIAC GSEC |
| Security architect | Design and build secure information systems across IT and non-traditional IT environments | Security design, tools, and risk management; SABSA, ISO 27001 Lead Auditor |
| Incident responder | Respond to and manage breaches and incidents, minimize damage, and support recovery | Incident response, forensic analysis, and malware analysis; GIAC Certified Forensic Analyst, Enterprise Incident Responder |
| CISO | Oversee and guide the organization’s information security strategy | Leadership, strategic planning, and cybersecurity practices and policies; CISSP, CISM |
| Security consultant | Advise organizations on cybersecurity practices and risk reduction | Risk assessment, compliance, and security policy development; Security+, CISSP, CISM, CRISC, ISO 27001 Lead Implementer |

The source notes also identify penetration tester, cloud security specialist, and security consultant among the seven in-demand roles. The role overview emphasizes that cybersecurity careers span both managerial and technical work.

## Foundations: Governance and accountability

### Security policy hierarchy

- **Policies** set broad, organization-wide direction, define responsibilities, and are intended to remain stable over time.
- **Standards** define mandatory rules that put policy intent into practice.
- **Procedures and guidelines** provide practical steps and guidance for consistent security processes and employee training.

An effective information security policy needs management support, risk awareness, legal and regulatory alignment, employee training and engagement, and enforcement.

### Accountability through logs

Logs provide evidence of activity across systems. Useful sources include:

- **System logs:** resources used and applications executed.
- **Application logs:** exceptions, crashes, and anomalies.
- **Network logs:** router, switch, and firewall events.
- **Database logs:** queries, file access, and recorded modifications.

Collect and protect logs so investigations can establish what happened and when.

## Identity and access protocols

| Protocol | Primary purpose |
| --- | --- |
| SAML | Federated authentication and single sign-on between an identity provider and a service provider. |
| OAuth 2.0 | Delegated authorization, allowing an application or service to access resources on behalf of a user. |
| OpenID Connect (OIDC) | An identity and authentication layer built on OAuth 2.0, commonly used for sign-in and single sign-on. |

In short, OAuth addresses authorization; OIDC adds authentication and identity information.

## Cryptography and integrity

Key length affects the size of the keyspace: each additional key bit doubles the possible keys. Security also depends on the algorithm, implementation, and how keys are managed, so key size alone does not establish strength.

The notes distinguish common asymmetric cryptography uses:

- **Diffie–Hellman:** establish shared key material between parties.
- **RSA and elliptic-curve cryptography (ECC):** public-key techniques used in cryptographic protocols, including key establishment and digital signatures.

For file integrity and signature verification, a typical flow is to hash the file, sign the hash with a private key, then have the recipient hash the received file and verify the signature with the corresponding public key. Comparing the calculated and signed hashes helps detect modification and verify the signer.

## Privacy and regulatory frameworks

- **GDPR:** study themes include data subject rights, collecting and using data for a stated purpose, limiting retention, protecting data integrity and privacy by design, and responding to breaches. Apply requirements based on the current law and the specific situation.
- **HIPAA:** study themes include protecting electronic protected health information (ePHI) through technical, administrative, and physical safeguards; limiting unauthorized access; training staff; and handling breach notifications. Consult current authoritative guidance for operational requirements.

## Network security fundamentals

### Network models and IP addressing

The OSI model is a seven-layer reference model. TCP/IP is the practical protocol suite commonly described with four or five layers. Layering separates responsibilities so protocols and technologies can change within a layer without redesigning the whole stack.

IPv4 addresses are 32 bits. The network prefix identifies the network, and the remaining host bits identify addresses within it; CIDR prefix length specifies the split. Private IPv4 ranges are:

- `10.0.0.0/8` (`10.0.0.0`–`10.255.255.255`)
- `172.16.0.0/12` (`172.16.0.0`–`172.31.255.255`)
- `192.168.0.0/16` (`192.168.0.0`–`192.168.255.255`)

These addresses are not publicly routable. Other special ranges include loopback (`127.0.0.0/8`) and IPv4 multicast (`224.0.0.0/4`).

### IPv4 header fields
An IPv4 header carries information routers and hosts use to deliver packets, including:

- **Version** and **header length**.
- **Total length** and **identification**, **flags**, and **fragment offset** for packet sizing and fragmentation.
- **Time to live (TTL)**, decremented at each hop to prevent packets looping indefinitely.
- **Protocol**, identifying the next-layer payload such as TCP or UDP.
- **Header checksum** and **source** and **destination** IP addresses.
- Optional fields and padding.

### Email investigation

Email headers can help investigate message origins and routing. Preserve and examine the original headers during analysis; tools such as email header analyzers can help interpret them.

## IPsec protocols

- **AH (Authentication Header):** provides authentication and integrity for IP packets.
- **ESP (Encapsulating Security Payload):** provides confidentiality through encryption and can also provide authentication and integrity.



### IPSEC vs HTTPS
public key to create session - then pvt keys are shared in session - periodicaly rotated

IP SEC Tunnel- network layer - encrypt - independently - VPN

Op modes: 
- Transport modeL: data payload only - device to device
- Tunnel mode: Entire IP packet - gateway to gateway. Add extra  header - New header with IP of gateway - new envelope



Secure Shell: SSH: 22 (telnet is 23 - can be eavesdropped)


## Kali Linux
### Nmap port scanning


TCP or UDP or Stleath Scans. 
SQL port 1433. mysql 3306

`nmap 192.168.1.1-50 scans .1 through .50 on 192.168.1.x.` or `nmap 192.168.1.0/24` or -p 80. 

-O for OS fingerprint

ping scan

-sP 10.0.2.0/24 for discover IP in subnet (scan 256 IPs - how many hosts up)



### NAT
net addr transalation

single pub IP

hide IP of internal sys

maps to random port

PAT (port addr transalation)

NAT bends a few rules - modifies IP and port


### Firewall
s/w or h/w

rules:ACLs - known malic blocked, Block access to DB or PCs, block 80, 23, blocked based on src port. 

Block protocal like ping or icmp protocol

host or n/w based

Palo,Junpier,cisco


Stateful (usefukl for ack) or stateless


- Deep packet - next gen firewall - Inspect app like skype and youtube 

detect pattern, malware, spam, applications

Specififc parts like upload / download on skype

IPS


### WireLess LAN
SSID: name same - 


BSS : group of stations connected to SSID

Rouge AP: laptop/ trick users to connect/steal info


MAC spoofing : eavesdropped and replciate MAC address


Wireless MIM - replays traffic - copy or modify traffic

> SSID hiding

Wireless access points periodically send beacon frames that advertise network information, including the SSID. Disabling SSID broadcast hides the name from ordinary network listings, but it is only basic obscurity: a wireless sniffer can still observe network traffic and identify the access point's MAC address. Do not treat a hidden SSID as a security control.

> MAC whitelisting (but how to prevent masquerade)

WEP (wired enqui privacy) - broken in few sec - short key 40-104 bits. static

WPA-TKIP (key len, Temp key integrity protocal ) - every signle packet - keys. 128 bit key. RC4

WPA2: wifi protect access: AES. Dynamic session key

## Hacker Attacks
### Password
8 size pass - 208 bill combinations 36^8


one way hash. 

Acc lockout/ slow processing: brute force

Rainbow table: possible passwords


Dictionary attack: common words: 

Force captcha after few attempts.

crypt db

SALT add to password - before hashing


### DOS
Attack IP

DDOS

BOT and BOTNET: scalable

MALWARE: scalable

1.6 mil 

Reputational damage

LB

Anomaly learning ML
> Seq of web pages. 
> Tine spent on page. 
> req rate. 
> corr diff geo regions
> Packet type (TCP Sync excessive )
> threat intel - IP blacklist - botnet/reflectors
> Challenges: IP Spoofing, false paositives

CDN: cloudflare. 


### DNS
DNS poisoning

to Local DNS 

Ignore from DNS 


DNSSEC (secure DNS) - public key to decrypt


DNS reflection: 
![alt text](image.png)


SMURF attack is using same technique for victim's ICMP flooding


TearDrop - attack - MTU - max transmission unit.  fragmentation incorrect - wrong packet crash. 


MIM: copy/modify. IP spoofing. DNS spoofing. SSL hijacking (80 to 443 but compromise). Email hijacking 


WPA2, VPN, force HTTPS, auth - public key. 

Phishiing - socal engineering

Report phishing in o365

Whaling: specific person


### Malware infections

Malware is software made to harm a device, spy on its user, or gain access without permission. The image lists these types:

- **Viruses:** Malicious code that attaches itself to a file or program. When that file is opened or run, the virus can spread to other files or devices.
- **Trojans:** Harmful programs disguised as legitimate or useful software. Once installed, they may steal information, damage files, or give an attacker access.
- **Rootkits:** Tools that hide malicious activity and help an attacker keep privileged access to a device. They can be difficult to detect because they conceal themselves or other malware.
- **Spyware:** Software that secretly monitors activity or collects information, such as browsing habits, messages, or account details, and sends it to someone else.
- **Ransomware:** Malware that locks a device or encrypts files and demands payment to restore access. Paying does not guarantee that files will be returned.




## Checking whether URLs are malicious

Use URL reputation services to check suspicious links before opening them:

| Service | URL | Example result in the source notes |
| --- | --- | --- |
| Zulu ZScaler | [zulu.zscaler.com](https://zulu.zscaler.com) | Malicious |
| VirusTotal | [virustotal.com](https://www.virustotal.com) | Malicious |

talosintelligence too from Cisco - reputation of sending domain



Reputation results can change; treat these as examples from the source material, not current verdicts for the services or any specific URL.

## Web application security

### SQL injection

SQL injection happens when untrusted input is combined with a SQL statement as executable query text. Blind SQL injection is a form where an attacker infers information from how the application responds, even when query results are not directly displayed.

Use prepared, parameterized statements so the query structure is kept separate from user supplied values:

```php
$stmt = $conn->prepare("SELECT * FROM Students WHERE name = ?");
$stmt->bind_param("s", $name);
$stmt->execute();
```

Do not build SQL by concatenating request values into query strings. Test only in systems where you have authorization.

### Cross-site scripting (XSS)

XSS occurs when a web application serves attacker controlled content as executable script in another user's browser. Common categories include **stored XSS**, where content is saved and later served to users, and **reflected XSS**, where input from a request is immediately included in a response.

Defenses include validating input for the expected data type and format, context-aware output encoding, safe templating and DOM APIs, and security code review. Sanitization can be appropriate for content that intentionally allows markup, but should use a well maintained library such as OWASP Java Encoder for output encoding and a purpose-built HTML sanitizer when needed.

## Vulnerability management

Use a repeatable lifecycle:

1. **Asset discovery:** inventory applications, servers, databases, devices, operating systems, and network infrastructure. Prioritize assets by business importance and exposure.
2. **Vulnerability scanning:** scan authorized assets to identify exposed services, missing patches, and known vulnerabilities.
3. **Assessment and prioritization:** verify findings, assess exploitability, severity, and business impact, and use CVSS as one input to severity decisions.
4. **Mitigation:** patch and update systems, disable unused services, or apply a workaround when a patch is not yet available.
5. **Follow up:** rescan and confirm that fixes worked and risk is reduced.

The source notes list OpenVAS, Nexpose Community Edition, Qualys, and CrowdStrike Falcon as tool examples. Tool capabilities and names may change; choose based on the assets and requirements being assessed. CVE records and the National Vulnerability Database (NVD) are references for researching disclosed vulnerabilities.

## Malware overview

Malware is software or code intended to cause harm or provide unauthorized access. Examples include:

- **Virus:** attaches to files or programs and spreads when they run.
- **Worm:** spreads between systems, often over a network.
- **Trojan:** disguises itself as legitimate software.
- **Rootkit:** hides malicious activity and may maintain privileged access.
- **Logic bomb:** activates when a specified condition is met.
- **Keylogger and spyware:** collect keystrokes or other user information.
- **Ransomware:** encrypts or otherwise denies access to data and demands payment.
- **Remote access trojan (RAT):** enables an attacker to control a compromised device remotely.
- **Bot malware:** enrolls a compromised device in a remotely controlled group of systems.

Weakness in OS / App/ in H/W via firmware. 

Phishing / drive by downloads

Dropper: small footprint : backdoor.

### Virus

A virus inserts or attaches itself to applications or files. Unlike a standalone worm, it typically needs the infected file or application to run in order to spread.

- **Replication:** reproduces itself and may spread to other files or systems.
- **Destructive effects:** can corrupt data, files, or applications.
- **Possible malicious uses:** steal data, deliver or support other attacks such as ransomware or denial of service (DoS), or simply disrupt the user.



boot sector virus MBR (master boot record) /Macro virus/ stealth mode (anti virus)/ poly morhic (evade anti virus detect)/ encrypted virus.

virus needs triggers 


### Worm

A worm is similar to a virus, but it does not need to attach itself to a particular application or file. It can run and replicate independently, often propagating across networks and potentially disrupting or overwhelming them.

**MyDoom (2004)** is noted as a rapidly spreading email worm. It spread through infected computers, enabled backdoor access, and was used in distributed denial-of-service (DDoS) attacks, including attacks targeting Microsoft and Google. Estimates of its financial impact vary.

### Trojan

A Trojan disguises itself as legitimate software to persuade someone to run it. Once installed, it may:

- Capture keystrokes, screenshots, or screen recordings.
- Copy, modify, or delete data.
- Disrupt computer or network performance.
- Give an attacker remote control or enable other malicious activity, including using a compromised system in DDoS attacks.
- Attempt to evade or disable anti-malware defenses.

Some remote access Trojans (RATs), such as the DarkComet example in the source notes, have offered extensive remote administration capabilities. Treat such software as malware when installed or used without the device owner's informed authorization.

### Spyware and adware

Spyware secretly monitors activity or collects information. Examples include:

- **Browser session hijacking:** changes browser settings or redirects users to advertisements.
- **Banking spyware:** targets banking activity and may steal account or payment information.
- **Keyloggers:** record keystrokes and may exfiltrate captured information.
- **Tracking cookies and web bugs:** can be used to remember preferences or track browsing activity; these differ from malware but may raise privacy concerns.

Reduce risk by avoiding unknown software and download sources, reviewing and removing unneeded browser extensions, and using reputable security software to scan for spyware and adware.

### Ransomware

Ransomware is often financially motivated. It can spread across a network, encrypt files, and demand payment for a decryption key. An incident can cause financial and reputational loss, and paying does not guarantee recovery.

Prevention and response:

- Maintain tested, isolated backups and keep systems and software patched.
- Train users to recognize suspicious links and attachments, and restrict access using least privilege.
- Monitor for indicators of compromise (IoCs), and add validated indicators to relevant security tools.
- Use trusted incident response guidance. The source notes mention [No More Ransom](https://www.nomoreransom.org/) and [Kaspersky No Ransom](https://noransom.kaspersky.com/) as recovery resources; check their current availability and guidance during an incident.

### Logic bombs

A logic bomb is malicious code that disrupts a program when a specified condition occurs. Triggers may be time based (such as a particular date) or logical (such as a threshold being reached). They can be especially concerning when planted by an insider who knows the environment and its weaknesses.

Reduce insider risk with least privilege, separation of duties, change review, audit logging, and timely access removal when roles change or employment ends.

### Rootkits

A rootkit is hidden software that helps maintain privileged, clandestine access to a system. It may conceal other malware, such as keyloggers, Trojans, or viruses, and make detection difficult.

- Look for unusual behavior and system anomalies; forensic investigation may include memory analysis.
- Keep operating systems and applications patched and up to date.
- If a rootkit is confirmed, removal may require rebuilding the system from trusted media and restoring known-good data, followed by credential rotation and investigation of how access was obtained.

Rootkit categories include:

- **Kernel rootkits:** operate at a highly privileged level (often described as Ring 0) and can modify operating system or kernel components.
- **User-mode rootkits:** run with user-space privileges (Rings 1–3 in the diagram); their impact is generally limited by those permissions.
- **Hardware or firmware rootkits:** hide in device firmware, such as device drivers, network cards, or storage devices. Remediation can require replacing or reflashing affected components using trusted firmware.
- **Bootkits:** compromise the boot record or boot chain and may load other malware early in startup.

### Antimalware and antivirus

Antimalware tools detect, protect against, and remove malicious software. They commonly support:

- **On-demand scans:** run when a user or administrator starts a scan.
- **Real-time protection:** monitors files and activity as they are accessed or executed.

Detection approaches include **signature-based** matching against known threats and **anomaly-based** detection that flags behavior differing from an established baseline. Keep protection and signatures current, and use scans as one part of a broader security program.

Commercial examples in the source notes include Bitdefender, Malwarebytes, McAfee, and Kaspersky. Compare current product capabilities and organizational requirements when selecting a tool.

### Malware remediation and recovery

1. **Isolate:** disconnect infected systems from the network to limit spread.
2. **Treat:** repair infected files or quarantine them if repair is not possible.
3. **Find the root cause:** investigate how the malware entered the environment and address the weakness.
4. **Recover:** patch and update affected systems, then restore clean data from reliable backups.
5. **Follow up:** rescan the affected systems and nearby systems for remaining indicators or spread.

Maintain reliable backups and test restoration regularly so recovery is possible without trusting potentially compromised copies.


## Cyber Kill Chain

The Cyber Kill Chain describes common stages in an intrusion, from preparation through the attacker's objective. The diagram groups exploitation and installation together:

1. **Reconnaissance:** gather information about the organization and its exposed systems. (active and passoive)
2. **Weaponization:** prepare a malicious payload or tool for the intended target.
3. **Delivery:** attempt to deliver it, for example through phishing or removable media.
4. **Exploitation and installation:** exploit a weakness and install malware or a backdoor.
5. **Command and control:** communicate with a compromised system to maintain remote access.
6. **Action on objectives:** pursue the goal, such as data exfiltration or service disruption.

Defenders can use these stages to organize detection, prevention, and incident response controls across the attack lifecycle.

### Reconnaissance

Reconnaissance gathers information about a target system and network.

- **Passive reconnaissance:** collect information without directly interacting with the target, such as public domain records, company information, public events, and social media. It generally creates little or no direct footprint on the target.
- **Active reconnaissance:** interact directly with target infrastructure to identify reachable services and potential weaknesses. Such activity can appear in server, network, or firewall logs and must only be performed with explicit authorization and an agreed scope.

### Exploitation and installation: Metasploit

[Metasploit Framework](https://docs.metasploit.com/docs/using-metasploit/basics/using-metasploit.html) is a penetration testing platform used to assess and validate security weaknesses. It is often associated with exploitation, but it also includes modules for discovery and other assessment tasks.

Key module types include:

- **Auxiliary:** scanners and other assessment or data-gathering functions that do not execute a payload.
- **Exploit:** modules that attempt to take advantage of a vulnerability on a target.
- **Payload:** code or actions associated with a successful exploit, such as establishing a test session.
- **Post:** modules intended for use after a session exists, to support authorized assessment and evidence collection.

The framework separates an exploit from its payload; payloads can be single or staged. See Rapid7's [payload overview](https://docs.metasploit.com/docs/using-metasploit/basics/how-payloads-work.html).

For safe use, work only in an isolated lab or against systems covered by explicit written authorization. Define scope and maintenance windows, verify the target and module behavior, prefer non-destructive checks, record the minimum evidence needed, and stop if the test behaves unexpectedly. After testing, remove test artifacts and sessions, report findings, remediate the underlying weakness, and validate the fix. Metasploit modules can disrupt systems, so authorization and impact review are essential; Rapid7 also recommends using a dedicated vulnerable test environment for exploit modules ([module usage guidance](https://docs.metasploit.com/docs/using-metasploit/basics/using-metasploit.html)).

The broader exploitation and installation stage may involve malware loaders or droppers, attempts to gain higher privileges, movement to other systems, and backdoor access. These are attacker behaviors to detect and prevent, not automatic or required steps in a legitimate Metasploit assessment.



### DarkTrack (cmd/control)
cybesec specialist , active tcp connections
![alt text](image-1.png)

remote, ports, files, process, survellience - mic/keys


## Multistage defence
Victim: Target:

Eg: Fazio Mechanical (weak website) had remote access to Target


Zeus: weapon: banking torjan. 

Blackops: scaping data from mem

cmd and control was encrypted.

lateral movement


----

### lifecycle


Prep (incident resp plan/roles/respon/tools/mock drills/jump bag - checklist) .Id (Sys resp time high/sys activity high/files/exe/outbound/high db reads) .Containment (disable acc/block IP.domain/Preserve volatite data/isolate).Eradicate.Recovery.lessons learnt


b. IDentification
Incident response: Identification

1. **Review** available sources to determine whether a security event is an incident.
2. **Classify** the incident, such as malware infection, ransomware, or data breach.
3. **Collect indicators of compromise (IoCs),** such as IP addresses, file names, and file hashes.
4. **Escalate** by reporting the incident to the incident response team.
5. **Evaluate scope** by identifying affected systems, accounts, and applications.
6. **Document** the incident in the incident log.

### C. Containment

Containment limits the incident's impact while preserving evidence and keeping essential operations safe.

**Short-term containment**

- Isolate affected systems to prevent further spread.
- Disable compromised accounts or credentials.
- Block confirmed malicious IP addresses, domains, and other indicators of compromise at firewalls or endpoint controls.
- Preserve volatile evidence, such as memory contents and active processes, before shutting systems down when feasible.

**Long-term containment**

- Apply temporary fixes or patches to reduce exposure.
- Segregate affected systems from production until remediation is complete.
- Check for persistence mechanisms, such as backdoors, scheduled tasks, and unauthorized configuration changes.
- Restrict unnecessary access to critical infrastructure.
- Increase logging and alerting to monitor for continued activity.

### D. Eradication

- Remove malware, backdoors, and malicious accounts.
- Scan systems, applications, and databases to check for residual malware.
- Restore servers, systems, and databases from known-good backups, or reimage applications and operating systems from trusted images.
- Inform relevant personnel about ongoing eradication activities.


## Intrusion Detection Systems (IDS)

An IDS monitors systems or networks and alerts on suspicious activity. Detection methods can complement each other:

- **Misuse (signature or rule based) detection:** checks activity against known patterns or defined rules. It can help identify policy violations and insider misuse, such as repeated failed attempts to access financial records. It is less effective against genuinely new attacks that do not match existing rules.
- **Anomaly detection:** establishes a baseline of normal behavior and flags meaningful deviations. It can help find previously unknown activity, but may produce false positives and needs careful tuning.

An **intrusion prevention system (IPS)** can take action to block or contain detected activity, while an IDS primarily detects and alerts.

IDS/IPS alerts can help investigate web attacks such as cross-site scripting (XSS), SQL injection, or attempted data theft; detection should be combined with secure application design and response procedures.



### IDS placement

- **HIDS (host-based IDS):** installed on end systems. It can monitor a host's incoming and outgoing activity and review local log files.
- **NIDS (network-based IDS):** placed at network observation points, such as a gateway or within a corporate network. It monitors network traffic and can analyze network-wide logs collected on servers.
- **File integrity monitoring:** tools such as Tripwire can alert when monitored files change unexpectedly; this can provide useful host-level evidence alongside IDS alerts.


SOC team: can validate IDS



IPS: Prevention: lock and prevent - place in line - intercept= IDS+Action


#### SNORT : IPS 

can block buffer overflow, port scan, web app attack, proticol anomaly


Detec and Logs

rules

custom rules+pre existing rules

Snort2 (widely used), Snort3(C++ multi thread, plugin)

DOcker/VM/Other products


Rules
```
Rule Action: alert, drop, pass, reject
Protocal: TCP, UDP,IP,ICMP
Src IUP and Port (any/!, range, IP class, range)
Ditrection: incoming/out/bi-direc
Dest Ip and Port
msg: ICMP detection
sid: 
```

##### Snort rule syntax

A basic Snort rule has this form:

```text
action protocol source_ip source_port direction destination_ip destination_port (options)
```

- **Action:** what Snort does when the rule matches, such as `alert`, `drop`, `pass`, or `reject` (available actions depend on deployment mode).
- **Protocol:** traffic type, commonly `tcp`, `udp`, `icmp`, or `ip`.
- **Source and destination:** IP addresses or networks and ports. `any` matches any value; CIDR notation specifies a network.
- **Direction:** `->` matches traffic in one direction; `<>` matches either direction.
- **Options:** provide message text and additional match criteria. `sid` is the rule's unique Snort ID.

Examples for a lab or an authorized network:

```text
alert tcp any any -> 172.17.0.2 22 (msg:"Possible SSH SYN scan"; flags:S; sid:1000001;)

alert tcp any any -> 172.17.0.2 80 (msg:"Request for admin path"; content:"/admin"; sid:1000002;)

alert tcp 192.168.0.0/16 any <> 172.17.0.0/24 any (msg:"TCP communication between internal networks"; sid:1000003;)
```

The rules illustrate syntax only; validate them against the Snort version, network variables, traffic path, and rule-testing process used in your environment before deployment.


misp-project.org

The MISP Threat Sharing project consists of multiple initiatives, from software to facilitate threat analysis and sharing to freely usable structured Cyber ...
MISP is a free open-source threat intelligence platform under the AGPL-3.0 license for collecting, correlating, and sharing threat data

`snort -c /etc/snort/snort.lua -r traffic.pcap -R ...file.rules -i docker0 -A alert_fast -k none -v`


```
alert http $HOME_NET any -> $EXTERNAL_NET any ( \
    msg:"POLICY-OTHER Exposed HTTP Directory Listing Detected"; \
    flow:to_client,established; \
    http_stat_code; content:"200"; \
    file_data; content:"<title>Index of /",nocase; \
    classtype:web-application-activity; \
    sid:1000001; rev:1; \
)
alert tcp $EXTERNAL_NET any -> $HOME_NET $HTTP_PORTS (
    msg:"HTTP Request for Sensitive File context.txt";
    flow:to_server,established;
    http_uri;
    content:"/context.txt",nocase,fast_pattern;
    service:http;
    classtype:web-application-attack;
    sid:1000002;
    rev:1;
)
```
`content:"/context.txt",nocase,fast_pattern;`


## Network forensics

Solarwinds: (monitor and manage their networks, systems, and information technology infrastructure.)

Orion: perf monitoring. 

C2: ctrl and command

TCPDump and wireshark: full pack cap

Log analys: routers/proxy/web servers/fw/dns and dhcp servers (tools: solarwinds and splunk)

Packet siffing: TCPDump, Wireshark, Ehereal

Sniffer Placement: switch port analyser (SPAN, copy sent to analysis machine)


Tcpdump: libpcap, winPcap, Npcap 



## IAM

Twitter admin panel hack




## Gen AI
Generate attack logs


Ransomware: collect indi of compromise (IOC), sus popups or errors/file are encrypted (may be basta extension) /sus logs/exfilteration attempts / suspicious process

to be shared - ask GenAI for step by step reasoning, confidence


## Careers
sec analysis

soc analyst (alerts/triage/live resp)

dfir (forensis)

pen test

GRC (gover risk policy) analys



## TODO
AI red teaming, continuous Automated Red Teaming (CART), Breach and Attack Simulation (BAS), Automated Security Validation (ASV), penetration testing platforms, adversary emulation frameworks, and attack surface management

 OAuth 2.0, OIDC, and SAML 

 RBAC/ABAC

  ATT&CK coverage. 

  EDR  identity telemetry (AWS CloudTrail and GuardDuty, Kubernetes audit logs, identity provider logs).

  ; experience with detections-as-code, SOAR

  NIST SP 800-61, and the evidence expectations of SOC 2 and ISO 27001 audits.

   DFIR experienc