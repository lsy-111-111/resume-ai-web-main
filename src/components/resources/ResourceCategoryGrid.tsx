import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { resourceCategories } from "@/content/resources";

export function ResourceCategoryGrid() {
  return (
    <section className="mt-10">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-gold-dark">资源分类</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink md:text-4xl">先确定要找哪类材料</h2>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {resourceCategories.map((category) => (
          <Card className="min-h-48" key={category.id}>
            <Badge>{category.title}</Badge>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{category.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
