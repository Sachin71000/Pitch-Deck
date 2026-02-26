-- Create pitches table
CREATE TABLE public.pitches (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  transcript TEXT NOT NULL,
  one_liner TEXT NOT NULL,
  pitch_deck JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.pitches ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (no auth for now)
CREATE POLICY "Anyone can view pitches" 
ON public.pitches 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can create pitches" 
ON public.pitches 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update pitches" 
ON public.pitches 
FOR UPDATE 
USING (true);

CREATE POLICY "Anyone can delete pitches" 
ON public.pitches 
FOR DELETE 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_pitches_updated_at
BEFORE UPDATE ON public.pitches
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();