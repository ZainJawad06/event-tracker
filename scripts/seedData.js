"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskModel = exports.SEED_TASKS = void 0;
exports.seed = seed;
const mongoose_1 = __importStar(require("mongoose"));
const dotenv = __importStar(require("dotenv"));
const path = __importStar(require("path"));
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../server/.env') });
exports.SEED_TASKS = [
    // ── HALL A (West End Court) ────────────────────────────────────────────────
    {
        taskTitle: 'Delegate Registration & Seating',
        teamLead: 'Delegate Registration Team',
        teamName: '',
        hall: 'Hall A',
        idealTime: '08:30',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'RACEx360 2026 Opening Ceremony',
        teamLead: 'Dr. P. Shyama Raju, Chancellor, REVA University',
        teamName: '',
        hall: 'Hall A',
        idealTime: '09:30',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Official RACE360 Technology Outlook Book Release',
        teamLead: 'All Dignitaries',
        teamName: '',
        hall: 'Hall A',
        idealTime: '10:15',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: "Building India's AI-Native Enterprise: From Generative AI to Autonomous Intelligence",
        teamLead: 'Ankush Sabharwal, Founder & CEO, BharatGPT',
        teamName: '',
        hall: 'Hall A',
        idealTime: '10:20',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Building the Autonomous Enterprise: From AI Adoption to Secure, Scalable Intelligence',
        teamLead: 'Renil Komitla, Founder & CEO, Terralogic',
        teamName: '',
        hall: 'Hall A',
        idealTime: '10:50',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Building Before the Curve: From NFC Payments to the Post-Quantum Enterprise',
        teamLead: 'Jorge Fernandes, Chairman, CEO & Co-Founder, iBlades.ai',
        teamName: '',
        hall: 'Hall A',
        idealTime: '11:10',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Panel 1 - GenAI & Agentic AI: Beyond the Chatbot: Building AI Agents That Deliver Business Outcomes',
        teamLead: 'Soumik Ghosh (The Economic Times)',
        teamName: '',
        hall: 'Hall A',
        idealTime: '12:00',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Digital Forensics Playbook',
        teamLead: 'Nishant Krishna, Executive Director, Visiminds',
        teamName: '',
        hall: 'Hall A',
        idealTime: '14:00',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Panel 2 - Cloud & Platform Engineering: The AI-Native Cloud: Platforms for Agents, GPUs and Always-On Intelligence',
        teamLead: 'Vaishnavi Desai (The Economic Times)',
        teamName: '',
        hall: 'Hall A',
        idealTime: '14:05',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Fireside Chat - DeepTech: Beyond AI: Quantum, Space & the Next Security Frontier',
        teamLead: 'Vaishnavi Desai (The Economic Times)',
        teamName: '',
        hall: 'Hall A',
        idealTime: '14:55',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Panel 3 - Cybersecurity in the AI Era: AI versus AI: Defending the Autonomous Enterprise',
        teamLead: 'Soumik Ghosh (The Economic Times)',
        teamName: '',
        hall: 'Hall A',
        idealTime: '15:30',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Fireside Chat - Sustainability Beyond Compliance: Building the Intelligent, Low-Carbon Enterprise',
        teamLead: 'Vaishnavi Desai (The Economic Times)',
        teamName: '',
        hall: 'Hall A',
        idealTime: '16:35',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'From Boardroom to Bharat: Delivering AI at Population Scale',
        teamLead: 'Gautham Krishnamurthy, Head of Product, Consumer Platform, PhonePe',
        teamName: '',
        hall: 'Hall A',
        idealTime: '17:10',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Key Insights, Audience Pulse & What Next',
        teamLead: 'Dr. J. B. Simha, Chief Mentor, AI, REVA University',
        teamName: '',
        hall: 'Hall A',
        idealTime: '17:30',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Audience Winner Announcements · Recognition of Partners, Organising Team & Volunteers',
        teamLead: 'Dr. Shinu Abhi, Director, Corporate Training, RACE, REVA University',
        teamName: '',
        hall: 'Hall A',
        idealTime: '17:45',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Opening of the Top 10 Women Tech Leaders India Awards 2026',
        teamLead: 'All Dignitaries',
        teamName: '',
        hall: 'Hall A',
        idealTime: '18:35',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Jury Remarks, Awards Unveiling & Coffee-Table Book Release',
        teamLead: 'Deepa Seshadri, Rama Kini, Latha Chembrakalam, Dr. Ram Kumar G, Sandeep Vijayaraghavan',
        teamName: '',
        hall: 'Hall A',
        idealTime: '18:45',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Presidential Remarks',
        teamLead: 'Dr. P. Shyama Raju, Chancellor, REVA University',
        teamName: '',
        hall: 'Hall A',
        idealTime: '18:55',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Presentation of the Top 10 Women Tech Leaders India Awards 2026',
        teamLead: '2026 Awardees',
        teamName: '',
        hall: 'Hall A',
        idealTime: '19:00',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Felicitation of Past Award Winners',
        teamLead: 'Past Winners, Women Tech Leaders India Awards',
        teamName: '',
        hall: 'Hall A',
        idealTime: '19:40',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Vote of Thanks',
        teamLead: 'Dr. Shinu Abhi, RACE, REVA University',
        teamName: '',
        hall: 'Hall A',
        idealTime: '19:55',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    // ── HALL B (Grand Ballroom - Hall B) ───────────────────────────────────────
    {
        taskTitle: 'Unified Security Solution: FlyView, Identity, Data, AI & Cloud Security',
        teamLead: 'Sandeep Vijayaraghavan, EVP - Cybersecurity and Cloud - Terralogic Inc.',
        teamName: '',
        hall: 'Hall B',
        idealTime: '12:00',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Live Enterprise Cyber Resilience: The NetTron Solution (GuardTron & ManoTron)',
        teamLead: 'Jorge Fernandes & Ashok Kavichandran, Founders, iBlades.ai',
        teamName: '',
        hall: 'Hall B',
        idealTime: '12:30',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Governing Agentic AI at Enterprise Scale: Docker AI Governance & Software Supply-Chain Security',
        teamLead: 'Sundar Vedaraman, Sr. Technical Account Manager, Docker',
        teamName: '',
        hall: 'Hall B',
        idealTime: '14:10',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Sovereign Cloud, AI Security: Cosol Cloud & Cosol AI Security',
        teamLead: 'Kirankumar H B, Head – Alliances & Technology, Cosol',
        teamName: '',
        hall: 'Hall B',
        idealTime: '14:30',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Unified Security across VMs & Containers: Nutanix Flow',
        teamLead: 'Amit Gupta, Sr. Product Manager, Nutanix',
        teamName: '',
        hall: 'Hall B',
        idealTime: '14:50',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'See Everything, Fear Nothing: NetWitness SOC Platform',
        teamLead: 'Sanyum Sharma, Senior SE India, NetWitness India',
        teamName: '',
        hall: 'Hall B',
        idealTime: '15:10',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Intelligence X Compounded: The Intelligence X Compound Suite',
        teamLead: 'Vinay Tadimalla, Director Technology | Srividya Athresh, Head, CRM, TSMT',
        teamName: '',
        hall: 'Hall B',
        idealTime: '15:25',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Code Scanning & Vulnerability Assessment: Visiminds Ivy (Ivy Lens & Ivy Insight)',
        teamLead: 'Nishant Krishna, Executive Director, Visiminds',
        teamName: '',
        hall: 'Hall B',
        idealTime: '15:40',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Build Secure Software in an AI Era: CleanStart Hardened Container Images',
        teamLead: 'Dhanush VM, Solution Architect, CleanStart',
        teamName: '',
        hall: 'Hall B',
        idealTime: '15:55',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Astrikos AI Platform: SAP Platform, Industrial Intelligence',
        teamLead: 'Ali Sadhik Shaik, Chief Product Officer, Astrikos AI',
        teamName: '',
        hall: 'Hall B',
        idealTime: '16:10',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Non-Human Identities Are Taking Over Your Enterprise',
        teamLead: 'Jothiram Selvam & Fizer Khan, CEO & CTO, NamLabs Technologies',
        teamName: '',
        hall: 'Hall B',
        idealTime: '16:25',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Accelerating Enterprise AI with HPE Compute: HPE Compute + AI',
        teamLead: 'Neha Khan, Business Development Executive, Care Point',
        teamName: '',
        hall: 'Hall B',
        idealTime: '16:40',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    // ── HALL C (Grand Ballroom - Hall C) ───────────────────────────────────────
    {
        taskTitle: 'Brief conversations that create lasting Impact',
        teamLead: 'Senior Leaders Roundtable',
        teamName: '',
        hall: 'Hall C',
        idealTime: '14:10',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
    {
        taskTitle: 'Flash Mentoring · Pre-Book Required',
        teamLead: 'Industry Leaders & Mentors',
        teamName: '',
        hall: 'Hall C',
        idealTime: '15:30',
        presentedTime: null,
        statusReason: 'not_started',
        comment: '',
        updatedAt: null,
    },
];
const taskSchema = new mongoose_1.Schema({
    taskTitle: { type: String, required: true },
    teamLead: { type: String, required: true },
    teamName: { type: String, default: '' },
    hall: { type: String, enum: ['Hall A', 'Hall B', 'Hall C'], required: true },
    idealTime: { type: String, required: true },
    presentedTime: { type: String, default: null },
    statusReason: {
        type: String,
        enum: ['on_time', 'delayed', 'postponed', 'swapped', 'not_started'],
        default: 'not_started',
    },
    comment: { type: String, default: '' },
    updatedAt: { type: Date, default: null },
});
exports.TaskModel = mongoose_1.default.models.Task || (0, mongoose_1.model)('Task', taskSchema, 'tasks');
async function seed() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        console.error('Error: MONGODB_URI environment variable is not set.');
        console.error('Please set MONGODB_URI in .env or environment before seeding.');
        process.exit(1);
    }
    try {
        console.log('Connecting to MongoDB Atlas...');
        await mongoose_1.default.connect(uri);
        console.log('Connected successfully.');
        console.log('Clearing existing tasks in collection...');
        await exports.TaskModel.deleteMany({});
        console.log(`Inserting ${exports.SEED_TASKS.length} tasks...`);
        const result = await exports.TaskModel.insertMany(exports.SEED_TASKS);
        console.log(`Successfully seeded ${result.length} tasks into the 'tasks' collection!`);
        const summaryByHall = {};
        for (const t of result) {
            summaryByHall[t.hall] = (summaryByHall[t.hall] || 0) + 1;
        }
        console.log('--- Seeding Summary ---');
        console.table(summaryByHall);
        await mongoose_1.default.disconnect();
        console.log('Disconnected from MongoDB Atlas.');
    }
    catch (error) {
        console.error('Error during database seeding:', error);
        process.exit(1);
    }
}
if (require.main === module) {
    seed();
}
