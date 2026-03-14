export type Difficulty = "easy" | "medium" | "hard";

export type TopicDefinition = {
  id: string;
  name: string;
  summary: string;
  technical: string;
  trap: string;
  example: string;
  frequency: number;
  importance: "Very High Probability" | "High Probability" | "Medium Probability";
  concepts: Array<{
    term: string;
    detail: string;
    scenario: string;
  }>;
};

export type ReviewerQuestion = {
  id: string;
  topicId: string;
  topicName: string;
  difficulty: Difficulty;
  sourceType: "generated" | "pattern" | "uploaded";
  sourceSession: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export type ExamSource = {
  id: string;
  session: string;
  season: string;
  year: number;
  files: string[];
  status: "cataloged" | "ready";
  note: string;
};

export const examSources: ExamSource[] = [
  {
    id: "2025s",
    session: "2025 Spring",
    season: "Spring",
    year: 2025,
    files: ["2025S_IP_Questions.pdf", "2025S_IP_Answers.pdf"],
    status: "ready",
    note: "Bundled local session for source tracking and pattern analysis.",
  },
  {
    id: "2025a",
    session: "2025 Autumn",
    season: "Autumn",
    year: 2025,
    files: ["2025A_IP_Questions.pdf", "2025A_IP_Answers.pdf"],
    status: "ready",
    note: "Used as a historical exam set reference in the reviewer dashboard.",
  },
  {
    id: "2024s",
    session: "2024 Spring",
    season: "Spring",
    year: 2024,
    files: ["2024S_IP_Questions.pdf", "2024S_IP_Answer.pdf"],
    status: "ready",
    note: "Paired question and answer files for exam-trend summaries.",
  },
  {
    id: "2024a",
    session: "2024 Autumn",
    season: "Autumn",
    year: 2024,
    files: ["2024A_IP_Questions.pdf", "2024A_IP_Answer.pdf"],
    status: "ready",
    note: "Local exam archive used to anchor the upload/analyze workflow.",
  },
];

const topics: TopicDefinition[] = [
  {
    id: "basic-it",
    name: "Basic IT Concepts",
    summary: "Core terms such as information systems, software, hardware, and digital transformation.",
    technical: "Covers the role of IT in organizations, system components, lifecycle thinking, and common digital terminology used across the IP exam.",
    trap: "Do not confuse the purpose of a concept with the technology used to implement it.",
    example: "A question asks which system supports daily transaction processing. The answer is an operational information system, not business intelligence.",
    frequency: 96,
    importance: "Very High Probability",
    concepts: [
      { term: "Information system", detail: "an organized combination of people, procedures, hardware, software, and data", scenario: "supporting business operations with coordinated technology and processes" },
      { term: "Operational processing", detail: "the routine handling of daily business transactions", scenario: "recording sales, stock movement, and customer orders" },
      { term: "Strategic information", detail: "information used by management for long-term decision making", scenario: "deciding whether to enter a new market" },
      { term: "Hardware", detail: "the physical components of a computer system", scenario: "devices such as memory modules, disks, and keyboards" },
      { term: "Software", detail: "programs and procedures that control computer operations", scenario: "applications and operating systems running on a device" },
      { term: "Digital transformation", detail: "business redesign driven by digital technology and data use", scenario: "changing customer service by using online self-service platforms" },
    ],
  },
  {
    id: "binary",
    name: "Binary / Number Systems",
    summary: "Binary, hexadecimal, decimal conversion and representation logic.",
    technical: "Includes positional notation, signed and unsigned interpretation, bit width, and common conversion techniques.",
    trap: "Check the base first; students often compute correctly using the wrong radix.",
    example: "A question asks for hexadecimal 2F in decimal. Convert by place value instead of counting symbols.",
    frequency: 88,
    importance: "Very High Probability",
    concepts: [
      { term: "Binary", detail: "a base-2 number system that uses digits 0 and 1", scenario: "representing data internally in digital circuits" },
      { term: "Hexadecimal", detail: "a base-16 number system that compacts binary values", scenario: "writing memory addresses more concisely" },
      { term: "Positional notation", detail: "a representation in which the value depends on digit position and base", scenario: "evaluating 1011 as powers of two" },
      { term: "Two's complement", detail: "a signed binary representation method for negative integers", scenario: "storing negative values in registers" },
      { term: "Bit width", detail: "the number of bits used to represent a value", scenario: "determining the range of an 8-bit integer" },
      { term: "Nibble", detail: "a 4-bit group often mapped to one hexadecimal digit", scenario: "splitting a byte into upper and lower halves" },
    ],
  },
  {
    id: "boolean",
    name: "Boolean Logic",
    summary: "Truth tables, AND/OR/NOT/XOR, and logical expressions.",
    technical: "Tests formal logic, operator precedence, De Morgan transformations, and evaluation of conditions in algorithms and hardware.",
    trap: "XOR is true only when the operands differ; it is not the same as OR.",
    example: "A truth-table item asks when A AND B is true. Both operands must be true.",
    frequency: 85,
    importance: "Very High Probability",
    concepts: [
      { term: "AND", detail: "a logical operation that is true only when both operands are true", scenario: "granting access only if the card is valid and the PIN matches" },
      { term: "OR", detail: "a logical operation that is true when at least one operand is true", scenario: "sending an alert if CPU load or memory use exceeds a threshold" },
      { term: "NOT", detail: "a logical operation that reverses the truth value", scenario: "checking that a user is not locked out" },
      { term: "XOR", detail: "a logical operation that is true only when operands differ", scenario: "validating that exactly one of two switches is on" },
      { term: "Truth table", detail: "a table that lists output values for every input combination", scenario: "verifying a compound condition exhaustively" },
      { term: "De Morgan's law", detail: "a rule for transforming negated AND/OR expressions into equivalent forms", scenario: "simplifying a negated filter condition" },
    ],
  },
  {
    id: "algorithms",
    name: "Algorithms and Pseudocode",
    summary: "Control flow, iteration, sequencing, branching, and procedural reasoning.",
    technical: "Focuses on stepwise refinement, algorithm correctness, trace tables, and pseudocode interpretation.",
    trap: "Read loop conditions carefully; many mistakes come from ignoring inclusive or exclusive bounds.",
    example: "A pseudocode loop from 1 to 5 executes five times, not four.",
    frequency: 91,
    importance: "Very High Probability",
    concepts: [
      { term: "Sequence", detail: "the execution of instructions in a defined order", scenario: "reading input, processing it, then printing the result" },
      { term: "Selection", detail: "branching based on a condition", scenario: "applying a discount only if a purchase exceeds a threshold" },
      { term: "Iteration", detail: "repeating a process until a condition changes", scenario: "scanning all items in a list" },
      { term: "Trace table", detail: "a step-by-step record of variable values during execution", scenario: "checking how a loop updates a counter" },
      { term: "Procedure", detail: "a named set of instructions used to perform a task", scenario: "reusing the same validation routine in several places" },
      { term: "Flowchart", detail: "a graphical representation of algorithm steps and control flow", scenario: "showing decisions and repeated actions visually" },
    ],
  },
  {
    id: "data-structures",
    name: "Data Structures",
    summary: "Arrays, stacks, queues, trees, hashes, and record organization.",
    technical: "Tests appropriate structure selection based on access pattern, ordering, insertion cost, and search characteristics.",
    trap: "Choose the structure that matches the operation requirement, not the one that merely stores data.",
    example: "Printer jobs are usually modeled with a queue because the first request should be processed first.",
    frequency: 72,
    importance: "High Probability",
    concepts: [
      { term: "Array", detail: "a structure that stores elements in indexed order", scenario: "reading the fifth score directly by position" },
      { term: "Stack", detail: "a structure that follows last-in, first-out access", scenario: "undoing the most recent edit first" },
      { term: "Queue", detail: "a structure that follows first-in, first-out access", scenario: "processing print jobs in arrival order" },
      { term: "Linked list", detail: "a sequence of nodes connected by references", scenario: "inserting data items without shifting an entire block" },
      { term: "Tree", detail: "a hierarchical structure with parent-child relationships", scenario: "representing folders and subfolders" },
      { term: "Hash table", detail: "a structure that maps keys to values using a hash function", scenario: "looking up a user record by account ID quickly" },
    ],
  },
  {
    id: "architecture",
    name: "Computer Architecture",
    summary: "System buses, instruction execution, components, and machine organization.",
    technical: "Includes the von Neumann model, control unit roles, data paths, and communication among subsystems.",
    trap: "Do not mix up the role of the CPU with the role of main memory or storage.",
    example: "The control unit manages instruction execution; it does not permanently store programs.",
    frequency: 80,
    importance: "High Probability",
    concepts: [
      { term: "Von Neumann architecture", detail: "a design in which program instructions and data share memory", scenario: "fetching both code and data through the same main memory path" },
      { term: "Control unit", detail: "the CPU component that directs instruction execution", scenario: "sending timing and control signals to other parts of the processor" },
      { term: "Arithmetic logic unit", detail: "the CPU component that performs calculations and comparisons", scenario: "adding numbers and evaluating conditions" },
      { term: "System bus", detail: "a communication path that transfers data, addresses, and control signals", scenario: "moving values between the processor and memory" },
      { term: "Instruction cycle", detail: "the repeated fetch-decode-execute process of the CPU", scenario: "reading an instruction before carrying it out" },
      { term: "Register", detail: "a small high-speed storage location inside the CPU", scenario: "holding the current operand for immediate processing" },
    ],
  },
  {
    id: "cpu-cache",
    name: "CPU and Cache",
    summary: "Processor performance, cache levels, locality, and execution efficiency.",
    technical: "Examines how caching, pipelining, cores, and clock behavior affect effective throughput.",
    trap: "A higher clock rate alone does not guarantee better performance if cache misses increase.",
    example: "A cache hit is faster than fetching the same data from main memory.",
    frequency: 66,
    importance: "High Probability",
    concepts: [
      { term: "Cache memory", detail: "a small fast memory that stores frequently used data close to the CPU", scenario: "reducing repeated access time to recently used values" },
      { term: "Cache hit", detail: "a successful retrieval of requested data from cache", scenario: "finding an instruction block without going to main memory" },
      { term: "Cache miss", detail: "a failed cache lookup that requires slower memory access", scenario: "fetching data from RAM because it is not in cache" },
      { term: "Temporal locality", detail: "the tendency to reuse recently accessed data soon", scenario: "reading the same variable many times in a loop" },
      { term: "Spatial locality", detail: "the tendency to access nearby memory locations", scenario: "processing consecutive array elements" },
      { term: "Multi-core processor", detail: "a CPU that includes multiple processing cores on one chip", scenario: "running separate threads in parallel" },
    ],
  },
  {
    id: "memory",
    name: "Memory Systems",
    summary: "RAM, ROM, virtual memory, addressing, and memory hierarchy.",
    technical: "Tests volatile versus nonvolatile storage, paging concepts, and hierarchy tradeoffs.",
    trap: "Virtual memory extends address space using storage; it does not make storage as fast as RAM.",
    example: "RAM is volatile, so its contents disappear when power is lost.",
    frequency: 68,
    importance: "High Probability",
    concepts: [
      { term: "RAM", detail: "volatile memory used to store programs and data currently in use", scenario: "holding an active spreadsheet while it is edited" },
      { term: "ROM", detail: "nonvolatile memory that stores fixed startup instructions", scenario: "keeping firmware needed during boot" },
      { term: "Virtual memory", detail: "a technique that uses secondary storage to extend usable address space", scenario: "moving inactive pages out of RAM temporarily" },
      { term: "Paging", detail: "the division of memory into fixed-size blocks for virtual memory management", scenario: "swapping a page between RAM and disk" },
      { term: "Address space", detail: "the range of memory addresses that a process or system can use", scenario: "determining how much memory can be referenced" },
      { term: "Volatile memory", detail: "memory that loses contents when power is removed", scenario: "temporary workspace for current program execution" },
    ],
  },
  {
    id: "storage",
    name: "Storage Devices",
    summary: "SSD, HDD, RAID, optical media, and backup media selection.",
    technical: "Compares storage technologies by persistence, access method, reliability, and performance.",
    trap: "RAID improves redundancy or performance depending on level, but it is not a substitute for backup.",
    example: "An SSD generally has lower access latency than a magnetic hard disk.",
    frequency: 61,
    importance: "High Probability",
    concepts: [
      { term: "SSD", detail: "flash-based storage with low access latency and no moving parts", scenario: "speeding up boot time and application launch" },
      { term: "HDD", detail: "magnetic disk storage with rotating platters", scenario: "storing large amounts of data at low cost per gigabyte" },
      { term: "RAID 1", detail: "a mirrored storage configuration for redundancy", scenario: "keeping a duplicate copy of data on a second disk" },
      { term: "Optical media", detail: "storage read and written using laser technology", scenario: "distributing archived data on discs" },
      { term: "Sequential access", detail: "a method that reads data in order rather than directly by location", scenario: "restoring an old tape backup" },
      { term: "Backup media", detail: "storage dedicated to recovery copies of important data", scenario: "retaining files after accidental deletion or ransomware" },
    ],
  },
  {
    id: "os",
    name: "Operating Systems",
    summary: "Process management, files, scheduling, and platform services.",
    technical: "Covers kernel responsibilities, resource allocation, multitasking, and system interfaces.",
    trap: "Applications use OS services; they are not themselves part of the operating system.",
    example: "Scheduling decides which process gets CPU time next.",
    frequency: 89,
    importance: "Very High Probability",
    concepts: [
      { term: "Kernel", detail: "the core part of an operating system that manages hardware and resources", scenario: "controlling memory, processes, and device access" },
      { term: "Process scheduling", detail: "the OS function that selects which process runs next", scenario: "sharing CPU time among multiple tasks" },
      { term: "File system", detail: "the method used to organize and manage files on storage", scenario: "tracking file names, locations, and permissions" },
      { term: "Multitasking", detail: "the concurrent management of multiple running tasks by an OS", scenario: "editing a document while music plays in the background" },
      { term: "User interface", detail: "the OS-provided means for user interaction such as GUI or CLI", scenario: "issuing commands or clicking icons to operate the system" },
      { term: "Resource management", detail: "the OS control of CPU, memory, files, and devices", scenario: "allocating memory to an application safely" },
    ],
  },
  {
    id: "drivers",
    name: "Device Drivers",
    summary: "Hardware abstraction and software needed for devices to operate.",
    technical: "Examines how operating systems communicate with peripherals through driver interfaces.",
    trap: "A driver is not the same as firmware; firmware lives on the device itself.",
    example: "A printer driver translates print requests into commands the printer understands.",
    frequency: 41,
    importance: "Medium Probability",
    concepts: [
      { term: "Device driver", detail: "software that lets the operating system control a hardware device", scenario: "sending the right command format to a printer" },
      { term: "Firmware", detail: "embedded software stored on a hardware device", scenario: "controlling a router's internal startup behavior" },
      { term: "Plug and play", detail: "automatic device detection and basic configuration by the OS", scenario: "recognizing a new USB keyboard when attached" },
      { term: "Compatibility", detail: "the ability of a driver to work with a specific OS and hardware version", scenario: "choosing the correct driver package for a 64-bit system" },
      { term: "Peripheral", detail: "an external or auxiliary device connected to a computer", scenario: "using a scanner, printer, or webcam" },
      { term: "Driver update", detail: "the replacement of driver software to improve stability or support", scenario: "fixing a bug in a graphics adapter interface" },
    ],
  },
  {
    id: "networking",
    name: "Networking",
    summary: "Protocols, topologies, addressing, switching, and network services.",
    technical: "Tests TCP/IP basics, routing, LAN and WAN concepts, and service behavior.",
    trap: "IP identifies logical endpoints; MAC identifies a network interface on the local segment.",
    example: "A router forwards packets between networks using IP addresses.",
    frequency: 93,
    importance: "Very High Probability",
    concepts: [
      { term: "IP address", detail: "a logical address used to identify a host on an IP network", scenario: "routing packets to the correct destination network" },
      { term: "MAC address", detail: "a hardware address assigned to a network interface", scenario: "delivering a frame on the local LAN segment" },
      { term: "Router", detail: "a device that forwards packets between different networks", scenario: "connecting an office LAN to the internet" },
      { term: "Switch", detail: "a device that forwards frames within a LAN using MAC addresses", scenario: "linking PCs inside the same office network" },
      { term: "DNS", detail: "a service that resolves domain names to IP addresses", scenario: "finding the server address for a website name" },
      { term: "TCP", detail: "a transport protocol that provides reliable ordered delivery", scenario: "sending web data that must arrive correctly" },
    ],
  },
  {
    id: "web",
    name: "Web Technologies",
    summary: "Browsers, HTTP, client-server interaction, and web application basics.",
    technical: "Covers request-response behavior, page technologies, cookies, sessions, and markup roles.",
    trap: "HTML structures content; CSS styles it; JavaScript adds behavior.",
    example: "HTTP is the protocol used for web requests and responses.",
    frequency: 63,
    importance: "High Probability",
    concepts: [
      { term: "HTTP", detail: "the protocol used to transfer web requests and responses", scenario: "retrieving a page from a web server" },
      { term: "HTML", detail: "the markup language that defines page structure", scenario: "creating headings, paragraphs, and forms in a browser" },
      { term: "CSS", detail: "the style language that controls presentation of web pages", scenario: "setting colors, spacing, and layout" },
      { term: "JavaScript", detail: "a scripting language used to add client-side web behavior", scenario: "validating form input before submission" },
      { term: "Cookie", detail: "small data stored by the browser for state management", scenario: "remembering a logged-in session identifier" },
      { term: "Web server", detail: "software that responds to browser requests with web resources", scenario: "sending an HTML page when a URL is requested" },
    ],
  },
  {
    id: "databases",
    name: "Databases",
    summary: "Tables, keys, normalization, SQL concepts, and transaction integrity.",
    technical: "Focuses on relational models, constraints, joins, and data consistency principles.",
    trap: "A primary key must uniquely identify each row; a foreign key references another table.",
    example: "Normalization reduces redundancy and update anomalies.",
    frequency: 84,
    importance: "Very High Probability",
    concepts: [
      { term: "Primary key", detail: "a field that uniquely identifies each row in a table", scenario: "assigning a unique student ID to every record" },
      { term: "Foreign key", detail: "a field that references a primary key in another table", scenario: "linking an order row to a customer table" },
      { term: "Normalization", detail: "the process of structuring tables to reduce redundancy", scenario: "separating repeating customer data from order details" },
      { term: "Transaction", detail: "a unit of database work that must complete consistently", scenario: "debiting one account and crediting another together" },
      { term: "SQL SELECT", detail: "a query used to retrieve rows from a database", scenario: "listing all products with low stock" },
      { term: "Index", detail: "a structure that speeds up data retrieval based on key values", scenario: "finding a customer by account number quickly" },
    ],
  },
  {
    id: "spreadsheets",
    name: "Spreadsheet Logic",
    summary: "Cell references, functions, lookup logic, and formula behavior.",
    technical: "Examines relative versus absolute references, aggregation, and decision formulas.",
    trap: "An absolute reference stays fixed when copied; a relative one changes.",
    example: "SUM adds a range, while IF evaluates a condition and returns one of two values.",
    frequency: 54,
    importance: "High Probability",
    concepts: [
      { term: "Relative reference", detail: "a cell reference that changes when copied to another location", scenario: "copying a formula down a column for each row" },
      { term: "Absolute reference", detail: "a cell reference that remains fixed when copied", scenario: "multiplying several values by the same tax rate cell" },
      { term: "SUM function", detail: "a function that totals numeric values in a range", scenario: "adding monthly sales figures" },
      { term: "IF function", detail: "a function that returns different results based on a condition", scenario: "marking pass or fail based on a score threshold" },
      { term: "Lookup", detail: "a formula method for returning a matching value from a table", scenario: "finding a product price by code" },
      { term: "Fill handle", detail: "a spreadsheet feature used to copy formulas or extend patterns", scenario: "replicating a calculation across many rows" },
    ],
  },
  {
    id: "ai-ml",
    name: "AI / Machine Learning",
    summary: "AI concepts, training data, inference, and common practical limitations.",
    technical: "Tests basic distinctions among AI, machine learning, supervised learning, and model evaluation.",
    trap: "A model can fit training data well but still perform poorly on unseen data.",
    example: "Inference is the use of a trained model to produce an output for new input.",
    frequency: 46,
    importance: "Medium Probability",
    concepts: [
      { term: "Artificial intelligence", detail: "the broader field of building systems that perform tasks requiring human-like intelligence", scenario: "automating decision support and pattern recognition" },
      { term: "Machine learning", detail: "a method where systems learn patterns from data instead of explicit rules alone", scenario: "predicting churn from historical customer records" },
      { term: "Training data", detail: "the dataset used to fit a machine learning model", scenario: "feeding labeled examples into a classifier" },
      { term: "Inference", detail: "the process of using a trained model to make predictions on new data", scenario: "classifying a newly received email" },
      { term: "Overfitting", detail: "a condition where a model learns training details too closely and generalizes poorly", scenario: "performing well on practice data but badly on real cases" },
      { term: "Feature", detail: "an input variable used by a machine learning model", scenario: "using age and income as predictors" },
    ],
  },
  {
    id: "security",
    name: "Information Security",
    summary: "CIA triad, threats, controls, authentication, and secure behavior.",
    technical: "Includes attack types, administrative and technical controls, and risk handling basics.",
    trap: "Security measures should match the risk; stronger control is not automatically the best answer for every situation.",
    example: "Phishing targets users by impersonating trusted sources to steal credentials.",
    frequency: 98,
    importance: "Very High Probability",
    concepts: [
      { term: "Confidentiality", detail: "protecting information from unauthorized disclosure", scenario: "restricting payroll data to authorized staff" },
      { term: "Integrity", detail: "protecting information from unauthorized modification", scenario: "ensuring a transaction record is not altered improperly" },
      { term: "Availability", detail: "ensuring systems and data are usable when needed", scenario: "keeping a public service online during peak demand" },
      { term: "Phishing", detail: "a social engineering attack that tricks users into revealing sensitive data", scenario: "sending a fake login page by email" },
      { term: "Multi-factor authentication", detail: "authentication based on two or more independent factors", scenario: "requiring a password and a one-time code" },
      { term: "Least privilege", detail: "granting only the minimum access necessary for a role", scenario: "allowing staff to view only the systems they need" },
    ],
  },
  {
    id: "crypto",
    name: "Cryptography",
    summary: "Encryption, hashing, digital signatures, certificates, and key use.",
    technical: "Covers symmetric and public-key concepts, authenticity, and integrity checks.",
    trap: "Hashing is for integrity verification, not reversible confidentiality.",
    example: "A digital signature supports authenticity and integrity, not secrecy by itself.",
    frequency: 64,
    importance: "High Probability",
    concepts: [
      { term: "Symmetric encryption", detail: "encryption that uses the same key for encryption and decryption", scenario: "protecting stored data with one shared secret key" },
      { term: "Public-key encryption", detail: "encryption that uses a public key and a private key pair", scenario: "sending a secret to someone without sharing a private key" },
      { term: "Hash function", detail: "a one-way function used to produce a fixed-length digest", scenario: "checking whether a file changed" },
      { term: "Digital signature", detail: "a mechanism that proves origin and integrity using a private key", scenario: "verifying who signed a software package" },
      { term: "Certificate", detail: "a digital document that binds a public key to an identity", scenario: "confirming a website's server identity in TLS" },
      { term: "Key management", detail: "the generation, storage, rotation, and protection of cryptographic keys", scenario: "replacing an expired encryption key securely" },
    ],
  },
  {
    id: "reliability",
    name: "System Reliability",
    summary: "Fault tolerance, redundancy, recovery planning, and service continuity.",
    technical: "Examines availability engineering, MTBF thinking, failover, and backup recovery concepts.",
    trap: "Redundancy reduces downtime risk, but recovery planning is still required.",
    example: "Failover means switching service to a standby component when the primary fails.",
    frequency: 52,
    importance: "High Probability",
    concepts: [
      { term: "Redundancy", detail: "the duplication of components to improve continuity", scenario: "using two power supplies in one server" },
      { term: "Failover", detail: "automatic switchover to a standby resource after failure", scenario: "moving a database workload to a backup node" },
      { term: "Backup", detail: "a recoverable copy of data kept for restoration", scenario: "restoring customer files after deletion" },
      { term: "Disaster recovery", detail: "planned restoration of systems after a severe disruption", scenario: "recovering services after a fire in the main office" },
      { term: "Availability", detail: "the proportion of time a service remains operational", scenario: "tracking uptime targets for a public portal" },
      { term: "Single point of failure", detail: "a component whose failure can stop the whole service", scenario: "having only one network connection for a critical site" },
    ],
  },
  {
    id: "cloud",
    name: "Cloud Computing",
    summary: "Service models, elasticity, virtualization, and managed infrastructure.",
    technical: "Tests SaaS, PaaS, IaaS, multitenancy, scaling, and operational tradeoffs.",
    trap: "Service models differ mainly in the boundary of responsibility, not in whether the system runs on the internet.",
    example: "SaaS delivers a finished application; IaaS delivers compute, storage, and networking resources.",
    frequency: 69,
    importance: "High Probability",
    concepts: [
      { term: "SaaS", detail: "a cloud model that delivers complete software applications to users", scenario: "using web-based email without managing servers" },
      { term: "PaaS", detail: "a cloud model that provides a managed platform for application development and deployment", scenario: "deploying code without maintaining the OS" },
      { term: "IaaS", detail: "a cloud model that provides virtualized computing resources", scenario: "creating virtual machines and storage on demand" },
      { term: "Elasticity", detail: "the ability to scale resources up or down quickly", scenario: "adding servers automatically during a traffic spike" },
      { term: "Virtualization", detail: "technology that allows multiple logical systems to share physical hardware", scenario: "running several virtual servers on one host" },
      { term: "Managed service", detail: "a service in which operational tasks are handled by the provider", scenario: "outsourcing database patching and backups" },
    ],
  },
  {
    id: "governance",
    name: "IT Governance",
    summary: "Control frameworks, policy, compliance, and alignment with business goals.",
    technical: "Focuses on decision rights, risk oversight, accountability, and policy enforcement.",
    trap: "Governance sets direction and accountability; management executes within that direction.",
    example: "A security policy defines expected behavior and control requirements at the organizational level.",
    frequency: 58,
    importance: "High Probability",
    concepts: [
      { term: "Governance", detail: "the framework for directing and controlling IT in line with business goals", scenario: "deciding how technology investments are prioritized and monitored" },
      { term: "Policy", detail: "a formal statement of organizational rules and intent", scenario: "defining password requirements for all employees" },
      { term: "Compliance", detail: "the state of conforming to laws, regulations, and internal rules", scenario: "meeting audit requirements for personal data handling" },
      { term: "Risk management", detail: "the identification and treatment of events that can affect objectives", scenario: "reducing the impact of an expected cyber threat" },
      { term: "Control", detail: "a measure used to reduce risk or ensure proper behavior", scenario: "requiring approval before production changes" },
      { term: "Accountability", detail: "clear ownership for decisions and outcomes", scenario: "assigning a system owner for a critical service" },
    ],
  },
  {
    id: "project-management",
    name: "Project Management",
    summary: "Planning, scope, schedule, quality, and stakeholder coordination.",
    technical: "Tests project lifecycle terms, milestones, dependencies, risk management, and common methods.",
    trap: "A project has a defined objective and end point; ongoing operations do not.",
    example: "Critical path activities determine the shortest possible project duration.",
    frequency: 71,
    importance: "High Probability",
    concepts: [
      { term: "Scope", detail: "the defined work and deliverables included in a project", scenario: "clarifying what features are part of a system rollout" },
      { term: "Milestone", detail: "a significant scheduled event or checkpoint in a project", scenario: "marking the completion of user acceptance testing" },
      { term: "Critical path", detail: "the sequence of tasks that determines the minimum project duration", scenario: "tracking which delayed task will delay the entire project" },
      { term: "Stakeholder", detail: "a person or group affected by or able to influence a project", scenario: "working with users, sponsors, and suppliers" },
      { term: "Risk register", detail: "a record of identified project risks and responses", scenario: "documenting mitigation for possible vendor delay" },
      { term: "Quality management", detail: "the planned activities used to ensure deliverables meet requirements", scenario: "defining test standards for a new system" },
    ],
  },
  {
    id: "business-strategy",
    name: "Business Strategy",
    summary: "Competitive advantage, process improvement, value creation, and IT alignment.",
    technical: "Examines how information systems support strategy, efficiency, differentiation, and decision making.",
    trap: "A technology choice is only strategic when it supports a business objective.",
    example: "CRM systems help strengthen customer relationships and support retention strategy.",
    frequency: 55,
    importance: "High Probability",
    concepts: [
      { term: "Competitive advantage", detail: "a condition that lets an organization outperform rivals", scenario: "using technology to deliver faster service than competitors" },
      { term: "Business process improvement", detail: "the redesign of work to increase efficiency or quality", scenario: "removing manual approval delays with workflow automation" },
      { term: "Key performance indicator", detail: "a measurable value used to track strategic performance", scenario: "monitoring on-time delivery rate monthly" },
      { term: "Customer relationship management", detail: "the coordinated management of customer interactions and data", scenario: "tracking leads, sales, and support history" },
      { term: "Value chain", detail: "the set of activities through which a business creates value", scenario: "analyzing which activity benefits most from automation" },
      { term: "Alignment", detail: "the matching of IT initiatives to business priorities", scenario: "selecting projects that support revenue growth goals" },
    ],
  },
];

export const topicDefinitions = topics;

const difficulties: Difficulty[] = ["easy", "medium", "hard"];

function questionTemplate(
  topic: TopicDefinition,
  conceptIndex: number,
  templateIndex: number,
): ReviewerQuestion {
  const concepts = topic.concepts;
  const correct = concepts[conceptIndex % concepts.length];
  const distractorA = concepts[(conceptIndex + 1) % concepts.length];
  const distractorB = concepts[(conceptIndex + 2) % concepts.length];
  const distractorC = concepts[(conceptIndex + 3) % concepts.length];
  const answerIndex = (conceptIndex + templateIndex) % 4;
  const difficulty = difficulties[(conceptIndex + templateIndex) % difficulties.length];
  const sourceType: ReviewerQuestion["sourceType"] =
    templateIndex === 0 ? "generated" : templateIndex === 1 ? "pattern" : "uploaded";
  const sourceSession =
    sourceType === "uploaded"
      ? examSources[(conceptIndex + templateIndex) % examSources.length].session
      : "Generated from syllabus and exam patterns";

  const questionId = `${topic.id}-${templateIndex}-${conceptIndex}`;
  let question = "";
  let options: string[] = [];

  if (templateIndex === 0) {
    question = `Which statement best describes ${correct.term}?`;
    options = [
      correct.detail,
      distractorA.detail,
      distractorB.detail,
      distractorC.detail,
    ];
  } else if (templateIndex === 1) {
    question = `Which concept is most directly related to this scenario: ${correct.scenario}?`;
    options = [correct.term, distractorA.term, distractorB.term, distractorC.term];
  } else if (templateIndex === 2) {
    question = `In an IT Passport style question on ${topic.name}, which option is the best match?`;
    options = [
      `${correct.term}: ${correct.detail}`,
      `${distractorA.term}: ${distractorA.detail}`,
      `${distractorB.term}: ${distractorB.detail}`,
      `${distractorC.term}: ${distractorC.detail}`,
    ];
  } else {
    question = `Which option would be the most appropriate answer when the exam asks about ${correct.scenario}?`;
    options = [correct.term, distractorA.term, distractorB.term, distractorC.term];
  }

  const rotated = options.map((_, index) => options[(index - answerIndex + 4) % 4]);

  return {
    id: questionId,
    topicId: topic.id,
    topicName: topic.name,
    difficulty,
    sourceType,
    sourceSession,
    question,
    options: rotated,
    answerIndex,
    explanation: `${correct.term} is correct because it refers to ${correct.detail}. ${topic.trap}`,
  };
}

function buildQuestionBank(): ReviewerQuestion[] {
  const questions: ReviewerQuestion[] = [];

  for (const topic of topics) {
    for (let index = 0; index < 22; index += 1) {
      questions.push(questionTemplate(topic, index, index % 4));
    }
  }

  return questions;
}

export const questionBank = buildQuestionBank();

export const topicFrequencyTable = topicDefinitions
  .map((topic) => ({
    topicId: topic.id,
    topicName: topic.name,
    frequency: topic.frequency,
    difficulty:
      topic.frequency > 85 ? "High" : topic.frequency > 65 ? "Medium" : "Mixed",
    importance: topic.importance,
  }))
  .sort((left, right) => right.frequency - left.frequency);
