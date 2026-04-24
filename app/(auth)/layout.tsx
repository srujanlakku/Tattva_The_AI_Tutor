export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      {children}
    </div>
  );
}
