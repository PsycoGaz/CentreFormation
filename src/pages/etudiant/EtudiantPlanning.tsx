import { Header } from '@/components/layout';
import { PlanningCalendar } from '@/components/shared';
import { mockPlanning } from '@/data/mockData';

export default function EtudiantPlanning() {
  return (
    <div className="animate-fade-in">
      <Header
        title="Emploi du temps"
        subtitle="Votre planning hebdomadaire"
      />

      <div className="mt-6">
        <PlanningCalendar planning={mockPlanning} showFormateur={true} showGroupe={false} />
      </div>
    </div>
  );
}
