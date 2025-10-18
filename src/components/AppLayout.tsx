import { useState } from 'react';
import { Home, Stethoscope, Pill, MessageSquare, Heart, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { searchDrug } from '@/services/openFdaService';
import { analyzeSymptoms } from '@/services/symptomService';
import { sendMessage as chatMessage } from '@/services/chatbotService';

export default function AppLayout() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('home');
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [conditions, setConditions] = useState<any[]>([]);
  const [drugQuery, setDrugQuery] = useState('');
  const [drugs, setDrugs] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([{ text: 'Hello! How can I help?', sender: 'bot' }]);
  const [input, setInput] = useState('');
  const [vitals, setVitals] = useState({ bp: '', glucose: '', weight: '', hr: '' });
  const [showVitalModal, setShowVitalModal] = useState(false);

  const symptomList = ['Fever', 'Cough', 'Headache', 'Fatigue', 'Sore Throat', 'Runny Nose'];

  const handleAnalyze = async () => {
    const results = await analyzeSymptoms(symptoms.map(s => ({ id: s, name: s, selected: true })));
    setConditions(results);
  };

  const handleDrugSearch = async () => {
    const results = await searchDrug(drugQuery);
    setDrugs(results);
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, sender: 'user' }]);
    const response = await chatMessage(input);
    setMessages(prev => [...prev, { text: response, sender: 'bot' }]);
    setInput('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1628] via-[#0F1419] to-[#00D9FF] pb-20">
      {/* Disclaimer */}
      <div className="bg-yellow-500 text-black p-3 text-sm font-semibold text-center">
        ⚠️ Not a substitute for professional medical advice. Consult a healthcare provider.
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsContent value="home" className="p-4 space-y-4">
            <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
              <img src="https://d64gsuwffb70l.cloudfront.net/68e2814dd478a1d0f716c96c_1759674774370_f243257b.webp" alt="Hero" className="w-full h-full object-cover opacity-40" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <h1 className="text-3xl font-bold mb-2">MediAssist AI</h1>
                <p className="text-sm opacity-90">Your AI Health Companion</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Stethoscope, label: 'Symptom Checker', tab: 'symptoms' },
                { icon: Pill, label: 'Drug Lookup', tab: 'drugs' },
                { icon: MessageSquare, label: 'AI Chatbot', tab: 'chat' },
                { icon: Heart, label: 'Vitals', tab: 'vitals' },
              ].map(({ icon: Icon, label, tab }) => (
                <Card key={tab} className="p-6 bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition cursor-pointer" onClick={() => setActiveTab(tab)}>
                  <Icon className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                  <p className="text-white text-center font-semibold">{label}</p>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="symptoms" className="p-4 space-y-4">
            <h2 className="text-2xl font-bold text-white mb-4">Symptom Checker</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {symptomList.map(s => (
                <Badge key={s} variant={symptoms.includes(s) ? 'default' : 'outline'} className="cursor-pointer" onClick={() => setSymptoms(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])}>
                  {s}
                </Badge>
              ))}
            </div>
            <Button onClick={handleAnalyze} className="w-full bg-cyan-500 hover:bg-cyan-600">Analyze</Button>
            {conditions.map(c => (
              <Card key={c.id} className="p-4 bg-white/10 backdrop-blur border-white/20">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-white font-bold">{c.name}</h3>
                  <Badge className={c.severity === 'high' ? 'bg-red-500' : c.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}>{c.probability}%</Badge>
                </div>
                <p className="text-gray-300 text-sm">{c.description}</p>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="drugs" className="p-4 space-y-4">
            <h2 className="text-2xl font-bold text-white mb-4">Drug Lookup</h2>
            <div className="flex gap-2">
              <Input value={drugQuery} onChange={e => setDrugQuery(e.target.value)} placeholder="Enter drug name..." className="bg-white/10 border-white/20 text-white" />
              <Button onClick={handleDrugSearch} className="bg-cyan-500 hover:bg-cyan-600">Search</Button>
            </div>
            {drugs.map(d => (
              <Card key={d.id} className="p-4 bg-white/10 backdrop-blur border-white/20">
                <h3 className="text-white font-bold text-lg">{d.name}</h3>
                <p className="text-gray-400 text-sm mb-2">{d.genericName}</p>
                <div className="space-y-2 text-sm">
                  <div><span className="text-cyan-400 font-semibold">Dosage:</span> <span className="text-gray-300">{d.dosage}</span></div>
                  <div><span className="text-cyan-400 font-semibold">Side Effects:</span> <span className="text-gray-300">{d.sideEffects.slice(0, 2).join(', ')}</span></div>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="chat" className="p-4 h-[calc(100vh-200px)] flex flex-col">
            <h2 className="text-2xl font-bold text-white mb-4">AI Assistant</h2>
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl ${m.sender === 'user' ? 'bg-cyan-500 text-white' : 'bg-white/10 text-white backdrop-blur'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendMessage()} placeholder="Ask a question..." className="bg-white/10 border-white/20 text-white" />
              <Button onClick={handleSendMessage} className="bg-cyan-500 hover:bg-cyan-600">Send</Button>
            </div>
          </TabsContent>

          <TabsContent value="vitals" className="p-4 space-y-4">
            <h2 className="text-2xl font-bold text-white mb-4">Vitals Dashboard</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Blood Pressure', value: vitals.bp || 'No data', unit: 'mmHg', icon: '🩸' },
                { label: 'Glucose', value: vitals.glucose || 'No data', unit: 'mg/dL', icon: '🍬' },
                { label: 'Weight', value: vitals.weight || 'No data', unit: 'kg', icon: '⚖️' },
                { label: 'Heart Rate', value: vitals.hr || 'No data', unit: 'bpm', icon: '❤️' },
              ].map(v => (
                <Card key={v.label} className="p-4 bg-white/10 backdrop-blur border-white/20 text-center cursor-pointer hover:bg-white/20" onClick={() => setShowVitalModal(true)}>
                  <div className="text-4xl mb-2">{v.icon}</div>
                  <p className="text-gray-400 text-xs mb-1">{v.label}</p>
                  <p className="text-cyan-400 text-xl font-bold">{v.value}</p>
                  <p className="text-gray-500 text-xs">{v.unit}</p>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Bottom Navigation */}
          <TabsList className="fixed bottom-0 left-0 right-0 h-16 bg-[#1A1F2E] border-t border-white/10 rounded-none grid grid-cols-5">
            <TabsTrigger value="home" className="flex flex-col gap-1"><Home className="w-5 h-5" /><span className="text-xs">Home</span></TabsTrigger>
            <TabsTrigger value="symptoms" className="flex flex-col gap-1"><Stethoscope className="w-5 h-5" /><span className="text-xs">Symptoms</span></TabsTrigger>
            <TabsTrigger value="drugs" className="flex flex-col gap-1"><Pill className="w-5 h-5" /><span className="text-xs">Drugs</span></TabsTrigger>
            <TabsTrigger value="chat" className="flex flex-col gap-1"><MessageSquare className="w-5 h-5" /><span className="text-xs">Chat</span></TabsTrigger>
            <TabsTrigger value="vitals" className="flex flex-col gap-1"><Heart className="w-5 h-5" /><span className="text-xs">Vitals</span></TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Emergency FAB */}
      <button className="fixed bottom-20 right-4 w-14 h-14 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition" onClick={() => toast({ title: '🚨 Emergency', description: 'Calling 911...' })}>
        <Phone className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
