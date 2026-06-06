import { CompetitionCard } from "@/components/competitions/CompetitionCard";
import { competitions } from "@/content/competitions";

export function CompetitionBoard() {
  return (
    <section className="mt-10 md:mt-12">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {competitions.map((competition) => (
          <CompetitionCard competition={competition} key={competition.id} />
        ))}
      </div>
    </section>
  );
}
