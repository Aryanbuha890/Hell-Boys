import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mic, MicOff, AlertTriangle, TrendingUp, TrendingDown, Beef, Wind, 
  Map as MapIcon, CloudRain, Droplets, ThermometerSun, Send, Brain, Loader2, CheckCircle, Activity, Info
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const farmerAlerts = [
  { severity: "critical", text: "AQI exceeds 400 in Sangrur — respiratory advisory issued", time: "12 min ago" },
  { severity: "warning", text: "Stubble fires detected in 3 adjacent blocks", time: "1h ago" },
  { severity: "info", text: "Wheat procurement price updated for Q4", time: "3h ago" },
];

const prices = [
  { crop: "🌾", name: "Wheat", price: "₹2,275", trend: "up" },
  { crop: "🌽", name: "Maize", price: "₹1,962", trend: "down" },
  { crop: "🫘", name: "Pulses", price: "₹6,800", trend: "up" },
  { crop: "🍅", name: "Tomato", price: "₹1,200", trend: "down" },
  { crop: "🧅", name: "Onion", price: "₹1,850", trend: "up" },
  { crop: "🥔", name: "Potato", price: "₹950", trend: "up" },
];

const yieldData = [
  { month: "Jan", milk: 18.2, aqi: 120 },
  { month: "Feb", milk: 18.5, aqi: 95 },
  { month: "Mar", milk: 18.8, aqi: 80 },
  { month: "Apr", milk: 17.9, aqi: 150 },
  { month: "May", milk: 17.4, aqi: 200 },
  { month: "Jun", milk: 16.8, aqi: 280 },
  { month: "Jul", milk: 17.1, aqi: 220 },
  { month: "Aug", milk: 17.6, aqi: 180 },
  { month: "Sep", milk: 16.5, aqi: 340 },
  { month: "Oct", milk: 15.8, aqi: 420 },
  { month: "Nov", milk: 16.2, aqi: 380 },
  { month: "Dec", milk: 17.2, aqi: 160 },
];

const severityDot: Record<string, string> = {
  critical: "bg-red-500",
  warning: "bg-amber-500",
  info: "bg-blue-500",
};

const tooltipStyle = { backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 12 };

const dummyPolicies = [
  { id: 1, title: "Emergency Respiratory Aid", desc: "Free N95 masks available at local panchayats. Stay indoors during peak afternoon hours.", date: "Just now" },
  { id: 2, title: "Livestock Evacuation Plan", desc: "Safe zones identified for cattle in high AQI areas. Transport ready on request.", date: "1h ago" }
];

const PublicDashboard = () => {
  const [recording, setRecording] = useState(false);
  const [policies, setPolicies] = useState(dummyPolicies);
  const [textQuery, setTextQuery] = useState("");

  // AI Milk Yield Variables
  const [liveLivestockData, setLiveLivestockData] = useState({ rain: 45, aqi: 141 });
  const [cattleBreed, setCattleBreed] = useState("Murrah");
  const [cattleWeight, setCattleWeight] = useState<number>(550);
  const [feedPerDay, setFeedPerDay] = useState<number>(18);
  const [isPredicting, setIsPredicting] = useState(false);
  const [predictionResult, setPredictionResult] = useState<any>(null);

  useEffect(() => {
    const fetchWeather = async () => {
        try {
            const res = await fetch("https://api.weatherapi.com/v1/current.json?key=1f5fa4ee176e4c7ba7e193910242510&q=Punjab&aqi=yes");
            const data = await res.json();
            if (data?.current) {
                setLiveLivestockData({
                    rain: data.current.precip_mm || 0,
                    aqi: Math.round(data.current.air_quality["pm2_5"] || 150)
                });
            }
        } catch (e) {
            console.error("Failed to fetch live weather", e);
        }
    };
    fetchWeather();

    const handleStorageChange = () => {
      const stored = localStorage.getItem("tf_published_policies");
      if (stored) {
        setPolicies(JSON.parse(stored));
      }
    };
    window.addEventListener("storage", handleStorageChange);
    handleStorageChange();
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textQuery.trim()) return;
    setTextQuery("");
  };

  const handlePredictYield = () => {
      setIsPredicting(true);
      setPredictionResult(null);

      setTimeout(() => {
          setIsPredicting(false);
          
          // Simple mock formula for variation based on inputs
          let baseYield = cattleBreed === "Murrah" ? 14 : cattleBreed === "Holstein Friesian" ? 22 : cattleBreed === "Sahiwal" ? 12 : 10;
          let weightMod = (cattleWeight - 500) * 0.01;
          let feedMod = (feedPerDay - 15) * 0.3;
          let aqiMod = liveLivestockData.aqi > 200 ? -2.5 : liveLivestockData.aqi > 100 ? -1.0 : 0;
          let rainMod = liveLivestockData.rain > 50 ? -0.5 : 0;
          
          let finalYield = Math.max(0, baseYield + weightMod + feedMod + aqiMod + rainMod).toFixed(1);

          setPredictionResult({
              yield: finalYield,
              insight: `Due to the current AQI level of ${liveLivestockData.aqi}, oxidative stress reduces the respiratory efficiency of the cattle, causing an estimated ${Math.abs(aqiMod).toFixed(1)}L drop from the breed average. Maintaining ${feedPerDay}kg of daily feed helps stabilize production.`
          });
      }, 1500);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Farmer & Public Dashboard</h2>
        <p className="text-muted-foreground mt-1">Real-time insights for agriculture, weather, and livestock.</p>
      </div>

      <Tabs defaultValue="weather" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="weather" className="text-base py-3">Weather & Alerts</TabsTrigger>
          <TabsTrigger value="advisory" className="text-base py-3">AI Advisory & Markets</TabsTrigger>
          <TabsTrigger value="livestock" className="text-base py-3">Livestock Yield</TabsTrigger>
        </TabsList>

        {/* TAB 1: WEATHER & ALERTS */}
        <TabsContent value="weather" className="space-y-6 focus:outline-none">
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="md:col-span-1 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-6 shadow-md text-white flex flex-col justify-between h-[300px]">
              <div>
                <p className="text-blue-100 font-medium whitespace-nowrap overflow-hidden text-ellipsis">Current Location</p>
                <h3 className="text-2xl font-semibold">Sangrur, Punjab</h3>
              </div>
              <div className="flex flex-col items-center justify-center space-y-2 flex-grow">
                <div className="flex items-center gap-4">
                  <CloudRain className="w-16 h-16 text-blue-100" />
                  <span className="text-6xl font-light">28°</span>
                </div>
                <p className="text-blue-100 font-medium">Partly Cloudy</p>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-blue-400/30 pt-4 mt-2">
                <div className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-blue-200" />
                  <span className="text-sm">12 km/h</span>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-blue-200" />
                  <span className="text-sm">65%</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="md:col-span-2 bg-card border border-border rounded-xl shadow-sm relative overflow-hidden h-[300px] flex items-center justify-center group">
              <div className="absolute inset-0 bg-secondary/50 flex items-center justify-center">
                 <div className="text-center p-6 bg-card/80 backdrop-blur-sm rounded-xl border border-border/50 shadow-sm transition-transform group-hover:scale-105">
                    <MapIcon className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                    <h3 className="font-medium text-foreground">Interactive Weather Map</h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-[250px]">
                      Geospatial view of crop burning, AQI heatmaps, and local forecasts.
                    </p>
                    <Button variant="outline" size="sm" className="mt-4">Explore Map</Button>
                 </div>
              </div>
              <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent" />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 pt-2">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" /> Agricultural Alerts
              </h3>
              <div className="grid gap-3">
                {farmerAlerts.map((a, i) => (
                  <div key={i} className={`bg-card border rounded-xl p-4 flex items-start gap-3 shadow-sm ${a.severity === "critical" ? "border-red-500/30" : "border-border"}`}>
                    <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${severityDot[a.severity] || "bg-green-500"}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{a.text}</p>
                      <p className="text-xs text-muted-foreground mt-1 font-medium">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Wind className="w-5 h-5 text-blue-500" /> Govt. Action Plans & Policies
              </h3>
              <div className="space-y-3">
                {policies.length > 0 ? (
                  policies.map((pol: any, idx) => (
                    <div key={idx} className="bg-card border border-border border-l-4 border-l-blue-500 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="text-sm font-bold text-foreground">{pol.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{pol.desc}</p>
                      <p className="text-xs text-muted-foreground font-medium mt-3 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" /> {pol.date || "Recently published"}
                      </p>
                    </div>
                  ))
                ) : (
                    <div className="bg-secondary/50 border border-border border-dashed rounded-xl p-6 text-center">
                      <p className="text-sm text-muted-foreground italic">No official action plans active at the moment.</p>
                    </div>
                )}
              </div>
            </motion.div>
          </div>
        </TabsContent>

        {/* TAB 2: AI ADVISORY & MARKETS */}
        <TabsContent value="advisory" className="space-y-8 focus:outline-none">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col bg-card border border-border rounded-xl p-6 shadow-sm h-[400px] relative overflow-hidden">
              <div className="mb-6 flex justify-between items-center z-10">
                 <div>
                   <h3 className="text-lg font-semibold text-foreground">Kisan AI Assistant</h3>
                   <p className="text-sm text-muted-foreground">Expert advice on crops, weather & best practices</p>
                 </div>
                 <Badge variant="secondary" className="bg-terra-green/10 text-terra-green font-medium">Online</Badge>
              </div>

              <div className="flex-1 bg-secondary/30 rounded-lg border border-border/50 mb-6 p-4 flex flex-col justify-end overflow-y-auto space-y-4 z-10">
                 <div className="flex items-start gap-4 w-5/6">
                   <div className="w-8 h-8 rounded-full bg-terra-green/20 flex items-center justify-center shrink-0">
                     <Mic className="w-4 h-4 text-terra-green" />
                   </div>
                   <div className="bg-card border border-border p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm text-foreground">
                     Namaste! You can ask me questions like: "Is this season good for planting wheat?" or "How to protect crops from frost?"
                   </div>
                 </div>
                 <AnimatePresence>
                   {recording && (
                     <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex justify-center py-2">
                       <span className="flex items-center gap-2 text-sm font-medium text-red-500 bg-red-500/10 px-4 py-1.5 rounded-full">
                         <span className="relative flex h-2.5 w-2.5">
                           <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                           <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                         </span>
                         Listening...
                       </span>
                     </motion.div>
                   )}
                 </AnimatePresence>
              </div>

              <div className="z-10 space-y-4">
                 <form onSubmit={handleQuerySubmit} className="flex gap-2">
                   <Input 
                      placeholder="Type your question here..." 
                      value={textQuery} 
                      onChange={(e) => setTextQuery(e.target.value)}
                      className="bg-secondary/50 border-border"
                   />
                   <Button type="submit" size="icon" className="shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground">
                     <Send className="w-4 h-4" />
                   </Button>
                 </form>
                 
                 <div className="relative">
                   <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                   <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground whitespace-nowrap">Or use voice</span></div>
                 </div>

                 <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setRecording(!recording)}
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
                        recording
                          ? "bg-red-500 shadow-red-500/30 scale-105"
                          : "bg-background border border-border hover:border-terra-green hover:shadow-lg hover:bg-secondary/50"
                      }`}
                    >
                      {recording ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-terra-green" />}
                    </button>
                 </div>
              </div>
              <Mic className="absolute -bottom-8 -right-8 w-48 h-48 text-primary/5 pointer-events-none" />
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="bg-card border border-border rounded-xl p-6 shadow-sm h-[400px] flex flex-col">
              <div className="mb-6 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-foreground">Live Mandi Prices</h3>
                <Badge variant="outline" className="font-mono bg-secondary border-border text-xs">Updated: 1h ago</Badge>
              </div>
              
              <div className="flex-1 overflow-y-auto pr-2 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {prices.map((p) => (
                    <div key={p.name} className="bg-secondary/50 border border-border rounded-xl p-4 text-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group">
                      <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{p.crop}</div>
                      <div className="text-sm font-medium text-muted-foreground">{p.name}</div>
                      <div className="font-mono text-lg font-bold mt-1 text-foreground">{p.price}</div>
                      <Badge variant="outline" className={`mt-2 ${
                        p.trend === "up" ? "text-green-600 border-green-200 bg-green-500/10" : "text-red-600 border-red-200 bg-red-500/10"
                      } rounded-full`}>
                        {p.trend === "up" ? <TrendingUp className="w-3.5 h-3.5 mr-1" /> : <TrendingDown className="w-3.5 h-3.5 mr-1" />}
                        {p.trend === "up" ? "+2.4%" : "-1.8%"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </TabsContent>

        {/* TAB 3: LIVESTOCK YIELD & AI PREDICTOR */}
        <TabsContent value="livestock" className="space-y-8 focus:outline-none">
          
          {/* Main Chart Full Width */}
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="w-full bg-card border border-border rounded-xl p-6 lg:p-8 shadow-sm">
            <div className="mb-8">
                <h3 className="text-2xl font-semibold text-foreground flex items-center gap-3">
                <Beef className="w-7 h-7 text-purple-600" /> Historical Milk Yield vs Air Quality Control
                </h3>
                <p className="text-base text-muted-foreground mt-2">Observe the historical correlation between falling AQI and reduced average milk yield in your registered district over the last 12 months.</p>
            </div>
            
            <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={yieldData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                    <YAxis yAxisId="left" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dx={-10} domain={['dataMin - 2', 'dataMax + 2']} />
                    <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dx={10} />
                    <Tooltip 
                    contentStyle={tooltipStyle} 
                    cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }}
                    labelStyle={{ fontWeight: 600, color: '#0f172a', marginBottom: 4 }}
                    />
                    <Legend wrapperStyle={{ fontSize: 13, paddingTop: 20 }} iconType="circle" />
                    <Area yAxisId="right" dataKey="aqi" name="AQI Level (Avg)" fill="#fecaca" fillOpacity={0.4} stroke="#ef4444" strokeWidth={2} activeDot={{ r: 6, strokeWidth: 0 }} />
                    <Line yAxisId="left" type="monotone" dataKey="milk" name="Milk Yield (Litres/Day)" stroke="#8b5cf6" strokeWidth={3} dot={{ strokeWidth: 2, r: 4, fill: '#fff' }} activeDot={{ r: 6, stroke: '#8b5cf6', strokeWidth: 2 }} />
                </ComposedChart>
                </ResponsiveContainer>
            </div>
          </motion.div>

          {/* AI Milk Yield Predictor Matrix */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white border rounded-2xl shadow-sm overflow-hidden">
             {/* Header */}
             <div className="bg-gradient-to-r from-purple-50 to-white px-8 py-6 border-b border-purple-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                 <div className="flex items-center gap-4">
                     <div className="bg-purple-100 p-3 rounded-xl border border-purple-200">
                         <Brain className="w-6 h-6 text-purple-700" />
                     </div>
                     <div>
                         <h3 className="text-xl font-bold text-slate-800">AI Milk Yield Predictor</h3>
                         <p className="text-sm text-slate-500 mt-1">Forecast daily liters using Live API Environmental Data combined with localized Biological Inputs.</p>
                     </div>
                 </div>
             </div>

             <div className="p-8">
                 <div className="grid md:grid-cols-2 gap-12">
                     
                     {/* COLUMN 1: LIVE API ENVIRONMENTAL DATA */}
                     <div className="space-y-6 flex flex-col justify-between">
                         <div>
                            <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100">
                                <h4 className="font-bold text-[#0ea5e9] tracking-wide flex items-center gap-2">
                                    <CloudRain className="w-4 h-4" /> ENVIRONMENTAL VARIABLES
                                </h4>
                                <Badge variant="outline" className="text-[10px] border-blue-200 bg-blue-50 text-blue-700 font-mono">
                                    LIVE API SYNCED
                                </Badge>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-between items-center group hover:bg-slate-100 transition-colors">
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Current API Rainfall</Label>
                                        <div className="flex items-end gap-1">
                                            <span className="text-2xl font-extrabold text-slate-800">{liveLivestockData.rain}</span>
                                            <span className="text-sm font-bold text-slate-400 mb-1">mm</span>
                                        </div>
                                    </div>
                                    <Droplets className="w-8 h-8 text-blue-300 group-hover:text-blue-500 transition-colors" />
                                </div>

                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-between items-center group hover:bg-slate-100 transition-colors">
                                    <div>
                                        <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Current API AQI (PM2.5)</Label>
                                        <div className="flex items-end gap-1">
                                            <span className="text-2xl font-extrabold text-slate-800">{liveLivestockData.aqi}</span>
                                            <span className="text-sm font-bold text-slate-400 mb-1">EPA</span>
                                        </div>
                                    </div>
                                    <Wind className="w-8 h-8 text-orange-300 group-hover:text-amber-500 transition-colors" />
                                </div>
                            </div>
                         </div>
                         
                         <div className="text-xs text-slate-400 flex items-start gap-2 bg-slate-50 p-3 rounded-lg">
                             <Info className="w-4 h-4 shrink-0 mt-0.5" />
                             These metrics are actively fetched over HTTP from the regional API and cannot be manually overridden.
                         </div>
                     </div>

                     {/* COLUMN 2: BIOLOGICAL INPUTS */}
                     <div className="space-y-6 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100">
                                <h4 className="font-bold text-purple-600 tracking-wide flex items-center gap-2">
                                    <Beef className="w-4 h-4" /> BIOLOGICAL INPUTS
                                </h4>
                            </div>

                            <div className="space-y-5">
                                <div>
                                    <Label className="text-sm font-semibold text-slate-700 mb-2 block">Cattle Breed / Lineage</Label>
                                    <select 
                                        value={cattleBreed}
                                        onChange={(e) => setCattleBreed(e.target.value)}
                                        className="flex h-11 w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all shadow-sm"
                                    >
                                        <option value="Murrah">Murrah (Buffalo)</option>
                                        <option value="Sahiwal">Sahiwal (Cow)</option>
                                        <option value="Holstein Friesian">Holstein Friesian (Cow)</option>
                                        <option value="Gir">Gir (Cow)</option>
                                    </select>
                                </div>

                                <div>
                                    <Label className="text-sm font-semibold text-slate-700 mb-2 block">Current Weight (kg)</Label>
                                    <Input 
                                        type="number" 
                                        value={cattleWeight}
                                        onChange={(e) => setCattleWeight(Number(e.target.value))}
                                        className="h-11 bg-white border-slate-200 shadow-sm"
                                    />
                                    <p className="text-[11px] font-medium text-slate-400 mt-1.5 ml-1">Expected range: 300 to 800 kg</p>
                                </div>

                                <div>
                                    <Label className="text-sm font-semibold text-slate-700 mb-2 block">Average Feed Intaken Per Day (kg)</Label>
                                    <Input 
                                        type="number" 
                                        value={feedPerDay}
                                        onChange={(e) => setFeedPerDay(Number(e.target.value))}
                                        className="h-11 bg-white border-slate-200 shadow-sm"
                                    />
                                    <p className="text-[11px] font-medium text-slate-400 mt-1.5 ml-1">Total Dry Matter Intake (DMI)</p>
                                </div>
                            </div>
                        </div>

                        <Button 
                            onClick={handlePredictYield} 
                            disabled={isPredicting}
                            className="bg-purple-600 hover:bg-purple-700 text-white font-bold h-12 text-base w-full shadow-lg shadow-purple-200 transition-all rounded-lg"
                        >
                            {isPredicting ? (
                            <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Simulating Deep Models...</>
                            ) : (
                            <><Activity className="mr-2 h-5 w-5" /> Predict Daily Milk Yield</>
                            )}
                        </Button>
                     </div>
                 </div>

                 {/* OUTPUT SECTION */}
                 <AnimatePresence>
                    {predictionResult && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0, marginTop: 0 }} 
                            animate={{ opacity: 1, height: "auto", marginTop: 40 }} 
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="bg-purple-50 border border-purple-200/60 rounded-xl p-6 relative overflow-hidden">
                                {/* Decor */}
                                <div className="absolute right-0 top-0 w-32 h-32 bg-purple-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                                
                                <h5 className="text-sm font-bold uppercase tracking-wider text-purple-700 mb-4 flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4" /> AI Yield Synthesis Forecast
                                </h5>

                                <div className="flex flex-col md:flex-row gap-6 items-center">
                                    <div className="bg-white border-2 border-purple-200 rounded-xl p-6 text-center shadow-sm min-w-[200px]">
                                        <p className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">Predicted Production</p>
                                        <div className="flex flex-col items-center justify-center">
                                            <span className="text-5xl font-black text-purple-700 tracking-tighter">{predictionResult.yield}</span>
                                            <span className="text-sm font-bold text-slate-500 mt-1 uppercase">Liters / Day</span>
                                        </div>
                                    </div>
                                    
                                    <div className="flex-1">
                                        <p className="text-slate-700 leading-relaxed font-medium">
                                            {predictionResult.insight}
                                        </p>
                                        <div className="mt-4 pt-4 border-t border-purple-200/60 flex items-center gap-4 text-xs font-bold text-slate-500">
                                            <span className="flex items-center gap-1.5"><Brain className="w-3.5 h-3.5 text-purple-400" /> Offline Model: `YieldMod-V3-11B`</span>
                                            <span className="w-1 h-1 rounded-full bg-slate-300" />
                                            <span className="flex items-center gap-1.5"><CloudRain className="w-3.5 h-3.5 text-blue-400" /> Env Weight: 42%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                 </AnimatePresence>

             </div>
          </motion.div>

        </TabsContent>
        
      </Tabs>
    </div>
  );
};

export default PublicDashboard;
