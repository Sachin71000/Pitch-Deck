import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useVoiceRecording } from '@/hooks/useVoiceRecording';
import { RecordingButton } from '@/components/RecordingButton';
import { PitchCard } from '@/components/PitchCard';
import { PitchDeckView } from '@/components/PitchDeckView';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Loader2, Sparkles, Library, ArrowLeft, Mic, Zap, FileText, Target, TrendingUp } from 'lucide-react';

interface Pitch {
  id: string;
  transcript: string;
  one_liner: string;
  pitch_deck: any;
  created_at: string;
  updated_at: string;
}

const Index = () => {
  const { isRecording, transcript, toggleRecording, setTranscript } = useVoiceRecording();
  const [pitches, setPitches] = useState<Pitch[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedPitch, setSelectedPitch] = useState<Pitch | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedTranscript, setEditedTranscript] = useState('');
  const [showLibrary, setShowLibrary] = useState(false);

  useEffect(() => {
    fetchPitches();
  }, []);

  const fetchPitches = async () => {
    const { data, error } = await supabase
      .from('pitches')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast.error('Failed to load pitches');
      console.error('Error fetching pitches:', error);
    } else {
      setPitches(data || []);
    }
  };

  const generatePitch = async () => {
    if (!transcript.trim()) {
      toast.error('Please record or enter your pitch first');
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-pitch', {
        body: { transcript }
      });

      if (error) throw error;

      const { data: savedPitch, error: saveError } = await supabase
        .from('pitches')
        .insert({
          transcript,
          one_liner: data.oneLiner,
          pitch_deck: data.pitchDeck
        })
        .select()
        .single();

      if (saveError) throw saveError;

      toast.success('Pitch generated successfully!');
      setTranscript('');
      fetchPitches();
      setSelectedPitch(savedPitch);
    } catch (error: any) {
      toast.error('Failed to generate pitch: ' + error.message);
      console.error('Error generating pitch:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const deletePitch = async (id: string) => {
    const { error } = await supabase
      .from('pitches')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Failed to delete pitch');
    } else {
      toast.success('Pitch deleted');
      fetchPitches();
      if (selectedPitch?.id === id) {
        setSelectedPitch(null);
      }
    }
  };

  const updatePitch = async () => {
    if (!selectedPitch) return;

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-pitch', {
        body: { transcript: editedTranscript }
      });

      if (error) throw error;

      const { error: updateError } = await supabase
        .from('pitches')
        .update({
          transcript: editedTranscript,
          one_liner: data.oneLiner,
          pitch_deck: data.pitchDeck
        })
        .eq('id', selectedPitch.id);

      if (updateError) throw updateError;

      toast.success('Pitch updated successfully!');
      setIsEditMode(false);
      fetchPitches();
      setSelectedPitch({
        ...selectedPitch,
        transcript: editedTranscript,
        one_liner: data.oneLiner,
        pitch_deck: data.pitchDeck
      });
    } catch (error: any) {
      toast.error('Failed to update pitch: ' + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-end mb-8">
          <Button
            onClick={() => setShowLibrary(!showLibrary)}
            variant="outline"
          >
            {showLibrary ? (
              <>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </>
            ) : (
              <>
                <Library className="mr-2 h-4 w-4" />
                Library ({pitches.length})
              </>
            )}
          </Button>
        </div>

        {!showLibrary ? (
          <div className="space-y-16">
            {/* Hero Section */}
            <section className="text-center py-20 px-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5" />
              <div className="relative z-10 space-y-6">
                <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text animate-fade-in">
                  Transform Your Startup Idea<br />into a Winning Pitch
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
                  Record your idea in seconds. Get a professional pitch deck instantly.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12 mb-8">
                  <Card className="gradient-border">
                    <CardContent className="pt-6 text-center space-y-3">
                      <Target className="h-8 w-8 mx-auto text-primary" />
                      <h3 className="font-semibold">Problem Statement</h3>
                      <p className="text-sm text-muted-foreground">Clear articulation of the market gap</p>
                    </CardContent>
                  </Card>
                  <Card className="gradient-border">
                    <CardContent className="pt-6 text-center space-y-3">
                      <Sparkles className="h-8 w-8 mx-auto text-primary" />
                      <h3 className="font-semibold">Unique Solution</h3>
                      <p className="text-sm text-muted-foreground">Your competitive advantage explained</p>
                    </CardContent>
                  </Card>
                  <Card className="gradient-border">
                    <CardContent className="pt-6 text-center space-y-3">
                      <TrendingUp className="h-8 w-8 mx-auto text-primary" />
                      <h3 className="font-semibold">Business Model</h3>
                      <p className="text-sm text-muted-foreground">How you'll capture value</p>
                    </CardContent>
                  </Card>
                </div>

                <Button 
                  size="lg" 
                  onClick={() => document.getElementById('recorder')?.scrollIntoView({ behavior: 'smooth' })} 
                  className="text-lg px-8 py-6 glow-effect hover:scale-105 transition-transform duration-300"
                >
                  <Mic className="mr-2 h-5 w-5" />
                  Start Recording Now
                </Button>
              </div>
            </section>
          {/* Benefits Section */}
            <section className="py-20 px-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-black via-green-900/10 to-blue-900/10" />
              <div className="relative z-10 container mx-auto">
                <div className="text-center space-y-4 mb-16">
                  <h2 className="text-4xl font-bold gradient-text">Why Founders Choose Us</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Transform your ideas into compelling pitches with our AI-powered platform</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                  <Card className="text-center p-6 bg-card border border-primary/20 hover:border-primary/50 transition-all duration-300">
                    <CardContent className="space-y-4 pt-6">
                      <div className="w-16 h-16 rounded-full bg-green-900/20 flex items-center justify-center mx-auto">
                        <Zap className="h-8 w-8 text-green-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">Lightning Fast</h3>
                      <p className="text-muted-foreground">
                        Generate professional pitch decks in seconds, not hours
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="text-center p-6 bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300">
                    <CardContent className="space-y-4 pt-6">
                      <div className="w-16 h-16 rounded-full bg-blue-900/20 flex items-center justify-center mx-auto">
                        <Sparkles className="h-8 w-8 text-blue-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">AI-Powered</h3>
                      <p className="text-muted-foreground">
                        Advanced natural language processing for compelling narratives
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="text-center p-6 bg-card border border-primary/20 hover:border-primary/50 transition-all duration-300">
                    <CardContent className="space-y-4 pt-6">
                      <div className="w-16 h-16 rounded-full bg-green-900/20 flex items-center justify-center mx-auto">
                        <Target className="h-8 w-8 text-green-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">Proven Framework</h3>
                      <p className="text-muted-foreground">
                        Based on Guy Kawasaki's 10/20/30 rule for successful pitches
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="text-center p-6 bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300">
                    <CardContent className="space-y-4 pt-6">
                      <div className="w-16 h-16 rounded-full bg-blue-900/20 flex items-center justify-center mx-auto">
                        <TrendingUp className="h-8 w-8 text-blue-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">Investor Ready</h3>
                      <p className="text-muted-foreground">
                        Create pitches that capture attention and drive results
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>
            {/* How it Works Section */}
            <section id="how-it-works" className="py-20 px-4 bg-gradient-to-br from-secondary/30 to-primary/5 relative overflow-hidden -mx-4">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(var(--primary),0.1),transparent_50%)]" />
              <div className="relative z-10 container mx-auto">
                <div className="text-center space-y-4 mb-16">
                  <h2 className="text-4xl font-bold gradient-text">How It Works</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Three simple steps to your perfect pitch</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                  <Card className="text-center p-8 gradient-border hover:scale-105 transition-all duration-300 hover:shadow-2xl group bg-background">
                    <CardContent className="space-y-6 pt-6">
                      <div className="flex justify-center">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-effect group-hover:scale-110 transition-transform duration-300">
                          <Mic className="h-10 w-10 text-primary-foreground" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-semibold gradient-text">1. Record</h3>
                      <p className="text-muted-foreground text-lg">
                        Click record and speak naturally about your startup idea. No preparation needed—just share your vision.
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="text-center p-8 gradient-border hover:scale-105 transition-all duration-300 hover:shadow-2xl group bg-background">
                    <CardContent className="space-y-6 pt-6">
                      <div className="flex justify-center">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-effect group-hover:scale-110 transition-transform duration-300">
                          <Zap className="h-10 w-10 text-primary-foreground" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-semibold gradient-text">2. Process</h3>
                      <p className="text-muted-foreground text-lg">
                        Our AI transcribes and analyzes your recording using advanced natural language processing and Gemini AI.
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="text-center p-8 gradient-border hover:scale-105 transition-all duration-300 hover:shadow-2xl group bg-background">
                    <CardContent className="space-y-6 pt-6">
                      <div className="flex justify-center">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-effect group-hover:scale-110 transition-transform duration-300">
                          <FileText className="h-10 w-10 text-primary-foreground" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-semibold gradient-text">3. Transform</h3>
                      <p className="text-muted-foreground text-lg">
                        Get a polished one-liner and complete 10-slide pitch deck structure following Guy Kawasaki's proven formula.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 px-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-black via-green-900/10 to-blue-900/10" />
              <div className="relative z-10 container mx-auto">
                <div className="text-center space-y-4 mb-16">
                  <h2 className="text-4xl font-bold gradient-text">Why Founders Choose Us</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Transform your ideas into compelling pitches with our AI-powered platform</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                  <Card className="text-center p-6 bg-card border border-primary/20 hover:border-primary/50 transition-all duration-300">
                    <CardContent className="space-y-4 pt-6">
                      <div className="w-16 h-16 rounded-full bg-green-900/20 flex items-center justify-center mx-auto">
                        <Zap className="h-8 w-8 text-green-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">Lightning Fast</h3>
                      <p className="text-muted-foreground">
                        Generate professional pitch decks in seconds, not hours
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="text-center p-6 bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300">
                    <CardContent className="space-y-4 pt-6">
                      <div className="w-16 h-16 rounded-full bg-blue-900/20 flex items-center justify-center mx-auto">
                        <Sparkles className="h-8 w-8 text-blue-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">AI-Powered</h3>
                      <p className="text-muted-foreground">
                        Advanced natural language processing for compelling narratives
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="text-center p-6 bg-card border border-primary/20 hover:border-primary/50 transition-all duration-300">
                    <CardContent className="space-y-4 pt-6">
                      <div className="w-16 h-16 rounded-full bg-green-900/20 flex items-center justify-center mx-auto">
                        <Target className="h-8 w-8 text-green-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">Proven Framework</h3>
                      <p className="text-muted-foreground">
                        Based on Guy Kawasaki's 10/20/30 rule for successful pitches
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="text-center p-6 bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300">
                    <CardContent className="space-y-4 pt-6">
                      <div className="w-16 h-16 rounded-full bg-blue-900/20 flex items-center justify-center mx-auto">
                        <TrendingUp className="h-8 w-8 text-blue-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">Investor Ready</h3>
                      <p className="text-muted-foreground">
                        Create pitches that capture attention and drive results
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* Recording Section */}
            <section id="recorder" className="max-w-3xl mx-auto">
              <Card className="bg-gradient-to-br from-card to-secondary">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-primary" />
                    Record Your Idea
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col items-center gap-6">
                    <RecordingButton isRecording={isRecording} onToggle={toggleRecording} />
                    <p className="text-sm text-muted-foreground">
                      {isRecording ? 'Recording... Click to stop' : 'Click to start recording'}
                    </p>
                  </div>

                  {transcript && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Transcript</label>
                      <Textarea
                        value={transcript}
                        onChange={(e) => setTranscript(e.target.value)}
                        placeholder="Your transcript will appear here..."
                        rows={6}
                        className="resize-none"
                      />
                    </div>
                  )}

                  <Button
                    onClick={generatePitch}
                    disabled={isGenerating || !transcript.trim()}
                    className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-[var(--shadow-glow)]"
                    size="lg"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-5 w-5" />
                        Generate Pitch
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </section>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Your Pitch Library</h2>
            
            {pitches.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">No pitches yet. Create your first one!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pitches.map((pitch) => (
                  <PitchCard
                    key={pitch.id}
                    id={pitch.id}
                    oneLiner={pitch.one_liner}
                    createdAt={pitch.created_at}
                    onEdit={(id) => {
                      const pitch = pitches.find((p) => p.id === id);
                      if (pitch) {
                        setSelectedPitch(pitch);
                        setEditedTranscript(pitch.transcript);
                        setIsEditMode(true);
                      }
                    }}
                    onDelete={deletePitch}
                    onView={(id) => {
                      const pitch = pitches.find((p) => p.id === id);
                      if (pitch) {
                        setSelectedPitch(pitch);
                      }
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <Dialog open={!!selectedPitch && !isEditMode} onOpenChange={() => setSelectedPitch(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Pitch Details</DialogTitle>
          </DialogHeader>
          {selectedPitch && (
            <PitchDeckView
              oneLiner={selectedPitch.one_liner}
              pitchDeck={selectedPitch.pitch_deck}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={isEditMode} onOpenChange={() => setIsEditMode(false)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Pitch</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Edit Transcript</label>
              <Textarea
                value={editedTranscript}
                onChange={(e) => setEditedTranscript(e.target.value)}
                rows={10}
                className="mt-2"
              />
            </div>
            <Button
              onClick={updatePitch}
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Regenerating...
                </>
              ) : (
                'Regenerate Pitch'
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;