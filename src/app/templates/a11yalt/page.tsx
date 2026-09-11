import type { Metadata } from 'next';
import DynamicTemplateLoader from '@/components/ui/DynamicTemplateLoader';

export const metadata: Metadata = {
  title: 'Template de acessibilidade',
  robots: { index: false, follow: false },
};

export default function A11yAltPage() {
  return <DynamicTemplateLoader />;
}
