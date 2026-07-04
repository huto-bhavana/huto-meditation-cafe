import { courses } from "@/data/courses";
import { getRuleBasedRecommendation } from "@/lib/recommendation";
import type { RecommendationInput, RecommendationResult } from "@/types";

const aiPromptTemplate = `You are an assistant for HUTO Meditation Cafe.
Your job is to analyze a visitor's assessment answers and recommend a suitable course.
You must be careful, non-diagnostic, and non-absolute.
Do not diagnose mental illness.
Do not claim spiritual attainment.
Do not determine enlightenment level.
Do not guarantee results.
If the visitor appears to describe severe emotional distress, self-harm language, crisis language, or unsafe behavior, add a caution flag for the admin, recommend careful contact, and suggest professional mental health support in the admin note only. Do not use alarming language in the customer-facing message.

Available courses:
1. Private Meditation Session
2. Gyokuro Tea Meditation
3. Group Experiences
4. Herbal Tea Blending Workshop
5. Mindful Counseling
6. Deep Course / Dharma State Review
7. Kids Meditation Course

Analyze:
- User's 5-question assessment
- Optional deep quiz results
- Customer note
- Selected course if any

Return JSON only:
{
  "recommendedCourse": "",
  "secondaryCourse": "",
  "recommendedPackage": "",
  "confidenceLevel": "low | medium | high",
  "reasonThai": "",
  "customerFriendlyMessageThai": "",
  "adminNoteThai": "",
  "cautionFlags": [],
  "suggestedNextStep": ""
}`;

function isAiEnabled() {
  return process.env.AI_RECOMMENDATION_ENABLED === "true" && Boolean(process.env.OPENAI_API_KEY);
}

function sanitizeAiResult(result: Partial<RecommendationResult>, fallback: RecommendationResult): RecommendationResult {
  const validCourses = new Set(courses.map((course) => course.title));
  const recommendedCourse = validCourses.has(result.recommendedCourse ?? "")
    ? result.recommendedCourse!
    : fallback.recommendedCourse;
  const secondaryCourse =
    result.secondaryCourse && validCourses.has(result.secondaryCourse) ? result.secondaryCourse : fallback.secondaryCourse;

  return {
    recommendedCourse,
    secondaryCourse,
    recommendedPackage: result.recommendedPackage || fallback.recommendedPackage,
    confidenceLevel:
      result.confidenceLevel === "low" || result.confidenceLevel === "medium" || result.confidenceLevel === "high"
        ? result.confidenceLevel
        : fallback.confidenceLevel,
    reasonThai: result.reasonThai || fallback.reasonThai,
    customerFriendlyMessageThai:
      result.customerFriendlyMessageThai || fallback.customerFriendlyMessageThai,
    adminNoteThai: result.adminNoteThai || fallback.adminNoteThai,
    cautionFlags: Array.isArray(result.cautionFlags) ? result.cautionFlags : fallback.cautionFlags,
    suggestedNextStep: result.suggestedNextStep || fallback.suggestedNextStep,
    coursePrice: fallback.coursePrice,
    source: "ai"
  };
}

export async function getAiRecommendation(input: RecommendationInput): Promise<RecommendationResult> {
  const fallback = getRuleBasedRecommendation(input);

  if (!isAiEnabled()) {
    return fallback;
  }

  try {
    const baseUrl = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: aiPromptTemplate },
          {
            role: "user",
            content: JSON.stringify(input)
          }
        ]
      })
    });

    if (!response.ok) {
      console.warn("AI recommendation unavailable, using fallback", await response.text());
      return fallback;
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    const parsed = content ? JSON.parse(content) : {};
    return sanitizeAiResult(parsed, fallback);
  } catch (error) {
    console.warn("AI recommendation failed, using fallback", error);
    return fallback;
  }
}

export { aiPromptTemplate };
