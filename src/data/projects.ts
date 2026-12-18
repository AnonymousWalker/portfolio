export interface CaseStudySection { title: string; text: string }
export interface Project {
  id: string
  number: string
  title: string
  category: string
  description: string
  focus: string
  stack: string[]
  images: { src: string | null; alt: string; label: string; width?: number; height?: number }[]
  github?: string
  backendGithub?: string
  googlePlay?: string
  appStore?: string
  role: string
  reviewNote?: string
  architecture: string[]
  architecturePaths?: string[][]
  architectureLayout?: 'vertical'
  sections: CaseStudySection[]
  source?: { commit: string; files: string[] }
}

export const projects: Project[] = [
  {
    id: 'ats-system', number: '03', title: 'ATS System', category: 'Full-stack application',
    images: [
      { src: '/ATS-score.png', alt: 'ATS match score preview with a sample score and category breakdown', label: 'Match score preview', width: 998, height: 1575 },
    ],
    description: 'Making résumé and job-description matching transparent, with deterministic skill extraction and weighted scoring.',
    focus: 'API design · Data consistency · Explainable scoring',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'React'],
    github: 'https://github.com/AnonymousWalker/ats-system',
    role: 'Personal project. Specific ownership and contributions are awaiting confirmation.',
    architecture: ['React UI', 'Spring Boot API', 'Worker', 'PostgreSQL'],
    sections: [
      { title: 'Overview', text: 'A résumé–job description matcher. Users paste or upload a résumé, supply a job description, review extracted skills, and calculate a weighted match score. The implementation exposes matched and missing skills rather than only a single number.' },
      { title: 'Key engineering decisions', text: 'Skill extraction is deterministic. Required and preferred skills have different scoring weights, and a review step lets users correct labels before calculating a result. This keeps the scoring process inspectable; it also depends on the skill catalog and cannot capture every nuance of experience.' },
      { title: 'Data consistency', text: 'The analysis service uses transactional boundaries around creation, review, and deletion. Extracted and reviewed skills are stored separately. Scoring and catalog versions are saved alongside the result, making the calculation’s context explicit.' },
      { title: 'Temporary data', text: 'The public demo treats submitted data as temporary. Scheduled cleanup deletes expired analyses and unreferenced inputs. This is an implemented lifecycle policy, not a claim that the system is production-ready for sensitive applicant data.' },
      { title: 'Validation & current scope', text: 'The repository includes scoring and extraction unit tests, PostgreSQL-backed integration tests, and a browser journey. These were inspected for this case study, not executed as part of building this portfolio. The project is a matching demo rather than a complete recruiting platform.' },
      { title: 'Further exploration', text: 'An area to explore is how catalog coverage affects match quality. Any broader recruitment features or performance improvements should be evaluated separately rather than inferred from the current implementation.' },
    ],
    source: { commit: '6401e276ea12ec3a5b4954136766c638cfc917d8', files: ['src/main/java/com/example/atssystem/analysis/AnalysisService.java', 'src/main/java/com/example/atssystem/analysis/scoring/MatchScorer.java', 'src/main/java/com/example/atssystem/cleanup/TemporaryDataCleanupService.java'] },
  },
  {
    id: 'ai-draft-translation', number: '01', title: 'AI Document Translation', category: 'Translation web application',
    images: [
      { src: '/AI-doc-translation.png', alt: 'Document Translation Tool with language selection, file upload, and completed translation jobs', label: 'Translation workspace', width: 1278, height: 900 },
      { src: '/AI-doc-icon.png', alt: 'AI Document Translation app icon with Latin and Japanese characters', label: 'App icon', width: 512, height: 512 },
    ],
    description: 'An interface for text and batch translation, with language selection, preserved terms, and progress tracking for long-running jobs.',
    focus: 'Async workflows · API integration · Translation UX',
    stack: ['React', 'TypeScript', 'Material UI', 'Python', 'FastAPI', 'SQLite'],
    github: 'https://github.com/Bible-Translation-Tools/ai-draft-translation',
    backendGithub: 'https://github.com/Bible-Translation-Tools/ai-server-translation',
    role: 'Built and deployed an AI document translation web application and cloud services in 2025, supporting DOCX, PDF, and text files.',
    architectureLayout: 'vertical',
    architecture: ['Client', 'API server', 'Durable Queue', 'Background worker', 'Translation engine', 'Results & download'],
    sections: [
      { title: 'Overview', text: 'A React and TypeScript interface paired with a Python and FastAPI backend and SQLite persistence. Users can translate text or submit multiple files to one or more target languages. A shared NLLB TranslationEngine powers document-specific translators behind a background job workflow.' },
      { title: 'Long-running workflows', text: 'The frontend API client uses a five-minute request timeout. Batch submission returns a job identifier and status URL; a custom queue hook polls status, tracks progress, and stops polling when a job completes, fails, or encounters an error.' },
      { title: 'Key engineering decisions', text: 'Batch files and language metadata are sent as multipart form data. A preserved-words glossary is included in job metadata. The client tracks job state separately from the submission form, so users can follow previously submitted work.' },
      { title: 'Frontend–backend connection', text: 'Clients send multipart file uploads and JSON metadata to POST /jobs. FastAPI validates the file types and metadata, creates a job identifier, saves inputs in a per-job directory, and records the queued job in SQLite. The browser polls GET /jobs/{job_id} for status and downloads the completed artifact from GET /jobs/{job_id}/result.' },
      { title: 'Background processing', text: 'FastAPI starts a single worker thread on startup. Jobs are queued in a persistent SQLite table; the worker claims queued jobs and updates their status to processing. The processing pipeline submits a ClearML queue placeholder and waits for the GPU queue placeholder to move before running the translation work.' },
      { title: 'Translation & results', text: 'Inputs are grouped by document type: USFM, DOCX, PPTX, XLSX, and PDF. Document-specific translators use the shared TranslationEngine to load the NLLB model, tokenize content, and generate translated output on the GPU. Translated files are written to the job’s outputs directory; multi-file or multi-language results are packaged as a ZIP. The server records the result path and marks the job completed.' },
      { title: 'Storage & execution trade-offs', text: 'A persistent SQLite table holds the job queue and job state, while the file system holds uploaded inputs and translated outputs. The browser separately retains job-tracking metadata in localStorage. A single worker processes the persistent queue. Queue records survive process restarts; recovery of interrupted translations and parallel job execution are separate concerns.' },
      { title: 'Persistence trade-off', text: 'Job metadata is stored in localStorage and restored on reload. This restores job tracking, not original file contents: restored file objects retain names and sizes but do not contain the uploaded bytes. That distinction matters when considering retries and recovery.' },
      { title: 'Current scope & validation', text: 'The repository contains frontend tests for the batch translation page. Those tests were inspected, not run for this portfolio. My work included building and deploying the web application and cloud services. No translation-quality benchmarks or reliability metrics are claimed here.' },
    ],
    source: { commit: '70ba39bb2ffbf05b395fb8b8e3bfec4360840d6e', files: ['src/api/translate.ts', 'src/hooks/useJobQueue.ts', 'src/pages/BatchTranslatePage.tsx'] },
  },
  {
    id: 'biel-mobile-app', number: '02', title: 'BIEL Mobile App', category: 'Mobile reading application',
    images: [
      { src: '/biel1.webp', alt: 'BIEL Scripture reader showing Genesis with verse highlighting and audio playback controls', label: 'Reading and audio', width: 1080, height: 2400 },
      { src: '/biel2.webp', alt: 'BIEL book list with options to download Scripture and audio for offline use', label: 'Offline downloads', width: 1080, height: 2400 },
    ],
    description: 'A Scripture reading and listening app with downloadable content, offline fallback, and chapter-level audio playback.',
    focus: 'Offline data · Mobile architecture · Audio playback',
    stack: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
    github: 'https://github.com/Bible-Translation-Tools/BIEL-mobile-app',
    googlePlay: 'https://play.google.com/store/apps/details?id=org.bibletranslationtools.biel',
    appStore: 'https://apple.co/4ASETVt',
    role: 'Owned and built the app end to end, including its architecture, Scripture reader, offline downloads, and audio playback.',
    architecture: ['Expo reader', 'API / local fallback', 'SQLite + files'],
    sections: [
      { title: 'Overview', text: 'An Expo and React Native mobile app for reading Scripture and listening to chapter audio. Expo Router organizes screens, while service modules handle content retrieval, downloads, and audio playback.' },
      { title: 'Offline architecture', text: 'Metadata and indexes are stored in SQLite; content payloads are stored in the file system. Scripture and audio have independent download paths. Text reads try the network first and fall back to downloaded content when the request fails.' },
      { title: 'Audio playback', text: 'Audio resolution checks for a local chapter file before fetching a remote streaming URL. Optional cue data maps timestamps to verses. Missing cues limit verse-level navigation without preventing basic playback.' },
      { title: 'Key engineering decisions', text: 'Downloads and playback are separate concerns: downloads populate local storage, and playback reads a local URI or a remote URL. The source also handles native media notifications and the difference between the visible chapter and the chapter currently loaded by the audio player.' },
      { title: 'Trade-offs & current scope', text: 'Offline access depends on content having been downloaded. Network-first text favors fresh data, while local-first audio avoids fetching an existing download. The repository includes reader and offline-audio tests; these were inspected, not executed as part of this portfolio. No usage or performance metrics are claimed.' },
    ],
    source: { commit: '2f123ba55c4a0cb9f070875096b98d79c1bec8af', files: ['src/api/services/reader.ts', 'src/api/services/audio.ts', 'src/db/schema.ts', 'docs/offline-mode.md', 'docs/chapter-audio.md'] },
  },
  {
    id: 'greek-room', number: '04', title: 'Greek Room', category: 'Event-driven processing pipeline',
    images: [
      { src: '/greek-room-pipeline.png', alt: 'Flow diagram showing a new event passing through Azure Service Bus, a Python worker, analysis and rendering, and Blob Storage', label: 'Event processing pipeline', width: 1062, height: 1482 },
    ],
    description: 'Turning manually run repository analysis and alignment scripts into an event-driven pipeline for long-running jobs.',
    focus: 'Azure Service Bus · Async workers · Reliable delivery',
    stack: ['Python', 'Azure Service Bus', 'asyncio', 'Docker', 'S3-compatible object storage'],
    github: 'https://github.com/WycliffeAssociates/greek-room/tree/aw/dev/pipeline-worker',
    role: 'Built a Python worker to automate the existing Greek Room analysis and alignment workflow from repository events.',
    architecture: ['New Content Event', 'Azure Service Bus', 'Async Python worker', 'Analysis & Rendering', 'Blob Storage'],
    architecturePaths: [
      ['New Content Event', 'Azure Service Bus', 'Async Python worker', 'Analysis & Rendering', 'Blob Storage'],
      ['Client request', 'GET /view/{user}/{repo}', 'FastAPI view route', 'Blob Storage', 'HTML response to client'],
    ],
    sections: [
      { title: 'From manual scripts to events', text: 'Greek Room already had command-line tools for repository analysis and alignment, but running each step required manual coordination. I connected repository events to a long-running Python worker through an Azure Service Bus topic and subscription, so relevant updates could trigger the pipeline automatically.' },
      { title: 'Async Service Bus, synchronous tools', text: 'The worker uses the asynchronous Azure Service Bus client to receive messages and manage the subscription. Rather than rewrite the existing analysis and file-processing scripts, I ran their blocking work in background threads with asyncio.to_thread, keeping the event loop available for message handling and lock renewal.' },
      { title: 'Long-running message locks', text: 'Repository processing can take 15 to 20 minutes. The worker registers messages with AutoLockRenewer and allows renewal for up to an hour, keeping the message locked while the existing analysis and alignment steps run.' },
      { title: 'Acknowledgement and retries', text: 'The worker completes a Service Bus message only after processing succeeds. On failure, it abandons the message so Service Bus can deliver it again. This creates at-least-once processing: a job may run more than once, so storage writes and other side effects need to tolerate redelivery.' },
      { title: 'Serving generated HTML', text: 'The frontend requests GET /view/{user}/{repo}. The FastAPI view route checks and fetches the generated HTML from Blob Storage, then serves it to the client. Alignment pages are resolved from the stored index and zip archive before returning the requested HTML.' },
      { title: 'Results and execution boundary', text: 'For relevant repository events, the worker downloads and extracts the repository, runs the existing analysis and alignment workflow, and uploads generated artifacts to object storage. Temporary files are cleaned up after processing. Failures during analysis or upload flow back to message handling and trigger retry behavior.' },
    ],
    source: { commit: '1bc5da3fdd4e9f71bc6d0d8cc55c2ea3c16f290f', files: ['pipeline-worker/main.py', 'pipeline-worker/service_bus.py', 'pipeline-worker/alignment_pipeline.py', 'utilities/api_utils.py'] },
  },
  {
    id: 'senzy', number: '05', title: 'Senzy', category: 'Peer-to-peer payments sandbox',
    images: [
      { src: '/senzy-dashboard.png', alt: 'Senzy mobile dashboard showing a simulated balance, Activity, Funding, Profile, and the Pay form', label: 'Payments dashboard', width: 413, height: 769 },
      { src: '/senzy-flow.svg', alt: 'Diagram showing web and mobile clients calling the ASP.NET Core API, financial modules coordinating Wallets and Ledger in a PostgreSQL transaction, then committed outbox events reaching notification and activity history', label: 'Payment and event flow', width: 1200, height: 650 },
    ],
    description: 'A web and mobile payments sandbox exploring trustworthy payment flows, durable ledger behavior, and a people-first social payments experience.',
    focus: 'Financial invariants · Idempotency · Modular architecture',
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'PostgreSQL', 'React', 'TypeScript', 'Expo'],
    github: 'https://github.com/AnonymousWalker/senzy',
    role: 'Personal project. Specific ownership and contributions are awaiting confirmation.',
    architecture: ['Web / mobile clients', 'ASP.NET Core API', 'Payments & funding modules', 'Wallets + ledger', 'PostgreSQL transaction'],
    architecturePaths: [
      ['Web / mobile clients', 'ASP.NET Core API', 'Payments & funding modules', 'Wallets + ledger', 'PostgreSQL transaction'],
      ['Committed outbox event', 'Notification handlers', 'Activity & delivery history'],
    ],
    sections: [
      { title: 'Overview', text: 'Senzy is a web and mobile sandbox for peer-to-peer payments. It brings together activity, payments, requests, funding, and wallet controls across React and TypeScript web and Expo mobile clients, backed by an ASP.NET Core modular monolith and PostgreSQL.' },
      { title: 'One transaction for financial state', text: 'Payments and funding coordinate wallet movement, ledger posting, their business records, idempotency outcomes, and outbox events inside one PostgreSQL transaction. The system acknowledges success after commit. Ledger entries are immutable once posted; corrections use linked compensating transactions.' },
      { title: 'Safe retries and asynchronous delivery', text: 'Scoped idempotency keys and request fingerprints let the API recognize retries and reject conflicting reuse. Notification work is recorded through a durable outbox and delivered at least once, with per-consumer state and deduplication. This keeps external delivery outside the financial transaction while preserving an inspectable retry path.' },
      { title: 'Modular monolith boundaries', text: 'The API host composes feature modules in one deployable application. Payments and Funding own their transaction workflows, Wallets coordinates policy and movement, and Ledger owns accounting postings. Shared OpenAPI contracts and runtime validation connect web and mobile clients to the versioned API.' },
      { title: 'Sandbox boundary', text: 'All balances, funding sources, payments, and reconciliation records are simulated. Banking uses a development-only in-memory stub; the system does not connect to real banks or move money. Durable provider-transfer records are reconciliation fixtures, not settlement evidence.' },
      { title: 'Current scope', text: 'The repository includes API, identity, ownership, ledger, and integration tests, plus controlled backend load-test reports. These were inspected for this case study, not run as part of this portfolio. Reported measurements belong to specific test setups and are not presented here as general production capacity.' },
    ],
    source: { commit: '752b990151f98af2202106ee5129be66e69c5f9a', files: ['README.md', 'docs/BACKEND_ARCHITECTURE.md', 'api-server/Program.cs'] },
  },
]

projects.sort((a, b) => a.number.localeCompare(b.number))
