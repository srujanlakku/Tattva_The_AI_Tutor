import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: { email: { label: 'Email', type: 'email' }, password: { label: 'Password', type: 'password' } },
      async authorize(credentials) {
        const users = [
          { id: '1', email: 'student@tattva.ai', password: 'demo123', name: 'Ananya Sharma', role: 'student' },
          { id: '2', email: 'teacher@tattva.ai', password: 'demo123', name: 'Mr. Rajesh Kumar', role: 'teacher' },
          { id: '3', email: 'parent@tattva.ai', password: 'demo123', name: 'Mrs. Priya Sharma', role: 'parent' },
        ];
        const user = users.find(u => u.email === credentials?.email && u.password === credentials?.password);
        if (user) return { id: user.id, email: user.email, name: user.name, role: user.role } as any;
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) { if (user) { token.role = (user as any).role; } return token; },
    async session({ session, token }) { if (session.user) { (session.user as any).role = token.role; } return session; },
  },
  pages: { signIn: '/login', error: '/login' },
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
};
