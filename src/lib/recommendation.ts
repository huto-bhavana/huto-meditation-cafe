import { courses, getCourseByTitle } from "@/data/courses";
import type { Course, RecommendationInput, RecommendationResult } from "@/types";

const defaultCourse = "Private Meditation Session";

const keywordRules: Record<string, string[]> = {
  "Kids Meditation Course": [
    "เด็ก",
    "อายุ 5",
    "อายุ 5-7",
    "คอร์สสำหรับเด็ก",
    "อยู่ไม่นิ่ง",
    "วอกแวกง่าย",
    "คุมอารมณ์ยาก"
  ],
  "Mindful Counseling": [
    "ปรึกษาปัญหาชีวิต",
    "อารมณ์",
    "ความสัมพันธ์",
    "หลงทางภายใน",
    "อารมณ์ติดค้าง",
    "ความสับสน",
    "เจ็บปวด",
    "ตัดสินใจ"
  ],
  "Deep Course / Dharma State Review": [
    "สภาวะธรรม",
    "ปีติ",
    "ความว่าง",
    "ความนิ่ง",
    "แสง",
    "ตรวจสอบ",
    "ฝึกเองเป็นประจำ",
    "เคยเข้าคอร์สภาวนา",
    "สภาวะพิเศษ",
    "ติดการตีความ",
    "conceptual"
  ],
  "Gyokuro Tea Meditation": [
    "ชา",
    "Gyokuro",
    "กลิ่น",
    "รส",
    "สัมผัส",
    "mindful drinking",
    "sensory",
    "Sensory Awareness"
  ],
  "Herbal Tea Blending Workshop": ["สมุนไพร", "เบลนด์ชา", "สูตรชา", "Herbal"],
  "Group Experiences": [
    "กลุ่ม",
    "ครอบครัว",
    "เพื่อน",
    "องค์กร",
    "team building",
    "บรรยายนอกสถานที่",
    "workshop",
    "เวิร์กช็อปนอกสถานที่"
  ],
  "Private Meditation Session": [
    "มือใหม่",
    "เริ่มต้น",
    "เรียนตัวต่อตัว",
    "ฟุ้งซ่าน",
    "เครียด",
    "คำแนะนำเฉพาะตัว",
    "ฝึกสมาธิอย่างถูกทาง",
    "ยังไม่แน่ใจ",
    "โฟกัส"
  ]
};

const cautionKeywords = [
  "ฆ่าตัวตาย",
  "ทำร้ายตัวเอง",
  "ไม่อยากมีชีวิต",
  "อยากตาย",
  "self-harm",
  "suicide",
  "harm myself",
  "ทำร้ายคนอื่น",
  "ควบคุมตัวเองไม่ได้"
];

function flattenInput(input: RecommendationInput): string {
  return [
    ...input.assessment.q1,
    input.assessment.q2,
    ...input.assessment.q3,
    input.assessment.q4,
    ...input.assessment.q5,
    input.selectedCourse,
    input.customerNote,
    input.quizNearSuffering ? JSON.stringify(input.quizNearSuffering) : "",
    input.quizAwakeAware ? JSON.stringify(input.quizAwakeAware) : ""
  ]
    .filter(Boolean)
    .join(" ");
}

function scoreCourseByKeywords(text: string, courseTitle: string): number {
  const lowerText = text.toLowerCase();
  return (keywordRules[courseTitle] ?? []).reduce((score, keyword) => {
    return lowerText.includes(keyword.toLowerCase()) ? score + 3 : score;
  }, 0);
}

function addQuizScores(input: RecommendationInput, scores: Map<string, number>) {
  const quiz1 = input.quizNearSuffering;
  if (quiz1) {
    if (quiz1.dimensions.emotion < 55) {
      scores.set("Mindful Counseling", (scores.get("Mindful Counseling") ?? 0) + 4);
      scores.set("Private Meditation Session", (scores.get("Private Meditation Session") ?? 0) + 2);
    }

    if (quiz1.dimensions.present < 55) {
      scores.set("Private Meditation Session", (scores.get("Private Meditation Session") ?? 0) + 4);
      scores.set("Gyokuro Tea Meditation", (scores.get("Gyokuro Tea Meditation") ?? 0) + 2);
    }

    if (quiz1.dimensions.honesty < 55) {
      scores.set("Mindful Counseling", (scores.get("Mindful Counseling") ?? 0) + 4);
    }
  }

  const quiz2 = input.quizAwakeAware;
  if (quiz2) {
    if (quiz2.score >= 7 || quiz2.label.includes("ตรวจสอบสภาวะ")) {
      scores.set(
        "Deep Course / Dharma State Review",
        (scores.get("Deep Course / Dharma State Review") ?? 0) + 4
      );
    }

    if (quiz2.stuckPoints.some((point) => point.includes("ความคิด") || point.includes("ตีความ"))) {
      scores.set(
        "Deep Course / Dharma State Review",
        (scores.get("Deep Course / Dharma State Review") ?? 0) + 3
      );
      scores.set("Private Meditation Session", (scores.get("Private Meditation Session") ?? 0) + 2);
    }
  }
}

function findCautionFlags(text: string): string[] {
  const lowerText = text.toLowerCase();
  const matched = cautionKeywords.filter((keyword) => lowerText.includes(keyword.toLowerCase()));
  return matched.length
    ? [
        "พบถ้อยคำที่อาจเกี่ยวข้องกับความทุกข์รุนแรงหรือความปลอดภัย ควรให้ทีมงานติดต่ออย่างระมัดระวัง และแนะนำการสนับสนุนจากผู้เชี่ยวชาญเมื่อเหมาะสม"
      ]
    : [];
}

function courseReason(course: Course): string {
  switch (course.title) {
    case "Kids Meditation Course":
      return "เหมาะกับเด็กอายุ 5-7 ปี และช่วยออกแบบจังหวะการฝึกให้เหมาะกับวัย";
    case "Mindful Counseling":
      return "เหมาะกับการทำความเข้าใจอารมณ์ ความสัมพันธ์ และประเด็นภายในแบบเป็นส่วนตัว";
    case "Deep Course / Dharma State Review":
      return "เหมาะกับผู้ที่มีประสบการณ์ฝึกและต้องการทบทวนสภาวะภายในกับผู้สอน";
    case "Gyokuro Tea Meditation":
      return "เหมาะกับการกลับมารู้ตัวผ่านชา กลิ่น รส สัมผัส และประสบการณ์ตรงที่ละเอียดขึ้น";
    case "Herbal Tea Blending Workshop":
      return "เหมาะกับผู้ที่สนใจเรียนรู้สมุนไพร การเบลนด์ชา และเชื่อมการรับรู้เข้ากับ Tea Meditation";
    case "Group Experiences":
      return "เหมาะกับกลุ่มเพื่อน ครอบครัว ทีมงาน หรือองค์กรที่ต้องการกิจกรรมร่วมกัน";
    default:
      return "เหมาะกับการเริ่มฝึกอย่างเป็นระบบและได้รับคำแนะนำเฉพาะตัว";
  }
}

export function getRuleBasedRecommendation(input: RecommendationInput): RecommendationResult {
  const text = flattenInput(input);
  const scores = new Map<string, number>();

  courses.forEach((course) => {
    scores.set(course.title, scoreCourseByKeywords(text, course.title));
  });

  if (input.selectedCourse) {
    scores.set(input.selectedCourse, (scores.get(input.selectedCourse) ?? 0) + 2);
  }

  addQuizScores(input, scores);

  if (![...scores.values()].some((score) => score > 0)) {
    scores.set(defaultCourse, 2);
  }

  const ranked = [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([title, score]) => ({
      course: getCourseByTitle(title) ?? getCourseByTitle(defaultCourse)!,
      score
    }));

  const top = ranked[0];
  const secondary = ranked.find((item) => item.course.title !== top.course.title && item.score > 0);
  const topPackage = top.course.packages[0];
  const scoreGap = top.score - (secondary?.score ?? 0);
  const confidenceLevel = top.score >= 8 && scoreGap >= 3 ? "high" : top.score >= 4 ? "medium" : "low";
  const cautionFlags = findCautionFlags(text);
  const secondaryTitle = secondary?.course.title ?? "";
  const reason = courseReason(top.course);

  return {
    recommendedCourse: top.course.title,
    secondaryCourse: secondaryTitle,
    recommendedPackage: `${topPackage.label} - ${topPackage.price}`,
    confidenceLevel,
    reasonThai: reason,
    customerFriendlyMessageThai: `จากคำตอบของคุณ เราแนะนำให้เริ่มจาก ${top.course.title} เพราะ${reason}. ${
      secondaryTitle ? `หากต้องการความต่อเนื่อง อาจพิจารณา ${secondaryTitle}. ` : ""
    }ทีมงานแนะนำให้ทัก LINE เพื่อประเมินรายละเอียดก่อนจองเวลา`,
    adminNoteThai: `ระบบจับคู่จากคำตอบแบบประเมินและผลแบบทดสอบเพิ่มเติม คะแนนเด่นอยู่ที่ ${top.course.title}${
      secondaryTitle ? ` และมีคอร์สรองคือ ${secondaryTitle}` : ""
    }. ${cautionFlags.length ? "โปรดอ่าน caution flags ก่อนติดต่อกลับ." : ""}`,
    cautionFlags,
    suggestedNextStep: "ทัก LINE @huto.bhavana หรือกรอกแบบฟอร์มสมัคร พร้อมแนบสลิปเพื่อให้ทีมงานตรวจสอบและนัดหมาย",
    coursePrice: topPackage.price,
    source: "fallback"
  };
}
