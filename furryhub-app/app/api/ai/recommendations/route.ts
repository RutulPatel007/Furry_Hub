import { groq } from "@ai-sdk/groq"
import { generateText } from "ai"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { petType, petAge, petBreed, previousServices } = await request.json()

    const prompt = `Based on the following pet information, recommend 3-4 specific services from FurryHub:

Pet Details:
- Type: ${petType}
- Age: ${petAge}
- Breed: ${petBreed || "Mixed"}
- Previous Services: ${previousServices?.join(", ") || "None"}

Available Services:
- Premium Grooming ($75) - Full grooming with nail trim, ear cleaning
- Basic Grooming ($45) - Bath, brush, and basic trim
- Vet On-Call ($120) - Professional veterinary consultation
- Wellness Check ($80) - Preventive health examination
- Dental Care ($90) - Teeth cleaning and oral health
- Nail Trimming ($25) - Quick nail trim service

Provide recommendations with brief explanations why each service would benefit this specific pet. Format as JSON array with service name, price, and reason.`

    const { text } = await generateText({
      model: groq("openai/gpt-oss-20b"),
      prompt,
      maxTokens: 400,
    })

    // Parse the AI response to extract recommendations
    let recommendations
    try {
      recommendations = JSON.parse(text)
    } catch {
      // Fallback if AI doesn't return valid JSON
      recommendations = [
        {
          service: "Premium Grooming",
          price: 75,
          reason: "Recommended based on your pet's profile",
        },
      ]
    }

    return NextResponse.json({ recommendations })
  } catch (error) {
    console.error("AI Recommendations Error:", error)
    return NextResponse.json({ error: "Failed to generate recommendations" }, { status: 500 })
  }
}
