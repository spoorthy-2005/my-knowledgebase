import * as prismic from "@prismicio/client";

export const repositoryName =
  process.env.NEXT_PUBLIC_PRISMIC_REPOSITORY_NAME ?? "my-knowledgebase";

export function createClient() {
  return prismic.createClient(repositoryName, {
    routes: [
      {
        type: "article",
        path: "/articles/:uid",
      },
      {
        type: "category",
        path: "/category/:uid",
      },
    ],
  });
}
