// pages/settings/components/SettingsSection.tsx
import type { ReactNode } from 'react';

interface SettingsSectionProps {
  title: string;
  children: ReactNode;
}

/** 설정 화면의 한 묶음. 제목 아래에 항목들이 카드로 들어간다 */
export default function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <section className="mt-6">
      <h2 className="mb-3 text-button font-bold">{title}</h2>
      <div className="divide-y divide-gray-3 rounded-card border border-line bg-background">
        {children}
      </div>
    </section>
  );
}
