
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { Mic, MicOff, X, Loader2, Play, Volume2, Brain, Trophy, CheckCircle, BarChart3, AlertCircle, Home } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Job } from '../types';
import { generateInterviewFeedback } from '../services/geminiService';

interface InterviewSimulatorProps {
  job: Job;
  onClose: () => void;
  onGoHome?: () => void;
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

const InterviewSimulator: React.FC<InterviewSimulatorProps> = ({ job, onClose, onGoHome }) => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcription, setTranscription] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'listening' | 'speaking'>('idle');
  const [feedback, setFeedback] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef(new Set<AudioBufferSourceNode>());
  const sessionRef = useRef<any>(null);

  const startInterview = async () => {
    setIsConnecting(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
    
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    const sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-12-2025',
      callbacks: {
        onopen: () => {
          setIsConnecting(false);
          setIsActive(true);
          const source = inputCtx.createMediaStreamSource(stream);
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);
          processor.onaudioprocess = (e) => {
            const input = e.inputBuffer.getChannelData(0);
            const int16 = new Int16Array(input.length);
            for (let i = 0; i < input.length; i++) int16[i] = input[i] * 32768;
            const base64 = encode(new Uint8Array(int16.buffer));
            sessionPromise.then(s => s.sendRealtimeInput({ media: { data: base64, mimeType: 'audio/pcm;rate=16000' } }));
          };
          source.connect(processor);
          processor.connect(inputCtx.destination);
        },
        onmessage: async (msg: LiveServerMessage) => {
          const base64Data = msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
          if (base64Data) {
            setStatus('speaking');
            const buffer = await decodeAudioData(decode(base64Data), audioContextRef.current!, 24000, 1);
            const source = audioContextRef.current!.createBufferSource();
            source.buffer = buffer;
            source.connect(audioContextRef.current!.destination);
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, audioContextRef.current!.currentTime);
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += buffer.duration;
            source.onended = () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) setStatus('listening');
            };
            sourcesRef.current.add(source);
          }
          if (msg.serverContent?.outputTranscription) {
            setTranscription(prev => [...prev, `IA: ${msg.serverContent!.outputTranscription!.text}`]);
          }
        },
        onclose: () => setIsActive(false),
        onerror: () => setIsActive(false),
      },
      config: {
        responseModalities: [Modality.AUDIO],
        outputAudioTranscription: {},
        systemInstruction: `Você é um recrutador sênior brasileiro na empresa ${job.company}. Entreviste o candidato de forma profissional e instigante para a vaga de ${job.title}. Use termos técnicos corretos em português. Comece se apresentando e perguntando sobre os desafios enfrentados com ${job.skills.join(', ')}.`
      }
    });

    sessionRef.current = await sessionPromise;
  };

  const finishInterview = async () => {
    if (sessionRef.current) sessionRef.current.close();
    setIsActive(false);
    setIsAnalyzing(true);
    const result = await generateInterviewFeedback(transcription);
    setFeedback(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-gray-900/90 backdrop-blur-2xl overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300 my-auto">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg"><Brain size={24} /></div>
            <div>
              <h2 className="text-xl font-black text-gray-900 leading-none">Simulador de Entrevista</h2>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-1">Análise Comportamental Ativa</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {onGoHome && (
              <button onClick={onGoHome} className="p-3 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-all" title="Voltar ao Início">
                <Home size={24} />
              </button>
            )}
            <button onClick={onClose} className="p-3 hover:bg-gray-200 rounded-full transition-all"><X size={24} /></button>
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar space-y-4">
          {isAnalyzing ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
               <Loader2 className="animate-spin text-blue-600 mb-6" size={60} />
               <h3 className="text-2xl font-black text-gray-900">Processando seu Relatório</h3>
               <p className="text-gray-500 font-medium">O Gemini Pro está analisando seu tom, confiança e clareza técnica...</p>
            </div>
          ) : feedback ? (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8">
               <div className="bg-gradient-to-br from-blue-600 to-indigo-800 p-10 rounded-[2.5rem] text-white text-center shadow-2xl">
                  <Trophy size={48} className="mx-auto mb-6 text-amber-300" />
                  <h3 className="text-3xl font-black mb-2 tracking-tight">Análise de Performance</h3>
                  <p className="text-blue-100 font-medium">{feedback.feedback}</p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { label: 'Confiança', value: feedback.confidence, color: 'text-blue-600' },
                    { label: 'Clareza', value: feedback.clarity, color: 'text-green-600' },
                    { label: 'Profundidade', value: feedback.technicalDepth, color: 'text-purple-600' }
                  ].map(stat => (
                    <div key={stat.label} className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 flex flex-col items-center">
                       <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">{stat.label}</span>
                       <div className={`text-4xl font-black ${stat.color}`}>{stat.value}%</div>
                    </div>
                  ))}
               </div>

               <div className="bg-green-50 p-8 rounded-[2.5rem] border-2 border-green-100">
                  <h4 className="flex items-center gap-2 font-black text-green-800 uppercase text-xs tracking-widest mb-6">
                    <CheckCircle size={18} /> Seus Pontos Fortes
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {feedback.strengths.map((s: string, i: number) => (
                      <div key={i} className="bg-white p-4 rounded-2xl shadow-sm text-sm font-bold text-green-900 border border-green-100">
                        {s}
                      </div>
                    ))}
                  </div>
               </div>
               
               <button onClick={onClose} className="w-full py-6 bg-gray-900 text-white font-black rounded-3xl shadow-xl hover:bg-black transition-all">Voltar para o Painel</button>
            </div>
          ) : !isActive && !isConnecting ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-10">
              <div className="w-32 h-32 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center animate-pulse">
                <Mic size={56} />
              </div>
              <div className="max-w-md">
                <h3 className="text-3xl font-black text-gray-900 tracking-tight">Pronto para o Treino?</h3>
                <p className="text-gray-500 mt-4 font-semibold text-lg leading-relaxed">Prepare seu microfone. Nossa IA analisará não apenas o que você diz, mas como você se expressa tecnicamente.</p>
              </div>
              <button 
                onClick={startInterview}
                className="w-full max-w-xs py-6 bg-blue-600 text-white font-black rounded-[2rem] shadow-2xl shadow-blue-200 hover:scale-105 transition-all flex items-center justify-center gap-4 text-xl"
              >
                <Play size={24} fill="currentColor" /> Iniciar Treino
              </button>
            </div>
          ) : (
            <div className="space-y-10 py-10">
              <div className="flex justify-center">
                <div className="relative flex items-center justify-center">
                  <div className={`w-32 h-32 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${status === 'speaking' ? 'bg-blue-600 text-white scale-110' : 'bg-gray-100 text-gray-400'}`}>
                    {status === 'speaking' ? <Volume2 size={48} /> : <Mic size={48} />}
                  </div>
                </div>
              </div>
              
              <div className="space-y-4 max-w-lg mx-auto">
                {transcription.slice(-2).map((t, i) => (
                  <div key={i} className="animate-in fade-in slide-in-from-bottom-2">
                    <p className="text-sm font-bold text-gray-800 bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm">{t}</p>
                  </div>
                ))}
                {isConnecting && (
                  <div className="flex items-center gap-3 text-blue-600 font-black justify-center p-8 bg-blue-50 rounded-3xl">
                    <Loader2 className="animate-spin" size={20} /> Conectando ao Mentor IA...
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {isActive && (
          <div className="p-8 border-t border-gray-100 bg-gray-50/50 flex flex-col gap-4">
            <button 
              onClick={finishInterview}
              className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-black rounded-2xl shadow-lg hover:from-blue-700 hover:to-indigo-800 transition-all flex items-center justify-center gap-3"
            >
              <BarChart3 size={20} /> Finalizar e Analisar Desempenho
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewSimulator;
