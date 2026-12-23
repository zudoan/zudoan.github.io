export type Lang = 'en' | 'vi';

export interface ProjectMetric {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
}

export interface ChartBar {
  label: string;
  value: number;
  displayValue: string;
  highlight?: boolean;
  note?: string;
}

export interface PipelineStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  shortName: string;
  title: string;
  category: string;
  year: string;
  role: string;
  tagline: string;
  summary: string;
  metrics: ProjectMetric[];
  chartTitle: string;
  chartSubtitle: string;
  chartBars: ChartBar[];
  pipelineTitle: string;
  pipeline: PipelineStep[];
  insight: string;
  stack: string[];
  links: {
    github?: string;
    demo?: string;
    paper?: string;
    conference?: string;
  };
}

export const PROFILE = {
  name: 'DOAN ANH VU',
  vietnameseName: 'ĐOÀN ANH VŨ',
  email: 'doananhvu15011609@gmail.com',
  phone: '0388 931 033',
  phoneRaw: '0388931033',
  github: 'https://github.com/zudoan',
  githubHandle: 'github.com/zudoan',
  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  },
  gpa: '3.74',
  gpaScale: '4.0',
  gpa10: '8.79',
};

export const CONTENT: Record<
  Lang,
  {
    nav: {
      role: string;
      status: string;
      projects: string;
      caseStudies: string;
      credentials: string;
      process: string;
      contact: string;
    };
    hero: {
      greeting: string;
      subtitle: string;
      bio: string;
      floatingNote: string;
      ctaPrimary: string;
      ctaSecondary: string;
      stats: { value: string; label: string; sub: string }[];
    };
    selectedProjects: {
      heading: string;
      viewAll: string;
      inspect: string;
    };
    proofDeck: {
      eyebrow: string;
      heading: string;
      subheading: string;
      insightLabel: string;
      stackLabel: string;
    };
    credentials: {
      eduHeading: string;
      eduDegree: string;
      eduSchool: string;
      eduPeriod: string;
      eduHighlights: string[];
      honorsHeading: string;
      olympiadTitle: string;
      olympiadPeriod: string;
      olympiadDesc: string;
      papersHeading: string;
      papers: { title: string; venue: string; authors: string; tag: string; paperUrl: string; conferenceUrl: string }[];
      skillsHeading: string;
      skillGroups: { label: string; items: string[] }[];
    };
    process: {
      heading: string;
      steps: { num: string; title: string; desc: string }[];
    };
    quote: {
      text: string;
      cta: string;
    };
    contact: {
      heading: string;
      sub: string;
      availability: string;
      downloadEn: string;
      downloadVi: string;
      copied: string;
    };
    projects: ProjectCaseStudy[];
  }
> = {
  en: {
    nav: {
      role: 'AI ENGINEER • DATA SCIENTIST',
      status: 'OPEN FOR OPPORTUNITIES',
      projects: 'Projects',
      caseStudies: 'Proof & Metrics',
      credentials: 'Credentials',
      process: 'Process',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hello, I'm",
      subtitle: 'AI ENGINEER & DATA SCIENTIST',
      bio: 'AI & Data Science undergraduate at Thuyloi University (GPA 3.74/4.0, Highest Cumulative GPA Scholarship in 2023–2024 & 2025–2026). I build evidence-grounded RAG systems, spatiotemporal forecasting models, and Vietnamese NLP pipelines that hold up on messy real-world data.',
      floatingNote: 'From raw noisy data to verified, low-latency AI systems.',
      ctaPrimary: 'Inspect Case Studies',
      ctaSecondary: 'Download CV',
      stats: [
        { value: '3.74', label: 'GPA / 4.0', sub: 'Top GPA Scholarship (23–24 & 25–26)' },
        { value: '02', label: 'ICT 2026 Papers', sub: 'National Peer-Reviewed Conference' },
        { value: '03', label: 'Core AI Systems', sub: 'RAG • Time Series • NLP' },
      ],
    },
    selectedProjects: {
      heading: 'SELECTED PROJECTS',
      viewAll: 'DEEP DIVE BELOW',
      inspect: 'View Proof',
    },
    proofDeck: {
      eyebrow: 'PROOF-FIRST CASE STUDIES',
      heading: '3 AI PROJECTS THAT SHOW REAL ENGINEERING THINKING',
      subheading:
        'Not just offline notebooks—every system below was tested against real Vietnamese technical PDFs, 6-year industrial SCADA sensors, and noisy social text.',
      insightLabel: 'WHAT THE RESULTS PROVE',
      stackLabel: 'TOOLS & INFRASTRUCTURE',
    },
    credentials: {
      eduHeading: 'EDUCATION & HONORS',
      eduDegree: 'B.S. in Artificial Intelligence & Data Science',
      eduSchool: 'Thuyloi University – Southern Campus',
      eduPeriod: '2023 – Present',
      eduHighlights: [
        'GPA 3.74 / 4.0 (8.79 / 10 — Excellent standing)',
        'Scholarship for Highest Cumulative GPA in Major (2 academic years: 2023–2024 & 2025–2026)',
        'Academic Encouragement Scholarship in 4 out of 6 semesters',
      ],
      honorsHeading: 'OLYMPIAD & PUBLICATIONS',
      olympiadTitle: 'National Mathematical Olympiad Team (Calculus)',
      olympiadPeriod: '2025 – 2026',
      olympiadDesc:
        'Selected to represent Thuyloi University at the 2026 National Mathematical Olympiad for University Students; completed 5 months of intensive training in advanced analysis & mathematical logic.',
      papersHeading: 'PEER-REVIEWED PUBLICATIONS (ICT 2026)',
      papers: [
        {
          title:
            'ST-TopoKAN: A Spatiotemporal-Aware Kolmogorov–Arnold Network for Electrical Power Load Forecasting at Public Substation Transformers',
          venue: 'National Scientific Conference on ICT 2026, Dong Thap, Vietnam',
          authors: 'Tran, T. T., Nguyen, V. T. P., Nguyen, H. N., Doan, A. V., et al. (2026)',
          tag: 'Time Series • SCADA',
          paperUrl: 'https://drive.google.com/file/d/1lro1nAFsGgg4q27OhF8m7SblfQ4mwW3b/view?usp=sharing',
          conferenceUrl: 'https://ict2026.tgu.edu.vn/',
        },
        {
          title: 'ViSocE: Multi-Label Context-Aware Emotion Analysis on Social Networks',
          venue: 'National Scientific Conference on ICT 2026, Dong Thap, Vietnam',
          authors: 'Nguyen, H. T. P., Nguyen, T. G. Q., Hoang, V. Q., Nguyen, H. N., Doan, A. V., et al. (2026)',
          tag: 'Vietnamese NLP',
          paperUrl: 'https://drive.google.com/file/d/1CcU9-hatEGfVyWzw7NuTikAAafFHja8S/view?usp=sharing',
          conferenceUrl: 'https://ict2026.tgu.edu.vn/',
        },
      ],
      skillsHeading: 'TECHNICAL SKILLS',
      skillGroups: [
        {
          label: 'AI / ML & LLM',
          items: ['PyTorch', 'TensorFlow', 'Hugging Face', 'Scikit-Learn', 'BGE-M3', 'Cross-Encoder Rerank', 'Qwen2.5', 'BM25', 'RAG Grounding'],
        },
        {
          label: 'Engineering & Data',
          items: ['Python', 'C++', 'SQL', 'TypeScript', 'FastAPI', 'React', 'SQLite', 'MongoDB', 'Apache Kafka', 'Apache Spark', 'PyMuPDF'],
        },
      ],
    },
    process: {
      heading: 'HOW I BUILD AI',
      steps: [
        {
          num: '01',
          title: 'QUESTION',
          desc: 'Pin down the real operational constraint—latency, zero hallucination, or sensor drift—before picking a model.',
        },
        {
          num: '02',
          title: 'DATA AUDIT',
          desc: 'Inspect raw PDFs, tables, SCADA logs, or social comments firsthand to uncover hidden failure modes.',
        },
        {
          num: '03',
          title: 'CLEANING & CORPUS',
          desc: 'Engineer deterministic parsers, anomaly filters, and gold evaluation sets before touching weights.',
        },
        {
          num: '04',
          title: 'ARCHITECTURE',
          desc: 'Design focused hybrid pipelines (BM25 + Dense + Rerank, Multi-Branch KAN, Dual-Stream PhoBERT).',
        },
        {
          num: '05',
          title: 'VERIFICATION',
          desc: 'Stress-test with unseen queries, adversarial regression suites, and strict citation/metric guards.',
        },
        {
          num: '06',
          title: 'DEPLOYMENT',
          desc: 'Ship local-GPU or real-time services with blue/green stores, session auth, and measurable latency.',
        },
      ],
    },
    quote: {
      text: 'Good AI is not just a higher offline benchmark—it is clean data, honest evaluation, and a system you can verify down to the source.',
      cta: "LET'S BUILD SOMETHING RELIABLE",
    },
    contact: {
      heading: "LET'S WORK TOGETHER",
      sub: 'Looking for AI Engineer or Data Scientist internships and research collaborations where data quality and engineering rigor actually matter.',
      availability: 'Available for Intern / Fresher roles in HCMC & Remote',
      downloadEn: 'CV (English)',
      downloadVi: 'CV (Vietnamese)',
      copied: 'Copied to clipboard',
    },
    projects: [
      {
        id: 'vietirr-rag',
        index: '01',
        shortName: 'VietIrr-RAG',
        title: 'Evidence-Grounded Vietnamese Irrigation RAG System',
        category: 'LLM & DOCUMENT INTELLIGENCE',
        year: '2025 – 2026',
        role: 'End-to-End AI Systems Engineer',
        tagline: 'Zero-hallucination local GPU RAG over 93 Vietnamese legal & technical PDFs (2,578 pages).',
        summary:
          'Built a production hybrid retrieval and verification platform running locally on a single RTX 4060 Ti (16GB). Solved broken multi-page Vietnamese tables via layout-aware Corpus V5 reconstruction and enforced a Relation-Aware Citation Grounding Guard against original PDF pages.',
        metrics: [
          { label: 'Median Latency Cut', value: '6.5×', delta: '1,070 ms → 163 ms', positive: true },
          { label: 'Unseen Live QA Pass', value: '30 / 30', delta: '0 hallucinated numbers', positive: true },
          { label: 'Structured Knowledge', value: '29,775', delta: 'SQLite/JSONL records', positive: true },
          { label: 'Automated Test Suite', value: '137 / 137', delta: 'Regression & adversarial', positive: true },
        ],
        chartTitle: 'Live Latency Optimization (ms, lower is better)',
        chartSubtitle: 'Measured across 77-turn baseline & 30 unseen production queries on RTX 4060 Ti',
        chartBars: [
          { label: 'Initial Baseline (77-turn)', value: 100, displayValue: '1,070 ms', note: 'Before indexing & routing optimization' },
          { label: 'Optimized Pipeline (77-turn)', value: 15.2, displayValue: '163 ms', highlight: true, note: '6.5× faster median latency' },
          { label: 'Unseen Queries (30 live)', value: 5.6, displayValue: '59.9 ms', highlight: true, note: 'Fast-path structured lookup' },
        ],
        pipelineTitle: 'Hybrid RAG + Grounding Architecture',
        pipeline: [
          {
            step: '01',
            title: 'Corpus V5 Document Intelligence',
            detail: 'Layout-aware column table & cross-page spec reconstructor; 1.00 recall on 35 gold pages & 60/60 QĐ 740 flood-table cells.',
          },
          {
            step: '02',
            title: 'Hybrid Retrieval + Reranking',
            detail: 'BM25 + BGE-M3 dense vectors fused via RRF, re-scored by BGE-Reranker-v2-M3, synthesized with local Qwen2.5:7B.',
          },
          {
            step: '03',
            title: 'Relation-Aware Citation Guard',
            detail: 'Verifies (Entity – Attribute – Value – Unit – Condition) tuples directly against source PDF pages before display.',
          },
          {
            step: '04',
            title: 'Production Web App & Access Control',
            detail: 'Multi-turn SQLite memory, clickable PDF page viewer, session-token auth, blue/green store, 55/93 public .gov.vn access rules.',
          },
        ],
        insight:
          'Accurate domain RAG is 80% document parsing and verification: rebuilding cross-page tables into a 29,775-record Structured Knowledge Store cut latency 6.5× while eliminating numeric hallucinations.',
        stack: ['Python', 'PyTorch', 'BGE-M3', 'BGE-Reranker-v2-M3', 'Qwen2.5:7B', 'BM25 + RRF', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'PyMuPDF'],
        links: {
          github: 'https://github.com/zudoan/VietIrr-RAG',
          demo: 'https://desktop-j839hmi.tailbe0b4e.ts.net',
        },
      },
      {
        id: 'st-topokan',
        index: '02',
        shortName: 'ST-TopoKAN',
        title: 'Spatiotemporal Load Forecasting for Power Transformers',
        category: 'TIME SERIES & GRAPH DEEP LEARNING',
        year: '2025 – 2026',
        role: 'Primary Research Member • ICT 2026 Presenter',
        tagline: 'Hybrid 4-branch Kolmogorov–Arnold Network trained on 6 years of real SCADA substation logs.',
        summary:
          'Analyzed 103,344 real operational records from the 224 Tan Hung Substation cluster (Tay Ninh). Built a 3-stage preprocessing pipeline to handle physical sensor failures and distribution shift, then co-designed ST-TopoKAN to capture both temporal dynamics and sparse grid topology.',
        metrics: [
          { label: 'Mean WAPE Error', value: '10.10%', delta: 'Real-time SCADA ready', positive: true },
          { label: 'Error Reduction', value: '-24.6%', delta: 'vs. Baseline KAN', positive: true },
          { label: 'Real SCADA Dataset', value: '103,344', delta: '~6 years operational logs', positive: true },
          { label: 'Publication Status', value: 'ICT 2026', delta: 'Accepted & Presented', positive: true },
        ],
        chartTitle: 'Forecasting Error Comparison (WAPE %, lower is better)',
        chartSubtitle: 'Evaluated on 224 Tan Hung Public Substation Transformer cluster (Tay Ninh)',
        chartBars: [
          { label: 'Baseline KAN Model', value: 100, displayValue: '13.40%', note: 'Standard Kolmogorov–Arnold baseline' },
          { label: 'ST-TopoKAN (4-Branch Hybrid)', value: 75.4, displayValue: '10.10%', highlight: true, note: '24.6% relative error reduction' },
        ],
        pipelineTitle: '3-Stage Data Cleansing + 4-Branch Hybrid Model',
        pipeline: [
          {
            step: '01',
            title: '3-Stage Industrial Preprocessing',
            detail: 'Deep cleansing of 103,344 SCADA records, physical sensor anomaly removal, and distribution shift mitigation across ~6 years.',
          },
          {
            step: '02',
            title: 'Temporal + Sparse Graph Branches',
            detail: 'Parallel GRU branch captures sequential load dynamics while a Learnable Sparse Graph Encoder models inter-transformer topology.',
          },
          {
            step: '03',
            title: 'Multi-Scale KAN + Auto-Regressive',
            detail: 'Multi-Scale Kolmogorov–Arnold Network learns complex nonlinear load patterns alongside a stable Auto-Regressive linear backbone.',
          },
          {
            step: '04',
            title: 'Real-Time SCADA Validation',
            detail: 'Achieved 10.10% mean WAPE with low inference overhead suitable for operational smart-grid monitoring.',
          },
        ],
        insight:
          'Industrial time-series models fail more from dirty sensor regimes than lack of parameters—combining physical anomaly cleansing with a 4-branch spatiotemporal KAN cut WAPE by 24.6%.',
        stack: ['Python', 'PyTorch', 'KAN', 'GRU', 'Sparse Graph Encoder', 'Pandas', 'NumPy', 'SciPy', 'Scikit-Learn'],
        links: {
          paper: 'https://drive.google.com/file/d/1lro1nAFsGgg4q27OhF8m7SblfQ4mwW3b/view?usp=sharing',
          conference: 'https://ict2026.tgu.edu.vn/',
        },
      },
      {
        id: 'visoce',
        index: '03',
        shortName: 'ViSocE',
        title: 'Multi-Label Context-Aware Emotion Analysis on Social Networks',
        category: 'VIETNAMESE NLP & DATASET ENGINEERING',
        year: '2025 – 2026',
        role: 'Primary Research Member • ICT 2026 Co-Author',
        tagline: '20,765-sample Vietnamese benchmark & PhoBERT Dual-Stream + KAN architecture solving contextual blind-spots.',
        summary:
          'Curated the ViSocE benchmark dataset of 20,765 Vietnamese social media comments with deterministic IF-THEN rule modules for teencode, emojis, and code-switching. Co-developed a PhoBERT Dual-Stream architecture integrating KAN and Multi-Vector Attention to capture conversational context.',
        metrics: [
          { label: 'Macro-F1 Score', value: '0.832', delta: 'Beats baseline NLP models', positive: true },
          { label: 'Curated Benchmark', value: '20,765', delta: 'Vietnamese social comments', positive: true },
          { label: 'Task Complexity', value: 'Multi-Label', delta: 'Context-aware emotions', positive: true },
          { label: 'Publication Status', value: 'ICT 2026', delta: 'Peer-reviewed proceedings', positive: true },
        ],
        chartTitle: 'Model Evaluation & Dataset Scope',
        chartSubtitle: 'Overcoming contextual blind-spots in noisy Vietnamese social comments',
        chartBars: [
          { label: 'PhoBERT Dual-Stream + KAN (ViSocE)', value: 83.2, displayValue: '0.832 F1', highlight: true, note: 'Multi-label Macro-F1 with context stream' },
          { label: 'Teencode / Emoji / Code-Switch Coverage', value: 100, displayValue: '20,765', note: 'Curated & normalized Vietnamese benchmark' },
        ],
        pipelineTitle: 'Dataset Curation + Dual-Stream Architecture',
        pipeline: [
          {
            step: '01',
            title: 'Deterministic Rule & Normalization Engine',
            detail: 'Engineered IF-THEN rule modules and Vietnamese text preprocessors for teencode, emojis, and English–Vietnamese code-switching.',
          },
          {
            step: '02',
            title: 'ViSocE Benchmark Curation (20,765 Samples)',
            detail: 'Structured multi-label emotion annotations paired with parent post/thread context to eliminate isolated-comment ambiguity.',
          },
          {
            step: '03',
            title: 'PhoBERT Dual-Stream + Multi-Vector Attention',
            detail: 'Encodes comment and context streams separately, fusing fine-grained emotional cues via Multi-Vector Attention.',
          },
          {
            step: '04',
            title: 'KAN Classification Head',
            detail: 'Integrated Kolmogorov–Arnold Networks into the fusion head, achieving 0.832 Macro-F1 across multi-label social emotions.',
          },
        ],
        insight:
          'Vietnamese social comments are often sarcastic or ambiguous in isolation—pairing context-aware Dual-Stream PhoBERT with disciplined teencode normalization unlocked 0.832 Macro-F1.',
        stack: ['Python', 'PyTorch', 'Hugging Face', 'PhoBERT', 'KAN', 'Multi-Vector Attention', 'NLP Preprocessing', 'Dataset Curation'],
        links: {
          paper: 'https://drive.google.com/file/d/1CcU9-hatEGfVyWzw7NuTikAAafFHja8S/view?usp=sharing',
          conference: 'https://ict2026.tgu.edu.vn/',
        },
      },
    ],
  },
  vi: {
    nav: {
      role: 'AI ENGINEER • DATA SCIENTIST',
      status: 'SẴN SÀNG NHẬN VIỆC',
      projects: 'Dự án',
      caseStudies: 'Phân tích & Số liệu',
      credentials: 'Học vấn & Công bố',
      process: 'Quy trình',
      contact: 'Liên hệ',
    },
    hero: {
      greeting: 'Xin chào, mình là',
      subtitle: 'AI ENGINEER & DATA SCIENTIST',
      bio: 'Sinh viên ngành Trí tuệ Nhân tạo & Khoa học Dữ liệu tại Phân hiệu ĐH Thủy lợi (GPA 3.74/4.0, Học bổng điểm trung bình tích lũy cao nhất ngành 2 năm 2023–2024 & 2025–2026). Mình xây dựng hệ thống RAG bám sát bằng chứng, mô hình dự báo chuỗi thời gian và NLP tiếng Việt chạy ổn định trên dữ liệu thực tế.',
      floatingNote: 'Từ dữ liệu thực tế phức tạp đến hệ thống AI kiểm chứng được.',
      ctaPrimary: 'Xem phân tích dự án',
      ctaSecondary: 'Tải CV',
      stats: [
        { value: '3.74', label: 'GPA / 4.0', sub: 'HB Điểm TB cao nhất ngành (23–24 & 25–26)' },
        { value: '02', label: 'Bài báo ICT 2026', sub: 'Hội thảo Khoa học Quốc gia' },
        { value: '03', label: 'Dự án AI lõi', sub: 'RAG • Time Series • NLP' },
      ],
    },
    selectedProjects: {
      heading: 'DỰ ÁN TIÊU BIỂU',
      viewAll: 'XEM CHI TIẾT BÊN DƯỚI',
      inspect: 'Xem bằng chứng',
    },
    proofDeck: {
      eyebrow: 'PHÂN TÍCH DỰA TRÊN BẰNG CHỨNG',
      heading: '3 DỰ ÁN AI THỂ HIỆN TƯ DUY KỸ THUẬT THỰC CHIẾN',
      subheading:
        'Không chỉ dừng ở notebook thử nghiệm—mỗi dự án đều được kiểm chứng trên tài liệu PDF pháp lý Việt Nam, 6 năm dữ liệu trạm biến áp SCADA thực tế và bình luận mạng xã hội.',
      insightLabel: 'KẾT QUẢ CHỨNG MINH ĐIỀU GÌ',
      stackLabel: 'CÔNG NGHỆ & HẠ TẦNG',
    },
    credentials: {
      eduHeading: 'HỌC VẤN & THÀNH TÍCH',
      eduDegree: 'Cử nhân Trí tuệ Nhân tạo & Khoa học Dữ liệu',
      eduSchool: 'Phân hiệu Trường Đại học Thủy lợi',
      eduPeriod: '2023 – Hiện tại',
      eduHighlights: [
        'GPA 3.74 / 4.0 (Thang 10: 8.79 — Xếp loại Xuất sắc)',
        'Học bổng điểm trung bình tích lũy cao nhất ngành 2 năm: 2023–2024 và 2025–2026',
        'Đạt Học bổng Khuyến khích học tập 4/6 học kỳ',
      ],
      honorsHeading: 'OLYMPIC & CÔNG BỐ KHOA HỌC',
      olympiadTitle: 'Đội tuyển Olympic Toán học Sinh viên Toàn quốc (Giải tích)',
      olympiadPeriod: '2025 – 2026',
      olympiadDesc:
        'Được tuyển chọn đại diện trường tham dự Kỳ thi Olympic Toán học sinh viên toàn quốc 2026 môn Giải tích, trải qua 5 tháng ôn luyện chuyên sâu về giải tích cao cấp và tư duy logic.',
      papersHeading: 'CÔNG BỐ KHOA HỌC (HỘI THẢO QUỐC GIA ICT 2026)',
      papers: [
        {
          title:
            'ST-TopoKAN: Mạng Kolmogorov–Arnold nhận thức không gian–thời gian cho dự báo phụ tải điện tại trạm biến áp công cộng',
          venue: 'Hội thảo khoa học Quốc gia về CNTT & Truyền thông (ICT) 2026, Đồng Tháp',
          authors: 'Trần T. T., Nguyễn V. T. P., Nguyễn H. N., Đoàn A. V., cùng cộng sự (2026)',
          tag: 'Time Series • SCADA',
          paperUrl: 'https://drive.google.com/file/d/1lro1nAFsGgg4q27OhF8m7SblfQ4mwW3b/view?usp=sharing',
          conferenceUrl: 'https://ict2026.tgu.edu.vn/',
        },
        {
          title: 'ViSocE: Phân tích Cảm xúc Đa nhãn Nhận thức Ngữ cảnh trên Mạng Xã Hội',
          venue: 'Hội thảo khoa học Quốc gia về CNTT & Truyền thông (ICT) 2026, Đồng Tháp',
          authors: 'Nguyễn H. T. P., Nguyễn T. G. Q., Hoàng V. Q., Nguyễn H. N., Đoàn A. V., cùng cộng sự (2026)',
          tag: 'NLP Tiếng Việt',
          paperUrl: 'https://drive.google.com/file/d/1CcU9-hatEGfVyWzw7NuTikAAafFHja8S/view?usp=sharing',
          conferenceUrl: 'https://ict2026.tgu.edu.vn/',
        },
      ],
      skillsHeading: 'KỸ NĂNG CHUYÊN MÔN',
      skillGroups: [
        {
          label: 'AI / ML & LLM',
          items: ['PyTorch', 'TensorFlow', 'Hugging Face', 'Scikit-Learn', 'BGE-M3', 'Cross-Encoder Rerank', 'Qwen2.5', 'BM25', 'Citation Grounding'],
        },
        {
          label: 'Kỹ thuật & Dữ liệu',
          items: ['Python', 'C++', 'SQL', 'TypeScript', 'FastAPI', 'React', 'SQLite', 'MongoDB', 'Apache Kafka', 'Apache Spark', 'PyMuPDF'],
        },
      ],
    },
    process: {
      heading: 'QUY TRÌNH LÀM VIỆC',
      steps: [
        {
          num: '01',
          title: 'BÀI TOÁN THỰC TẾ',
          desc: 'Xác định rõ ràng ràng buộc vận hành—độ trễ, chống bịa số liệu hay nhiễu cảm biến—trước khi chọn mô hình.',
        },
        {
          num: '02',
          title: 'KHẢO SÁT DỮ LIỆU',
          desc: 'Đọc trực tiếp PDF gốc, bảng biểu, log SCADA hoặc bình luận để phát hiện các lỗi ẩn.',
        },
        {
          num: '03',
          title: 'LÀM SẠCH & CHUẨN HÓA',
          desc: 'Xây parser tất định, bộ lọc lỗi vật lý và tập gold evaluation trước khi huấn luyện.',
        },
        {
          num: '04',
          title: 'THIẾT KẾ KIẾN TRÚC',
          desc: 'Kết hợp kiến trúc lai phù hợp bài toán (BM25 + Dense + Rerank, KAN đa nhánh, PhoBERT Dual-Stream).',
        },
        {
          num: '05',
          title: 'KIỂM ĐỊNH NGHIÊM NGẶT',
          desc: 'Đánh giá trên tập unseen, test đối kháng (adversarial) và cơ chế đối chiếu trích dẫn tự động.',
        },
        {
          num: '06',
          title: 'TRIỂN KHAI SẢN PHẨM',
          desc: 'Đóng gói hệ thống chạy GPU cục bộ hoặc thời gian thực với phân quyền, bộ nhớ đa lượt và giám sát độ trễ.',
        },
      ],
    },
    quote: {
      text: 'AI tốt không chỉ nằm ở điểm số trên giấy—mà ở dữ liệu sạch, đánh giá trung thực và hệ thống có thể kiểm chứng tới từng nguồn gốc.',
      cta: 'CÙNG TẠO RA SẢN PHẨM CHẤT LƯỢNG',
    },
    contact: {
      heading: 'KẾT NỐI CÙNG MÌNH',
      sub: 'Mình đang tìm kiếm cơ hội thực tập / Fresher vị trí AI Engineer hoặc Data Scientist, nơi chất lượng dữ liệu và kỹ thuật triển khai được đặt lên hàng đầu.',
      availability: 'Sẵn sàng làm việc tại TP.HCM & Remote',
      downloadEn: 'Tải CV (Tiếng Anh)',
      downloadVi: 'Tải CV (Tiếng Việt)',
      copied: 'Đã sao chép',
    },
    projects: [
      {
        id: 'vietirr-rag',
        index: '01',
        shortName: 'VietIrr-RAG',
        title: 'Hệ thống Hỏi đáp Tri thức Thủy lợi dựa trên Bằng chứng PDF',
        category: 'LLM & DOCUMENT INTELLIGENCE',
        year: '2025 – 2026',
        role: 'Kỹ sư AI End-to-End',
        tagline: 'Hệ thống RAG chạy GPU cục bộ không bịa số liệu trên 93 văn bản kỹ thuật/pháp lý (2.578 trang).',
        summary:
          'Thiết kế và triển khai end-to-end nền tảng RAG lai chạy cục bộ trên 1 GPU RTX 4060 Ti (16GB). Giải quyết triệt để lỗi bảng biểu vỡ layout/xuyên trang bằng Corpus V5 và cơ chế Relation-Aware Citation Guard đối chiếu trực tiếp trang PDF gốc.',
        metrics: [
          { label: 'Giảm độ trễ trung vị', value: '6.5×', delta: '1.070 ms → 163 ms', positive: true },
          { label: 'Câu hỏi Unseen Live', value: '30 / 30', delta: '0 lỗi bịa số liệu', positive: true },
          { label: 'Kho tri thức chuẩn hóa', value: '29.775', delta: 'Bản ghi SQLite/JSONL', positive: true },
          { label: 'Bài test tự động', value: '137 / 137', delta: 'Regression & đối kháng', positive: true },
        ],
        chartTitle: 'Tối ưu độ trễ thực tế (ms — càng thấp càng tốt)',
        chartSubtitle: 'Đo trên baseline 77 lượt hội thoại và 30 câu hỏi mới hoàn toàn trên RTX 4060 Ti',
        chartBars: [
          { label: 'Baseline ban đầu (77 lượt)', value: 100, displayValue: '1.070 ms', note: 'Trước khi tối ưu chỉ mục & routing' },
          { label: 'Sau tối ưu (77 lượt)', value: 15.2, displayValue: '163 ms', highlight: true, note: 'Nhanh hơn 6,5 lần' },
          { label: '30 câu hỏi mới (Unseen)', value: 5.6, displayValue: '59.9 ms', highlight: true, note: 'Truy xuất nhanh qua kho cấu trúc' },
        ],
        pipelineTitle: 'Kiến trúc RAG Lai & Chống Hallucination',
        pipeline: [
          {
            step: '01',
            title: 'Document Intelligence (Corpus V5)',
            detail: 'Tái dựng bảng theo tọa độ cột thực tế, khôi phục thông số xuyên trang; đạt Recall 1.00 trên 35 trang gold & 60/60 ô Phụ lục I QĐ 740.',
          },
          {
            step: '02',
            title: 'Truy xuất Lai + Reranking cục bộ',
            detail: 'Kết hợp BM25 + BGE-M3 qua RRF, xếp hạng lại bằng BGE-Reranker-v2-M3 và tổng hợp bằng Qwen2.5:7B chạy local.',
          },
          {
            step: '03',
            title: 'Relation-Aware Citation Guard',
            detail: 'Đối chiếu bộ (Thực thể – Thuộc tính – Số liệu – Đơn vị – Điều kiện) trực tiếp trên trang PDF gốc để chặn bịa số.',
          },
          {
            step: '04',
            title: 'Sản phẩm Web & Phân quyền',
            detail: 'Hội thoại đa lượt (SQLite), mở PDF ngay trang trích dẫn, xác thực session token, triển khai blue/green, phân quyền 55/93 văn bản .gov.vn.',
          },
        ],
        insight:
          'Độ chính xác của RAG chuyên ngành đến 80% từ khâu xử lý tài liệu và kiểm chứng: chuẩn hóa bảng xuyên trang thành 29.775 bản ghi giúp giảm 6,5 lần độ trễ và triệt tiêu lỗi bịa số liệu.',
        stack: ['Python', 'PyTorch', 'BGE-M3', 'BGE-Reranker-v2-M3', 'Qwen2.5:7B', 'BM25 + RRF', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'PyMuPDF'],
        links: {
          github: 'https://github.com/zudoan/VietIrr-RAG',
          demo: 'https://desktop-j839hmi.tailbe0b4e.ts.net',
        },
      },
      {
        id: 'st-topokan',
        index: '02',
        shortName: 'ST-TopoKAN',
        title: 'Dự báo Phụ tải Điện nhận thức Không gian – Thời gian',
        category: 'CHUỖI THỜI GIAN & HỌC SÂU ĐỒ THỊ',
        year: '2025 – 2026',
        role: 'Thành viên nghiên cứu chính • Báo cáo ICT 2026',
        tagline: 'Mạng lai ST-TopoKAN 4 nhánh song song huấn luyện trên gần 6 năm dữ liệu vận hành SCADA thực tế.',
        summary:
          'Nghiên cứu trên 103.344 bản ghi vận hành thực tế của cụm trạm biến áp 224 Tân Hưng (Tây Ninh). Xây dựng pipeline tiền xử lý 3 giai đoạn khắc phục lỗi cảm biến vật lý và dịch chuyển phân phối, đồng thiết kế kiến trúc ST-TopoKAN đáp ứng vận hành thời gian thực.',
        metrics: [
          { label: 'Sai số WAPE TB', value: '10.10%', delta: 'Đáp ứng SCADA thực tế', positive: true },
          { label: 'Giảm sai số', value: '-24.6%', delta: 'So với KAN cơ sở', positive: true },
          { label: 'Dữ liệu SCADA thật', value: '103.344', delta: 'Gần 6 năm vận hành', positive: true },
          { label: 'Công bố khoa học', value: 'ICT 2026', delta: 'Chấp nhận & Báo cáo', positive: true },
        ],
        chartTitle: 'So sánh sai số dự báo (WAPE % — càng thấp càng tốt)',
        chartSubtitle: 'Đánh giá trên cụm trạm biến áp công cộng 224 Tân Hưng (Tây Ninh)',
        chartBars: [
          { label: 'Mô hình KAN cơ sở', value: 100, displayValue: '13.40%', note: 'Baseline Kolmogorov–Arnold' },
          { label: 'ST-TopoKAN (4 nhánh song song)', value: 75.4, displayValue: '10.10%', highlight: true, note: 'Giảm 24,6% sai số tương đối' },
        ],
        pipelineTitle: 'Tiền xử lý 3 giai đoạn + Kiến trúc 4 nhánh song song',
        pipeline: [
          {
            step: '01',
            title: 'Pipeline Tiền xử lý 3 giai đoạn',
            detail: 'Làm sạch sâu 103.344 bản ghi SCADA, loại bỏ lỗi cảm biến vật lý hệ thống và xử lý dịch chuyển phân phối.',
          },
          {
            step: '02',
            title: 'Nhánh Thời gian (GRU) & Đồ thị thưa',
            detail: 'GRU nắm bắt biến thiên phụ tải theo thời gian; bộ mã hóa đồ thị thưa học được mô hình hóa liên kết không gian giữa các trạm.',
          },
          {
            step: '03',
            title: 'KAN đa thang & Tự hồi quy',
            detail: 'KAN đa thang học quan hệ phi tuyến phức tạp kết hợp nhánh tự hồi quy tuyến tính giữ độ ổn định dự báo.',
          },
          {
            step: '04',
            title: 'Kiểm định vận hành SCADA',
            detail: 'Đạt WAPE trung bình 10,10%, đảm bảo tốc độ suy luận thời gian thực cho lưới điện thông minh.',
          },
        ],
        insight:
          'Bài toán chuỗi thời gian công nghiệp thường thất bại do nhiễu cảm biến hơn là thiếu tham số—kết hợp tiền xử lý 3 giai đoạn và mạng lai không gian–thời gian KAN giúp giảm 24,6% sai số WAPE.',
        stack: ['Python', 'PyTorch', 'KAN', 'GRU', 'Sparse Graph Encoder', 'Pandas', 'NumPy', 'SciPy', 'Scikit-Learn'],
        links: {
          paper: 'https://drive.google.com/file/d/1lro1nAFsGgg4q27OhF8m7SblfQ4mwW3b/view?usp=sharing',
          conference: 'https://ict2026.tgu.edu.vn/',
        },
      },
      {
        id: 'visoce',
        index: '03',
        shortName: 'ViSocE',
        title: 'Phân tích Cảm xúc Đa nhãn Nhận thức Ngữ cảnh trên Mạng Xã Hội',
        category: 'NLP TIẾNG VIỆT & XÂY DỰNG DATASET',
        year: '2025 – 2026',
        role: 'Thành viên nghiên cứu chính • Đồng tác giả ICT 2026',
        tagline: 'Bộ dữ liệu 20.765 bình luận tiếng Việt và kiến trúc PhoBERT Dual-Stream + KAN giải quyết điểm mù ngữ cảnh.',
        summary:
          'Xây dựng hệ quy tắc tất định (IF-THEN) và hoàn thiện bộ dữ liệu chuẩn ViSocE gồm 20.765 mẫu bình luận tiếng Việt (xử lý teencode, emoji, code-switching). Tham gia phát triển kiến trúc PhoBERT Dual-Stream tích hợp KAN và Multi-Vector Attention.',
        metrics: [
          { label: 'Điểm Macro-F1', value: '0.832', delta: 'Vượt các baseline NLP', positive: true },
          { label: 'Bộ dữ liệu ViSocE', value: '20.765', delta: 'Bình luận tiếng Việt', positive: true },
          { label: 'Bài toán đa nhãn', value: 'Multi-Label', delta: 'Nhận thức ngữ cảnh', positive: true },
          { label: 'Công bố khoa học', value: 'ICT 2026', delta: 'Kỷ yếu Hội thảo Quốc gia', positive: true },
        ],
        chartTitle: 'Hiệu năng mô hình & Quy mô dữ liệu',
        chartSubtitle: 'Khắc phục "điểm mù ngữ cảnh" trên bình luận mạng xã hội tiếng Việt',
        chartBars: [
          { label: 'PhoBERT Dual-Stream + KAN (ViSocE)', value: 83.2, displayValue: '0.832 F1', highlight: true, note: 'Macro-F1 đa nhãn nhận thức ngữ cảnh' },
          { label: 'Độ phủ chuẩn hóa Teencode / Emoji', value: 100, displayValue: '20.765 mẫu', note: 'Bộ benchmark chuẩn hóa hoàn chỉnh' },
        ],
        pipelineTitle: 'Kỹ nghệ Dữ liệu + Kiến trúc Dual-Stream',
        pipeline: [
          {
            step: '01',
            title: 'Hệ quy tắc IF-THEN & Tiền xử lý tiếng Việt',
            detail: 'Xử lý triệt để teencode, emoji và hiện tượng chêm tiếng Anh (code-switching) đặc thù trên mạng xã hội Việt Nam.',
          },
          {
            step: '02',
            title: 'Hoàn thiện bộ benchmark ViSocE (20.765 mẫu)',
            detail: 'Gán nhãn cảm xúc đa nhãn gắn liền với ngữ cảnh bài đăng gốc để tránh hiểu sai bình luận đứng độc lập.',
          },
          {
            step: '03',
            title: 'PhoBERT Dual-Stream + Multi-Vector Attention',
            detail: 'Mã hóa song song luồng bình luận và luồng ngữ cảnh, trích xuất sắc thái cảm xúc tinh tế bằng Multi-Vector Attention.',
          },
          {
            step: '04',
            title: 'Tích hợp mạng KAN phân loại đa nhãn',
            detail: 'Nâng cao khả năng biểu diễn phi tuyến ở tầng phân loại, đạt Macro-F1 0,832.',
          },
        ],
        insight:
          'Bình luận mạng xã hội tiếng Việt rất dễ bị hiểu sai nếu tách rời ngữ cảnh—kết hợp PhoBERT Dual-Stream với chuẩn hóa teencode bài bản giúp đạt Macro-F1 0,832.',
        stack: ['Python', 'PyTorch', 'Hugging Face', 'PhoBERT', 'KAN', 'Multi-Vector Attention', 'Xử lý NLP', 'Xây dựng Dataset'],
        links: {
          paper: 'https://drive.google.com/file/d/1CcU9-hatEGfVyWzw7NuTikAAafFHja8S/view?usp=sharing',
          conference: 'https://ict2026.tgu.edu.vn/',
        },
      },
    ],
  },
};
