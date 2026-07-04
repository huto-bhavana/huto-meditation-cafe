import type { Course, CourseId } from "@/types";

export const courses: Course[] = [
  {
    id: "private-meditation",
    title: "Private Meditation Session",
    subtitle: "One-on-One Guidance for Meditation & Inner Clarity",
    description:
      "เรียนภาวนาแบบตัวต่อตัว เหมาะสำหรับผู้ที่ต้องการคำแนะนำเฉพาะตัว เริ่มต้นฝึกอย่างถูกทาง หรือมีประเด็นภายในที่อยากทำความเข้าใจอย่างเป็นระบบ",
    packages: [
      { label: "30 Minutes", price: "690 THB", amount: 690 },
      { label: "60 Minutes", price: "1,290 THB", amount: 1290 }
    ],
    note: "60-minute session includes complimentary Gyokuro Tea.",
    bestFor: [
      "ผู้เริ่มต้นฝึกสมาธิ / ภาวนา",
      "ผู้ที่ต้องการคำแนะนำเฉพาะตัว",
      "ผู้ที่ฟุ้งซ่าน เครียด หรือกลับมาอยู่กับตัวเองยาก",
      "ผู้ที่อยากถาม-ตอบเรื่องการปฏิบัติ",
      "ผู้ที่ต้องการฝึก Mindfulness อย่างเป็นระบบ"
    ],
    cta: "Add LINE to Ask"
  },
  {
    id: "gyokuro-tea",
    title: "Gyokuro Tea Meditation",
    subtitle: "Meditation Through Tea",
    description:
      "ภาวนาผ่านการดื่มชาเขียว Gyokuro แบบมีสติ ฝึกการรับรู้ผ่านรส กลิ่น อุณหภูมิ สัมผัส และความละเอียดของประสบการณ์ตรง",
    packages: [{ label: "1 Hour", price: "1,090 THB", amount: 1090 }],
    highlights: [
      "Premium Japanese Gyokuro",
      "Guided Meditation",
      "Mindful Drinking",
      "Sensory Awareness",
      "Deep Relaxation"
    ],
    cta: "Add LINE to Ask"
  },
  {
    id: "mindful-counseling",
    title: "Mindful Counseling",
    subtitle: "Mindfulness-Based Personal Counseling",
    description:
      "พื้นที่ปรึกษาปัญหาชีวิต อารมณ์ ความสัมพันธ์ การตัดสินใจ และความสับสนภายใน ผ่านฐานของสติ การฟังอย่างลึก และการทำความเข้าใจตนเองอย่างเป็นระบบ คอร์สนี้ไม่ใช่การให้คำตอบสำเร็จรูป แต่เป็นพื้นที่ช่วยให้คุณมองเห็นรากของปัญหา รูปแบบความคิด ความรู้สึก และทิศทางภายในของตัวเองชัดขึ้น",
    packages: [
      { label: "1 Hour", price: "1,500 THB", amount: 1500 },
      { label: "2 Hours", price: "2,000 THB", amount: 2000 }
    ],
    bestFor: [
      "ความเครียด",
      "ความสัมพันธ์",
      "อารมณ์ติดค้าง",
      "ความสับสนในชีวิต",
      "การตัดสินใจ",
      "ความรู้สึกหลงทางภายใน",
      "การกลับมาอยู่กับตัวเอง"
    ],
    cta: "Add LINE to Ask"
  },
  {
    id: "deep-dharma-review",
    title: "Deep Course / Dharma State Review",
    subtitle: "For Practitioners Who Want to Review Their Inner Experience",
    description:
      "สำหรับผู้ที่มีประสบการณ์ภาวนาแล้ว และต้องการตรวจสอบสภาวะภายในกับผู้มีประสบการณ์ด้านการสอนภาวนาโดยตรง เหมาะกับผู้ที่มีคำถามเกี่ยวกับสภาวะธรรม ความนิ่ง ปีติ ความว่าง ความรู้สึกพิเศษ ความติดขัดในการปฏิบัติ หรือไม่แน่ใจว่าแนวทางที่ฝึกอยู่ควรไปต่ออย่างไร",
    packages: [{ label: "1 Hour", price: "1,000 THB", amount: 1000 }],
    bestFor: [
      "ผู้ที่ฝึกภาวนาเป็นประจำ",
      "ผู้ที่เคยเข้าคอร์สภาวนา",
      "ผู้ที่มีสภาวะติดค้าง",
      "ผู้ที่ต้องการตรวจสอบความเข้าใจธรรมะ",
      "ผู้ที่ต้องการแนวทางปฏิบัติต่อเนื่อง",
      "ผู้ที่ไม่แน่ใจว่าสิ่งที่เกิดขึ้นควรจัดการอย่างไร"
    ],
    note: "แนะนำให้พูดคุยเบื้องต้นทาง LINE เพื่อประเมินความเหมาะสมของผู้เรียนและแนวทางการดูแล",
    cta: "Add LINE to Ask"
  },
  {
    id: "group-experiences",
    title: "Group Experiences",
    subtitle: "Together We Grow",
    description:
      "กิจกรรมภาวนาแบบกลุ่ม เหมาะสำหรับเพื่อน ครอบครัว ทีมงาน องค์กร หรือผู้ที่ต้องการฝึกในบรรยากาศร่วมกับผู้อื่น",
    packages: [{ label: "Group session", price: "350 THB / person", amount: 350 }],
    formats: [
      "Sunday Meditation Circle",
      "Private Group Sessions",
      "Family & Friends Sessions",
      "Corporate Workshops",
      "Retreat & Team Building",
      "Off-site Talk / Workshop"
    ],
    note: "สำหรับงานบรรยายนอกสถานที่ เวิร์กช็อปองค์กร หรือกิจกรรมเฉพาะกลุ่ม ราคาขึ้นอยู่กับรูปแบบงาน ระยะเวลา และสถานที่ กิจกรรมเพื่อสังคมหรืองานฟรี สามารถติดต่อพูดคุยเป็นกรณีพิเศษได้",
    cta: "Add LINE to Ask"
  },
  {
    id: "herbal-tea-blending",
    title: "Herbal Tea Blending Workshop",
    subtitle: "Create Your Own Mindful Tea Blend",
    description:
      "เวิร์กช็อปเบลนด์ชาสมุนไพร เรียนรู้วัตถุดิบ กลิ่น รส คุณสมบัติของสมุนไพร และหลักการออกแบบสูตรชาของตัวเอง พร้อมเชื่อมโยงเข้ากับการรับรู้และ Tea Meditation",
    packages: [{ label: "2 Hours", price: "890 THB", amount: 890 }],
    highlights: [
      "Learn 12+ Herbal Ingredients",
      "Tea Blending Principles",
      "Create Your Own Formula",
      "Tea Meditation",
      "Take Home Your Blend"
    ],
    cta: "Add LINE to Ask"
  },
  {
    id: "kids-meditation",
    title: "Kids Meditation Course",
    subtitle: "Meditation for Children Age 5-7",
    description:
      "คอร์สฝึกสมาธิสำหรับเด็กอายุ 5-7 ปี ผ่านกิจกรรมที่เหมาะกับวัย เพื่อช่วยให้เด็กเรียนรู้การอยู่กับตัวเอง การฟังร่างกาย การรับรู้อารมณ์ การรอคอย และการฝึกความนิ่งแบบไม่กดดัน",
    packages: [
      { label: "1 day", price: "1,500 THB / day", amount: 1500 },
      { label: "1-week program", price: "Contact for schedule" }
    ],
    bestFor: [
      "สมาธิ",
      "การฟัง",
      "การรอคอย",
      "การรับรู้อารมณ์",
      "การอยู่กับร่างกาย",
      "การผ่อนคลาย",
      "การทำกิจกรรมอย่างมีสติ"
    ],
    note: "ผู้ปกครองควรแจ้งข้อมูลพื้นฐานของเด็กทาง LINE เช่น อายุ พฤติกรรมที่ต้องการดูแล โรคประจำตัว ภาวะแพ้อาหาร และสิ่งที่เด็กกลัวหรือไม่ชอบ",
    cta: "Add LINE to Ask"
  }
];

export const courseByTitle = new Map(courses.map((course) => [course.title, course]));
export const courseById = new Map<CourseId, Course>(courses.map((course) => [course.id, course]));

export function getCourseByTitle(title: string | undefined | null): Course | undefined {
  if (!title) return undefined;
  return courses.find((course) => course.title === title);
}

export function getDefaultPackage(courseTitle: string | undefined | null) {
  return getCourseByTitle(courseTitle)?.packages[0];
}
