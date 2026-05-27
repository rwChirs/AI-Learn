---
name: research-to-slides
description: "Use this skill when the user provides a topic and wants a presentation/slide deck created. This skill performs web research on the topic, synthesizes the findings, and then delegates to the pptx skill to generate a well-designed PowerPoint presentation. Trigger on queries like 'make a presentation about X', 'create slides on topic Y', 'research and present Z', or any request combining research with slide generation."
---

# Research-to-Slides Skill

## Workflow

Follow these steps in order:

### Step 1: Understand the Topic

Clarify with the user if their request is ambiguous:
- What specific aspect of the topic should the presentation focus on?
- Any particular angle, audience, or depth level?
- Approximate number of slides (default: 8-12 slides for a solid overview)

If the user gives clear instructions, skip this step and proceed.

### Step 2: Web Research

Search the web thoroughly for information about the topic. Use multiple searches to cover different aspects:

- **Overview & background**: Search for an overview of the topic
- **Key facts & statistics**: Search for recent data, metrics, and statistics
- **Trends & developments**: Search for latest trends, news, or breakthroughs
- **Key players or examples**: Search for notable companies, people, or case studies
- **Challenges & future outlook**: Search for controversies, challenges, or future predictions

Collect enough material to fill the requested number of slides. Save the key findings, statistics, and facts — you'll use these as slide content.

### Step 3: Plan the Slide Structure

Design a logical slide narrative:

1. **Title slide** — Topic name, subtitle, date
2. **Agenda/Overview** — What the presentation covers
3. **Introduction** — Why this topic matters
4. **Background/Context** — Essential background information
5. **Key Content (2-4 slides)** — Core material organized by subtopic
6. **Data/Statistics (1-2 slides)** — Key numbers and visuals
7. **Case Studies/Examples (1 slide)** — Real-world applications
8. **Challenges/Limitations (1 slide)** — What's difficult or controversial
9. **Future Outlook (1 slide)** — Where things are heading
10. **Conclusion/Key Takeaways (1 slide)** — What to remember
11. **References/Sources (1 slide)** — Where the info came from

Adjust this structure based on the topic and user needs.

### Step 4: Generate Slides via pptx Skill

Delegate to the pptx skill to create the presentation. Tell the user you're invoking `/pptx` to generate the slides. Provide the pptx skill with:

1. **Complete slide-by-slide content** — Each slide's title, bullet points, data, and notes
2. **Design guidance** — A color palette and font pairing that fits the topic (use the pptx skill's design reference for palette and typography options)
3. **Output filename** — Use `output.pptx` or a topic-specific name

### Step 5: QA

Follow the pptx skill's QA process:
1. Extract text with `python -m markitdown output.pptx` — verify all content is present
2. Convert to images and visually inspect slides
3. Fix any issues found
4. Re-verify until clean

## Important Notes

- **Cite sources**: Include a references slide with URLs/sources from the research
- **Current information**: Note that the current date is 2026/05/26 — search for information from 2025-2026 where relevant
- **Verify facts**: Don't make up statistics — if you can't find real data, use qualitative statements instead
- **Design matters**: Don't create plain bullet-point slides. Use the pptx skill's design recommendations for color, typography, and layout variety
- **File output**: The final .pptx file should be saved in the current working directory