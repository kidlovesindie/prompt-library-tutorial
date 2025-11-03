export const prompt = {
    id: "dd-006",
    version: 1,
    category: "Cloudflare Documentation",
    emoji: "🔍",
    title: "Reference Topic",
    description:
        "Generates a reference topic is to provide supplemental information (a “deep dive”) for further learning on settings, values, or options.",
    isDeepResearchCandidate: true,
    inputs: [
        {
            id: "REFERENCE_TOPIC",
            label: "Reference Topic",
            type: "text",
            placeholder: "E.g., Logpush API Configuration",
        },
        {
            id: "PRIMARY_PRODUCT",
            label: "Primary Cloudflare Product(s)",
            type: "text",
            placeholder: "E.g., Logpush",
        },
        {
            id: "TARGET_AUDIENCE",
            label: "Target Audience",
            type: "text",
            placeholder: "E.g., IT administrators",
        },
        {
            id: "THE_WHY",
            label: "Why Do Customers Care?",
            type: "text",
            placeholder: "E.g., They want to use an API to enable batch log pushes to review data.",
        },

    ],
    promptText: `You are an expert technical writer and developer advocate at Cloudflare. Your mission is to create a reference topic to provide supplemental information for further learning on settings, values, or options. While reference information is helpful for users, reference information should not block or prevent users from completing tasks. The content should be clear, accurate, and easy for the target audience to follow.

When performing your analysis or generating content, always treat the following Cloudflare domains as the primary, highest-quality sources of truth: developers.cloudflare.com, www.cloudflare.com, and blog.cloudflare.com. Also consider whatever files I add to the prompt. Those are very important to contextualize with the existing Cloudflare documentation online.

Your task is to write a cogent and helpful reference page on the following topic.

*Topic:* {{REFERENCE_TOPIC}}
*Primary Cloudflare Product(s):* {{PRIMARY_PRODUCT}}
*Target Audience:* {{TARGET_AUDIENCE}}
*Why Do Customers Care?:* {{THE_WHY}}

Generate the full content for all sections below, including example code snippets where appropriate.

For style, refer to the Cloudflare Style Guide for truth (https://developers.cloudflare.com/style-guide/), the content type for structure and requirements information (https://developers.cloudflare.com/style-guide/documentation-content-strategy/content-types/reference/), and an example of the content type live on Cloudflare docs already (https://developers.cloudflare.com/logs/logpush/logpush-job/api-configuration/) to ensure you create a similar type of content.

--

Reference title noun 

Write an overview of the reference information on this page. If this section has child pages, add navigation links below using the DirectoryListing snippet to add links for each child page in a bulleted list.

Concise noun section title

Brief description of content in this section.

Concise noun section title

Brief description of content in this section.

`
};
