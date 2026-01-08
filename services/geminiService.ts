
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Job, User } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCompanyCulture = async (description: string) => {
  const ai = getAI();
  const prompt = `Analise a descrição desta vaga e identifique a cultura organizacional implícita. 
  Responda obrigatoriamente em português do Brasil.
  Retorne um JSON com:
  - vibeScore: (0-100)
  - cultureType: (ex: "Inovação Acelerada", "Tradicional Estável", "Foco em Performance")
  - redFlags: string[] (possíveis pontos de atenção)
  - greenFlags: string[] (pontos positivos)
  - workLifeBalance: (1-5)
  Descrição: "${description}"`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch { return null; }
};

export const predictCareerPath = async (jobTitle: string, currentRole: string) => {
  const ai = getAI();
  const prompt = `Projete uma trilha de carreira de 5 anos começando como ${jobTitle}, vindo de ${currentRole}.
  Responda obrigatoriamente em português do Brasil.
  Retorne um JSON array de 3 etapas:
  [{year: number, role: string, expectedSalary: string, mainChallenge: string}]
  Use o mercado brasileiro como referência.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "[]");
  } catch { return []; }
};

export const generateSkillGapPlan = async (userSkills: string[], jobSkills: string[]) => {
  const ai = getAI();
  const prompt = `Usuário tem: ${userSkills.join(", ")}. Vaga pede: ${jobSkills.join(", ")}.
  Crie um plano de estudo intensivo de 4 semanas para cobrir o gap de competências.
  Responda obrigatoriamente em português do Brasil.
  Retorne JSON: [{week: number, focus: string, resources: string[]}]`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "[]");
  } catch { return []; }
};

export const generateJobDayVideo = async (jobTitle: string, company: string) => {
  const ai = getAI();
  try {
    const prompt = `Cinematic 4k video, "A day in the life of a ${jobTitle} at ${company}". Modern office, collaborative environment, high-tech tools, productive atmosphere. Professional lighting.`;
    let op = await ai.models.generateVideos({ 
      model: 'veo-3.1-fast-generate-preview', 
      prompt,
      config: { numberOfVideos: 1, resolution: '1080p', aspectRatio: '16:9' }
    });
    while (!op.done) { 
      await new Promise(r => setTimeout(r, 10000)); 
      op = await ai.operations.getVideosOperation({operation: op}); 
    }
    return `${op.response?.generatedVideos?.[0]?.video?.uri}&key=${process.env.API_KEY}`;
  } catch { return null; }
};

export const optimizeBio = async (rawBio: string) => {
  const ai = getAI();
  const prompt = `Atue como um redator sênior de perfis profissionais. Melhore a seguinte bio para torná-la atraente para recrutadores, mantendo a autenticidade e usando palavras-chave estratégicas do mercado brasileiro. Bio original: "${rawBio}". Retorne APENAS o texto otimizado em português do Brasil, sem introduções ou explicações.`;
  try {
    const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: prompt });
    return response.text;
  } catch { return rawBio; }
};

export const summarizeJobDescription = async (description: string) => {
  const ai = getAI();
  const prompt = `Resuma a seguinte descrição de vaga de emprego de forma concisa, atraente e profissional em português do Brasil. Foque nos principais benefícios, requisitos e tom da empresa. O resumo deve ter no máximo 3 sentenças curtas. Descrição: "${description}". Retorne APENAS o resumo.`;
  try {
    const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: prompt });
    return response.text;
  } catch { return null; }
};

export const generatePersonalizedIntro = async (sender: Partial<User>, receiver: User) => {
  const ai = getAI();
  const prompt = `Escreva uma mensagem de conexão para o LinkedIn de no máximo 250 caracteres. Remetente: ${sender.name}, atuando como ${sender.role}. Destinatário: ${receiver.name}, ${receiver.role}. Baseie-se nesta bio: "${receiver.bio}". Foque em sinergia profissional e pontos em comum. Idioma: Português do Brasil.`;
  try {
    const response = await ai.models.generateContent({ model: "gemini-3-pro-preview", contents: prompt });
    return response.text;
  } catch { return `Olá ${receiver.name}, acompanho seu trabalho como ${receiver.role} e gostaria de conectar.`; }
};

export const generateProfileVideo = async (userBio: string, userName: string) => {
  const ai = getAI();
  try {
    const prompt = `Professional personal branding video for ${userName}. Clean tech aesthetic, 4k. Show keywords in Portuguese like "Inovação", "Liderança", "Resultados". Context: ${userBio}`;
    let op = await ai.models.generateVideos({ 
      model: 'veo-3.1-fast-generate-preview', 
      prompt,
      config: { numberOfVideos: 1, resolution: '1080p', aspectRatio: '16:9' }
    });
    while (!op.done) { 
      await new Promise(r => setTimeout(r, 10000)); 
      op = await ai.operations.getVideosOperation({operation: op}); 
    }
    return `${op.response?.generatedVideos?.[0]?.video?.uri}&key=${process.env.API_KEY}`;
  } catch (error) { throw error; }
};

export const findSimilarJobs = async (sourceJob: Job, allJobs: Job[]) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Identifique os IDs das vagas similares a "${sourceJob.title}". Candidatas: ${JSON.stringify(allJobs.map(j => ({id: j.id, title: j.title})))}. Retorne JSON array de strings com IDs. Responda apenas o JSON.`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "[]");
  } catch { return []; }
};

export const generateInterviewFeedback = async (transcription: string[]) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Analise esta transcrição de entrevista: ${transcription.join(" ")}. Forneça feedback detalhado obrigatoriamente em português do Brasil. Retorne JSON {confidence (0-100), clarity (0-100), technicalDepth (0-100), feedback (string), strengths (string[])}`,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch { return null; }
};

export const getCareerAdvice = async (question: string) => {
  const ai = getAI();
  const res = await ai.models.generateContent({ 
    model: "gemini-3-flash-preview", 
    contents: question,
    config: {
      systemInstruction: "Você é o Mentor de Carreira da WorkLink. Responda sempre em português de forma encorajadora, profissional e prática."
    }
  });
  return res.text;
};
