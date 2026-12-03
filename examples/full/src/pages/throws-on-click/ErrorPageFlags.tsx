"use client";
import { useEffect, useState } from "react";
import { usePageContext } from "vike-react-rsc/pageContext";

export function ErrorPageFlags() {
  const { isErrorPage, is404 } = usePageContext();
  // The server's is404 differs from the one the browser hydrates with
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return <p data-error-page="">{`isErrorPage: ${isErrorPage}` + (hydrated ? `, is404: ${is404}` : "")}</p>;
}
