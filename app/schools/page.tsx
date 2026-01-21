import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SchoolHero from '@/components/schools/SchoolHero';
import SchoolList from '@/components/schools/SchoolList';

export const metadata = {
  title: 'Find Your School - Storage Scholars',
  description: 'Search for your university to get started with custom moving and storage solutions.',
};

export default function SchoolsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <SchoolHero />
      <SchoolList />
      <Footer />
    </main>
  );
}
