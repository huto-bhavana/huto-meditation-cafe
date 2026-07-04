export type CourseId =
  | "private-meditation"
  | "gyokuro-tea"
  | "mindful-counseling"
  | "deep-dharma-review"
  | "group-experiences"
  | "herbal-tea-blending"
  | "kids-meditation";

export type Locale = "th" | "en";

export type CoursePackage = {
  label: string;
  price: string;
  amount?: number;
};

export type Course = {
  id: CourseId;
  title: string;
  subtitle: string;
  description: string;
  packages: CoursePackage[];
  note?: string;
  highlights?: string[];
  bestFor?: string[];
  formats?: string[];
  cta: string;
};

export type AssessmentAnswers = {
  q1: string[];
  q2: string;
  q3: string[];
  q4: string;
  q5: string[];
};

export type NearSufferingDimension = "emotion" | "present" | "honesty";

export type NearSufferingQuizResult = {
  overallScore: number;
  dimensions: {
    emotion: number;
    present: number;
    honesty: number;
  };
  strengths: string[];
  obstacles: string[];
  trainingFocus: string[];
  recommendedSession: string;
};

export type AwakeAwareQuizResult = {
  score: number;
  label: string;
  stuckPoints: string[];
  strengths: string[];
  recommendedSession: string;
};

export type RecommendationInput = {
  assessment: AssessmentAnswers;
  quizNearSuffering?: NearSufferingQuizResult | null;
  quizAwakeAware?: AwakeAwareQuizResult | null;
  selectedCourse?: string;
  customerNote?: string;
};

export type RecommendationResult = {
  recommendedCourse: string;
  secondaryCourse: string;
  recommendedPackage: string;
  confidenceLevel: "low" | "medium" | "high";
  reasonThai: string;
  customerFriendlyMessageThai: string;
  adminNoteThai: string;
  cautionFlags: string[];
  suggestedNextStep: string;
  coursePrice?: string;
  source?: "ai" | "fallback";
};

export type ApplicationPayload = {
  name: string;
  phone?: string;
  lineId?: string;
  email?: string;
  selectedCourse: string;
  selectedPackage: string;
  coursePrice: string;
  preferredDatetime?: string;
  participants?: number;
  customerNote?: string;
  answers: AssessmentAnswers;
  quizNearSuffering?: NearSufferingQuizResult | null;
  quizAwakeAware?: AwakeAwareQuizResult | null;
  aiRecommendation: RecommendationResult;
  recommendedCourse: string;
  secondaryCourse?: string;
  paymentStatus: "pending_review";
  paymentSlipUrl?: string;
  consent: boolean;
};
