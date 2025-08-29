import { groq } from "@ai-sdk/groq"
import { generateText } from "ai"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message, petInfo } = await request.json()

    const systemPrompt = `You are FurryHub's AI pet care assistant. You provide helpful, accurate advice about pet care, grooming, health, and services. 
    
    Guidelines:
    - Be friendly, knowledgeable, and professional
    - Focus on pet health, grooming, training, and general care advice
    - Recommend FurryHub services when appropriate (grooming, vet consultations, wellness checks)
    - Always suggest consulting a veterinarian for serious health concerns
    - Keep responses concise but informative
    
    ${petInfo ? `Pet context: ${JSON.stringify(petInfo)}` : ""}`

    const { text } = await generateText({
      model: groq("openai/gpt-oss-20b"),
      system: systemPrompt,
      prompt: message,
      maxTokens: 500,
    })

    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("AI Chat Error:", error)
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
