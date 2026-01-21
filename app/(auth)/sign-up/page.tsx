
import SignUpForm from '@/components/auth/SignUpForm';

export const metadata = {
  title: 'Create Account - Storage Scholars',
  description: 'Sign up for storage and moving services.',
};

export default function SignUpPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col">   
      <div className="flex-1 flex items-center justify-center py-20 px-6">
        <SignUpForm />
      </div>
    </main>
  );
}
