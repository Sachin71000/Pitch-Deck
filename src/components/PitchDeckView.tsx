import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Download, FileText, Workflow, Volume2, VolumeX, Play, Square, HelpCircle } from "lucide-react";
import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { toast } from "sonner";

interface PitchDeckSlide {
  heading: string;
  content: string;
}

interface PitchDeckData {
  title: PitchDeckSlide;
  problem: PitchDeckSlide;
  solution: PitchDeckSlide;
  businessModel: PitchDeckSlide;
  magic: PitchDeckSlide;
  marketing: PitchDeckSlide;
  competition: PitchDeckSlide;
  team: PitchDeckSlide;
  financials: PitchDeckSlide;
  status: PitchDeckSlide;
}

interface PitchDeckViewProps {
  pitchDeck: PitchDeckData;
  oneLiner: string;
}

export const PitchDeckView = ({ pitchDeck, oneLiner }: PitchDeckViewProps) => {
  const [viewMode, setViewMode] = useState<"list" | "flowchart" | "questions">("list");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPresenting, setIsPresenting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const slides = [
    { ...pitchDeck.title, icon: "🚀" },
    { ...pitchDeck.problem, icon: "🎯" },
    { ...pitchDeck.solution, icon: "💡" },
    { ...pitchDeck.businessModel, icon: "💰" },
    { ...pitchDeck.magic, icon: "✨" },
    { ...pitchDeck.marketing, icon: "📢" },
    { ...pitchDeck.competition, icon: "⚔️" },
    { ...pitchDeck.team, icon: "👥" },
    { ...pitchDeck.financials, icon: "📊" },
    { ...pitchDeck.status, icon: "📈" },
  ];

  const investorQuestions = [
    "What is your customer acquisition cost and how does it compare to lifetime value?",
    "How do you handle edge cases where the AI cannot provide an accurate response?",
    "What are your retention metrics and why do customers stay or churn?",
    "Who are your top 3 competitors and what prevents them from copying your approach?",
    "What percentage of queries require human escalation and how does this trend over time?",
    "What is your go-to-market strategy for the next 12 months?",
    "How much runway do you have and what specific milestones will this funding round accomplish?",
    "What is your burn rate and when do you project to become profitable?",
    "How do you plan to scale your team and operations with this funding?",
    "What are the key risks in your business model and how do you mitigate them?"
  ];

  const exportToPDF = async () => {
    if (!contentRef.current) return;
    
    try {
      toast.info("Generating PDF...");
      const canvas = await html2canvas(contentRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#0a0a0a",
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [canvas.width, canvas.height],
      });
      
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      pdf.save(`pitch-deck-${Date.now()}.pdf`);
      toast.success("PDF exported successfully!");
    } catch (error) {
      toast.error("Failed to export PDF");
      console.error(error);
    }
  };

  const exportAsImage = async () => {
    if (!contentRef.current) return;
    
    try {
      toast.info("Generating image...");
      const canvas = await html2canvas(contentRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#0a0a0a",
      });
      
      const link = document.createElement("a");
      link.download = `pitch-deck-${Date.now()}.png`;
      link.href = canvas.toDataURL();
      link.click();
      toast.success("Image exported successfully!");
    } catch (error) {
      toast.error("Failed to export image");
      console.error(error);
    }
  };

  const readAloud = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      toast.info("Stopped reading");
      return;
    }

    if (!window.speechSynthesis) {
      toast.error("Text-to-speech not supported in your browser");
      return;
    }

    const getOptimalVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      
      const voicePreferences = [
        "Microsoft Zira",
        "Google UK English Female",
        "Samantha",
        "Karen",
        "Tessa",
        "Microsoft Hazel",
        "Veena",
        "Fiona",
        "Victoria",
      ];

      let voice = voices.find(v => 
        voicePreferences.some(pref => v.name.includes(pref))
      );

      if (!voice) {
        voice = voices.find(v => 
          v.name.toLowerCase().includes("female") ||
          v.lang.startsWith('en') && (
            v.name.toLowerCase().includes("samantha") ||
            v.name.toLowerCase().includes("zira") ||
            v.name.toLowerCase().includes("karen")
          )
        );
      }

      if (!voice) {
        voice = voices.find(v => v.lang.startsWith('en'));
      }

      return voice || null;
    };

    const createNaturalNarrative = () => {
      const slideNarratives = slides.map((slide, index) => {
        const transitions = [
          "Let's begin with",
          "Next, we have",
          "Moving forward to",
          "Now, let's discuss",
          "Following that",
          "Another key aspect is",
          "We also need to consider",
          "Importantly,",
          "Additionally,",
          "Finally,"
        ];
        
        const transition = transitions[Math.min(index, transitions.length - 1)];
        return `${transition} ${slide.heading}. ${slide.content}`;
      });

      return `
        Welcome to your pitch deck presentation.
        
        Your compelling one-liner is: ${oneLiner}.
        
        ${slideNarratives.join('. ')}
        
        This concludes your pitch deck presentation. Best of luck with your venture!
      `.replace(/\s+/g, ' ').trim();
    };

    const utterance = new SpeechSynthesisUtterance(createNaturalNarrative());
    const selectedVoice = getOptimalVoice();

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = 0.92;
    utterance.pitch = 1.15;
    utterance.volume = 1;
    utterance.lang = 'en-US';

    try {
      utterance.text = utterance.text
        .replace(/\. /g, '. ... ')
        .replace(/:\s/g, ', ... ');
    } catch (e) {
      // Fallback if SSML not supported
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      toast.success("🎤 Reading pitch in natural voice...");
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      toast.info("✅ Finished reading");
    };

    utterance.onerror = (event) => {
      setIsSpeaking(false);
      console.error('Speech error:', event);
      toast.error("❌ Couldn't read aloud");
    };

    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) {
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        window.speechSynthesis.speak(utterance);
      }, { once: true });
    } else {
      setTimeout(() => {
        window.speechSynthesis.speak(utterance);
      }, 100);
    }
  };

  const startPresentation = () => {
    setIsPresenting(true);
    setCurrentSlide(0);
  };

  const stopPresentation = () => {
    setIsPresenting(false);
    setCurrentSlide(0);
  };

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const getSlideConnections = (index: number) => {
    const connections = [
      { from: 0, to: 1, label: "Identifies" },
      { from: 1, to: 2, label: "Solves" },
      { from: 2, to: 3, label: "Monetizes" },
      { from: 3, to: 4, label: "Differentiates" },
      { from: 4, to: 5, label: "Markets" },
      { from: 5, to: 6, label: "Competes" },
      { from: 6, to: 7, label: "Executes" },
      { from: 7, to: 8, label: "Funds" },
      { from: 8, to: 9, label: "Achieves" },
    ];
    return connections.filter(conn => conn.from === index);
  };
  return (
    <div className="space-y-6">
      {/* Export and View Options */}
      <div className="flex flex-wrap gap-3 justify-between items-center">
        <div className="flex gap-2">
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            <FileText className="mr-2 h-4 w-4" />
            List View
          </Button>
          <Button
            variant={viewMode === "flowchart" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("flowchart")}
          >
            <Workflow className="mr-2 h-4 w-4" />
            Flowchart
          </Button>
          <Button
            variant={viewMode === "questions" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("questions")}
          >
            <HelpCircle className="mr-2 h-4 w-4" />
            Questions
          </Button>
          {!isPresenting && (
            <Button variant="outline" size="sm" onClick={startPresentation}>
              <Play className="mr-2 h-4 w-4" />
              Present
            </Button>
          )}
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant={isSpeaking ? "default" : "outline"} 
            size="sm" 
            onClick={readAloud}
          >
            {isSpeaking ? (
              <><VolumeX className="mr-2 h-4 w-4" />Stop</>
            ) : (
              <><Volume2 className="mr-2 h-4 w-4" />Read Aloud</>
            )}
          </Button>
          <Button variant="outline" size="sm" onClick={exportAsImage}>
            <Download className="mr-2 h-4 w-4" />
            PNG
          </Button>
          <Button variant="outline" size="sm" onClick={exportToPDF}>
            <Download className="mr-2 h-4 w-4" />
            PDF
          </Button>
        </div>
      </div>

      {/* Presentation Mode */}
      {isPresenting && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="max-w-4xl w-full text-center">
              <div className="text-6xl mb-4">{slides[currentSlide].icon}</div>
              <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                {slides[currentSlide].heading}
              </h1>
              <p className="text-2xl text-gray-300 leading-relaxed">
                {slides[currentSlide].content}
              </p>
            </div>
          </div>
          <div className="flex justify-between items-center p-6 border-t border-gray-700">
            <Button variant="outline" onClick={stopPresentation}>
              <Square className="mr-2 h-4 w-4" />
              Exit
            </Button>
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={prevSlide} disabled={currentSlide === 0}>
                Previous
              </Button>
              <span className="text-sm text-gray-400">
                {currentSlide + 1} / {slides.length}
              </span>
              <Button variant="outline" onClick={nextSlide} disabled={currentSlide === slides.length - 1}>
                Next
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content - Fixed Scroll Area */}
      <div ref={contentRef} className="bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden">
        <div className="p-6">
          {/* One-Liner Card */}
          <Card className="bg-gradient-to-br from-green-900/30 via-blue-900/30 to-purple-900/30 border border-green-500/30 text-foreground mb-8">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                Elevator Pitch
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-xl font-light text-gray-200 leading-relaxed">{oneLiner}</p>
            </CardContent>
          </Card>

          <div className="mt-8">
            <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              Pitch Deck Structure
            </h3>
            
            {viewMode === "list" ? (
              <div className="h-[600px] overflow-hidden">
                <ScrollArea className="h-full pr-4">
                  <div className="grid gap-6 pb-4">
                    {slides.map((slide, index) => (
                      <Card 
                        key={index} 
                        className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-green-500/10"
                      >
                        <CardHeader>
                          <CardTitle className="text-xl flex items-center gap-4">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-green-600 to-blue-600 text-white text-lg font-bold shadow-lg">
                              {slide.icon}
                            </span>
                            <div>
                              <div className="text-sm text-gray-400 font-mono">Slide {index + 1}</div>
                              <div>{slide.heading}</div>
                            </div>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-300 leading-relaxed text-lg">{slide.content}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            ) : viewMode === "flowchart" ?<ScrollArea className="h-[700px]">
  <div className="relative p-8">
    {/* Main Flowchart Container */}
    <div className="relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/50 to-black/50 bg-[length:50px_50px] bg-grid-gray-800/20" />
      
      {/* Flowchart Nodes */}
      <div className="relative grid grid-cols-2 gap-8">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`relative ${
              index % 2 === 0 ? 'col-start-1' : 'col-start-2'
            } ${index % 2 === 0 ? 'mt-0' : 'mt-16'}`}
          >
            {/* Connection Lines */}
            {index < slides.length - 1 && (
              <div
                className={`absolute top-1/2 ${
                  index % 2 === 0 
                    ? 'left-full -ml-2' 
                    : 'right-full -mr-2'
                } w-16 h-0.5 bg-gradient-to-r from-green-500 to-blue-500`}
              >
                <div
                  className={`absolute top-1/2 ${
                    index % 2 === 0 ? 'right-0' : 'left-0'
                  } transform -translate-y-1/2 w-3 h-3 bg-green-500 rounded-full animate-pulse`}
                />
              </div>
            )}

            {/* Node Content */}
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-green-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20 group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-green-600 to-blue-600 text-white text-lg group-hover:scale-110 transition-transform duration-300">
                    {slide.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-mono">Step {index + 1}</div>
                    <div className="text-lg font-semibold">{slide.heading}</div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-300 leading-relaxed">{slide.content}</p>
              </CardContent>
            </Card>

            {/* Step Number */}
            <div className="absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-green-600 to-blue-600 text-white text-sm font-bold shadow-lg border-2 border-gray-900">
              {index + 1}
            </div>
          </div>
        ))}
      </div>

      {/* Vertical Connector for Odd-Numbered Slides */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 via-blue-500 to-purple-500 transform -translate-x-1/2" />
    </div>
  </div>
</ScrollArea>
: (
              <div className="h-[600px] overflow-hidden">
                <ScrollArea className="h-full pr-4">
                  <div className="space-y-6 pb-4">
                    <Card className="bg-gradient-to-br from-orange-900/20 to-red-900/20 border border-orange-500/30">
                      <CardHeader className="text-center">
                        <CardTitle className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                          Investor Questions to Prepare For
                        </CardTitle>
                        <p className="text-gray-400">Be ready to answer these critical questions from investors</p>
                      </CardHeader>
                    </Card>

                    {investorQuestions.map((question, index) => (
                      <Card 
                        key={index}
                        className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-orange-500/30 hover:border-orange-500/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-orange-500/10"
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-600 to-red-600 text-white text-sm font-bold mt-1 flex-shrink-0">
                              {index + 1}
                            </div>
                            <p className="text-gray-300 text-lg leading-relaxed">{question}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    
                    {/* Tips Card */}
                    <Card className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-500/30">
                      <CardHeader>
                        <CardTitle className="text-xl flex items-center gap-2">
                          <span className="text-blue-400">💡</span>
                          Preparation Tips
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-gray-300 space-y-2">
                          <li>• Practice concise, data-driven answers</li>
                          <li>• Prepare supporting metrics and evidence</li>
                          <li>• Anticipate follow-up questions</li>
                          <li>• Be honest about challenges and risks</li>
                          <li>• Demonstrate deep market understanding</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </ScrollArea>
              </div>
            )}
          </div>

          {/* Summary Footer */}
          <Card className="mt-8 bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/30">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center items-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span>Start</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                  <span>Progress</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full" />
                  <span>Completion</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};