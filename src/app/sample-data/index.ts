import type {
  ChatMessage,
  CurriculumChat,
  Topic,
  User,
  Curriculum,
} from "../types";

const users: User[] = [
  { id: "user", role: "teacher", name: "Teacher" },
  { id: "ai", role: "ai", name: "CDSS" },
];

const topics: Topic[] = [
    { id: 1, name: "Cardiology" },
    { id: 2, name: "Pharmacology" },
    { id: 3, name: "Neurology" },
    { id: 4, name: "Anatomy" },
];

const curriculumChats: CurriculumChat[] = [
  {
    id: 1,
    title: "Foundational Concepts in Cardiology",
    topic: topics[0],
    createdAt: new Date("2024-11-27T10:00:00"),
    updatedAt: new Date("2024-11-27T10:15:00"),
    messages: [],
  },
  {
    id: 2,
    title: "Neuropharmacology and Synaptic Transmission",
    topic: topics[1],
    createdAt: new Date("2024-11-28T11:00:00"),
    updatedAt: new Date("2024-11-28T11:20:00"),
    messages: [],
  },
    {
    id: 3,
    title: "Approaching Clinical Neurology: Exams, Imaging & Core Diseases",
    topic: topics[2],
    createdAt: new Date("2024-11-27T09:00:00"),
    updatedAt: new Date("2024-11-27T09:07:30"),
    messages: [],
  },
      {
    id: 4,
    title: "Integrated Anatomy Learning: Regions, Clinical Correlations & Tools",
    topic: topics[3],
    createdAt: new Date("2024-11-27T09:10:00"),
    updatedAt: new Date("2024-11-27T09:15:45"),
    messages: [],
  },
  
];

const curriculums: Curriculum[] = [
  {
    id: 1,
    title: "Intro to Clinical Neurology",
    department: "Medicine",
    createdAt: new Date("2024-11-01T09:00:00"),
    updatedAt: new Date("2024-11-10T18:00:00"),
    modules: [
      {
        id: "mod-1",
        name: "Neuroanatomy Basics",
        objectives: ["Understand brain regions", "Recognize CNS structures"],
        durationHours: 4,
        references: [
          {
            id: 1,
            title: "Essential Clinical Neuroanatomy",
            authors: "J.H. Martin",
            year: 2020,
            journal: "Neuro Review",
            doi: "10.1234/nr.2020.456",
            link: "https://example.com/neuroanatomy.pdf",
          },
        ],
      },
    ],
  },
];

const chatMessages: { id: number; messages: ChatMessage[] }[] = [
  {
    id: 1, 
    messages: [
      {
        id: "msg-1-1",
        content: "I'm about to begin the cardiology block. What major systems or pathologies are most important to understand first?",
        timestamp: new Date("2024-11-27T08:00:00"),
        role: "user",
      },
      {
        id: "msg-1-2",
        content: "Start with a deep understanding of cardiac anatomy and physiology—especially the cardiac cycle, conduction system, and coronary circulation. These form the basis for understanding arrhythmias and ischemic diseases.",
        timestamp: new Date("2024-11-27T08:01:30"),
        role: "ai",
      },
      {
        id: "msg-1-3",
        content: "Will we study diagnostic tools like ECG or echocardiograms early on?",
        timestamp: new Date("2024-11-27T08:03:00"),
        role: "user",
      },
      {
        id: "msg-1-4",
        content: "Absolutely. ECG interpretation is a cornerstone skill. You’ll learn how to recognize common patterns such as atrial fibrillation, ventricular tachycardia, and signs of myocardial infarction. Echo basics will also be introduced, especially to visualize valve function and wall motion.",
        timestamp: new Date("2024-11-27T08:04:30"),
        role: "ai",
      },
      {
        id: "msg-1-5",
        content: "What about treatment principles—do we cover pharmacology and interventions too?",
        timestamp: new Date("2024-11-27T08:06:00"),
        role: "user",
      },
      {
        id: "msg-1-6",
        content: "Yes, you’ll cover pharmacologic treatments like beta blockers, ACE inhibitors, and anticoagulants, along with interventional strategies such as stenting and CABG. Evidence-based guidelines are often emphasized, particularly for heart failure and acute coronary syndromes.",
        timestamp: new Date("2024-11-27T08:07:30"),
        role: "ai",
      }
    ]
  },
  {
    id: 2, 
    messages: [
      {
        id: "msg-2-1",
        content: "Pharmacology seems overwhelming. How should I approach studying drug classifications effectively?",
        timestamp: new Date("2024-11-27T08:10:00"),
        role: "user",
      },
      {
        id: "msg-2-2",
        content: "A good strategy is to group drugs by their mechanism of action and therapeutic use. For example, in antihypertensives: group ACE inhibitors, ARBs, calcium channel blockers, etc. Knowing prototypes in each class helps remember side effects and contraindications.",
        timestamp: new Date("2024-11-27T08:11:30"),
        role: "ai",
      },
      {
        id: "msg-2-3",
        content: "Are there key drug classes that are especially emphasized in exams or clinical use?",
        timestamp: new Date("2024-11-27T08:12:45"),
        role: "user",
      },
      {
        id: "msg-2-4",
        content: "Definitely. Focus heavily on antimicrobials, cardiovascular drugs, CNS medications (like antidepressants and antipsychotics), and endocrine therapies such as insulin and thyroid hormones. These are common in both exams and clinical rotations.",
        timestamp: new Date("2024-11-27T08:14:00"),
        role: "ai",
      },
      {
        id: "msg-2-5",
        content: "Do we also study things like drug metabolism and interactions in detail?",
        timestamp: new Date("2024-11-27T08:15:15"),
        role: "user",
      },
      {
        id: "msg-2-6",
        content: "Yes. Pharmacokinetics and pharmacodynamics are core foundations. You'll study how drugs are absorbed, metabolized (especially by cytochrome P450 enzymes), and excreted. Understanding interactions—like warfarin metabolism—is essential for clinical safety.",
        timestamp: new Date("2024-11-27T08:16:30"),
        role: "ai",
      }
    ]
  },
  {
    id: 3, 
    messages: [
      {
        id: "msg-3-1",
        content: "I'm starting the neurology module next week. What foundational topics should I focus on first?",
        timestamp: new Date("2024-11-27T09:00:00"),
        role: "user",
      },
      {
        id: "msg-3-2",
        content: "Start with neuroanatomy—brainstem, spinal cord, cerebrum, cranial nerves. Then focus on functional systems: motor pathways, sensory tracts, and cortical functions.",
        timestamp: new Date("2024-11-27T09:01:30"),
        role: "ai",
      },
      {
        id: "msg-3-3",
        content: "Are there specific conditions or diagnostic skills we’ll be expected to learn?",
        timestamp: new Date("2024-11-27T09:03:00"),
        role: "user",
      },
      {
        id: "msg-3-4",
        content: "Yes. Stroke, epilepsy, Parkinson’s, multiple sclerosis, and dementia are commonly emphasized. Diagnostic skills include neurologic examination, localizing lesions, and basic CT/MRI interpretation.",
        timestamp: new Date("2024-11-27T09:04:30"),
        role: "ai",
      },
      {
        id: "msg-3-5",
        content: "Are there any clinical tools or frameworks I should use for studying these conditions?",
        timestamp: new Date("2024-11-27T09:06:00"),
        role: "user",
      },
      {
        id: "msg-3-6",
        content: "Try using clinical vignettes and flowcharts. Neurology is often about pattern recognition. Also, practice localizing lesions based on symptoms. Tools like the NIH Stroke Scale or Mini-Mental State Exam (MMSE) are frequently taught.",
        timestamp: new Date("2024-11-27T09:07:30"),
        role: "ai",
      }
    ]
  },
  {
    id: 4, 
    messages: [
      {
        id: "msg-4-1",
        content: "How is anatomy taught in medical school, and what's the best way to study it efficiently?",
        timestamp: new Date("2024-11-27T09:10:00"),
        role: "user",
      },
      {
        id: "msg-4-2",
        content: "Anatomy is typically taught regionally—starting with limbs, then thorax, abdomen, pelvis, and finally head and neck. It includes lectures, lab dissections (or virtual), and clinical correlations. You’ll also learn histology and embryology.",
        timestamp: new Date("2024-11-27T09:11:15"),
        role: "ai",
      },
      {
        id: "msg-4-3",
        content: "Are there any tools or apps you recommend for learning anatomy better?",
        timestamp: new Date("2024-11-27T09:12:30"),
        role: "user",
      },
      {
        id: "msg-4-4",
        content: "Yes—3D anatomy apps like Complete Anatomy, Visible Body, or TeachMeAnatomy are extremely helpful. Many students also use Anki flashcards with spaced repetition for memorizing structures and functions.",
        timestamp: new Date("2024-11-27T09:13:45"),
        role: "ai",
      },
      {
        id: "msg-4-5",
        content: "Is anatomy clinically integrated from the beginning?",
        timestamp: new Date("2024-11-27T09:14:30"),
        role: "user",
      },
      {
        id: "msg-4-6",
        content: "Increasingly, yes. Clinical anatomy is emphasized through radiology (X-rays, CT scans), surface landmarks, and case-based learning. For example, you'll learn about anatomical causes of hernias, fractures, and nerve entrapments while studying each region.",
        timestamp: new Date("2024-11-27T09:15:45"),
        role: "ai",
      }
    ]
  }
];

const createNewCurriculumChat = (
  title: string,
  topic: Topic
): CurriculumChat => ({
  id: Date.now(),
  title,
  topic,
  createdAt: new Date(),
  updatedAt: new Date(),
  messages: [],
});

const addMessageToCurriculumChat = (
  chat: CurriculumChat,
  content: string,
  role: string
): CurriculumChat => ({
  ...chat,
  messages: [
    ...chat.messages,
    {
      id: `msg-${Date.now()}`,
      content,
      timestamp: new Date(),
      role,
    },
  ],
  updatedAt: new Date(),
});

const sampleData = {
  users,
  topics,
  curriculumChats,
  chatMessages,
  curriculums,
};

export {
  sampleData,
  createNewCurriculumChat,
  addMessageToCurriculumChat,
};
