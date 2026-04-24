'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

type Role = 'student' | 'teacher' | 'parent';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>('student');
  const [email, setEmail] = useState('student@tattva.ai');
  const [password, setPassword] = useState('demo123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const demoCredentials: Record<Role, { email: string; password: string }> = {
    student: { email: 'student@tattva.ai', password: 'demo123' },
    teacher: { email: 'teacher@tattva.ai', password: 'demo123' },
    parent: { email: 'parent@tattva.ai', password: 'demo123' },
  };

  const handleRoleChange = (r: Role) => {
    setRole(r);
    setEmail(demoCredentials[r].email);
    setPassword(demoCredentials[r].password);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const result = await signIn('credentials', { email, password, role, redirect: false });
      if (result?.ok) {
        toast.success('Welcome to TATTVA AI! 🎓');
        setTimeout(() => router.push('/dashboard'), 500);
      } else {
        toast.error('Invalid credentials. Use demo credentials below.');
      }
    } catch {
      toast.error('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 space-y-6">
      <div className="text-center">
        <div className="text-6xl mb-3">🎓</div>
        <h1 className="text-2xl font-poppins font-bold text-[#1E293B]">TATTVA AI</h1>
        <p className="text-sm text-[#64748B] mt-1">India&apos;s AI Learning Companion</p>
      </div>

      <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
        {(['student', 'teacher', 'parent'] as Role[]).map((r) => (
          <button key={r} onClick={() => handleRoleChange(r)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${role === r ? 'bg-[#7C3AED] text-white shadow-sm' : 'text-[#64748B] hover:text-[#1E293B]'}`}>
            {r}
          </button>
        ))}
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div className="relative">
          <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" required
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent" />
        </div>
        <div className="relative">
          <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
          <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required
            className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent" />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <button type="submit" disabled={isLoading}
          className="w-full py-3 bg-[#7C3AED] text-white rounded-xl font-semibold text-sm hover:bg-[#6D28D9] transition-all disabled:opacity-60 flex items-center justify-center gap-2">
          {isLoading ? (<><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Logging in...</>) : 'Login to TATTVA AI'}
        </button>
      </form>

      <div className="bg-gray-50 rounded-xl p-4 text-xs text-[#64748B] space-y-1">
        <p className="font-semibold text-[#1E293B] mb-2">Demo Credentials:</p>
        {Object.entries(demoCredentials).map(([r, cred]) => (
          <p key={r}><span className="capitalize font-medium">{r}:</span> {cred.email} / {cred.password}</p>
        ))}
      </div>
    </motion.div>
  );
}
