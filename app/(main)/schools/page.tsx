import SchoolHero from "@/components/schools/SchoolHero";
import SchoolList from "@/components/schools/SchoolList";

export const metadata = {
  title: "Find Your School - Storage Scholars",
  description:
    "Search for your university to get started with custom moving and storage solutions.",
};

export default function SchoolsPage() {
  return (
    <main className="min-h-screen">
      <SchoolHero />
      <SchoolList />
    </main>
  );
}
