export const SITE_NAME = "Hooked";

export const SITE_DESCRIPTION =
  "Browse popular, trending and top-rated movies, TV shows and people.";

const MAX_DESCRIPTION_LENGTH = 160;

type PageHeadOptions = {
  title?: string;
  description?: string;
  image?: string;
  card?: "summary" | "summary_large_image";
};

function truncate(text: string, maxLength: number) {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

/** Title, description and link-preview tags for one page. */
export function pageHead({
  title,
  description = SITE_DESCRIPTION,
  image,
  card,
}: PageHeadOptions = {}) {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : SITE_NAME;
  const summary = truncate(description, MAX_DESCRIPTION_LENGTH);

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: summary },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: summary },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: summary },
      ...(image
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
      ...(card ? [{ name: "twitter:card", content: card }] : []),
    ],
  };
}
