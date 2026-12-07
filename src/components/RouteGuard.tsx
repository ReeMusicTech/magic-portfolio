"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { routes, protectedRoutes } from "@/resources";
import { Flex, Spinner, Button, Heading, Column, PasswordInput } from "@once-ui-system/core";
import NotFound from "@/app/[locale]/not-found";
import { useLocale } from "@/i18n/LocaleProvider";
import { splitLocale } from "@/i18n/config";

interface RouteGuardProps {
  children: React.ReactNode;
}

/** Whether a path (without the locale prefix) belongs to an enabled route */
function isRouteEnabled(path: string): boolean {
  if (path in routes) {
    return routes[path as keyof typeof routes];
  }
  const dynamicRoutes = ["/blog", "/work", "/playlist"] as const;
  return dynamicRoutes.some((route) => path.startsWith(`${route}/`) && routes[route]);
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children }) => {
  const path = splitLocale(usePathname() ?? "/").path;
  const { t } = useLocale();
  const routeEnabled = isRouteEnabled(path);
  const isPasswordRequired = Boolean(protectedRoutes[path as keyof typeof protectedRoutes]);

  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  // Only protected routes wait for the auth check. Every other page renders on the
  // server with its full content, which is what search engines and AdSense read.
  const [loading, setLoading] = useState(isPasswordRequired);

  useEffect(() => {
    if (!isPasswordRequired) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setIsAuthenticated(false);
    fetch("/api/check-auth").then((response) => {
      if (cancelled) return;
      setIsAuthenticated(response.ok);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [path, isPasswordRequired]);

  const handlePasswordSubmit = async () => {
    const response = await fetch("/api/authenticate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (response.ok) {
      setIsAuthenticated(true);
      setError(undefined);
    } else {
      setError(t.routeGuard.incorrect);
    }
  };

  if (loading) {
    return (
      <Flex fillWidth paddingY="128" horizontal="center">
        <Spinner />
      </Flex>
    );
  }

  if (!routeEnabled) {
    return <NotFound />;
  }

  if (isPasswordRequired && !isAuthenticated) {
    return (
      <Column paddingY="128" maxWidth={24} gap="24" center>
        <Heading align="center" wrap="balance">
          {t.routeGuard.protected}
        </Heading>
        <Column fillWidth gap="8" horizontal="center">
          <PasswordInput
            id="password"
            label={t.routeGuard.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            errorMessage={error}
          />
          <Button onClick={handlePasswordSubmit}>{t.routeGuard.submit}</Button>
        </Column>
      </Column>
    );
  }

  return <>{children}</>;
};

export { RouteGuard };
