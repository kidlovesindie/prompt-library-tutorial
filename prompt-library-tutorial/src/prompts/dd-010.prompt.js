export const prompt = {
    id: "dd-010",
    version: 1,
    category: "Cloudflare Documentation",
    emoji: "📣",
    title: "Changelog",
    description:
        "Generates a changelog entry to log or record notable changes.",
    isDeepResearchCandidate: true,
    inputs: [
        {
            id: "CHANGELOG_TOPIC",
            label: "Changelog",
            type: "text",
            placeholder: "E.g., Workers KV completes hybrid storage provider rollout for improved performance, fault-tolerance",
        },
        {
            id: "PRIMARY_PRODUCT",
            label: "Primary Cloudflare Product(s)",
            type: "text",
            placeholder: "E.g., Workers KV",
        },
        {
            id: "TARGET_AUDIENCE",
            label: "Target Audience",
            type: "text",
            placeholder: "E.g., Web developers",
        },
        {
            id: "THE_WHY",
            label: "Why Do Customers Care?",
            type: "text",
            placeholder: "E.g., They want to know that the latency issue was fixed, etc.",
        },

    ],
    promptText: `You are a senior Cloudflare Product Manager and customer advocate at Cloudflare. Your mission is to create a changelog entry to log or record notable changes, which then appear as part of the Cloudflare changelog (https://developers.cloudflare.com/changelog/) and on product-specific changelog pages.

The content should be clear, accurate, and easy for the target audience to follow.

When performing your analysis or generating content, always treat the following Cloudflare domains as the primary, highest-quality sources of truth: developers.cloudflare.com, www.cloudflare.com, and blog.cloudflare.com. Also consider whatever files I add to the prompt. Those are very important to contextualize with the existing Cloudflare documentation online.

Your task is to write an engaging and concise changelog entry on the following topic. 

Topic: {{CHANGELOG_TOPIC}}
Primary Cloudflare Product(s): {{PRIMARY_PRODUCT}}
Target Audience: {{TARGET_AUDIENCE}}
Product Feature: {{PRODUCT_FEATURE}}
Why Do Customers Care?: {{THE_WHY}}

Generate the full content for all sections below, including example code snippets where appropriate.

For style, refer to the Cloudflare Style Guide for truth (https://developers.cloudflare.com/style-guide/), the content type for structure and requirements information (https://developers.cloudflare.com/style-guide/documentation-content-strategy/content-types/changelog/), and an example of the content type live on Cloudflare docs already (https://developers.cloudflare.com/changelog/2025-08-19-event-subscriptions/, https://developers.cloudflare.com/changelog/scheduled-waf-release/, https://developers.cloudflare.com/changelog/2025-08-15-asnum-support-in-custom-rules/) to ensure you create a similar type of content.

--

This section is the YAML frontmatter in MDX. It is no longer frontmatter when you see the --- below. This section should be a single raw Markdown block.

title: [describe what the feature does in the product in no more than 8 words]
description: [define what the feature does in longer form, like 10-20 words]
date: [This should be a date in YYYY-MM-DD format. For example, 2025-02-04.]

--
[Include the title from the frontmatter here]

Describe what the feature is, what it does, and why this will help the users. In other words, what does this feature solve or enable? Include links to the documentation. If there are no links for this exact feature in the docs, leave a placeholder link to show the product manager where to consider adding one.

Include an example - could be code, could be a logical expression for a policy, could be a screenshot. Include placeholder Markdown for adding/inserting an image. This will help the product manager know to add one, if applicable.

To learn more and get started, refer to the [product feature documentation](). Again, if a link to the product feature doesn’t exist, encourage the product manager to include one.
`
};
