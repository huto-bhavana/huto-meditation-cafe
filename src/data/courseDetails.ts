import type { CourseId, Locale } from "@/types";

type LocalizedList = Record<Locale, string[]>;
type LocalizedText = Record<Locale, string>;

export type CourseDetail = {
  imageHint: LocalizedText;
  intro: LocalizedText;
  experience: LocalizedList;
  learn: LocalizedList;
  atmosphere: LocalizedText;
};

export const courseDetails: Record<CourseId, CourseDetail> = {
  "private-meditation": {
    imageHint: {
      th: "พื้นที่ตัวต่อตัวที่เริ่มจากการฟังสภาวะจริงของคุณ แล้วค่อย ๆ วางแนวทางปฏิบัติที่ใช้ได้ในชีวิตประจำวัน",
      en: "A one-on-one space that begins by listening to your real condition, then gently shaping a practice direction you can use in daily life."
    },
    intro: {
      th: "Private Meditation Session ไม่ได้เริ่มจากการบอกให้คุณนั่งนิ่งทันที แต่เริ่มจากการทำความเข้าใจว่าตอนนี้ใจของคุณทำงานอย่างไร คุณติดอยู่กับความคิดแบบไหน ร่างกายตอบสนองอย่างไร และการฝึกแบบไหนที่เหมาะกับจังหวะชีวิตจริงของคุณ",
      en: "Private Meditation Session does not begin by forcing stillness. It begins by understanding how your mind is working right now, where thought patterns repeat, how the body responds, and what kind of practice fits your actual life."
    },
    experience: {
      th: ["สำรวจจุดเริ่มต้นของการฝึกอย่างไม่เร่ง", "ฝึกรู้กาย ลมหายใจ หรือสภาวะใจในระดับที่เหมาะกับคุณ", "ถาม-ตอบประเด็นที่ติดค้างจากการฝึก", "วางแนวทางกลับไปฝึกต่อที่บ้านแบบเป็นรูปธรรม"],
      en: ["Explore your starting point without rushing", "Practice body, breath, or mind awareness at a suitable level", "Ask questions about what feels stuck in practice", "Leave with a practical direction for home practice"]
    },
    learn: {
      th: ["สมาธิไม่ใช่การบังคับให้หยุดคิด", "วิธีกลับมาอยู่กับตัวเองเมื่อใจฟุ้ง", "วิธีแยกการรู้ตัวออกจากการคิดตาม", "การฝึกสั้น ๆ ที่ต่อเนื่องได้จริง"],
      en: ["Meditation is not forcing thought to stop", "How to return to yourself when the mind is scattered", "How to distinguish awareness from following thought", "Short practices that can actually continue"]
    },
    atmosphere: {
      th: "สงบ เป็นส่วนตัว และตรงกับสภาวะของผู้เรียนในวันนั้น มีโครงสร้างแต่ไม่แข็ง เหมาะกับคนที่อยากเริ่มอย่างถูกทางหรืออยากมีคนช่วยดูทิศทางให้ชัดขึ้น",
      en: "Calm, private, and responsive to the student's condition that day. Structured but not rigid, suitable for people who want a grounded start or clearer direction."
    }
  },
  "gyokuro-tea": {
    imageHint: {
      th: "ภาวนาผ่านชา Gyokuro โดยใช้กลิ่น รส อุณหภูมิ และความละเอียดของประสาทสัมผัสเป็นประตูสู่การรู้ตัว",
      en: "Meditation through Gyokuro tea, using aroma, taste, temperature, and sensory subtlety as a doorway into awareness."
    },
    intro: {
      th: "Gyokuro Tea Meditation คือการพาใจกลับมาช้าลงผ่านชาหนึ่งถ้วย ไม่ใช่แค่การชิมชา แต่เป็นการฝึกเห็นความละเอียดของประสบการณ์ตรง ตั้งแต่การรับรู้กลิ่น การรอ อุณหภูมิในมือ ไปจนถึงความเปลี่ยนแปลงเล็ก ๆ ในใจ",
      en: "Gyokuro Tea Meditation slows the mind through one cup of tea. It is not only tasting tea; it is training attention to notice direct experience, from aroma and waiting, to warmth in the hands, to small changes in the mind."
    },
    experience: {
      th: ["เตรียมใจและร่างกายก่อนเริ่มดื่มชา", "สังเกตกลิ่น รส และอุณหภูมิแบบไม่รีบแปลความ", "ฝึก mindful drinking เป็นจังหวะ", "ทบทวนสิ่งที่เกิดขึ้นในใจหลังจบประสบการณ์"],
      en: ["Prepare body and mind before drinking", "Notice aroma, taste, and temperature without rushing to interpret", "Practice mindful drinking in a guided rhythm", "Reflect on what appeared inwardly after the experience"]
    },
    learn: {
      th: ["ประสาทสัมผัสช่วยให้กลับมาปัจจุบันได้อย่างไร", "ความต่างระหว่างชิมเพื่อวิเคราะห์กับรับรู้เพื่อรู้ตัว", "วิธีใช้กิจกรรมธรรมดาเป็นการภาวนา", "การผ่อนคลายที่ไม่หลุดจากความรู้สึกตัว"],
      en: ["How sensory awareness returns us to the present", "The difference between analyzing taste and being aware", "How ordinary activity can become practice", "Relaxation without losing awareness"]
    },
    atmosphere: {
      th: "ละเมียด เงียบ และเหมาะกับคนที่อยากฝึกผ่านประสบการณ์ที่จับต้องได้ โดยเฉพาะคนที่นั่งหลับตานาน ๆ แล้วยังไม่ค่อยเข้าถึงการรู้ตัว",
      en: "Subtle, quiet, and tangible. Especially helpful for people who do not easily access awareness through long eyes-closed sitting."
    }
  },
  "mindful-counseling": {
    imageHint: {
      th: "พื้นที่ฟังอย่างลึกเพื่อช่วยให้เห็นอารมณ์ ความสัมพันธ์ และรูปแบบความคิดที่วนซ้ำ โดยไม่ตัดสินและไม่รีบให้คำตอบสำเร็จรูป",
      en: "A deep listening space to see emotions, relationships, and repeating thought patterns without judgment or ready-made answers."
    },
    intro: {
      th: "Mindful Counseling เป็นพื้นที่ที่ช่วยให้คุณค่อย ๆ วางสิ่งที่แบกไว้ลงบนโต๊ะของสติ เราจะไม่รีบสรุปว่าคุณควรทำอะไร แต่จะช่วยมองให้เห็นว่าความทุกข์กำลังเกิดจากอะไร คุณกำลังหลบอะไร ยึดอะไร หรือยังฟังตัวเองไม่ชัดตรงไหน",
      en: "Mindful Counseling helps you place what you carry into the light of awareness. It does not rush to tell you what to do; it helps you see where suffering forms, what you avoid, what you hold, and where you may not yet hear yourself clearly."
    },
    experience: {
      th: ["เล่าเรื่องที่ติดค้างในพื้นที่ปลอดภัย", "แยกเหตุการณ์ ความคิด อารมณ์ และความต้องการออกจากกัน", "ฟังร่างกายและความรู้สึกโดยไม่ตัดสิน", "หา next step ที่ไม่กดดันแต่ชัดขึ้น"],
      en: ["Share what feels unresolved in a safe space", "Separate event, thought, emotion, and need", "Listen to body and feeling without judgment", "Find a clearer next step without pressure"]
    },
    learn: {
      th: ["อารมณ์ไม่ใช่ศัตรูของการภาวนา", "ความสัมพันธ์สะท้อนรูปแบบภายในอย่างไร", "วิธีอยู่กับความสับสนโดยไม่ถูกกลืน", "การตัดสินใจจากความชัด ไม่ใช่จากความกลัว"],
      en: ["Emotion is not the enemy of practice", "How relationships reflect inner patterns", "How to stay with confusion without being swallowed", "Decision-making from clarity rather than fear"]
    },
    atmosphere: {
      th: "นุ่ม ลึก และเป็นส่วนตัว เหมาะกับคนที่ไม่ได้ต้องการคำปลอบใจสั้น ๆ แต่ต้องการเข้าใจตัวเองอย่างจริงจังและมีทิศทางมากขึ้น",
      en: "Soft, deep, and private. Suitable for people who want more than quick comfort and are ready to understand themselves with more honesty and direction."
    }
  },
  "deep-dharma-review": {
    imageHint: {
      th: "สำหรับผู้ปฏิบัติที่มีสภาวะภายในเกิดขึ้นแล้วอยากทบทวนกับผู้สอน โดยไม่รีบสรุประดับธรรมะหรือยืนยันผลแบบเด็ดขาด",
      en: "For practitioners who have inner experiences and want to review them with a teacher, without rushing to label or confirm spiritual attainment."
    },
    intro: {
      th: "Deep Course / Dharma State Review ไม่ใช่การประกาศว่าคุณอยู่ระดับไหน แต่เป็นการช่วยแยกประสบการณ์ตรงออกจากการตีความ ความคาดหวัง และความเข้าใจที่อาจปนกันอยู่ เหมาะกับผู้ที่ฝึกมาแล้วและอยากเดินต่ออย่างระวังและชัดขึ้น",
      en: "Deep Course / Dharma State Review does not declare your level. It helps separate direct experience from interpretation, expectation, and mixed understanding. It suits practitioners who want to continue carefully and clearly."
    },
    experience: {
      th: ["เล่าสภาวะที่เกิดขึ้นโดยไม่ต้องแต่งให้ดูดี", "แยกสิ่งที่รู้ตรง สิ่งที่คิดต่อ และสิ่งที่ยังไม่ชัด", "ทบทวนจุดติด เช่น ปีติ ความว่าง ความนิ่ง หรือความพิเศษ", "วางแนวทางปฏิบัติต่ออย่างไม่ประมาท"],
      en: ["Describe what arose without needing to make it sound special", "Separate direct knowing, later thought, and unclear areas", "Review possible attachments to joy, emptiness, stillness, or unusual states", "Set a careful direction for continued practice"]
    },
    learn: {
      th: ["สภาวะพิเศษไม่จำเป็นต้องแปลว่าถึงจุดหมาย", "การรู้ตรงต่างจากการตีความอย่างไร", "ทำไมความสงบจึงอาจกลายเป็นที่ยึดได้", "วิธีเดินต่อโดยไม่รีบสรุปตัวเอง"],
      en: ["Unusual states do not necessarily mean arrival", "How direct knowing differs from interpretation", "Why calm can become something to cling to", "How to continue without rushing to define yourself"]
    },
    atmosphere: {
      th: "ตรง ละเอียด และระมัดระวัง เหมาะกับผู้ที่ฝึกจริงและต้องการผู้ช่วยทบทวนอย่างมีหลัก ไม่ใช่เพื่อรับคำยืนยันแบบ absolute",
      en: "Direct, precise, and careful. Suitable for sincere practitioners who want grounded review, not absolute confirmation."
    }
  },
  "group-experiences": {
    imageHint: {
      th: "กิจกรรมภาวนาในบรรยากาศร่วมกัน ออกแบบให้เหมาะกับเพื่อน ครอบครัว ทีมงาน องค์กร หรือวงสนทนาขนาดเล็ก",
      en: "Shared meditation experiences designed for friends, families, teams, organizations, or small circles."
    },
    intro: {
      th: "Group Experiences คือการสร้างพื้นที่ที่คนหลายคนได้กลับมาอยู่กับตัวเองพร้อมกัน บางกลุ่มต้องการความสงบ บางกลุ่มต้องการเชื่อมความสัมพันธ์ บางองค์กรต้องการให้ทีมมีภาษาร่วมเรื่องสติและการฟัง คอร์สจึงปรับตามบริบทของแต่ละกลุ่ม",
      en: "Group Experiences create a shared space where people return to themselves together. Some groups need calm, some need connection, and some teams need a shared language for mindfulness and listening. The format adapts to the group context."
    },
    experience: {
      th: ["เปิดวงด้วยการเช็กอินอย่างปลอดภัย", "ฝึกสมาธิหรือ mindful activity ที่เหมาะกับจำนวนคน", "มีช่วงสะท้อนประสบการณ์แบบไม่บังคับ", "ปรับกิจกรรมตามครอบครัว เพื่อน หรือองค์กร"],
      en: ["Open with a safe check-in", "Practice meditation or mindful activity suitable for the group size", "Include optional reflection", "Adapt for families, friends, or organizations"]
    },
    learn: {
      th: ["การฟังอย่างมีสติในกลุ่ม", "การอยู่ร่วมกันโดยไม่ต้องรีบตอบสนอง", "การสร้างพื้นที่ปลอดภัยสำหรับทีม", "วิธีนำ mindfulness ไปใช้กับงานหรือความสัมพันธ์"],
      en: ["Mindful listening in a group", "Being together without rushing to react", "Creating safe team space", "Applying mindfulness to work or relationships"]
    },
    atmosphere: {
      th: "อบอุ่น เป็นกันเอง และออกแบบได้ เหมาะกับคนที่อยากให้การภาวนาเป็นประสบการณ์ร่วม ไม่ใช่แค่กิจกรรมเดี่ยว",
      en: "Warm, accessible, and customizable. Suitable for people who want meditation as a shared experience, not only a solo activity."
    }
  },
  "herbal-tea-blending": {
    imageHint: {
      th: "เวิร์กช็อปที่ใช้กลิ่น รส และสมุนไพรเป็นเครื่องมือฝึกการสังเกต พร้อมออกแบบสูตรชาของตัวเองอย่างมีสติ",
      en: "A workshop using aroma, taste, and herbs as tools for observation while designing your own mindful tea blend."
    },
    intro: {
      th: "Herbal Tea Blending Workshop ไม่ใช่แค่การผสมชาตามสูตร แต่เป็นการเรียนรู้ว่ากลิ่น รส และความรู้สึกในร่างกายบอกอะไรเราได้บ้าง คุณจะได้ลองสังเกตวัตถุดิบหลายชนิด แล้วค่อย ๆ ออกแบบ blend ที่สะท้อนจังหวะของตัวเอง",
      en: "Herbal Tea Blending Workshop is not only mixing a recipe. It explores what aroma, taste, and bodily feeling can tell us. You observe different ingredients and gradually design a blend that reflects your own rhythm."
    },
    experience: {
      th: ["ทำความรู้จักสมุนไพรและคุณลักษณะเบื้องต้น", "ชิมและดมอย่างมีสติ ไม่รีบตัดสินว่าชอบหรือไม่ชอบ", "เรียนหลักการออกแบบ balance ของสูตรชา", "สร้าง blend ของตัวเองและเชื่อมกลับสู่ Tea Meditation"],
      en: ["Meet herbs and their basic qualities", "Smell and taste mindfully without rushing to judge", "Learn balance principles for tea blending", "Create your own blend and connect it back to tea meditation"]
    },
    learn: {
      th: ["กลิ่นและรสสัมพันธ์กับสภาวะใจอย่างไร", "การเลือกวัตถุดิบจากการรับรู้ ไม่ใช่แค่ความคิด", "หลักเบื้องต้นของสูตรชา", "การนำ tea ritual กลับไปใช้ที่บ้าน"],
      en: ["How aroma and taste relate to the mind", "Choosing ingredients through awareness, not only ideas", "Basic tea formula principles", "Bringing tea ritual home"]
    },
    atmosphere: {
      th: "สร้างสรรค์ ละเมียด และจับต้องได้ เหมาะกับคนที่อยากเรียนรู้ผ่านมือ จมูก ลิ้น และความรู้สึกตัว",
      en: "Creative, subtle, and hands-on. Suitable for people who learn through hands, nose, tongue, and awareness."
    }
  },
  "kids-meditation": {
    imageHint: {
      th: "คอร์สสำหรับเด็ก 5-7 ปี ที่ใช้กิจกรรมเหมาะกับวัยเพื่อฝึกการฟัง รอคอย รับรู้อารมณ์ และอยู่กับร่างกายโดยไม่กดดัน",
      en: "A course for children aged 5-7 using age-appropriate activities to practice listening, waiting, emotional awareness, and body awareness without pressure."
    },
    intro: {
      th: "Kids Meditation Course ไม่ใช่การบังคับให้เด็กนั่งนิ่งนาน ๆ แต่เป็นการออกแบบกิจกรรมให้เด็กได้รู้จักร่างกาย อารมณ์ และจังหวะของตัวเองผ่านการเล่น การฟัง การเคลื่อนไหว และความเงียบสั้น ๆ ที่เหมาะกับวัย",
      en: "Kids Meditation Course does not force children to sit still for a long time. It uses play, listening, movement, and short moments of quiet to help children know their body, emotions, and inner rhythm in an age-appropriate way."
    },
    experience: {
      th: ["เริ่มจากกิจกรรมเบา ๆ ให้เด็กรู้สึกปลอดภัย", "ฝึกฟังร่างกายผ่านเกมหรือการเคลื่อนไหว", "เรียนรู้การรอ การหยุด และการบอกความรู้สึก", "มีช่วงพักและปรับตามพลังงานของเด็ก"],
      en: ["Begin with gentle activities so the child feels safe", "Practice body listening through games or movement", "Learn waiting, pausing, and naming feelings", "Include breaks and adapt to the child's energy"]
    },
    learn: {
      th: ["สมาธิสำหรับเด็กเริ่มจากความปลอดภัย", "เด็กเรียนรู้สติผ่านการเล่นได้", "การรับรู้อารมณ์ควรมาก่อนการควบคุมอารมณ์", "ผู้ปกครองควรสื่อสารข้อมูลพื้นฐานทาง LINE"],
      en: ["Children's meditation begins with safety", "Children can learn mindfulness through play", "Emotional awareness comes before emotional control", "Parents should share basic information before applying"]
    },
    atmosphere: {
      th: "อ่อนโยน เป็นกิจกรรม และไม่กดดัน เหมาะกับเด็กวัย 5-7 ปีที่ต้องการพื้นที่เรียนรู้สมาธิและอารมณ์อย่างเหมาะกับวัย",
      en: "Gentle, active, and non-pressuring. Suitable for children aged 5-7 who need age-appropriate space to learn attention and emotion."
    }
  }
};
