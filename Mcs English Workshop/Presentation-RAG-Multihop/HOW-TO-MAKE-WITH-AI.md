# How to make slides like the COMP7607 lectures with AI

## What makes the lecture style work
1. **Claim titles.** Each title is a full sentence that states the point ("The second hop is never retrieved."), not a topic ("Retrieval").
2. **One idea per slide**, lots of white space, very little body text.
3. **A fixed frame**: green header with the HKU logo, section tabs with the current one in gold, a gold page strip at the bottom, a small source line bottom left.
4. **Few, repeated parts**: small gold UPPERCASE labels, `01 02 03` numbered points, dark green boxes for systems, pale green boxes for data, one bold sentence at the bottom that sums up the slide.
5. **Two colours only**: green `#0F4337` and gold `#B5913F`.

## The workflow (what we did here)
1. **Give the AI a few reference slides.** Screenshot 3 to 5 pages and ask it to list the layout rules (colours, fonts, header, footer, how titles are written).
2. **Give it your content** (your report / docx) and ask for a slide plan in Markdown: one line per slide with the claim title, what goes on it, and the one-sentence takeaway.
3. **Edit the plan yourself.** This is the cheapest place to change the story.
4. **Ask for an HTML preview** of every slide at 960×540 (16:9). HTML is fast to change and easy to check in a browser.
5. **When the preview looks right, convert it to .pptx** with `python-pptx`, using the same positions (960 px = 13.33 in, so 72 px = 1 in). Every box stays editable in PowerPoint.

## Prompt you can reuse
> Here are screenshots of my course slides. List the visual rules (colours, fonts, header, footer, title style, box styles).
> Then, using my attached report, write a Markdown plan for an N-slide talk in that style.
> Every title must be one sentence that states the point. Each slide gets one bold takeaway line at the bottom.
> After I approve the plan, build an HTML preview of every slide at 960×540, then a .pptx with python-pptx using the same layout. No animation.

## Tips
- Ask for **"claim titles"** by name; it changes the whole deck.
- Re-use the real logo and photo from the lecture PDF (`pdfimages -j Lecture8.pdf out`) instead of redrawing them.
- Diagrams (pipelines, the embedding-space picture) beat bullet lists. Ask for them as boxes and arrows so they stay editable.
- Speaker notes: ask the AI to write 2 to 3 sentences per slide into the notes field.
