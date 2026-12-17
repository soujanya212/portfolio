import { PortfolioConfig, ProjectEntry } from '../types/portfolio';

export const portfolioData: PortfolioConfig = {
  identity: {
    name: 'Soujanya Tikare',
    monogram: 'ST',
    role: 'Computer Science and Artificial Intelligence Engineering Student',
    university: 'KLE Technological University, Hubballi',
    degree: 'B.E. Computer Science and Artificial Intelligence',
    duration: '2023–2027',
    cgpa: '8.29',
    location: 'Hubballi / Dharwad, India',
  },
  hero: {
    eyebrow: "HELLO, I'M SOUJANYA TIKARE",
    headline: 'Turning curiosity into intelligent solutions.',
    description:
      'Computer Science & AI engineering student exploring intelligent systems, software development and the possibilities of technology.',
    primaryCta: 'Explore My Work',
    secondaryCta: 'View Resume',
  },
  about: {
    heading: 'Engineering at the intersection of reasoning, perception, and reliable software.',
    paragraphs: [
      "I'm a Computer Science and Artificial Intelligence engineering student who enjoys understanding complex problems and transforming ideas into practical solutions.",
      'My interests span artificial intelligence, computer vision, cybersecurity and software development. Through collaborative academic and research projects, I have developed an analytical approach to problem-solving, an adaptable mindset and an appreciation for building technology that serves a meaningful purpose.',
      'I value curiosity, clear communication, teamwork and continuous learning. I enjoy exploring unfamiliar technologies and applying what I learn to real-world challenges.',
    ],
    values: [
      'Analytical Problem-Solving',
      'Collaborative Research',
      'Privacy-Preserving ML',
      'Full-Stack Systems',
    ],
  },
  contact: {
    heading: "Let's build something meaningful.",
    subheading:
      'Open to software engineering internships, AI/ML research collaborations, and technical engineering roles.',
    email: 'soujanya0064@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/soujanya-t-7633692aa',
    githubUrl: 'https://github.com/soujanya212',
  },
  education: [
    {
      institution: 'KLE Technological University',
      location: 'Hubballi, Karnataka',
      degree: 'B.E. Computer Science and Artificial Intelligence',
      duration: '2023–2027',
      scoreLabel: 'CGPA',
      scoreValue: '8.29',
    },
    {
      institution: 'JSS College',
      location: 'Dharwad, Karnataka',
      degree: 'Class XII — Science',
      duration: '2021–2023',
      scoreLabel: 'Percentage',
      scoreValue: '90%',
    },
  ],
  achievements: [
    {
      title: 'IEEE Conference Presenter — Dead Zone Application',
      context: 'IEEE Conference Presentation',
      description:
        'Presented a network-connectivity dead-zone application at an IEEE conference and engaged with researchers and industry professionals.',
    },
  ],
  certifications: [
    {
      title: 'DevOps Mindset: Understanding DevOps Tools',
      issuer: 'Infosys Springboard',
      date: 'November 2025',
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'AWS via Coursera',
      date: 'May 2026',
    },
    {
      title: 'JNCIA-Junos',
      issuer: 'Juniper Networks',
      date: 'January 2026',
    },
  ],
  skillGroups: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for systems, scripting, and querying',
      items: [
        { name: 'Python', origin: 'resume' },
        { name: 'C++', origin: 'resume' },
        { name: 'JavaScript', origin: 'resume' },
        { name: 'SQL', origin: 'resume' },
      ],
    },
    {
      id: 'ai-ml',
      title: 'AI and Machine Learning',
      subtitle: 'Model architectures, retrieval pipelines, and distributed learning',
      items: [
        { name: 'CNNs', origin: 'resume' },
        { name: 'LangChain', origin: 'resume' },
        { name: 'Federated Learning', origin: 'project' },
        { name: 'RAG', origin: 'resume' },
      ],
    },
    {
      id: 'computer-vision',
      title: 'Computer Vision',
      subtitle: 'On-device perception, segmentation, and filtering',
      items: [
        { name: 'OpenCV', origin: 'project' },
        { name: 'MediaPipe', origin: 'project' },
        { name: 'MobileNetV2', origin: 'project' },
        { name: 'TensorFlow Lite', origin: 'project' },
      ],
    },
    {
      id: 'web-development',
      title: 'Web Development',
      subtitle: 'Component interfaces, REST APIs, and responsive styling',
      items: [
        { name: 'HTML', origin: 'resume' },
        { name: 'CSS', origin: 'resume' },
        { name: 'React', origin: 'resume' },
        { name: 'Node.js', origin: 'resume' },
        { name: 'Express', origin: 'resume' },
        { name: 'Tailwind CSS', origin: 'resume' },
      ],
    },
    {
      id: 'databases-retrieval',
      title: 'Databases and Retrieval',
      subtitle: 'Relational, document, vector, and graph indexing',
      items: [
        { name: 'MongoDB', origin: 'resume' },
        { name: 'PostgreSQL', origin: 'project' },
        { name: 'Neo4j', origin: 'resume' },
        { name: 'FAISS', origin: 'resume' },
      ],
    },
    {
      id: 'additional-concepts',
      title: 'Additional Concepts',
      subtitle: 'Applied paradigms across coursework and team prototypes',
      items: [
        { name: 'Blockchain', origin: 'resume' },
        { name: 'Smart Contracts', origin: 'resume' },
        { name: 'Embedded Systems', origin: 'project' },
        { name: 'Agentic AI', origin: 'resume' },
      ],
    },
  ],
  projects: [
    {
      id: 'cybersecurity-ir-assistant',
      index: '01',
      slug: 'cybersecurity-incident-response',
      title: 'Cybersecurity Incident Response Knowledge Assistant',
      shortTitle: 'AG-RAG Incident Response',
      category: 'Agentic AI / Cybersecurity',
      year: '2026',
      featured: true,
      order: 1,
      layoutVariant: 'featured-graph',
      animationType: 'graph-converge',
      statusBadge: 'Team Research Project · Experimental',
      summary:
        'Agentic Graph-Augmented RAG combining FAISS vector search and Neo4j knowledge graphs with dynamic routing, cross-encoder re-ranking, and a faithfulness critic.',
      mediaDir: '/media/01-cybersecurity-ir-assistant',
      heroImage: {
        id: 'cyber-hero',
        src: '/media/01-cybersecurity-ir-assistant/hero.png',
        alt: 'Cybersecurity Incident Response Knowledge Assistant preview',
        title: 'AG-RAG Incident Response Assistant',
        subtitle: 'FAISS + Neo4j hybrid retrieval & verified analyst output',
        orientation: 'landscape',
        aspectClass: 'aspect-[16/10]',
        fit: 'cover',
      },
      links: {
        githubUrl: 'https://github.com/soujanya212/Cybersecurity_Incidentresponse',
        googleSitesUrl: '',
        researchUrl: '',
        documentationUrl: '',
      },
      caseStudy: {
        intro:
          'A hybrid RAG assistant designed to help incident responders navigate MITRE ATT&CK and NIST guidance with multi-hop reasoning and grounded answers.',
        problemStatement:
          'Standard vector-only RAG misses relational links across CVEs, threat actors, and mitigations, while unverified LLM outputs risk hallucinations.',
        proposedSolution:
          'Combined FAISS semantic search with a Neo4j knowledge graph, an autonomous Search Router, cross-encoder re-ranking, and an NLI faithfulness critic.',
        architectureNodes: [
          {
            id: 'node-ingest',
            step: '01',
            title: 'Hybrid Indexing',
            detail: 'FAISS semantic chunks paired with Neo4j threat entities and relationships.',
          },
          {
            id: 'node-guard',
            step: '02',
            title: 'Input Guardrail',
            detail: 'Filters prompt-injection and out-of-scope queries before retrieval.',
          },
          {
            id: 'node-router',
            step: '03',
            title: 'Search Router',
            detail: 'Routes single-hop queries to FAISS and multi-hop queries to Neo4j + FAISS.',
          },
          {
            id: 'node-rerank',
            step: '04',
            title: 'Re-Ranking & Critic',
            detail: 'Cross-encoder filtering plus NLI faithfulness verification.',
          },
        ],
        keyFeatures: [
          'Dual-indexed retrieval unifying FAISS vector search and Neo4j graph traversal',
          'Autonomous Search Router for single-hop vs. multi-hop incident queries',
          'Cross-encoder re-ranking and NLI faithfulness critic with re-retrieval',
          'Structured response views for root-cause chains and mitigations',
        ],
        technologies: ['FAISS', 'Neo4j', 'Agentic AI', 'RAG', 'NLP', 'Knowledge Graphs', 'LLMs'],
        experimentalResults: {
          label: 'Experimental Research Results',
          disclaimer:
            'Team evaluation on 25 multi-hop cybersecurity queries from MITRE ATT&CK and NIST SP 800-53.',
          metrics: [
            { label: 'BERTScore F1', value: '0.812' },
            { label: 'Context Precision', value: '0.880' },
            { label: 'Faithfulness', value: '0.717' },
            { label: 'Graph Context Fill', value: '100%', context: 'Across all 25 queries' },
          ],
        },
      },
    },
    {
      id: 'smart-image-studio',
      index: '02',
      slug: 'smart-image-studio',
      title: 'Smart Image Studio',
      shortTitle: 'Smart Image Studio',
      category: 'Computer Vision / Mobile AI',
      year: '2026',
      featured: true,
      order: 2,
      layoutVariant: 'featured-mobile',
      animationType: 'pixel-reveal',
      statusBadge: 'Team Research Project · Android',
      summary:
        'Privacy-preserving Android app combining federated MobileNetV2 classification, five on-device OpenCV artistic transformations, and MediaPipe background editing.',
      mediaDir: '/media/02-smart-image-studio',
      heroImage: {
        id: 'smart-hero',
        src: '/media/02-smart-image-studio/hero.png',
        alt: 'Smart Image Studio Android application screenshot',
        title: 'Smart Image Studio — Android App',
        subtitle: 'On-device classification, artistic filters, and background editing',
        orientation: 'mobile',
        aspectClass: 'aspect-[9/19]',
        fit: 'contain',
      },
      links: {
        googleSitesUrl: '',
        researchUrl: '',
        documentationUrl: '',
        githubUrl: '',
      },
      caseStudy: {
        intro:
          'An offline-first Android studio that keeps user photos on-device while delivering federated image classification, artistic filters, and background removal.',
        problemStatement:
          'Cloud photo editors expose private images to remote servers, while basic offline filters lack intelligent segmentation and object recognition.',
        proposedSolution:
          'Trained MobileNetV2 via FedAvg, quantized it to a 3.5 MB INT8 TFLite model with a pixel-analyser fallback, and paired it with OpenCV and MediaPipe.',
        architectureNodes: [
          {
            id: 'fl-train',
            step: '01',
            title: 'Federated Training',
            detail: 'FedAvg aggregates weight updates without sharing raw photos.',
          },
          {
            id: 'quantize',
            step: '02',
            title: 'INT8 Quantization',
            detail: 'Compresses MobileNetV2 from 14 MB to 3.5 MB TFLite.',
          },
          {
            id: 'classify',
            step: '03',
            title: 'Hybrid Classifier',
            detail: 'TFLite inference backed by a multi-feature pixel-analyser fallback.',
          },
          {
            id: 'transform',
            step: '04',
            title: 'On-Device CV Effects',
            detail: 'OpenCV artistic styles and MediaPipe DeepLab background removal.',
          },
        ],
        keyFeatures: [
          'Federated image classification with pixel-analyser fallback',
          'Five artistic modes: Pencil Sketch, Cartoon, Oil Painting, Pixel/LEGO Art, Anime',
          'AI background removal and before-and-after comparison view',
          'Zero network dependency during on-device editing',
        ],
        technologies: ['MobileNetV2', 'Federated Learning', 'TensorFlow Lite', 'OpenCV', 'MediaPipe'],
        experimentalResults: {
          label: 'Reported Team Results',
          disclaimer:
            'Tested on a mid-range Android device. Effective classification coverage reflects combined TFLite + pixel fallback behavior, not standalone accuracy.',
          metrics: [
            { label: 'Model Size', value: '14 → 3.5 MB', context: 'INT8 quantization' },
            { label: 'Filter Runtime', value: '< 3 s', context: 'Tested mid-range Android' },
            { label: 'Effective Coverage', value: '91.6%', context: 'With pixel-analyser fallback' },
          ],
        },
      },
    },
    {
      id: 'federated-ct-denoising',
      index: '03',
      slug: 'federated-ct-denoising',
      title: 'Generalizable Denoising of CT Scans via Cross-Hospital Federated Representation Learning',
      shortTitle: 'Federated CT Scan Denoising',
      category: 'Deep Learning / Medical Imaging Research',
      year: '2026',
      featured: true,
      order: 3,
      layoutVariant: 'featured-imaging',
      animationType: 'noise-to-clarity',
      statusBadge: 'Team Research Manuscript',
      summary:
        'Collaborative study comparing FedAvg and FedProx aggregation for privacy-preserving low-dose CT image denoising with Residual U-Net across heterogeneous datasets.',
      mediaDir: '/media/03-federated-ct-denoising',
      heroImage: {
        id: 'ct-hero',
        src: '/media/03-federated-ct-denoising/hero.png',
        alt: 'Federated low-dose CT scan denoising preview',
        title: 'Cross-Hospital Federated CT Denoising',
        subtitle: 'Low-dose vs. Residual U-Net denoised reconstruction',
        orientation: 'landscape',
        aspectClass: 'aspect-[16/9]',
        fit: 'contain',
      },
      links: {
        googleSitesUrl: '',
        researchUrl: '',
        documentationUrl: '',
        githubUrl: '',
      },
      caseStudy: {
        intro:
          'A privacy-preserving federated framework for denoising low-dose CT scans without pooling sensitive patient imagery across hospitals.',
        problemStatement:
          'Low-dose CT introduces image noise, yet privacy rules prevent centralizing hospital data and scanner differences cause non-IID domain shifts.',
        proposedSolution:
          'Trained a Residual U-Net denoiser across decentralized clients using composite L1 + SSIM loss, comparing FedAvg and FedProx under varying heterogeneity.',
        architectureNodes: [
          {
            id: 'ct-prep',
            step: '01',
            title: 'Hospital Sharding',
            detail: 'Normalized low-dose/normal-dose CT pairs partitioned across clients.',
          },
          {
            id: 'ct-local',
            step: '02',
            title: 'Local ResUNet',
            detail: 'Clients train locally with composite L1 + SSIM structural loss.',
          },
          {
            id: 'ct-prox',
            step: '03',
            title: 'FedAvg vs. FedProx',
            detail: 'Proximal regularization stabilizes updates under non-IID hospital data.',
          },
          {
            id: 'ct-eval',
            step: '04',
            title: 'Quality Evaluation',
            detail: 'Reconstructions scored via PSNR (dB) and SSIM per benchmark.',
          },
        ],
        keyFeatures: [
          'Decentralized training with zero raw CT scan exchange',
          'Residual U-Net preserving fine anatomical structures',
          'Systematic comparison of FedAvg and FedProx aggregation',
        ],
        technologies: ['CNNs', 'Residual U-Net', 'Federated Learning', 'FedAvg', 'FedProx'],
        experimentalResults: {
          label: 'Dataset-Specific Experimental Results',
          disclaimer:
            'Results were measured on separate benchmarks and should not be compared directly as if evaluated on the same dataset.',
          metrics: [],
          datasetGroups: [
            {
              datasetName: 'CT Low Dose Reconstruction Dataset',
              algorithm: 'FedAvg · Residual U-Net',
              setting: 'Homogeneous / uniform (IID) distribution',
              metrics: [
                { label: 'PSNR', value: '35.22 dB' },
                { label: 'SSIM', value: '0.9742' },
              ],
            },
            {
              datasetName: 'LoDoPaB-CT Benchmark',
              algorithm: 'FedProx · Residual U-Net',
              setting: 'Heterogeneous (non-IID) distribution',
              metrics: [
                { label: 'PSNR', value: '21.156 dB' },
                { label: 'SSIM', value: '0.6096' },
              ],
            },
          ],
        },
      },
    },
    {
      id: 'research-grant-management',
      index: '04',
      slug: 'research-grant-management',
      title: 'Research Grant Management System',
      shortTitle: 'Research Grant Management',
      category: 'Multi-Agent AI / Workflow Automation',
      year: '2026',
      featured: false,
      order: 4,
      layoutVariant: 'worklet-flow',
      animationType: 'workflow-sequence',
      statusBadge: 'Academic Agentic AI Worklet',
      summary:
        'Academic agentic AI worklet orchestrating funding discovery, literature review, proposal drafting, budgeting, compliance checking, and human-approved submission.',
      mediaDir: '/media/04-research-grant-management',
      heroImage: {
        id: 'grant-hero',
        src: '/media/04-research-grant-management/hero.png',
        alt: 'Research Grant Management System dashboard preview',
        title: 'Research Grant Management Worklet',
        subtitle: 'Coordinator-led multi-agent grant workflow',
        orientation: 'landscape',
        aspectClass: 'aspect-[16/10]',
        fit: 'cover',
      },
      links: {
        googleSitesUrl: '',
        researchUrl: '',
        documentationUrl: '',
        githubUrl: '',
      },
      caseStudy: {
        intro:
          'An academic agentic AI worklet structuring the research grant lifecycle into specialized, auditable agents with mandatory human approval.',
        problemStatement:
          'Grant calls, literature framing, budgets, and compliance checks are fragmented across tools, slowing faculty submissions.',
        proposedSolution:
          'Designed a coordinator-led multi-agent workflow executing parallel discovery/literature and budget/compliance swarms before Dean R&D approval.',
        architectureNodes: [
          {
            id: 'coord',
            step: '01',
            title: 'Coordinator',
            detail: 'Scopes faculty intake and delegates tasks.',
          },
          {
            id: 'parallel-1',
            step: '02',
            title: 'Discovery + Literature',
            detail: 'Parallel swarm matching calls and summarizing related work.',
          },
          {
            id: 'draft',
            step: '03',
            title: 'Proposal Drafting',
            detail: 'Synthesizes objectives and methodology drafts.',
          },
          {
            id: 'hitl',
            step: '04',
            title: 'Budget, Compliance & HITL',
            detail: 'Parallel checks followed by human-approved submission.',
          },
        ],
        keyFeatures: [
          'Specialized AI agents with coordinator-based delegation',
          'MCP-style connectors, memory retrieval, and parallel swarm execution',
          'Human-in-the-loop governance before submission',
        ],
        technologies: [
          'Agentic AI',
          'Coordinator Delegation',
          'MCP Connectors',
          'Parallel Swarms',
          'HITL Governance',
        ],
      },
    },
    {
      id: 'supply-chain-management',
      index: '05',
      slug: 'supply-chain-management',
      title: 'Supply Chain Management System',
      shortTitle: 'Blockchain Supply Chain',
      category: 'Blockchain / Full-Stack Development',
      year: '2025',
      featured: false,
      order: 5,
      layoutVariant: 'ledger-blocks',
      animationType: 'blockchain-assemble',
      statusBadge: 'Team Full-Stack & Blockchain Project',
      summary:
        'Blockchain-enabled supply chain platform using smart contracts to automate transactions, protect data integrity, and support end-to-end goods traceability.',
      mediaDir: '/media/05-supply-chain-management',
      heroImage: {
        id: 'scm-hero',
        src: '/media/05-supply-chain-management/hero.png',
        alt: 'Blockchain Supply Chain Management System preview',
        title: 'Supply Chain Traceability Ledger',
        subtitle: 'Smart-contract automation and end-to-end provenance',
        orientation: 'landscape',
        aspectClass: 'aspect-[16/10]',
        fit: 'cover',
      },
      links: {
        googleSitesUrl: '',
        researchUrl: '',
        documentationUrl: '',
        githubUrl: '',
      },
      caseStudy: {
        intro:
          'A decentralized traceability system pairing smart contracts with a MERN web interface to keep multi-party supply chain records verifiable.',
        problemStatement:
          'Centralized supply chain databases create single points of failure and make cross-stakeholder verification difficult.',
        proposedSolution:
          'Used smart contracts to automate custody transitions and anchor immutable records alongside a React, Express, and MongoDB application.',
        architectureNodes: [
          {
            id: 'scm-reg',
            step: '01',
            title: 'Batch Registration',
            detail: 'Logs initial product batch metadata.',
          },
          {
            id: 'scm-sc',
            step: '02',
            title: 'Smart Contracts',
            detail: 'Automates custody rules and validation.',
          },
          {
            id: 'scm-db',
            step: '03',
            title: 'MERN Persistence',
            detail: 'Express + MongoDB serve stakeholder dashboards.',
          },
          {
            id: 'scm-verify',
            step: '04',
            title: 'Traceability',
            detail: 'End-to-end custody audit trail.',
          },
        ],
        keyFeatures: [
          'Smart contracts automating multi-party supply chain transactions',
          'Immutable ledger integrity for end-to-end goods traceability',
          'Responsive React + Tailwind CSS interface backed by Node.js, Express, and MongoDB',
        ],
        technologies: ['Blockchain', 'Smart Contracts', 'React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      },
    },
    {
      id: 'campus-lost-and-found',
      index: '06',
      slug: 'campus-lost-and-found',
      title: 'Campus Lost & Found System',
      shortTitle: 'Campus Lost & Found',
      category: 'Full-Stack Web Development',
      year: '2025',
      featured: false,
      order: 6,
      layoutVariant: 'search-index',
      animationType: 'search-align',
      statusBadge: 'Team MERN Project · Backend Role',
      summary:
        'Centralized campus platform simplifying reporting, searching, and recovering lost items with JWT authentication, item listings, and image uploads.',
      mediaDir: '/media/06-campus-lost-and-found',
      heroImage: {
        id: 'lost-hero',
        src: '/media/06-campus-lost-and-found/hero.png',
        alt: 'Campus Lost and Found System preview',
        title: 'Campus Lost & Found Portal',
        subtitle: 'JWT-secured reporting, image uploads, and search',
        orientation: 'landscape',
        aspectClass: 'aspect-[16/10]',
        fit: 'cover',
      },
      links: {
        googleSitesUrl: '',
        researchUrl: '',
        documentationUrl: '',
        githubUrl: '',
      },
      caseStudy: {
        intro:
          'A university web portal replacing scattered notices with structured lost-and-found listings, image uploads, and authenticated claims.',
        problemStatement:
          'Students relied on informal chat groups to report lost belongings, making item discovery slow and unorganized.',
        proposedSolution:
          'Built a MERN portal with JWT authentication, structured item reporting, image uploads, and search filtering.',
        architectureNodes: [
          {
            id: 'lnf-auth',
            step: '01',
            title: 'JWT Auth',
            detail: 'Role-protected login and registration endpoints.',
          },
          {
            id: 'lnf-items',
            step: '02',
            title: 'Item & Image APIs',
            detail: 'Handles lost/found reporting and uploads.',
          },
          {
            id: 'lnf-search',
            step: '03',
            title: 'Search',
            detail: 'Filters listings by keyword and category.',
          },
          {
            id: 'lnf-admin',
            step: '04',
            title: 'Moderation',
            detail: 'Admin review and recovery tracking.',
          },
        ],
        keyFeatures: [
          'JWT-based user authentication and role access',
          'Item reporting with image uploads and search',
          'Responsive desktop and mobile layout',
        ],
        technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JWT'],
        individualRole:
          'Backend Layer: Built Node.js and Express.js APIs for JWT authentication, item submission, database operations, and admin actions.',
      },
    },
    {
      id: 'automatic-irrigation-system',
      index: '07',
      slug: 'automatic-irrigation-system',
      title: 'Soil Moisture-Based Automatic Irrigation System',
      shortTitle: 'Automatic Irrigation Prototype',
      category: 'Embedded Systems',
      year: '2024',
      featured: false,
      order: 7,
      layoutVariant: 'compact-video',
      animationType: 'water-ripple',
      statusBadge: 'Embedded Prototype',
      summary:
        'ATmega32 irrigation prototype designed to display soil moisture on a 16×2 LCD and activate a DC water pump via L293D when moisture falls below 40%.',
      mediaDir: '/media/07-automatic-irrigation-system',
      heroImage: {
        id: 'irrig-hero',
        src: '/media/07-automatic-irrigation-system/hero.png',
        alt: 'Automatic Irrigation System prototype preview',
        title: 'ATmega32 Irrigation Prototype',
        subtitle: 'Threshold control below 40% soil moisture',
        orientation: 'landscape',
        aspectClass: 'aspect-video',
        fit: 'contain',
      },
      videoDemo: {
        src: '/media/07-automatic-irrigation-system/demo.mp4',
        title: 'Prototype Video Demonstration',
        caption: 'Compact demonstration of the ATmega32 + L293D pump threshold prototype.',
        aspectClass: 'aspect-video',
      },
      links: {
        googleSitesUrl: '',
        researchUrl: '',
        documentationUrl: '',
        githubUrl: '',
      },
      caseStudy: {
        intro:
          'A compact embedded prototype automating plant watering with threshold-based pump control.',
        problemStatement:
          'Manual watering ignores actual substrate moisture levels.',
        proposedSolution:
          'Interfaced a soil moisture sensor with an ATmega32 microcontroller, 16×2 LCD, L293D motor driver, and DC water pump triggered below 40% moisture.',
        architectureNodes: [
          {
            id: 'irr-sense',
            step: '01',
            title: 'Moisture Sensor',
            detail: 'Samples soil moisture level.',
          },
          {
            id: 'irr-mcu',
            step: '02',
            title: 'ATmega32 Logic',
            detail: 'Checks reading against 40% threshold.',
          },
          {
            id: 'irr-lcd',
            step: '03',
            title: '16×2 LCD',
            detail: 'Displays moisture and pump status.',
          },
          {
            id: 'irr-pump',
            step: '04',
            title: 'L293D + Pump',
            detail: 'Drives DC water pump when below 40%.',
          },
        ],
        keyFeatures: [
          'Intended threshold control activating the water pump below 40% moisture',
          '16×2 LCD status readout with L293D motor driver stage',
        ],
        technologies: ['ATmega32', 'Soil Moisture Sensor', '16×2 LCD', 'L293D Motor Driver', 'DC Water Pump'],
      },
    },
  ],
};

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return portfolioData.projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectEntry | null;
  next: ProjectEntry | null;
} {
  const ordered = [...portfolioData.projects].sort((a, b) => a.order - b.order);
  const idx = ordered.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ordered[idx - 1] : ordered[ordered.length - 1],
    next: idx < ordered.length - 1 ? ordered[idx + 1] : ordered[0],
  };
}
