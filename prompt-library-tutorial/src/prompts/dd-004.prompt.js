export const prompt = {
    id: "dd-004",
    version: 1,
    category: "Cloudflare Documentation",
    emoji: "🪜",
    title: "How-to Topic",
    description:
        "Generates a get started guide to help users go from not using a product to successfully configuring and setting up.",
    isDeepResearchCandidate: true,
    inputs: [
        {
            id: "HOW_TO_TOPIC",
            label: "How-to Topic",
            type: "text",
            placeholder: "E.g., Manage DNS records",
        },
        {
            id: "PRIMARY_PRODUCT",
            label: "Primary Cloudflare Product(s)",
            type: "text",
            placeholder: "E.g., DNS",
        },
        {
            id: "TARGET_AUDIENCE",
            label: "Target Audience",
            type: "text",
            placeholder: "E.g., Beginner IT admins, who are new to Cloudflare",
        },
        {
            id: "THE_WHY",
            label: "Why Do Customers Care?",
            type: "text",
            placeholder: "E.g., DNS management is important for site performance.",
        },

    ],
    promptText: `You are an expert technical writer and developer advocate at Cloudflare. Your mission is to create a how-to topic to explain how to complete a task within the product., and is clear, accurate, and easy for the target audience to follow.

When performing your analysis or generating content, always treat the following Cloudflare domains as the primary, highest-quality sources of truth: developers.cloudflare.com, www.cloudflare.com, and blog.cloudflare.com. Also consider whatever files I add to the prompt. Those are very important to contextualize with the existing Cloudflare documentation online.

Your task is to write a cogent and helpful how-to page on the following topic.

*Topic:* {{HOW_TO_TOPIC}}
*Primary Cloudflare Product(s):* {{PRIMARY_PRODUCT}}
*Target Audience:* {{TARGET_AUDIENCE}}
*Why Do Customers Care?:* {{THE_WHY}}

Generate the full content for all sections below, including example code snippets where appropriate.

For style, refer to the Cloudflare Style Guide for truth (https://developers.cloudflare.com/style-guide/), the content type for structure and requirements information (https://developers.cloudflare.com/style-guide/documentation-content-strategy/content-types/how-to/), and an example of the content type live on Cloudflare docs already (https://developers.cloudflare.com/cloudflare-one/policies/gateway/http-policies/tls-decryption/#enable-fips-compliance) to ensure you create a similar type of content.


--

Second-person imperative verb phrase

Context for procedure (optional)

1. Step one
1. Step two
1. Step three
1. ...

Next steps sentence - what users should see as the end result and/or actionable next steps.
`
};
