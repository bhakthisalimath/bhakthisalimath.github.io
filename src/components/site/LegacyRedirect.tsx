"use client";

import { useEffect } from "react";

/** On the 404 page: send /projects/<any-case or old id> to the right project page. */
export default function LegacyRedirect({ aliases }: { aliases: Record<string, string> }) {
  useEffect(() => {
    const m = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/i);
    const repo = m && aliases[decodeURIComponent(m[1]).toLowerCase()];
    if (repo) {
      window.location.replace(`/projects/${repo}/`);
    }
  }, [aliases]);
  return null;
}
