import { BrandLoader } from "@/components/ui/brand-loader";

export default function ProjectsLoading() {
  return (
    <div className="min-h-[60vh] bg-background">
      <BrandLoader variant="section" label="Loading projects" />
    </div>
  );
}
