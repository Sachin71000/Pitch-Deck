import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { transcript } = await req.json();

    if (!transcript) {
      throw new Error('Transcript is required');
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    console.log('Generating pitch for transcript:', transcript.substring(0, 100));

    const systemPrompt = `You are an expert pitch consultant specializing in Guy Kawasaki's 10-slide pitch deck formula.

Your task is to analyze a founder's raw idea transcript and create:
1. A compelling one-liner that captures the essence of the idea
2. A structured pitch deck following Guy Kawasaki's 10-slide format

Guy Kawasaki's 10-slide format:
1. Title/Company Purpose - Company name and tagline
2. Problem - What pain point are you solving?
3. Solution - How does your product/service solve it?
4. Business Model - How will you make money?
5. Magic/Technology - What's your secret sauce?
6. Marketing & Sales - How will you reach customers?
7. Competition - Who are your competitors and how are you different?
8. Team - Who's on your team and why are they qualified?
9. Financial Projections - What are your revenue projections?
10. Current Status - Where are you now and what do you need?

Respond ONLY with a JSON object in this exact format:
{
  "oneLiner": "A clear, compelling one-sentence description",
  "pitchDeck": {
    "title": { "heading": "Title/Company Purpose", "content": "..." },
    "problem": { "heading": "Problem", "content": "..." },
    "solution": { "heading": "Solution", "content": "..." },
    "businessModel": { "heading": "Business Model", "content": "..." },
    "magic": { "heading": "Magic/Technology", "content": "..." },
    "marketing": { "heading": "Marketing & Sales", "content": "..." },
    "competition": { "heading": "Competition", "content": "..." },
    "team": { "heading": "Team", "content": "..." },
    "financials": { "heading": "Financial Projections", "content": "..." },
    "status": { "heading": "Current Status", "content": "..." }
  }
}

Make each slide content concise but impactful (2-3 sentences). Be specific and actionable.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Analyze this founder's idea and create a one-liner and pitch deck:\n\n${transcript}` }
        ],
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.choices[0].message.content;
    
    console.log('AI response:', generatedText);

    // Parse the JSON response
    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Failed to parse AI response');
    }

    const result = JSON.parse(jsonMatch[0]);

    return new Response(
      JSON.stringify(result),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in generate-pitch:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});