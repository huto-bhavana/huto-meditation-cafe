import type { NearSufferingDimension } from "@/types";

export type NearSufferingAnswer = {
  label: string;
  scores: Record<NearSufferingDimension, number>;
};

export type NearSufferingQuestion = {
  id: string;
  prompt: string;
  answers: NearSufferingAnswer[];
};

export const nearSufferingQuestions: NearSufferingQuestion[] = [
  {
    id: "near-1",
    prompt: "เวลาคนใกล้ตัวพูดบางอย่างที่กระทบใจคุณ คุณมักตอบสนองอย่างไร?",
    answers: [
      { label: "เงียบไว้ก่อน แต่ข้างในยังวนคิดซ้ำ", scores: { emotion: 2, present: 2, honesty: 3 } },
      { label: "รีบตอบกลับทันทีเพราะรู้สึกไม่ยุติธรรม", scores: { emotion: 1, present: 1, honesty: 2 } },
      { label: "รู้ทันว่าถูกกระทบ แล้วขอเวลาทำความเข้าใจก่อนคุย", scores: { emotion: 5, present: 5, honesty: 5 } },
      { label: "บอกตัวเองว่าไม่เป็นไร ทั้งที่ยังเจ็บอยู่", scores: { emotion: 2, present: 3, honesty: 1 } }
    ]
  },
  {
    id: "near-2",
    prompt: "เมื่อมีงานหรือเรื่องชีวิตหลายอย่างเข้ามาพร้อมกัน คุณมักทำอย่างไร?",
    answers: [
      { label: "พยายามจัดลำดับทีละเรื่อง แม้ใจยังตึงอยู่", scores: { emotion: 4, present: 4, honesty: 4 } },
      { label: "คิดทุกเรื่องพร้อมกันจนเริ่มล้า", scores: { emotion: 1, present: 1, honesty: 3 } },
      { label: "หนีไปทำอย่างอื่นก่อน แล้วค่อยกลับมาดู", scores: { emotion: 2, present: 2, honesty: 2 } },
      { label: "ยอมรับว่าตอนนี้หนัก แล้วขอความช่วยเหลือที่เหมาะสม", scores: { emotion: 5, present: 4, honesty: 5 } }
    ]
  },
  {
    id: "near-3",
    prompt: "ถ้าคุณนั่งเงียบ ๆ แล้วความคิดไม่หยุด คุณมักมองสิ่งนั้นอย่างไร?",
    answers: [
      { label: "รู้สึกว่าตัวเองฝึกไม่ได้", scores: { emotion: 1, present: 2, honesty: 2 } },
      { label: "สังเกตว่าความคิดกำลังเกิดขึ้น แล้วกลับมารู้กายเป็นช่วง ๆ", scores: { emotion: 4, present: 5, honesty: 4 } },
      { label: "พยายามกดความคิดให้หายไป", scores: { emotion: 2, present: 1, honesty: 2 } },
      { label: "ปล่อยให้คิดไป แล้วไม่ค่อยรู้ว่ากำลังคิดอะไร", scores: { emotion: 2, present: 1, honesty: 3 } }
    ]
  },
  {
    id: "near-4",
    prompt: "เมื่อรู้สึกผิดหวังกับตัวเอง คุณมักพูดกับตัวเองแบบไหน?",
    answers: [
      { label: "เห็นว่าผิดหวัง แต่ยังให้โอกาสตัวเองเริ่มใหม่", scores: { emotion: 5, present: 4, honesty: 5 } },
      { label: "ตำหนิตัวเองแรง ๆ เพื่อให้จำ", scores: { emotion: 1, present: 2, honesty: 2 } },
      { label: "บอกว่าไม่แคร์ ทั้งที่จริง ๆ แคร์มาก", scores: { emotion: 2, present: 2, honesty: 1 } },
      { label: "พยายามหาเหตุผลว่าทำไมเรื่องนี้ถึงเกิดขึ้น", scores: { emotion: 3, present: 3, honesty: 4 } }
    ]
  },
  {
    id: "near-5",
    prompt: "เวลามีคนชม คุณมักรับรู้สิ่งนั้นอย่างไร?",
    answers: [
      { label: "รับไว้ได้พอดี ไม่ต้องรีบผลักหรือยึด", scores: { emotion: 5, present: 5, honesty: 5 } },
      { label: "รู้สึกดีมาก แล้วอยากให้เขาชมอีก", scores: { emotion: 3, present: 3, honesty: 3 } },
      { label: "รีบบอกว่าไม่จริง เพราะรู้สึกเกรงใจ", scores: { emotion: 2, present: 3, honesty: 2 } },
      { label: "สงสัยว่าเขาชมเพราะต้องการอะไรหรือเปล่า", scores: { emotion: 2, present: 2, honesty: 3 } }
    ]
  },
  {
    id: "near-6",
    prompt: "เมื่อเห็นคนอื่นประสบความสำเร็จ คุณมักรู้สึกอย่างไร?",
    answers: [
      { label: "ยินดีได้ และเห็นความรู้สึกเปรียบเทียบถ้ามี", scores: { emotion: 5, present: 4, honesty: 5 } },
      { label: "ดีใจกับเขา แต่แอบกดดันตัวเอง", scores: { emotion: 3, present: 3, honesty: 4 } },
      { label: "เลื่อนผ่านเร็ว ๆ เพราะไม่อยากรู้สึกอะไร", scores: { emotion: 2, present: 2, honesty: 2 } },
      { label: "รู้สึกแพ้ แล้วคิดซ้ำว่าตัวเองไม่พอ", scores: { emotion: 1, present: 1, honesty: 3 } }
    ]
  },
  {
    id: "near-7",
    prompt: "ระหว่างวัน คุณรู้ตัวกับร่างกายของตัวเองบ่อยแค่ไหน?",
    answers: [
      { label: "แทบไม่รู้ตัวจนกว่าจะเหนื่อยหรือปวด", scores: { emotion: 2, present: 1, honesty: 3 } },
      { label: "รู้ตัวเป็นบางช่วง เช่น ตอนหายใจหรือเดิน", scores: { emotion: 3, present: 4, honesty: 4 } },
      { label: "พยายามรู้ตลอด แต่บางทีตึงเกินไป", scores: { emotion: 3, present: 3, honesty: 3 } },
      { label: "กลับมารู้กายได้หลายครั้งแบบไม่กดดัน", scores: { emotion: 5, present: 5, honesty: 5 } }
    ]
  },
  {
    id: "near-8",
    prompt: "เมื่ออารมณ์เก่าหรือความทรงจำบางอย่างผุดขึ้นมา คุณมักทำอย่างไร?",
    answers: [
      { label: "พยายามเบี่ยงความสนใจทันที", scores: { emotion: 2, present: 2, honesty: 2 } },
      { label: "ปล่อยให้ท่วมใจจนเหนื่อย", scores: { emotion: 1, present: 2, honesty: 3 } },
      { label: "รับรู้ว่ามันกำลังมา แล้วค่อย ๆ อยู่กับกายและใจ", scores: { emotion: 5, present: 5, honesty: 5 } },
      { label: "วิเคราะห์เรื่องนั้นยาว ๆ เพื่อหาคำตอบ", scores: { emotion: 3, present: 2, honesty: 4 } }
    ]
  },
  {
    id: "near-9",
    prompt: "เวลาต้องตัดสินใจเรื่องสำคัญ คุณมักพึ่งอะไรเป็นหลัก?",
    answers: [
      { label: "ความกลัวว่าจะเลือกผิด", scores: { emotion: 1, present: 2, honesty: 3 } },
      { label: "ข้อมูล เหตุผล และการฟังใจตัวเองควบคู่กัน", scores: { emotion: 5, present: 4, honesty: 5 } },
      { label: "ความเห็นของคนอื่น เพราะไม่มั่นใจตัวเอง", scores: { emotion: 2, present: 2, honesty: 2 } },
      { label: "เลือกเร็วเพื่อให้เรื่องจบ", scores: { emotion: 2, present: 1, honesty: 2 } }
    ]
  },
  {
    id: "near-10",
    prompt: "เมื่อฝึกแล้วรู้สึกสงบ คุณมักสัมพันธ์กับความสงบนั้นอย่างไร?",
    answers: [
      { label: "อยากให้สงบแบบเดิมทุกครั้ง", scores: { emotion: 3, present: 2, honesty: 3 } },
      { label: "เห็นว่าสงบก็เป็นประสบการณ์หนึ่งที่เปลี่ยนได้", scores: { emotion: 5, present: 5, honesty: 5 } },
      { label: "คิดว่าถ้าไม่สงบแปลว่าฝึกผิด", scores: { emotion: 2, present: 2, honesty: 2 } },
      { label: "พยายามสร้างบรรยากาศเดิมให้เกิดซ้ำ", scores: { emotion: 3, present: 2, honesty: 3 } }
    ]
  },
  {
    id: "near-11",
    prompt: "ถ้าคนอื่นไม่เข้าใจความตั้งใจของคุณ คุณมักทำอย่างไร?",
    answers: [
      { label: "รีบอธิบายจนกลายเป็นปกป้องตัวเอง", scores: { emotion: 2, present: 2, honesty: 3 } },
      { label: "สังเกตความอยากให้เขาเข้าใจ แล้วเลือกพูดเท่าที่จำเป็น", scores: { emotion: 5, present: 5, honesty: 5 } },
      { label: "เงียบและเก็บไว้เป็นความน้อยใจ", scores: { emotion: 2, present: 2, honesty: 2 } },
      { label: "ตัดบทว่าไม่เป็นไร แต่ยังรู้สึกค้าง", scores: { emotion: 2, present: 3, honesty: 2 } }
    ]
  },
  {
    id: "near-12",
    prompt: "เวลาคุณทำผิดพลาด คุณมักเห็นอะไรชัดที่สุด?",
    answers: [
      { label: "เห็นบทเรียนและความรู้สึกที่เกิดขึ้น", scores: { emotion: 5, present: 4, honesty: 5 } },
      { label: "เห็นแต่ภาพว่าคนอื่นจะมองอย่างไร", scores: { emotion: 1, present: 2, honesty: 3 } },
      { label: "หาข้อแก้ตัวก่อน เพื่อให้ตัวเองไม่เสียหน้า", scores: { emotion: 2, present: 2, honesty: 1 } },
      { label: "รู้ว่าพลาด แต่ยังยากที่จะให้อภัยตัวเอง", scores: { emotion: 2, present: 3, honesty: 4 } }
    ]
  },
  {
    id: "near-13",
    prompt: "เมื่อร่างกายเหนื่อย คุณตอบสนองอย่างไร?",
    answers: [
      { label: "ฝืนต่อจนหมดแรง", scores: { emotion: 1, present: 1, honesty: 2 } },
      { label: "รู้ว่าเหนื่อย แล้วปรับจังหวะตามความจริง", scores: { emotion: 5, present: 5, honesty: 5 } },
      { label: "ดื่มกาแฟหรือหาสิ่งกระตุ้นให้ไปต่อ", scores: { emotion: 2, present: 2, honesty: 2 } },
      { label: "บ่นกับตัวเอง แต่ยังไม่หยุดพัก", scores: { emotion: 2, present: 2, honesty: 3 } }
    ]
  },
  {
    id: "near-14",
    prompt: "เวลาต้องอยู่คนเดียว คุณมักรู้สึกอย่างไร?",
    answers: [
      { label: "พออยู่ได้ และสังเกตความรู้สึกที่เกิดขึ้น", scores: { emotion: 5, present: 5, honesty: 5 } },
      { label: "ต้องหาอะไรเปิดหรือทำตลอด", scores: { emotion: 2, present: 1, honesty: 3 } },
      { label: "สงบมากในบางวัน แต่บางวันเหงาและสับสน", scores: { emotion: 3, present: 4, honesty: 4 } },
      { label: "ไม่ค่อยอยากอยู่กับตัวเอง", scores: { emotion: 1, present: 2, honesty: 3 } }
    ]
  },
  {
    id: "near-15",
    prompt: "เมื่อเกิดความรู้สึกไม่พอใจ คุณมักรู้ตัวเร็วแค่ไหน?",
    answers: [
      { label: "รู้ตัวหลังจากพูดหรือทำบางอย่างไปแล้ว", scores: { emotion: 2, present: 2, honesty: 4 } },
      { label: "รู้ตอนเริ่มตึงในกาย แล้วหยุดดูได้บ้าง", scores: { emotion: 4, present: 5, honesty: 5 } },
      { label: "ไม่ค่อยรู้ตัวจนเรื่องใหญ่ขึ้น", scores: { emotion: 1, present: 1, honesty: 3 } },
      { label: "รู้สึกว่าไม่ควรโกรธ จึงพยายามซ่อนไว้", scores: { emotion: 2, present: 3, honesty: 1 } }
    ]
  },
  {
    id: "near-16",
    prompt: "เวลาคุณช่วยคนอื่นมากเกินไป คุณมักเห็นอะไร?",
    answers: [
      { label: "เห็นว่าตัวเองอยากเป็นคนดี แต่ยังไม่กล้าตั้งขอบเขต", scores: { emotion: 3, present: 3, honesty: 5 } },
      { label: "ไม่คิดมาก เพราะช่วยได้ก็ช่วย", scores: { emotion: 3, present: 2, honesty: 2 } },
      { label: "เริ่มรู้ทันความเหนื่อยและตั้งขอบเขตอย่างสุภาพ", scores: { emotion: 5, present: 5, honesty: 5 } },
      { label: "เก็บความไม่พอใจไว้ แล้วค่อยระเบิดทีหลัง", scores: { emotion: 1, present: 2, honesty: 2 } }
    ]
  },
  {
    id: "near-17",
    prompt: "เมื่อความกลัวเกิดขึ้น คุณมักทำอย่างไรกับมัน?",
    answers: [
      { label: "รีบคิดหาทางออกจนไม่ได้รู้สึกถึงกายใจ", scores: { emotion: 2, present: 1, honesty: 3 } },
      { label: "รับรู้ว่ากลัว แล้วแยกสิ่งที่รู้จริงกับสิ่งที่คิดต่อ", scores: { emotion: 5, present: 5, honesty: 5 } },
      { label: "พยายามทำตัวเข้มแข็งจนไม่ยอมรับว่ากลัว", scores: { emotion: 2, present: 2, honesty: 1 } },
      { label: "ปล่อยให้ความกลัวนำการตัดสินใจ", scores: { emotion: 1, present: 1, honesty: 3 } }
    ]
  },
  {
    id: "near-18",
    prompt: "หลังจากมีบทสนทนาที่ยาก คุณมักกลับมาดูตัวเองอย่างไร?",
    answers: [
      { label: "ทบทวนทั้งสิ่งที่พูดและความรู้สึกของตัวเอง", scores: { emotion: 5, present: 4, honesty: 5 } },
      { label: "คิดซ้ำว่าควรพูดอะไรให้ดีกว่านี้", scores: { emotion: 2, present: 2, honesty: 4 } },
      { label: "พยายามลืมไปเลย", scores: { emotion: 2, present: 2, honesty: 1 } },
      { label: "โทษอีกฝ่ายเป็นหลัก", scores: { emotion: 1, present: 1, honesty: 2 } }
    ]
  },
  {
    id: "near-19",
    prompt: "เมื่อได้ยินคำสอนหรือคำแนะนำที่ดี คุณมักนำไปใช้อย่างไร?",
    answers: [
      { label: "ลองดูในชีวิตจริง แล้วสังเกตผลที่เกิดขึ้น", scores: { emotion: 5, present: 5, honesty: 5 } },
      { label: "จำเป็นแนวคิด แต่ยังไม่ค่อยได้ฝึกจริง", scores: { emotion: 3, present: 2, honesty: 3 } },
      { label: "เปรียบเทียบว่าแนวทางไหนถูกกว่า", scores: { emotion: 3, present: 2, honesty: 3 } },
      { label: "รู้สึกดีตอนฟัง แต่กลับไปใช้ชีวิตแบบเดิม", scores: { emotion: 2, present: 2, honesty: 2 } }
    ]
  },
  {
    id: "near-20",
    prompt: "ถ้าต้องเลือกสิ่งที่ควรฝึกต่อในตอนนี้ คุณรู้สึกว่าอะไรตรงที่สุด?",
    answers: [
      { label: "อยู่กับอารมณ์โดยไม่ถูกพาไปทั้งหมด", scores: { emotion: 2, present: 4, honesty: 5 } },
      { label: "กลับมารู้กายใจในชีวิตประจำวันให้บ่อยขึ้น", scores: { emotion: 4, present: 2, honesty: 5 } },
      { label: "ซื่อสัตย์กับความรู้สึกจริงของตัวเอง", scores: { emotion: 4, present: 4, honesty: 2 } },
      { label: "ฝึกทั้งสามอย่างแบบค่อยเป็นค่อยไป", scores: { emotion: 5, present: 5, honesty: 5 } }
    ]
  }
];
