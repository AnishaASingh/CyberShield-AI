import { supabase, CYBER_ASSISTANT_FUNCTION_URL } from './supabase';
import { findKBAnswer, defaultAnswer } from './knowledgeBase';

export async function askAssistant(query: string, history: { role: string; content: string }[]): Promise<string> {
  try {
    const { data } = await supabase.functions.invoke('cyber-assistant', {
      body: { query, history },
    });
    if (data?.answer) return data.answer as string;
  } catch {
    // fall through to local fallback
  }
  return findKBAnswer(query) ?? defaultAnswer;
}
