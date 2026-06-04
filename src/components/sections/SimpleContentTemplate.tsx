"use client";

import type { SectionConfig } from "@/lib/section-types";

type SimpleContentTemplateProps = {
  config: SectionConfig;
};

export function SimpleContentTemplate({ config }: SimpleContentTemplateProps) {
  const blocks = config.simple?.blocks;
  if (!blocks) return null;

  return (
    <div className="p3-simple-panel">
      <div className="p3-simple-inner">
        {blocks.map((block, i) => {
          switch (block.type) {
            case "heading":
              return (
                <h2 key={i} className="p3-simple-heading">
                  {block.text}
                </h2>
              );
            case "paragraph":
              return (
                <p key={i} className="p3-simple-p">
                  {block.text}
                </p>
              );
            case "list":
              return (
                <ul key={i} className="p3-simple-list">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            case "link":
              return block.button ? (
                <div key={i} className="p3-simple-cta">
                  <a
                    className="p3-action-btn"
                    href={block.href}
                    target={block.external ? "_blank" : undefined}
                    rel={block.external ? "noopener noreferrer" : undefined}
                  >
                    {block.label} →
                  </a>
                </div>
              ) : (
                <a
                  key={i}
                  className="p3-simple-link"
                  href={block.href}
                  target={block.external ? "_blank" : undefined}
                  rel={block.external ? "noopener noreferrer" : undefined}
                >
                  {block.label} →
                </a>
              );
            case "project":
              return (
                <div key={i} className="p3-simple-project">
                  {block.href ? (
                    <a href={block.href}>
                      <h3>{block.title}</h3>
                    </a>
                  ) : (
                    <h3>{block.title}</h3>
                  )}
                  <p className="p3-simple-p">{block.description}</p>
                  <div className="p3-simple-tags">
                    {block.tags.map((tag) => (
                      <span key={tag} className="p3-simple-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}
