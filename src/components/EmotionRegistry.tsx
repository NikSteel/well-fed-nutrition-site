"use client";

import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { useServerInsertedHTML } from "next/navigation";
import { useState, type ReactNode } from "react";

type Inserted = { name: string; isGlobal: boolean };

function createRegistry() {
  const cache = createCache({ key: "css" });
  // Stops Emotion rendering <style> tags inline next to components during SSR,
  // which breaks hydration. Styles are kept in cache.inserted instead.
  cache.compat = true;

  let pending: Inserted[] = [];
  const insert = cache.insert;
  cache.insert = (...args) => {
    const [selector, serialized] = args;
    if (cache.inserted[serialized.name] === undefined) {
      // Global styles are inserted with an empty selector.
      pending.push({ name: serialized.name, isGlobal: !selector });
    }
    return insert(...args);
  };

  const flush = () => {
    const flushed = pending;
    pending = [];
    return flushed;
  };

  return { cache, flush };
}

/** Collects Emotion's server-rendered CSS and lets Next.js place it in the HTML. */
export function EmotionRegistry({ children }: { children: ReactNode }) {
  const [{ cache, flush }] = useState(createRegistry);

  useServerInsertedHTML(() => {
    const names: string[] = [];
    let css = "";
    const globals: { name: string; css: string }[] = [];

    for (const { name, isGlobal } of flush()) {
      const style = cache.inserted[name];
      if (typeof style !== "string") continue;
      if (isGlobal) {
        globals.push({ name, css: style });
      } else {
        names.push(name);
        css += style;
      }
    }

    if (!globals.length && !names.length) return null;

    return (
      <>
        {globals.map((g) => (
          <style
            key={g.name}
            data-emotion={`${cache.key}-global ${g.name}`}
            dangerouslySetInnerHTML={{ __html: g.css }}
          />
        ))}
        {names.length > 0 && (
          <style
            data-emotion={`${cache.key} ${names.join(" ")}`}
            dangerouslySetInnerHTML={{ __html: css }}
          />
        )}
      </>
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}
