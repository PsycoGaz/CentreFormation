import { Header } from '@/components/layout';
import { PlanningCalendar } from '@/components/shared';
import { mockPlanning } from '@/data/mockData';

export default function FormateurPlanning() {
  return (
    <div className="animate-fade-in">
      <Header
        title="Emploi du temps"
        subtitle="Votre planning hebdomadaire"
      />

      <div className="mt-6">
        <PlanningCalendar planning={mockPlanning} showFormateur={false} showGroupe={true} />
      </div>
    </div>
  );
}
