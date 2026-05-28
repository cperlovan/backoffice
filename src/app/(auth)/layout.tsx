export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Las páginas de autenticación no necesitan navbar ni sidebar
  return <>{children}</>;
}
