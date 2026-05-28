"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import Button from "@/components/ui/Button";
import { useState } from "react";

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      loading={loading}
      onClick={handleLogout}
      className="text-gray-600 hover:text-red-600"
    >
      <LogOut className="h-4 w-4" />
      Cerrar sesión
    </Button>
  );
}
