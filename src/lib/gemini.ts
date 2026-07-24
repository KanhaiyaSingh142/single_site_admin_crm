export async function generateAiText(
  type: 'property_description' | 'lead_email_reply' | 'seo_meta' | 'section_content',
  prompt: string,
  contextData?: Record<string, any>
): Promise<string> {
  try {
    const res = await fetch('/api/gemini/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, prompt, contextData })
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.error || 'Failed to call Gemini AI server endpoint.');
    }

    const data = await res.json();
    return data.text || '';
  } catch (error: any) {
    console.error('Error generating AI text:', error);
    throw error;
  }
}
