import { notFound } from "next/navigation";
import { CourseDetailExperience } from "@/components/CourseDetailExperience";
import { courseById, courses } from "@/data/courses";
import type { CourseId } from "@/types";

export function generateStaticParams() {
  return courses.map((course) => ({
    courseId: course.id
  }));
}

export default async function CourseDetailPage({
  params
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  if (!courseById.has(courseId as CourseId)) {
    notFound();
  }

  return <CourseDetailExperience courseId={courseId as CourseId} />;
}
