import { Redirect } from "expo-router";
import React, { useEffect, useState } from "react";
import { AuthRole, getStoredRole } from "../utils/auth";

export default function Index() {
  const [role, setRole] = useState<AuthRole | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const loadRole = async () => {
      const storedRole = await getStoredRole();
      if (isMounted) {
        setRole(storedRole);
        setIsReady(true);
      }
    };
    loadRole();
    return () => {
      isMounted = false;
    };
  }, []);

  if (!isReady) {
    return null;
  }

  if (role === "guest") {
    return <Redirect href="/guest" />;
  }

  if (role === "volunteer") {
    return <Redirect href="/volunteer" />;
  }

  return <Redirect href="/login" />;
}
