import type { Course, CourseId, Locale, NearSufferingDimension, RecommendationResult } from "@/types";

type Text = Record<Locale, string>;

export const localeNames: Record<Locale, string> = {
  th: "ไทย",
  en: "English"
};

export const ui = {
  languageGate: {
    eyebrow: { th: "เลือกภาษา", en: "Choose Language" },
    title: { th: "HUTO Meditation Cafe", en: "HUTO Meditation Cafe" },
    subtitle: {
      th: "เลือกภาษาที่ต้องการใช้งานก่อนเริ่มประสบการณ์",
      en: "Choose your language before starting the experience."
    },
    thai: { th: "ภาษาไทย", en: "Thai" },
    english: { th: "English", en: "English" },
    thaiDesc: { th: "ใช้ภาษาไทยเป็นหลัก", en: "Continue in Thai" },
    englishDesc: { th: "ใช้งานเป็นภาษาอังกฤษ", en: "Continue in English" }
  },
  hero: {
    eyebrow: { th: "Chiang Mai · ไทย / English", en: "Chiang Mai · Thai / English" },
    title: { th: "HUTO Meditation Sessions & Workshops", en: "HUTO Meditation Sessions & Workshops" },
    subtitle: {
      th: "อ่านข้อมูลคอร์สภาวนาและติดต่อทีมงานผ่าน LINE",
      en: "Explore meditation sessions and contact the team on LINE"
    },
    description: {
      th: "เว็บไซต์นี้เป็นพื้นที่ให้อ่านรายละเอียดคอร์สเท่านั้น หากสนใจคอร์สใด สอบถามตาราง นัดวันเวลา หรือแจ้งรายละเอียดผู้เรียน กรุณาแอด LINE @huto.bhavana เพื่อคุยกับทีมงานโดยตรง",
      en: "This website is for reading course details only. To ask about a session, schedule a date, or share learner details, please add LINE @huto.bhavana and speak with the team directly."
    },
    assess: { th: "ดูข้อมูลคอร์ส", en: "View Courses" },
    deepQuiz: { th: "ลองแบบทดสอบลึกขึ้น", en: "Try Deep Reflection Quiz" },
    line: { th: "ติดต่อผ่าน LINE", en: "Contact via LINE" },
    secondary: {
      th: "ไม่มีการจอง ไม่มีการเลือกวันเวลา และไม่มีการอัปโหลดสลิปบนเว็บไซต์ ทุกการนัดหมายจะคุยและยืนยันผ่าน LINE เท่านั้น",
      en: "There is no online booking, scheduling, or payment slip upload on this website. All appointments are discussed and confirmed on LINE only."
    }
  },
  instructor: {
    eyebrow: { th: "Meet Your Instructor", en: "Meet Your Instructor" },
    title: {
      th: "เรียนกับผู้มีประสบการณ์ทั้งด้านการปฏิบัติและการสอนภาวนาโดยตรง",
      en: "Learn with direct experience in both meditation practice and teaching"
    },
    description: {
      th: "เหมาะสำหรับผู้เริ่มต้น ผู้ที่ต้องการฝึกอย่างเป็นระบบ และผู้ที่ต้องการคำแนะนำเฉพาะตัวจากผู้มีประสบการณ์จริง",
      en: "Suitable for beginners, people who want systematic practice, and anyone who wants personal guidance from an experienced instructor."
    },
    points: {
      th: [
        "อดีตพระภิกษุ",
        "ผ่านชีวิตสมณะ 5 ปี",
        "จบปริญญาโทด้านวิปัสสนาภาวนา",
        "มีประสบการณ์สอนภาวนา ไม่ใช่เพียงประสบการณ์ปฏิบัติส่วนตัว",
        "เปิดสอนทั้งภาษาไทยและภาษาอังกฤษ"
      ],
      en: [
        "Former Buddhist monk",
        "5 years of monastic life",
        "Master's degree in Vipassana meditation",
        "Direct experience teaching meditation, not only personal practice",
        "Available in Thai and English"
      ]
    }
  },
  courses: {
    eyebrow: { th: "Sessions & Workshops", en: "Sessions & Workshops" },
    title: {
      th: "คอร์สภาวนา เวิร์กช็อป และพื้นที่ทบทวนสภาวะภายใน",
      en: "Meditation sessions, workshops, and guided inner review"
    },
    description: {
      th: "อ่านภาพรวมของแต่ละคอร์สได้จากหน้านี้ หากสนใจคอร์สใดให้แอด LINE @huto.bhavana เพื่อสอบถามรายละเอียด ตาราง และการนัดหมายกับทีมงาน",
      en: "Read each course overview here. If a course interests you, add LINE @huto.bhavana to ask about details, schedule, and appointments with the team."
    },
    details: { th: "ดูรายละเอียด", en: "View Details" },
    bookNow: { th: "แอด LINE เพื่อสอบถาม", en: "Add LINE to Ask" }
  },
  assessment: {
    eyebrow: { th: "Course Assessment", en: "Course Assessment" },
    title: { th: "ตอบ 5 คำถามเพื่อแนะนำคอร์สที่เหมาะกับคุณ", en: "Answer 5 questions for a suitable course recommendation" },
    description: {
      th: "ระบบจะใช้คำตอบของคุณร่วมกับแบบทดสอบเพิ่มเติม ถ้าคุณเลือกทำ เพื่อแนะนำคอร์สและแพ็กเกจเบื้องต้นก่อนกรอกแบบฟอร์มสมัคร",
      en: "Your answers, plus any optional reflection quiz results, will help suggest an initial course and package before you apply."
    },
    submit: { th: "ดูคำแนะนำคอร์ส", en: "Show recommendation" },
    requiredMulti: { th: "กรุณาเลือกอย่างน้อย 1 ข้อ", en: "Please choose at least one option." },
    requiredSingle: { th: "กรุณาเลือกคำตอบ", en: "Please choose one answer." }
  },
  deep: {
    eyebrow: { th: "Deep Reflection", en: "Deep Reflection" },
    title: { th: "เล่นแบบทดสอบลึกขึ้น", en: "Go deeper with reflection quizzes" },
    description: {
      th: "ถ้าคุณอยากรู้จักรูปแบบภายในของตัวเองมากขึ้น ลองทำแบบทดสอบสะท้อนสภาวะเพิ่มเติม ระบบจะนำผลลัพธ์ไปช่วยแนะนำคอร์สที่เหมาะกับคุณอย่างละเอียดขึ้น",
      en: "If you want to understand your inner patterns more clearly, try the optional reflection quizzes. Their results will refine your course recommendation."
    },
    near: { th: "คุณใกล้พ้นทุกข์แค่ไหน?", en: "How close are you to freedom from suffering?" },
    awake: { th: "คุณตื่นรู้จริงไหม?", en: "Are you truly aware?" },
    skip: { th: "ข้ามไปดูคำแนะนำ", en: "Skip to recommendation" }
  },
  recommendation: {
    eyebrow: { th: "AI-assisted Recommendation", en: "AI-assisted Recommendation" },
    title: { th: "คำแนะนำคอร์สจากคำตอบของคุณ", en: "Course recommendation based on your answers" },
    description: {
      th: "คำแนะนำนี้เป็นการประเมินเบื้องต้นเพื่อช่วยเลือกคอร์สที่เหมาะสม ทีมงานจะติดต่อกลับเพื่อยืนยันรายละเอียดอีกครั้ง",
      en: "This is an initial recommendation to help you choose a suitable course. The HUTO team will contact you to review details."
    },
    loading: { th: "กำลังประมวลผลคำแนะนำ...", en: "Creating your recommendation..." },
    empty: {
      th: "เมื่อทำแบบประเมิน 5 ข้อแล้ว ระบบจะแสดงคอร์สที่เหมาะกับคุณที่นี่",
      en: "After you complete the 5-question assessment, your recommendation will appear here."
    },
    best: { th: "คอร์สที่เหมาะที่สุด", en: "Best matched course" },
    secondary: { th: "คอร์สรองที่เกี่ยวข้อง", en: "Related secondary course" },
    confidence: { th: "ความมั่นใจ", en: "Confidence" },
    package: { th: "แพ็กเกจแนะนำ", en: "Recommended package" },
    startingPrice: { th: "ราคาเริ่มต้น", en: "Starting price" },
    apply: { th: "กรอกแบบฟอร์มสมัคร", en: "Apply for this course" }
  },
  application: {
    eyebrow: { th: "Application / Booking Form", en: "Application / Booking Form" },
    title: { th: "กรอกข้อมูลสมัครและอัปโหลดสลิป", en: "Apply and upload your transfer slip" },
    description: {
      th: "แบบฟอร์มนี้ยังไม่ถือเป็นการยืนยันวันเวลาเรียนทันที ทีมงานจะตรวจสอบสลิปและติดต่อกลับเพื่อยืนยันรายละเอียด",
      en: "Submitting this form does not instantly confirm your schedule. The team will review your slip and contact you to confirm details."
    },
    needAssessment: {
      th: "ถ้าคุณรู้แล้วว่าต้องการคอร์สไหน สามารถเลือกคอร์สและอัปโหลดสลิปได้ทันทีโดยไม่ต้องทำแบบประเมิน",
      en: "If you already know which course you want, you can choose it and upload your transfer slip without taking the assessment."
    },
    labels: {
      name: { th: "ชื่อ-นามสกุล", en: "Full name" },
      phone: { th: "เบอร์โทร", en: "Phone number" },
      line: { th: "LINE ID", en: "LINE ID" },
      email: { th: "อีเมล", en: "Email address" },
      course: { th: "คอร์สที่เลือก", en: "Selected course" },
      package: { th: "แพ็กเกจ / ระยะเวลา", en: "Selected package / duration" },
      price: { th: "ราคา", en: "Course price" },
      datetime: { th: "วันเวลาที่ต้องการ", en: "Preferred date and time" },
      participants: { th: "จำนวนผู้เรียน", en: "Number of participants" },
      note: { th: "หมายเหตุเพิ่มเติม", en: "Additional note" }
    },
    linePlaceholder: { th: "@huto.bhavana หรือ LINE ID ของคุณ", en: "Your LINE ID" },
    datePlaceholder: { th: "เช่น 20 July, 14:00", en: "e.g. 20 July, 14:00" },
    notePlaceholder: {
      th: "เล่าเป้าหมาย ประสบการณ์ หรือรายละเอียดที่อยากให้ทีมงานทราบ",
      en: "Share your goals, experience, or anything the team should know."
    },
    consent: {
      th: "ฉันยินยอมให้ HUTO ติดต่อกลับเพื่อแนะนำคอร์สที่เหมาะสม ตรวจสอบข้อมูลการสมัคร และยืนยันวันเวลาเรียน",
      en: "I consent for HUTO to contact me, suggest a suitable course, review my application, and confirm the schedule."
    },
    submitting: { th: "กำลังส่งข้อมูล...", en: "Submitting..." },
    submit: { th: "ส่งข้อมูลสมัคร รอตรวจสอบสลิป", en: "Submit application for review" },
    formError: { th: "กรุณาทำแบบประเมินก่อนกรอกแบบฟอร์มสมัคร", en: "Please complete the assessment before applying." },
    networkError: {
      th: "ไม่สามารถส่งข้อมูลได้ กรุณาลองใหม่อีกครั้งหรือติดต่อ HUTO ทาง LINE",
      en: "Unable to submit. Please try again or contact HUTO on LINE."
    },
    successEyebrow: { th: "รอตรวจสอบข้อมูล", en: "Pending review" },
    successTitle: { th: "ขอบคุณสำหรับการสมัครคอร์ส HUTO", en: "Thank you for applying to HUTO" },
    successBody: {
      th: "เราได้รับข้อมูลการสมัครและสลิปการโอนเงินของคุณแล้ว ทีมงานจะตรวจสอบข้อมูลและติดต่อกลับเพื่อยืนยันวันเวลาเรียนอีกครั้ง",
      en: "We have received your application and transfer slip. The team will review your information and contact you to confirm the schedule."
    },
    contactMore: { th: "หากต้องการสอบถามเพิ่มเติม:", en: "For further questions:" }
  },
  payment: {
    title: { th: "Payment & Confirmation", en: "Payment & Confirmation" },
    intro: {
      th: "กรุณาโอนค่าคอร์สตามรายละเอียดด้านล่าง และอัปโหลดสลิปการโอนเงินเพื่อให้ทีมงานตรวจสอบ",
      en: "Please transfer the course fee using the details below and upload your payment slip for review."
    },
    method: { th: "ชำระค่าคอร์สโดยการโอนเงิน", en: "Bank transfer only" },
    bank: { th: "ธนาคาร", en: "Bank" },
    account: { th: "เลขบัญชี", en: "Account number" },
    name: { th: "ชื่อบัญชี", en: "Account name" },
    price: { th: "ราคาคอร์สที่เลือก", en: "Selected course price" },
    copy: { th: "คัดลอกเลขบัญชี", en: "Copy account number" },
    copied: { th: "คัดลอกเลขบัญชีแล้ว", en: "Account number copied" },
    upload: { th: "อัปโหลดสลิปการโอนเงิน", en: "Upload transfer slip" },
    fileHint: { th: "รองรับ JPG, JPEG, PNG หรือ PDF ขนาดไม่เกิน 5MB", en: "JPG, JPEG, PNG, or PDF only. Maximum 5MB." },
    selectedFile: { th: "ไฟล์ที่เลือก", en: "Selected file" },
    closing: {
      th: "หลังโอนเงิน กรุณาอัปโหลดสลิปการโอนเพื่อยืนยันการจอง ทีมงานจะตรวจสอบข้อมูลและติดต่อกลับเพื่อยืนยันวันเวลาเรียน",
      en: "After transferring, please upload the slip. The team will review it and contact you to confirm the schedule."
    }
  },
  contact: {
    eyebrow: { th: "LINE Contact Only", en: "LINE Contact Only" },
    title: { th: "สนใจคอร์สไหน แอด LINE มาคุยกับทีมงาน", en: "Interested in a course? Add LINE to speak with us" },
    description: {
      th: "เว็บไซต์นี้ไม่รับจอง ไม่รับอัปโหลดสลิป และไม่เลือกวันเวลาออนไลน์ กรุณาแอด LINE @huto.bhavana เพื่อสอบถาม นัดหมาย และรับรายละเอียดการชำระเงินจากทีมงานโดยตรง",
      en: "This website does not accept online booking, slip upload, or scheduling. Please add LINE @huto.bhavana to ask questions, arrange appointments, and receive payment details directly from the team."
    },
    phone: { th: "โทร", en: "Phone" },
    call: { th: "โทรเลย", en: "Call Now" },
    line: { th: "แอด LINE @huto.bhavana", en: "Add LINE @huto.bhavana" },
    assess: { th: "ทำแบบประเมิน", en: "Take Assessment" }
  },
  footer: {
    tagline: {
      th: "Mindfulness-based guidance, sessions, workshops, and reflection.",
      en: "Mindfulness-based guidance, sessions, workshops, and reflection."
    }
  },
  courseDetail: {
    back: { th: "กลับหน้าหลัก", en: "Back to home" },
    eyebrow: { th: "Course Detail", en: "Course Detail" },
    preview: { th: "ภาพรวมประสบการณ์", en: "Experience preview" },
    inside: { th: "ในคอร์สนี้จะค่อย ๆ พาไปพบกับ", en: "This session gently introduces" },
    learn: { th: "สิ่งที่จะได้เรียนรู้", en: "What you will learn" },
    feeling: { th: "บรรยากาศของคอร์ส", en: "How the session feels" },
    suitable: { th: "เหมาะกับ", en: "Suitable for" },
    price: { th: "ราคาและแพ็กเกจ", en: "Price and package" },
    book: { th: "แอด LINE เพื่อสอบถามคอร์สนี้", en: "Add LINE to ask about this course" },
    directBooking: {
      th: "หากสนใจคอร์สนี้ กรุณาแอด LINE @huto.bhavana เพื่อสอบถามรายละเอียด ตารางเรียน วันเวลาที่เหมาะสม และขั้นตอนการชำระเงินกับทีมงานโดยตรง",
      en: "If this course interests you, please add LINE @huto.bhavana to ask about details, schedule, suitable timing, and payment steps directly with the team."
    },
    safety: {
      th: "คอร์สนี้เป็นพื้นที่เรียนรู้และทบทวนประสบการณ์ ไม่ใช่การรักษาทางการแพทย์หรือการวินิจฉัย",
      en: "This is a learning and reflection space, not medical treatment or diagnosis."
    }
  }
} satisfies Record<string, unknown>;

export function t(text: Text, locale: Locale) {
  return text[locale];
}

export const courseCopy: Record<CourseId, {
  subtitle: Text;
  description: Text;
  note?: Text;
  details?: Record<Locale, string[]>;
  cta: Text;
}> = {
  "private-meditation": {
    subtitle: { th: "One-on-One Guidance for Meditation & Inner Clarity", en: "One-on-One Guidance for Meditation & Inner Clarity" },
    description: {
      th: "เรียนภาวนาแบบตัวต่อตัว เหมาะสำหรับผู้ที่ต้องการคำแนะนำเฉพาะตัว เริ่มต้นฝึกอย่างถูกทาง หรือมีประเด็นภายในที่อยากทำความเข้าใจอย่างเป็นระบบ",
      en: "Private meditation guidance for people who want personal direction, a grounded beginning, or a structured way to understand inner questions."
    },
    note: { th: "60-minute session includes complimentary Gyokuro Tea.", en: "60-minute session includes complimentary Gyokuro Tea." },
    details: {
      th: ["ผู้เริ่มต้นฝึกสมาธิ / ภาวนา", "ผู้ที่ต้องการคำแนะนำเฉพาะตัว", "ผู้ที่ฟุ้งซ่าน เครียด หรือกลับมาอยู่กับตัวเองยาก", "ผู้ที่อยากถาม-ตอบเรื่องการปฏิบัติ", "ผู้ที่ต้องการฝึก Mindfulness อย่างเป็นระบบ"],
      en: ["Beginners in meditation", "People who want personal guidance", "People feeling scattered, stressed, or unable to return to themselves", "Questions and answers about practice", "Systematic mindfulness practice"]
    },
    cta: { th: "แอด LINE เพื่อสอบถาม", en: "Add LINE to Ask" }
  },
  "gyokuro-tea": {
    subtitle: { th: "Meditation Through Tea", en: "Meditation Through Tea" },
    description: {
      th: "ภาวนาผ่านการดื่มชาเขียว Gyokuro แบบมีสติ ฝึกการรับรู้ผ่านรส กลิ่น อุณหภูมิ สัมผัส และความละเอียดของประสบการณ์ตรง",
      en: "Meditation through mindful Gyokuro tea drinking, using taste, aroma, temperature, touch, and the subtlety of direct experience."
    },
    details: {
      th: ["Premium Japanese Gyokuro", "Guided Meditation", "Mindful Drinking", "Sensory Awareness", "Deep Relaxation"],
      en: ["Premium Japanese Gyokuro", "Guided Meditation", "Mindful Drinking", "Sensory Awareness", "Deep Relaxation"]
    },
    cta: { th: "แอด LINE เพื่อสอบถาม", en: "Add LINE to Ask" }
  },
  "mindful-counseling": {
    subtitle: { th: "Mindfulness-Based Personal Counseling", en: "Mindfulness-Based Personal Counseling" },
    description: {
      th: "พื้นที่ปรึกษาปัญหาชีวิต อารมณ์ ความสัมพันธ์ การตัดสินใจ และความสับสนภายใน ผ่านฐานของสติ การฟังอย่างลึก และการทำความเข้าใจตนเองอย่างเป็นระบบ คอร์สนี้ไม่ใช่การให้คำตอบสำเร็จรูป แต่เป็นพื้นที่ช่วยให้คุณมองเห็นรากของปัญหา รูปแบบความคิด ความรู้สึก และทิศทางภายในของตัวเองชัดขึ้น",
      en: "A private space to explore life questions, emotions, relationships, decisions, and inner confusion through mindfulness, deep listening, and structured self-understanding. This is not ready-made advice; it helps you see patterns and direction more clearly."
    },
    details: {
      th: ["ความเครียด", "ความสัมพันธ์", "อารมณ์ติดค้าง", "ความสับสนในชีวิต", "การตัดสินใจ", "ความรู้สึกหลงทางภายใน", "การกลับมาอยู่กับตัวเอง"],
      en: ["Stress", "Relationships", "Unresolved emotions", "Life confusion", "Decision-making", "Feeling inwardly lost", "Returning to yourself"]
    },
    cta: { th: "แอด LINE เพื่อสอบถาม", en: "Add LINE to Ask" }
  },
  "deep-dharma-review": {
    subtitle: { th: "For Practitioners Who Want to Review Their Inner Experience", en: "For Practitioners Who Want to Review Their Inner Experience" },
    description: {
      th: "สำหรับผู้ที่มีประสบการณ์ภาวนาแล้ว และต้องการตรวจสอบสภาวะภายในกับผู้มีประสบการณ์ด้านการสอนภาวนาโดยตรง เหมาะกับผู้ที่มีคำถามเกี่ยวกับสภาวะธรรม ความนิ่ง ปีติ ความว่าง ความรู้สึกพิเศษ ความติดขัดในการปฏิบัติ หรือไม่แน่ใจว่าแนวทางที่ฝึกอยู่ควรไปต่ออย่างไร",
      en: "For practitioners who already have meditation experience and want to review inner experience with an experienced teacher. Suitable for questions about calm, joy, emptiness, unusual experiences, practice blocks, or how to continue wisely."
    },
    note: {
      th: "แนะนำให้พูดคุยเบื้องต้นทาง LINE เพื่อประเมินความเหมาะสมของผู้เรียนและแนวทางการดูแล",
      en: "A preliminary LINE conversation is recommended so the team can review suitability and the right support."
    },
    details: {
      th: ["ผู้ที่ฝึกภาวนาเป็นประจำ", "ผู้ที่เคยเข้าคอร์สภาวนา", "ผู้ที่มีสภาวะติดค้าง", "ผู้ที่ต้องการตรวจสอบความเข้าใจธรรมะ", "ผู้ที่ต้องการแนวทางปฏิบัติต่อเนื่อง", "ผู้ที่ไม่แน่ใจว่าสิ่งที่เกิดขึ้นควรจัดการอย่างไร"],
      en: ["Regular practitioners", "People who have joined meditation retreats", "Unresolved inner experiences", "Reviewing Dharma understanding", "Ongoing practice direction", "Unclear how to relate to what has arisen"]
    },
    cta: { th: "แอด LINE เพื่อสอบถาม", en: "Add LINE to Ask" }
  },
  "group-experiences": {
    subtitle: { th: "Together We Grow", en: "Together We Grow" },
    description: {
      th: "กิจกรรมภาวนาแบบกลุ่ม เหมาะสำหรับเพื่อน ครอบครัว ทีมงาน องค์กร หรือผู้ที่ต้องการฝึกในบรรยากาศร่วมกับผู้อื่น",
      en: "Group meditation experiences for friends, families, teams, organizations, or anyone who wants to practice in a shared atmosphere."
    },
    note: {
      th: "สำหรับงานบรรยายนอกสถานที่ เวิร์กช็อปองค์กร หรือกิจกรรมเฉพาะกลุ่ม ราคาขึ้นอยู่กับรูปแบบงาน ระยะเวลา และสถานที่ กิจกรรมเพื่อสังคมหรืองานฟรี สามารถติดต่อพูดคุยเป็นกรณีพิเศษได้",
      en: "For off-site talks, corporate workshops, or custom group events, pricing depends on format, duration, and location. Social or free events can be discussed case by case."
    },
    details: {
      th: ["Sunday Meditation Circle", "Private Group Sessions", "Family & Friends Sessions", "Corporate Workshops", "Retreat & Team Building", "Off-site Talk / Workshop"],
      en: ["Sunday Meditation Circle", "Private Group Sessions", "Family & Friends Sessions", "Corporate Workshops", "Retreat & Team Building", "Off-site Talk / Workshop"]
    },
    cta: { th: "แอด LINE เพื่อสอบถาม", en: "Add LINE to Ask" }
  },
  "herbal-tea-blending": {
    subtitle: { th: "Create Your Own Mindful Tea Blend", en: "Create Your Own Mindful Tea Blend" },
    description: {
      th: "เวิร์กช็อปเบลนด์ชาสมุนไพร เรียนรู้วัตถุดิบ กลิ่น รส คุณสมบัติของสมุนไพร และหลักการออกแบบสูตรชาของตัวเอง พร้อมเชื่อมโยงเข้ากับการรับรู้และ Tea Meditation",
      en: "A herbal tea blending workshop to learn ingredients, aroma, taste, herbal qualities, and how to design your own tea formula while connecting it with awareness and tea meditation."
    },
    details: {
      th: ["Learn 12+ Herbal Ingredients", "Tea Blending Principles", "Create Your Own Formula", "Tea Meditation", "Take Home Your Blend"],
      en: ["Learn 12+ Herbal Ingredients", "Tea Blending Principles", "Create Your Own Formula", "Tea Meditation", "Take Home Your Blend"]
    },
    cta: { th: "แอด LINE เพื่อสอบถาม", en: "Add LINE to Ask" }
  },
  "kids-meditation": {
    subtitle: { th: "Meditation for Children Age 5-7", en: "Meditation for Children Age 5-7" },
    description: {
      th: "คอร์สฝึกสมาธิสำหรับเด็กอายุ 5-7 ปี ผ่านกิจกรรมที่เหมาะกับวัย เพื่อช่วยให้เด็กเรียนรู้การอยู่กับตัวเอง การฟังร่างกาย การรับรู้อารมณ์ การรอคอย และการฝึกความนิ่งแบบไม่กดดัน",
      en: "Meditation for children aged 5-7 through age-appropriate activities that help them notice the body, emotions, waiting, listening, and calmness without pressure."
    },
    note: {
      th: "ผู้ปกครองควรแจ้งข้อมูลพื้นฐานของเด็กทาง LINE เช่น อายุ พฤติกรรมที่ต้องการดูแล โรคประจำตัว ภาวะแพ้อาหาร และสิ่งที่เด็กกลัวหรือไม่ชอบ",
      en: "Parents should share basic information on LINE, such as age, behavior to support, health conditions, allergies, and things the child fears or dislikes."
    },
    details: {
      th: ["สมาธิ", "การฟัง", "การรอคอย", "การรับรู้อารมณ์", "การอยู่กับร่างกาย", "การผ่อนคลาย", "การทำกิจกรรมอย่างมีสติ"],
      en: ["Attention", "Listening", "Waiting", "Emotional awareness", "Body awareness", "Relaxation", "Mindful activities"]
    },
    cta: { th: "แอด LINE เพื่อสอบถาม", en: "Add LINE to Ask" }
  }
};

export function localizeCourse(course: Course, locale: Locale) {
  const copy = courseCopy[course.id];
  return {
    ...course,
    subtitle: t(copy.subtitle, locale),
    description: t(copy.description, locale),
    note: copy.note ? t(copy.note, locale) : undefined,
    details: copy.details?.[locale] ?? course.bestFor ?? course.highlights ?? course.formats ?? [],
    cta: t(copy.cta, locale)
  };
}

export const assessmentQuestions = [
  {
    key: "q1",
    type: "multiple",
    label: { th: "ตอนนี้คุณต้องการเข้าคอร์สเพราะเรื่องใดมากที่สุด?", en: "What is the main reason you want to join a course right now?" },
    options: [
      ["อยากเริ่มฝึกสมาธิ / ภาวนาอย่างถูกทาง", "I want to begin meditation in a grounded way"],
      ["เครียด ฟุ้งซ่าน พักใจไม่เป็น", "I feel stressed, scattered, or unable to rest inwardly"],
      ["อยากมีสมาธิ โฟกัส และรู้ตัวมากขึ้น", "I want more focus, clarity, and self-awareness"],
      ["อยากเรียนตัวต่อตัวกับผู้สอน", "I want one-on-one guidance"],
      ["อยากเข้าร่วมกิจกรรมแบบกลุ่ม", "I want to join a group experience"],
      ["สนใจการภาวนาผ่านชา กลิ่น รส และสัมผัส", "I am interested in meditation through tea, aroma, taste, and touch"],
      ["อยากเรียนการเบลนด์ชาสมุนไพร", "I want to learn herbal tea blending"],
      ["ต้องการปรึกษาปัญหาชีวิต อารมณ์ หรือความสัมพันธ์", "I want support with life, emotions, or relationships"],
      ["มีสภาวะธรรมบางอย่างที่อยากตรวจสอบ", "I have an inner/Dharma experience I want to review"],
      ["ต้องการคอร์สสมาธิสำหรับเด็กอายุ 5-7 ปี", "I need a meditation course for a child aged 5-7"],
      ["ต้องการเชิญไปบรรยาย / จัดเวิร์กช็อปนอกสถานที่", "I want to invite HUTO for an off-site talk or workshop"]
    ]
  },
  {
    key: "q2",
    type: "single",
    label: { th: "ประสบการณ์การฝึกของคุณอยู่ระดับไหน?", en: "What is your current meditation experience?" },
    options: [
      ["ยังไม่เคยฝึกจริงจัง", "I have not practiced seriously before"],
      ["เคยนั่งสมาธิ / ฝึกหายใจบ้าง", "I have tried sitting meditation or breathing practice"],
      ["เคยเข้าคอร์สภาวนา 1 วัน / 3 วัน / 7 วัน / 10 วัน", "I have joined a 1-day, 3-day, 7-day, or 10-day retreat"],
      ["ฝึกเองเป็นประจำ แต่ยังไม่แน่ใจว่าเดินถูกทางไหม", "I practice regularly but am not sure if I am on the right track"],
      ["เคยมีสภาวะภายในบางอย่างเกิดขึ้น และอยากตรวจสอบ", "I have experienced something inwardly and want to review it"],
      ["ต้องการเรียนเพื่อเด็ก / ครอบครัว / กลุ่ม / องค์กร", "This is for a child, family, group, or organization"]
    ]
  },
  {
    key: "q3",
    type: "multiple",
    label: { th: "เวลาฝึกหรืออยู่กับตัวเอง คุณมักเจออะไรบ่อยที่สุด?", en: "When practicing or being with yourself, what do you often notice?" },
    options: [
      ["คิดเยอะ ฟุ้งซ่าน หยุดความคิดไม่ได้", "Many thoughts, scattered mind, hard to stop thinking"],
      ["ง่วง เบื่อ หนัก มึน หรือฝึกต่อไม่ไหว", "Sleepiness, boredom, heaviness, dullness, or hard to continue"],
      ["รู้สึกสงบได้ แต่ไม่รู้ว่าควรพัฒนาต่ออย่างไร", "I can feel calm but do not know how to continue developing"],
      ["อารมณ์เก่า ความเจ็บปวด หรือเรื่องในใจผุดขึ้นมา", "Old emotions, pain, or inner issues arise"],
      ["รู้สึกไวต่อกลิ่น รส เสียง สัมผัส หรือบรรยากาศ", "Sensitivity to smell, taste, sound, touch, or atmosphere"],
      ["มีสภาวะพิเศษ เช่น ปีติ ความว่าง ความนิ่ง แสง หรือความรู้สึกแปลก", "Unusual experiences such as joy, emptiness, stillness, light, or unfamiliar sensations"],
      ["สำหรับเด็ก: อยู่ไม่นิ่ง วอกแวกง่าย คุมอารมณ์ยาก หรือขาดสมาธิ", "For a child: restlessness, easy distraction, emotional difficulty, or low attention"],
      ["ยังไม่แน่ใจ แต่อยากลองเริ่มต้น", "I am not sure yet, but I want to start"]
    ]
  },
  {
    key: "q4",
    type: "single",
    label: { th: "คุณอยากเรียนในรูปแบบไหนมากที่สุด?", en: "Which format feels most suitable for you?" },
    options: [
      ["เรียนตัวต่อตัว 30-60 นาที", "One-on-one session, 30-60 minutes"],
      ["ภาวนากับชา Gyokuro แบบส่วนตัว", "Private Gyokuro tea meditation"],
      ["เข้าร่วมกลุ่ม Sunday Meditation Circle", "Join Sunday Meditation Circle"],
      ["จัด Private Group กับเพื่อน ครอบครัว หรือทีมงาน", "Private group with friends, family, or team"],
      ["เรียน Herbal Tea Blending Workshop", "Herbal Tea Blending Workshop"],
      ["ฝึก Sensory Awareness / การรับรู้ผ่านประสาทสัมผัส", "Sensory awareness practice"],
      ["ปรึกษาปัญหาชีวิตแบบเป็นส่วนตัว", "Private mindful counseling"],
      ["ตรวจสอบสภาวะธรรมเชิงลึก", "Deep review of inner/Dharma experience"],
      ["คอร์สสำหรับเด็ก 5-7 ปี", "Course for children aged 5-7"],
      ["เชิญไปบรรยายหรือจัดเวิร์กช็อปนอกสถานที่", "Invite HUTO for an off-site talk or workshop"]
    ]
  },
  {
    key: "q5",
    type: "multiple",
    label: { th: "หลังจบคอร์ส คุณอยากได้ผลลัพธ์แบบไหนมากที่สุด?", en: "After the course, what outcome matters most to you?" },
    options: [
      ["รู้วิธีเริ่มภาวนาที่ถูกต้อง", "Know how to begin meditation properly"],
      ["สงบ ผ่อนคลาย และกลับมาอยู่กับตัวเองได้ง่ายขึ้น", "Feel calmer, more relaxed, and able to return to myself"],
      ["มีสมาธิและโฟกัสมากขึ้น", "Have more focus and attention"],
      ["เข้าใจอารมณ์และตัวเองมากขึ้น", "Understand my emotions and myself more clearly"],
      ["มีประสบการณ์ภาวนาที่ละเมียดผ่านชา กลิ่น รส และสัมผัส", "Experience subtle meditation through tea, aroma, taste, and touch"],
      ["ได้สูตรชาเบลนด์ของตัวเองกลับบ้าน", "Bring home my own tea blend formula"],
      ["ได้คำแนะนำเฉพาะตัวจากผู้สอน", "Receive personal guidance from the instructor"],
      ["เข้าใจสภาวะธรรมที่เกิดขึ้นกับตัวเองมากขึ้น", "Understand my inner/Dharma experience more clearly"],
      ["เด็กมีพื้นที่ฝึกสมาธิ อารมณ์ และการรับรู้อย่างเหมาะสมกับวัย", "Give a child an age-appropriate space for attention, emotion, and awareness"],
      ["ได้กิจกรรมสำหรับกลุ่ม องค์กร หรือสถานที่ของตัวเอง", "Create an activity for my group, organization, or venue"]
    ]
  }
] as const;

export function optionLabel(option: readonly [string, string], locale: Locale) {
  return locale === "th" ? option[0] : option[1];
}

export const nearDimensionLabels: Record<Locale, Record<NearSufferingDimension, string>> = {
  th: { emotion: "จัดการอารมณ์", present: "อยู่กับปัจจุบัน", honesty: "ซื่อสัตย์ตัวเอง" },
  en: { emotion: "Emotional regulation", present: "Present-moment awareness", honesty: "Self-honesty" }
};

export const nearQuizUi = {
  title: { th: "คุณใกล้พ้นทุกข์แค่ไหน?", en: "How close are you to freedom from suffering?" },
  description: {
    th: "แบบทดสอบ 20 ข้อ จากสถานการณ์ชีวิตจริง ไม่มีตัวเลือกไหนถูกที่สุด เลือกสิ่งที่คุณทำจริง ๆ ในชีวิต ไม่ใช่สิ่งที่คุณอยากเป็น",
    en: "A 20-question reflection based on real-life situations. There is no perfect answer; choose what you actually do, not what you wish you did."
  },
  incomplete: { th: "กรุณาตอบให้ครบทุกข้อก่อนดูผลลัพธ์ หรือข้ามแบบทดสอบนี้ได้", en: "Please answer every question before viewing the result, or skip this quiz." },
  submit: { th: "ดูผลสะท้อนสภาวะ", en: "Show reflection result" },
  score: { th: "Overall reflection score", en: "Overall reflection score" },
  strengths: { th: "สิ่งที่คุณมีแล้ว", en: "What is already present" },
  obstacles: { th: "สิ่งที่ยังเป็นอุปสรรค", en: "What may still get in the way" },
  focus: { th: "ควรฝึกต่อ", en: "Training focus" },
  session: { th: "Session ที่เหมาะกับคุณตอนนี้", en: "Suitable session right now" }
};

export const nearQuizEn: Record<string, { prompt: string; answers: string[] }> = {
  "near-1": { prompt: "When someone close to you says something that affects you, how do you usually respond?", answers: ["I stay quiet, but keep replaying it inside", "I answer immediately because it feels unfair", "I notice I am affected and ask for time before talking", "I tell myself it is fine even though it still hurts"] },
  "near-2": { prompt: "When many life or work issues arrive at once, what do you usually do?", answers: ["I try to prioritize one thing at a time, even if tense", "I think about everything at once until exhausted", "I avoid it first and come back later", "I admit it feels heavy and ask for suitable help"] },
  "near-3": { prompt: "If thoughts will not stop during quiet sitting, how do you view that?", answers: ["I feel I cannot practice", "I notice thinking is happening and return to the body in moments", "I try to force thoughts to disappear", "I let thoughts run and do not notice what is happening"] },
  "near-4": { prompt: "When disappointed in yourself, how do you usually speak to yourself?", answers: ["I see the disappointment and still allow myself to begin again", "I criticize myself harshly so I remember", "I say I do not care even though I do", "I try to understand why it happened"] },
  "near-5": { prompt: "When someone praises you, how do you receive it?", answers: ["I receive it simply, without pushing it away or clinging", "I feel very good and want more praise", "I quickly deny it because I feel shy", "I wonder what they want from me"] },
  "near-6": { prompt: "When you see another person succeed, what do you notice?", answers: ["I can feel happy for them and notice comparison if it arises", "I am happy for them but secretly pressure myself", "I scroll past quickly to avoid feeling anything", "I feel behind and repeat that I am not enough"] },
  "near-7": { prompt: "How often do you notice your body during the day?", answers: ["Almost never until I am tired or in pain", "Sometimes, such as while breathing or walking", "I try to notice all the time, but it can become tense", "I return to body awareness many times without pressure"] },
  "near-8": { prompt: "When old emotions or memories arise, what do you usually do?", answers: ["I quickly distract myself", "I let them flood me until tired", "I recognize they are arising and gently stay with body and mind", "I analyze them for a long time"] },
  "near-9": { prompt: "When making an important decision, what do you rely on most?", answers: ["Fear of choosing wrong", "Information, reason, and listening inwardly together", "Other people's opinions because I do not trust myself", "A quick choice just to end the issue"] },
  "near-10": { prompt: "When practice feels peaceful, how do you relate to that peace?", answers: ["I want the same peace every time", "I see peace as one changing experience", "I think no peace means wrong practice", "I try to recreate the same setting"] },
  "near-11": { prompt: "If others do not understand your intention, what do you do?", answers: ["I explain a lot and end up defending myself", "I notice the wish to be understood and speak only what is needed", "I stay quiet and keep the hurt inside", "I cut it off by saying it is fine, but it remains unresolved"] },
  "near-12": { prompt: "When you make a mistake, what becomes clearest?", answers: ["The lesson and the feelings that arise", "How others might see me", "Excuses that protect my image", "I know I made a mistake but struggle to forgive myself"] },
  "near-13": { prompt: "When your body is tired, how do you respond?", answers: ["I push through until drained", "I know I am tired and adjust my pace", "I use stimulation to keep going", "I complain inwardly but still do not rest"] },
  "near-14": { prompt: "How do you usually feel when you are alone?", answers: ["I can be alone and observe what arises", "I need something playing or something to do", "Some days peaceful, some days lonely and confused", "I do not really want to be with myself"] },
  "near-15": { prompt: "When irritation arises, how quickly do you notice it?", answers: ["After I have already said or done something", "When tension starts in the body, and I can pause sometimes", "Not until the issue grows", "I feel I should not be angry, so I hide it"] },
  "near-16": { prompt: "When you help others too much, what do you see?", answers: ["I want to be good but do not know how to set boundaries", "I do not think much; if I can help, I help", "I notice tiredness and set boundaries kindly", "I store resentment and explode later"] },
  "near-17": { prompt: "When fear arises, what do you do with it?", answers: ["I immediately think of solutions without feeling body and mind", "I know fear is present and separate what is known from what is imagined", "I act strong and do not admit fear", "I let fear lead my decisions"] },
  "near-18": { prompt: "After a difficult conversation, how do you review yourself?", answers: ["I reflect on both my words and my feelings", "I replay what I should have said", "I try to forget it completely", "I mostly blame the other person"] },
  "near-19": { prompt: "When you hear a good teaching or advice, how do you use it?", answers: ["I test it in real life and observe the result", "I remember the idea but rarely practice it", "I compare which teaching is more correct", "I feel good while listening but return to old patterns"] },
  "near-20": { prompt: "If you choose what to practice next, what feels most true?", answers: ["Staying with emotion without being carried away", "Returning to body and mind more often in daily life", "Being honest with my real feelings", "Practicing all three gradually"] }
};

export const awakeQuizUi = {
  title: { th: "คุณตื่นรู้จริงไหม?", en: "Are you truly aware?" },
  description: {
    th: "10 สถานการณ์จริง เพื่อแยกว่าอะไรคือสภาวะธรรม และอะไรคือความคิด / ความเชื่อ ไม่มีคำตอบถูกผิดแบบท่องจำ มีแค่รู้จากประสบการณ์ตรงกับคิดว่ารู้",
    en: "10 real situations to reflect on direct experience versus thought or belief. This is not a memorized right/wrong test; it looks at knowing directly versus thinking you know."
  },
  incomplete: { th: "กรุณาตอบให้ครบทุกข้อก่อนดูผลลัพธ์ หรือข้ามแบบทดสอบนี้ได้", en: "Please answer every question before viewing the result, or skip this quiz." },
  submit: { th: "ดูผลการสะท้อน", en: "Show reflection result" },
  score: { th: "Reflection score", en: "Reflection score" },
  strengths: { th: "สิ่งที่คุณเข้าใจได้ดีแล้ว", en: "What you understand well" },
  stuck: { th: "จุดที่ควรระวัง", en: "Points to watch" },
  session: { th: "Session ที่เหมาะกับคุณตอนนี้", en: "Suitable session right now" }
};

export const awakeQuizEn: Record<string, { prompt: string; answers: string[] }> = {
  "awake-1": { prompt: "During meditation, strong calm arises. How do you relate to it?", answers: ["I notice calm is arising and see that it can change", "I think this is the goal I must keep", "I feel excited and want to tell everyone", "I try not to feel anything because I fear attachment"] },
  "awake-2": { prompt: "When thoughts about the past arise during practice, how do you understand them?", answers: ["I know thinking is happening and return to body and mind", "I think I must solve the cause before practicing", "I interpret it as a spiritual test", "I quickly push it away"] },
  "awake-3": { prompt: "If you feel very spacious or light after practice, how do you relate to it?", answers: ["I see it as one experience and do not rush to define it", "I conclude it must be a Dharma level", "I want to make it happen again every time", "I analyze it with teachings I have read"] },
  "awake-4": { prompt: "When anger arises in real life, which response is closest to you?", answers: ["I know anger is present, feel it in the body, and respond more slowly", "I think a practitioner should not be angry", "I tell myself the other person is wrong", "I cut off the feeling and act as if nothing happened"] },
  "awake-5": { prompt: "When you hear 'be in the present moment,' what feels closest?", answers: ["Knowing what is actually happening in body, mind, and the situation", "Not thinking about past or future at all", "Staying peaceful all the time", "Ignoring problems so the mind feels comfortable"] },
  "awake-6": { prompt: "If tears arise during practice, how do you understand it?", answers: ["I recognize emotion and bodily response are arising", "I immediately think I am releasing old karma", "I worry something is wrong with me", "I stop practicing and avoid touching it again"] },
  "awake-7": { prompt: "You understand teachings well, but real life still repeats old patterns. How do you see this?", answers: ["I see the gap between conceptual understanding and actual practice", "I think I need to read more first", "I feel I may not have enough merit", "I avoid looking at the old pattern"] },
  "awake-8": { prompt: "When unusual experiences arise, such as joy, light, or deep stillness, what do you do?", answers: ["I notice them as they are and want to review with a teacher without rushing to conclude", "I am sure this means definite progress", "I try to recreate them", "I avoid speaking about them because I fear judgment"] },
  "awake-9": { prompt: "When you say 'I know my thoughts,' what actually happens most often?", answers: ["I see thoughts arise without believing all of them", "Another thought explains the previous thought", "I feel I am above thought now", "I try to stop thinking quickly"] },
  "awake-10": { prompt: "If someone asks where your practice is stuck right now, what is closest?", answers: ["I can describe from direct experience, including what is clear and unclear", "I answer with Dharma terms I remember", "I say nothing is stuck anymore", "I do not want to look because it may affect my self-image"] }
};

export function translateNearResultItems(result: { dimensions: Record<NearSufferingDimension, number> }, locale: Locale) {
  if (locale === "th") return null;
  const labels = nearDimensionLabels.en;
  const entries = Object.entries(result.dimensions) as Array<[NearSufferingDimension, number]>;
  const strengths = entries.filter(([, score]) => score >= 70).map(([key]) => `You already have a clear base in ${labels[key].toLowerCase()}.`);
  const obstacles = entries.filter(([, score]) => score < 55).map(([key]) => `${labels[key]} is still a helpful area to practice gradually.`);
  const focus = entries.sort((a, b) => a[1] - b[1]).slice(0, 2).map(([key]) => labels[key]);
  return {
    strengths: strengths.length ? strengths : ["You are beginning to see your inner patterns more clearly."],
    obstacles: obstacles.length ? obstacles : ["The main area is maintaining continuity in daily life."],
    focus
  };
}

export function translateAwakeResult(result: { score: number; recommendedSession: string }, locale: Locale) {
  if (locale === "th") return null;
  const label = result.score >= 8
    ? "A teacher review may be suitable"
    : result.score >= 6
      ? "A good base of awareness"
      : result.score >= 4
        ? "Seeing thoughts, with some interpretation still present"
        : "Beginning to see yourself";
  return {
    label,
    strengths: result.score >= 6
      ? ["You tend to separate direct experience from thought in several situations."]
      : ["You are beginning to notice the difference between direct knowing and thinking you know."],
    stuckPoints: ["Watch for interpretation, spiritual ideas, emotional reactions, or avoidance when they appear."]
  };
}

export function recommendationMessage(recommendation: RecommendationResult, locale: Locale) {
  if (locale === "th") {
    return {
      message: recommendation.customerFriendlyMessageThai,
      next: recommendation.suggestedNextStep
    };
  }
  return {
    message: `Based on your answers, we recommend starting with ${recommendation.recommendedCourse}. This appears to fit your current needs and gives the HUTO team a grounded starting point for guidance.${recommendation.secondaryCourse ? ` If you want continuity, ${recommendation.secondaryCourse} may also be relevant.` : ""} Please contact the team on LINE or submit the application so they can review details before confirming the schedule.`,
    next: "Contact LINE @huto.bhavana or submit the application with your transfer slip. The team will review the details and contact you back."
  };
}

export function validationText(message: string | undefined, locale: Locale) {
  if (!message || locale === "th") return message;
  const map: Record<string, string> = {
    "กรุณากรอกชื่อ": "Please enter your name.",
    "กรุณากรอกเบอร์โทรหรือ LINE ID อย่างน้อยหนึ่งอย่าง": "Please provide at least a phone number or LINE ID.",
    "รูปแบบอีเมลไม่ถูกต้อง": "Please enter a valid email address.",
    "กรุณาเลือกคอร์ส": "Please choose a course.",
    "กรุณาเลือกแพ็กเกจ": "Please choose a package.",
    "กรุณาตรวจสอบราคา": "Please check the course price.",
    "กรุณายินยอมให้ทีมงานติดต่อกลับ": "Please consent to allow the team to contact you.",
    "กรุณาอัปโหลดสลิปการโอนเงินเพื่อยืนยันการจอง": "Please upload your transfer slip for booking review.",
    "ไฟล์สลิปต้องมีขนาดไม่เกิน 5MB": "The slip file must be no larger than 5MB.",
    "รองรับเฉพาะไฟล์ JPG, JPEG, PNG หรือ PDF เท่านั้น": "Only JPG, JPEG, PNG, or PDF files are supported."
  };
  return map[message] ?? message;
}
