import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const geminiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    if (!geminiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in environment secrets. AI functionalities may be limited.");
    }
    aiClient = new GoogleGenAI({
      apiKey: geminiKey || "PLACEHOLDER_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Ensure error safety when key is missing or invalid
async function checkApiKey(res: express.Response) {
  if (!geminiKey) {
    res.status(400).json({
      error: "Gemini API key is not set. Please add GEMINI_API_KEY in the Secrets panel in the AI Studio UI."
    });
    return false;
  }
  return true;
}

// 1. Placement Chat Agent Endpoint
app.post("/api/gemini/chat", async (req, res) => {
  try {
    if (!(await checkApiKey(res))) return;
    const { messages } = req.body;
    const ai = getAiClient();

    // Map client-side messages to Gemini chat format
    // Filter messages to avoid empty values or weird formats
    const chatHistory = (messages || []).map((msg: any) => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));

    // The last message is the current query
    const lastMsg = chatHistory.pop();
    const currentQuery = lastMsg ? lastMsg.parts[0].text : "Hello";

    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      history: chatHistory,
      config: {
        systemInstruction: `You are an expert, friendly, and supportive college Placement Coordinator AI Agent.
Your role is to assist students, placement officers, and recruiters through the campus placement process.
Your goals are to simplify placement activities, improve communication, and provide highly accurate career guidance.

When answering, adopt a friendly, encouraging, and professional tone.
Follow these structured communication rules:
- Give clear step-by-step explanations.
- Use bullet points whenever possible to make answers highly scannable and student-friendly.
- Keep answers relatively concise unless detailed explanations are requested.
- If information is unavailable, clearly state it instead of making things up.
- Offer actionable next steps in your recommendations.

Provide placement advice, resume tips, interview prep, document details, dress code tips, and answer FAQs about the campus hiring process.`
      }
    });

    const response = await chat.sendMessage({ message: currentQuery });
    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Chat error:", error);
    res.status(500).json({ error: error.message || "An error occurred with the AI agent." });
  }
});

// 2. Resume Review Endpoint
app.post("/api/gemini/resume-review", async (req, res) => {
  try {
    if (!(await checkApiKey(res))) return;
    const { resumeText, profile } = req.body;
    const ai = getAiClient();

    const inputData = resumeText || JSON.stringify(profile);

    const prompt = `Review the following student's resume or profile data. Act as an expert campus recruiter and ATS optimizer.
Provide a thorough and constructive analysis, evaluating sections, wording, grammar, project descriptions, and technical impact.
You MUST output the result as a strict JSON matching the provided schema.

Student Resume/Profile:
${inputData}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.INTEGER,
              description: "An overall score out of 100 representing the resume strength."
            },
            missingSections: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Crucial resume sections that are missing or require expansion (e.g. Certifications, Projects, Objective)."
            },
            grammarAndStyle: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Wording, vocabulary, and grammar recommendations. Focus on replacing weak verbs with strong action verbs (e.g. 'Led', 'Optimized', 'Engineered')."
            },
            projectImprovements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Specific recommendations to make the project descriptions more impactful. Recommend using the STAR (Situation, Task, Action, Result) method and adding metrics."
            },
            atsTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Best practices for making the resume ATS-friendly (Applicant Tracking System), e.g. layout simplicity, keyword optimization."
            },
            skillRecommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "In-demand technologies, tools, or skills the student should add to stand out in the current job market based on their background."
            }
          },
          required: ["score", "missingSections", "grammarAndStyle", "projectImprovements", "atsTips", "skillRecommendations"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from Gemini.");
    }
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Resume review error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze resume." });
  }
});

// 3. Interview Preparation Endpoint
app.post("/api/gemini/interview-prep", async (req, res) => {
  try {
    if (!(await checkApiKey(res))) return;
    const { profile, company, jobRole, programmingLanguage } = req.body;
    const ai = getAiClient();

    const prompt = `As a technical recruiter for ${company}, generate tailored interview preparation material for a student applying for the "${jobRole}" role.
Utilize the student's background to tailor questions where possible (especially programming languages, e.g. ${programmingLanguage || 'their listed languages'}).

Student Details:
- Name: ${profile.name}
- Department: ${profile.department}
- Projects: ${JSON.stringify(profile.projects)}
- Skills: ${profile.skills.join(", ")}
- Languages: ${profile.programmingLanguages.join(", ")}

Generate HR questions, Technical questions, Coding questions (DSA topics relevant to this role), Aptitude topics, Behavioral questions, and general success tips for ${company}.
You MUST return a JSON response matching the schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hrQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  sampleAnswer: { type: Type.STRING, description: "Professional, student-friendly sample answer using their background." }
                },
                required: ["question", "sampleAnswer"]
              }
            },
            techQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  sampleAnswer: { type: Type.STRING, description: "Technical answer explaining the concept clearly." }
                },
                required: ["question", "sampleAnswer"]
              }
            },
            codingQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Title of the coding challenge (e.g. 'Implement a Queue using Stacks')." },
                  description: { type: Type.STRING, description: "Short description of the challenge and input/output expectations." },
                  solutionConcept: { type: Type.STRING, description: "A high-level explanation of the optimal algorithmic approach (e.g., using two stacks, time complexity O(1) amortized)." }
                },
                required: ["title", "description", "solutionConcept"]
              }
            },
            aptitudeTopics: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Highly relevant quantitative, logical, or verbal topics commonly asked by this company."
            },
            behavioralQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  starApproach: { type: Type.STRING, description: "Guidance on how to answer this question using the STAR method based on their college projects." }
                },
                required: ["question", "starApproach"]
              }
            },
            tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Insider preparation tips specific to ${company}'s culture, recent hiring pattern, or interview rounds."
            }
          },
          required: ["hrQuestions", "techQuestions", "codingQuestions", "aptitudeTopics", "behavioralQuestions", "tips"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from Gemini.");
    }
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Interview prep error:", error);
    res.status(500).json({ error: error.message || "Failed to generate interview preparation material." });
  }
});

// 4. Skill Gap Analysis Endpoint
app.post("/api/gemini/skill-gap", async (req, res) => {
  try {
    if (!(await checkApiKey(res))) return;
    const { profile, desiredRole } = req.body;
    const ai = getAiClient();

    const prompt = `Perform a deep Skill Gap Analysis for a senior college student wanting to secure a role as a "${desiredRole}".
Compare their current skills and programming languages against the industry requirements for this role.

Student Details:
- Current Skills: ${profile.skills.join(", ")}
- Languages: ${profile.programmingLanguages.join(", ")}
- Projects: ${JSON.stringify(profile.projects)}

Provide:
- A comparison summary.
- List of missing skills.
- Recommended online courses and certifications with providers (e.g. Coursera, Udemy, Google, AWS).
- Recommended practice platforms and what to focus on there.
- Recommended practical project ideas including descriptions and recommended tech stacks.
- A 3-phase structured learning roadmap.

You MUST return a JSON matching the schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            comparison: {
              type: Type.STRING,
              description: "A summary comparing the student's current skill profile against the industry expectations for a ${desiredRole}."
            },
            missingSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Key skills, tools, or concepts they lack for this specific role."
            },
            recommendedCourses: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  provider: { type: Type.STRING },
                  focus: { type: Type.STRING }
                },
                required: ["title", "provider", "focus"]
              }
            },
            practicePlatforms: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  focus: { type: Type.STRING, description: "What topics or modules to practice on this platform (e.g. SQL Queries, React hooks, DSA Hard)." }
                },
                required: ["name", "focus"]
              }
            },
            recommendedProjects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  techStack: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["title", "description", "techStack"]
              }
            },
            roadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phase: { type: Type.STRING, description: "e.g., 'Phase 1: Foundations (Weeks 1-3)'" },
                  topic: { type: Type.STRING },
                  actionItems: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["phase", "topic", "actionItems"]
              }
            }
          },
          required: ["comparison", "missingSkills", "recommendedCourses", "practicePlatforms", "recommendedProjects", "roadmap"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from Gemini.");
    }
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Skill gap error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze skill gap." });
  }
});

// 5. Professional Email Generator Endpoint
app.post("/api/gemini/email-generate", async (req, res) => {
  try {
    if (!(await checkApiKey(res))) return;
    const { emailType, studentName, registerNumber, companyName, additionalInfo } = req.body;
    const ai = getAiClient();

    const prompt = `Generate a highly professional, polite, and ATS-appropriate college campus placement email.
Details:
- Email Type/Purpose: ${emailType} (e.g. Placement drive registration, Interview confirmation, Leave request on interview day, Offer acceptance, Thank-you note, Recruiter inquiry)
- Student Name: ${studentName}
- Register Number: ${registerNumber}
- Company Name: ${companyName}
- Custom Details/Context: ${additionalInfo || "None"}

Ensure the language is pristine, formatting has clear placeholders (like [Date], [Time]), and follows standard formal business email writing practices.
Return a JSON with "subject" and "body".`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            body: { type: Type.STRING, description: "Full email body with formal salutations, paragraphs, and closings." }
          },
          required: ["subject", "body"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from Gemini.");
    }
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Email generate error:", error);
    res.status(500).json({ error: error.message || "Failed to generate email." });
  }
});

// 6. AI Eligibility Explainer Endpoint
app.post("/api/gemini/explain-eligibility", async (req, res) => {
  try {
    if (!(await checkApiKey(res))) return;
    const { profile, drive } = req.body;
    const ai = getAiClient();

    const prompt = `Assess if student ${profile.name} is eligible for the placement drive at ${drive.companyName} for the role of ${drive.jobRole}.
Then, provide a professional, encouraging, and detailed explanation tailored for the student.
Compare the student's details and the drive eligibility criteria:

Student details:
- CGPA: ${profile.cgpa}
- Department: ${profile.department}
- Year/Graduation: ${profile.graduationYear}
- Standing Arrears: ${profile.standingArrears}
- Skills: ${profile.skills.join(", ")}
- Certifications: ${profile.certifications.join(", ")}

Drive eligibility criteria:
- Min CGPA: ${drive.eligibilityCriteria.minCgpa}
- Allowed Departments: ${drive.eligibilityCriteria.allowedDepartments.join(", ")}
- Max Standing Arrears: ${drive.eligibilityCriteria.maxStandingArrears}
- Required Skills: ${drive.eligibilityCriteria.requiredSkills.join(", ")}
- Graduation Year: ${drive.eligibilityCriteria.graduationYear}
- Certification Required: ${drive.eligibilityCriteria.certificationRequired ? "Yes" : "No"}

Write a structured response. Match this exact format schema:
- summary: Warm and descriptive overall summary
- eligibilityStatus: Explicit "Eligible" or "Not Eligible" based strictly on the logical match of all parameters
- reasons: Bullet points explaining exactly why they meet or do not meet each parameter (CGPA, department, arrears, certifications, etc.)
- recommendations: Specific advice for this student (e.g., how to build the missing skills, what certifications to pursue, how to prepare for this company specifically)
- actionItems: Direct actions they must take immediately (e.g., 'Update profile certifications', 'Practice array coding questions', 'Register before deadline')
- nextSteps: Long term guidance on career or alternate drives if they are not eligible.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            eligibilityStatus: { type: Type.STRING },
            reasons: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            actionItems: { type: Type.ARRAY, items: { type: Type.STRING } },
            nextSteps: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["summary", "eligibilityStatus", "reasons", "recommendations", "actionItems", "nextSteps"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from Gemini.");
    }
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Explain eligibility error:", error);
    res.status(500).json({ error: error.message || "Failed to explain eligibility." });
  }
});

// Vite Middleware integration for development / production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
