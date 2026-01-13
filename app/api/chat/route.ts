import { mistral } from '@ai-sdk/mistral';
import { 
    streamText, 
    UIMessage, 
    convertToModelMessages 
} from 'ai';


// Allow streaming responses up to 30 seconds
export const maxDuration = 30;
export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: mistral('codestral-latest'),
    // conversion entre le format de messages frontend optimisé pour l'affichage
    // et le format API optimisé pour la bande passante réseau
    messages: await convertToModelMessages(messages),
  });

  // conversion dans l'autre sens format API -> frontend
  return result.toUIMessageStreamResponse();
}