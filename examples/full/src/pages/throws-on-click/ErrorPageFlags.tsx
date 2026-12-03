"use client";
import { usePageContext } from "vike-react-rsc/pageContext";

export function ErrorPageFlags() {
  return <p data-error-page="">{`isErrorPage: ${usePageContext().isErrorPage}`}</p>;
}
