export type AwakeAwareChoiceKind =
  | "direct"
  | "thought"
  | "spiritual"
  | "emotional"
  | "avoidance";

export type AwakeAwareAnswer = {
  label: string;
  kind: AwakeAwareChoiceKind;
  score: number;
};

export type AwakeAwareQuestion = {
  id: string;
  prompt: string;
  answers: AwakeAwareAnswer[];
};

export const awakeAwareQuestions: AwakeAwareQuestion[] = [
  {
    id: "awake-1",
    prompt: "ขณะนั่งภาวนาแล้วเกิดความสงบมาก คุณมองสิ่งนั้นอย่างไร?",
    answers: [
      { label: "รับรู้ว่าสงบกำลังเกิด และเห็นว่ามันเปลี่ยนได้", kind: "direct", score: 1 },
      { label: "คิดว่านี่คือเป้าหมายที่ต้องรักษาไว้", kind: "spiritual", score: 0.25 },
      { label: "ดีใจมากจนอยากเล่าให้ทุกคนฟัง", kind: "emotional", score: 0.25 },
      { label: "พยายามไม่รู้สึกอะไร เพราะกลัวหลง", kind: "avoidance", score: 0.4 }
    ]
  },
  {
    id: "awake-2",
    prompt: "เมื่อความคิดเรื่องอดีตเกิดขึ้นระหว่างฝึก คุณมักเข้าใจอย่างไร?",
    answers: [
      { label: "รู้ว่าความคิดกำลังเกิด แล้วกลับมารู้กายใจ", kind: "direct", score: 1 },
      { label: "คิดว่าต้องหาสาเหตุให้จบก่อนจึงจะภาวนาได้", kind: "thought", score: 0.35 },
      { label: "ตีความว่าเป็นบททดสอบทางธรรม", kind: "spiritual", score: 0.2 },
      { label: "รีบผลักออกเพราะไม่อยากเจอ", kind: "avoidance", score: 0.2 }
    ]
  },
  {
    id: "awake-3",
    prompt: "ถ้าคุณรู้สึกว่างหรือเบามากหลังฝึก คุณจะสัมพันธ์กับสภาวะนั้นแบบไหน?",
    answers: [
      { label: "เห็นว่าเป็นประสบการณ์หนึ่ง ไม่รีบสรุปว่าเป็นอะไร", kind: "direct", score: 1 },
      { label: "สรุปว่าน่าจะเป็นระดับธรรมะบางอย่าง", kind: "spiritual", score: 0.1 },
      { label: "อยากทำให้เกิดซ้ำทุกครั้ง", kind: "emotional", score: 0.3 },
      { label: "พยายามวิเคราะห์ด้วยคำสอนที่เคยอ่าน", kind: "thought", score: 0.4 }
    ]
  },
  {
    id: "awake-4",
    prompt: "เวลามีความโกรธเกิดขึ้นในชีวิตจริง คำตอบไหนใกล้คุณที่สุด?",
    answers: [
      { label: "รู้ว่ามีโกรธ เห็นผลในกาย แล้วเลือกตอบสนองช้าลง", kind: "direct", score: 1 },
      { label: "คิดว่าผู้ปฏิบัติไม่ควรโกรธ", kind: "spiritual", score: 0.2 },
      { label: "บอกตัวเองว่าอีกฝ่ายผิด", kind: "emotional", score: 0.15 },
      { label: "ตัดความรู้สึกทิ้งแล้วทำเหมือนไม่มีอะไร", kind: "avoidance", score: 0.25 }
    ]
  },
  {
    id: "awake-5",
    prompt: "เมื่อได้ยินคำว่า 'อยู่กับปัจจุบัน' คุณเข้าใจใกล้กับข้อไหน?",
    answers: [
      { label: "รู้สิ่งที่กำลังเกิดจริงในกาย ใจ และสถานการณ์ตรงหน้า", kind: "direct", score: 1 },
      { label: "ไม่คิดถึงอดีตหรืออนาคตเลย", kind: "thought", score: 0.35 },
      { label: "อยู่ในอารมณ์สงบตลอดเวลา", kind: "spiritual", score: 0.2 },
      { label: "ไม่สนใจปัญหาเพื่อให้ใจสบาย", kind: "avoidance", score: 0.1 }
    ]
  },
  {
    id: "awake-6",
    prompt: "ถ้าฝึกแล้วเกิดน้ำตา คุณจะเข้าใจอย่างไร?",
    answers: [
      { label: "รับรู้ว่ามีอารมณ์และปฏิกิริยาของร่างกายเกิดขึ้น", kind: "direct", score: 1 },
      { label: "คิดทันทีว่ากำลังปลดล็อกกรรมเก่า", kind: "spiritual", score: 0.2 },
      { label: "กลัวว่าตัวเองผิดปกติ", kind: "emotional", score: 0.25 },
      { label: "หยุดฝึกและพยายามไม่แตะเรื่องนี้อีก", kind: "avoidance", score: 0.15 }
    ]
  },
  {
    id: "awake-7",
    prompt: "คุณอ่านหรือฟังธรรมะแล้วรู้สึกเข้าใจมาก แต่ชีวิตจริงยังติดรูปแบบเดิม คุณมองอย่างไร?",
    answers: [
      { label: "เห็นช่องว่างระหว่างความเข้าใจทางความคิดกับการฝึกจริง", kind: "direct", score: 1 },
      { label: "คิดว่าต้องอ่านให้มากกว่านี้ก่อน", kind: "thought", score: 0.35 },
      { label: "รู้สึกว่าตัวเองคงยังไม่มีบุญพอ", kind: "spiritual", score: 0.1 },
      { label: "เลี่ยงการดูรูปแบบเดิมเพราะรู้สึกไม่ดี", kind: "avoidance", score: 0.2 }
    ]
  },
  {
    id: "awake-8",
    prompt: "เมื่อมีสภาวะพิเศษ เช่น ปีติ แสง หรือความนิ่งลึก คุณจะทำอย่างไร?",
    answers: [
      { label: "รับรู้ตามจริง และอยากตรวจสอบกับผู้สอนโดยไม่ด่วนสรุป", kind: "direct", score: 1 },
      { label: "มั่นใจว่าตัวเองก้าวหน้าแน่นอน", kind: "spiritual", score: 0.1 },
      { label: "พยายามทำให้กลับมาอีก", kind: "emotional", score: 0.25 },
      { label: "ไม่พูดถึงเลยเพราะกลัวถูกตัดสิน", kind: "avoidance", score: 0.3 }
    ]
  },
  {
    id: "awake-9",
    prompt: "เวลาคุณบอกว่า 'รู้ทันความคิด' สิ่งที่เกิดขึ้นจริงคืออะไรบ่อยที่สุด?",
    answers: [
      { label: "เห็นความคิดเกิดขึ้นโดยไม่ต้องเชื่อทั้งหมด", kind: "direct", score: 1 },
      { label: "มีความคิดอีกชุดหนึ่งกำลังอธิบายความคิดเดิม", kind: "thought", score: 0.45 },
      { label: "รู้สึกว่าตัวเองเหนือความคิดแล้ว", kind: "spiritual", score: 0.15 },
      { label: "พยายามหยุดคิดให้เร็วที่สุด", kind: "avoidance", score: 0.25 }
    ]
  },
  {
    id: "awake-10",
    prompt: "ถ้ามีคนถามว่าการฝึกของคุณตอนนี้ติดตรงไหน คุณตอบใกล้กับข้อไหน?",
    answers: [
      { label: "พอบอกได้จากประสบการณ์จริง ทั้งจุดที่ชัดและจุดที่ยังสับสน", kind: "direct", score: 1 },
      { label: "ตอบด้วยคำศัพท์ธรรมะที่จำมาได้", kind: "thought", score: 0.35 },
      { label: "บอกว่าไม่มีอะไรติดแล้ว", kind: "spiritual", score: 0.1 },
      { label: "ไม่อยากดู เพราะกลัวเสียภาพของตัวเอง", kind: "avoidance", score: 0.15 }
    ]
  }
];
