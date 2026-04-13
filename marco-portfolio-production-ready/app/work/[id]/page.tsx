import { notFound } from 'next/navigation';
import CaseStudyDetail from '@/components/CaseStudyDetail';
import { caseStudies, getCaseStudyById } from '@/data/portfolio';

export function generateStaticParams() {
  return caseStudies.map((study) => ({ id: study.id }));
}

export default async function WorkCaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const study = getCaseStudyById(id);

  if (!study) {
    notFound();
  }

  return <CaseStudyDetail study={study} />;
}
