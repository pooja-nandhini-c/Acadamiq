import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Rule-based feedback analysis
const analyzeFeedback = (answers: number[]): string => {
  const average = answers.reduce((sum, val) => sum + val, 0) / answers.length;
  const veryGoodCount = answers.filter(a => a === 4).length;
  const goodCount = answers.filter(a => a === 3).length;
  const badCount = answers.filter(a => a === 2).length;
  const veryBadCount = answers.filter(a => a === 1).length;

  // Rule-based analysis
  if (average >= 3.5) {
    if (veryGoodCount >= 7) {
      return "Exceptional performance with outstanding student satisfaction across all teaching aspects.";
    } else {
      return "Overall positive performance with high student satisfaction. Teaching clarity and course content highly appreciated.";
    }
  } else if (average >= 2.5) {
    if (goodCount >= 6) {
      return "Strong teaching performance with good student engagement. Some areas show room for minor improvements.";
    } else {
      return "Good teaching delivery with mixed feedback. Students appreciate effort but suggest more practical examples for complex topics.";
    }
  } else if (average >= 1.5) {
    return "Mixed feedback indicating need for improvement. Students suggest better organization and clearer explanations of course materials.";
  } else {
    return "Significant concerns raised by students. Immediate attention needed for teaching methods, clarity, and student engagement.";
  }
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
    );

    const { faculty_id } = await req.json();

    if (!faculty_id) {
      return new Response(
        JSON.stringify({ error: 'Faculty ID is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Fetch all feedback for this faculty member
    const { data: feedbackData, error: feedbackError } = await supabaseClient
      .from('feedback')
      .select('answers, submitted_at')
      .eq('faculty_id', faculty_id);

    if (feedbackError) {
      console.error('Error fetching feedback:', feedbackError);
      return new Response(
        JSON.stringify({ error: 'Failed to fetch feedback data' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!feedbackData || feedbackData.length === 0) {
      return new Response(
        JSON.stringify({ 
          summary: "No feedback data available for analysis.",
          distribution: { veryGood: 0, good: 0, bad: 0, veryBad: 0 },
          totalResponses: 0,
          averageRating: 0
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Flatten all answers into a single array
    const allAnswers: number[] = [];
    feedbackData.forEach(feedback => {
      allAnswers.push(...feedback.answers);
    });

    // Calculate distribution
    const distribution = {
      veryGood: allAnswers.filter(a => a === 4).length,
      good: allAnswers.filter(a => a === 3).length,
      bad: allAnswers.filter(a => a === 2).length,
      veryBad: allAnswers.filter(a => a === 1).length
    };

    // Calculate average rating
    const averageRating = allAnswers.reduce((sum, val) => sum + val, 0) / allAnswers.length;

    // Generate AI summary using rule-based analysis
    const summary = analyzeFeedback(allAnswers);

    console.log('Analysis completed for faculty:', faculty_id);
    console.log('Total responses:', feedbackData.length);
    console.log('Average rating:', averageRating.toFixed(2));

    return new Response(
      JSON.stringify({
        summary,
        distribution,
        totalResponses: feedbackData.length,
        averageRating: parseFloat(averageRating.toFixed(2))
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in analyze-feedback function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});