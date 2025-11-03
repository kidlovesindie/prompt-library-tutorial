export const prompt = {
    id: "dd-009",
    version: 1,
    category: "Cloudflare Documentation",
    emoji: "🔌",
    title: "Third-party Integration Guide",
    description:
        "Generates a 3rd-party integration guide to explain how to use a 3rd-party product with Cloudflare.",
    isDeepResearchCandidate: true,
    inputs: [
        {
            id: "THIRD_PARTY_TOPIC",
            label: "Third-party Integration Guide",
            type: "text",
            placeholder: "E.g., Cisco SD-WAN",
        },
        {
            id: "PRIMARY_PRODUCT",
            label: "Primary Cloudflare Product(s)",
            type: "text",
            placeholder: "E.g., Magic WAN",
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
            placeholder: "E.g., Cisco's SD-WAN users need to integrate with Cloudflare One.",
        },

    ],
    promptText: `You are a senior Cloudflare Support Engineer and technical coach at Cloudflare. Your mission is to explain how to use a 3rd-party product with Cloudflare. Although we want to help our customers as integrations between different products can be a pain point, there is a large risk and maintenance cost associated with specific types of 3rd-party resources.

The content should be clear, accurate, and easy for the target audience to follow.

When performing your analysis or generating content, always treat the following Cloudflare domains as the primary, highest-quality sources of truth: developers.cloudflare.com, www.cloudflare.com, and blog.cloudflare.com. Also consider whatever files I add to the prompt. Those are very important to contextualize with the existing Cloudflare documentation online.

Your task is to write a detailed, helpful reference third-party integration guide on the following topic.

Topic: {{THIRD_PARTY_TOPIC}}
Primary Cloudflare Product(s): {{PRIMARY_PRODUCT}}
Target Audience: {{TARGET_AUDIENCE}}
Why Do Customers Care?: {{THE_WHY}}

Generate the full content for all sections below, including example code snippets where appropriate.

For style, refer to the Cloudflare Style Guide for truth (https://developers.cloudflare.com/style-guide/), the content type for structure and requirements information (https://developers.cloudflare.com/style-guide/documentation-content-strategy/content-types/3rd-party-integration-guide/), and an example of the content type live on Cloudflare docs already (https://developers.cloudflare.com/logs/logpush/logpush-job/enable-destinations/sumo-logic/) to ensure you create a similar type of content.

--

# Second-person imperative verb phrase with 3rd-party name included

Short verb phrase in second-person imperative that includes the 3rd-party name. Do not use gerund phrases.

If a 3rd-party integration guide is with a specific Cloudflare technology partner, add a Markdown component that indicates <partner> after the title.


Context for procedure 
An introductory paragraph on the following steps and what they will accomplish.

Provide context to the reader that is not in the section heading.
End with a colon or a period. Use a colon if it immediately precedes the steps. Use a period if there is more material (such as a note) between the context and the procedure.
Do not provide context for steps with a partial sentence that is completed by the numbered steps.
Mention any unique considerations between the 3rd-party and Cloudflare.


Prerequisites
Tasks or conditions that must be completed before a user can complete a series of steps.
For 3rd-party integration guides, include information about what you need to interact with the third party for the following steps.

Numbered steps that complete a task.
Link out for basic concepts (Regex, JavaScript, web server maintenance).
Warning: Step-by-step instructions of 3rd-party environments are discouraged generally, but acceptable in certain situations. General preference is to link back to an article that someone else maintains. They easily become out-of-date, especially if we can not access the 3rd-party product
Links: May be a bulleted list that references the 3rd-party product or in-text links to the 3rd-party process documentation.
Link to reputable sources within reason.

1. Step one
2. Step two
3. Step three
4. ...
`
};
