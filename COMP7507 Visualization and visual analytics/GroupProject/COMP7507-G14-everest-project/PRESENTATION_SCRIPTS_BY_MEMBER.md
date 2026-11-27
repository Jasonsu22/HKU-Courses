# Demo presentation: talking scripts for all five members

COMP7507 G14 · Everest climbing decision support · 8-minute live demo.
Taken word for word from the **8-minute script** in [DEMO_AND_STORY_GUIDE.md](DEMO_AND_STORY_GUIDE.md) (14 Nov version). Members are numbered **1–5 by when they first speak**.

> **Note:** Lin Huaizhong speaks twice: the opening (0:00) and the Records section (6:30). Both slots are listed under member 1.

## Running order

| Time | Member | Section |
|---|---|---|
| 0:00–0:40 | 1. Lin Huaizhong | The planning problem |
| 0:40–1:25 | 2. Wang Chenyu | Historical background for a planner |
| 1:25–2:00 | 2. Wang Chenyu | Events as one part of the background |
| 2:00–2:25 | 2. Wang Chenyu | Reading risk before comparing plans |
| 2:25–3:35 | 3. Su Chuanzhou | Compare the route choices |
| 3:35–3:55 | 3. Su Chuanzhou | Add the timing choice |
| 3:55–5:15 | 4. Cheng Jionghao | Turn the choices into a plan. H7 |
| 5:15–6:30 | 4. Cheng Jionghao | Understand the choices and the model's limits. H8 |
| 6:30–7:20 | 1. Lin Huaizhong | Inspect the records behind the plan |
| 7:20–8:00 | 5. Qin Yuhong | Close the planning path |

## Time per member

| # | Member | Module in the proposal | Speaking slots | Total |
|---|---|---|---|---|
| 1 | Lin Huaizhong | Integration and evaluation | 0:00–0:40, 6:30–7:20 | 1:30 |
| 2 | Wang Chenyu | Historical evolution | 0:40–1:25, 1:25–2:00, 2:00–2:25 | 1:45 |
| 3 | Su Chuanzhou | Routes and map | 2:25–3:35, 3:35–3:55 | 1:30 |
| 4 | Cheng Jionghao | Profile estimator | 3:55–5:15, 5:15–6:30 | 2:35 |
| 5 | Qin Yuhong | Data and provenance | 7:20–8:00 | 0:40 |

---

## 1. Lin Huaizhong

**Module:** Integration and evaluation · **Total time:** 1:30  
**Be ready to explain:** User path, shared state between pages, offline packaging, user test

### 0:00–0:40 · The planning problem

**Do:** Stay at the top of 01 History with **All years** selected.

**Say:**
> "Everest planning is usually framed as one decision: go or do not go. The historical records instead let us explore several choices: which side, which season, which route, and how much support and oxygen. Our app follows that planning path. First we establish the historical background, then compare routes under comparable conditions, and finally ask what happened to historical plans resembling ours—always with sample sizes, uncertainty and limitations."

### 6:30–7:20 · Inspect the records behind the plan

**Transition:** "After the estimate and its caveats, we return to the actual historical cases."

**Do:**
1. Open **Records**.
2. Brush the **Team size** axis; point to the count and closest-matches table.

**Say:**
> "Each line is one real expedition. Brushing an axis filters the records and updates the closest matches, while pink diamonds locate our plan. The user does not have to trust a black-box probability: they can inspect the historical cases behind it and judge whether the comparison is meaningful."

**Technique to name:** parallel coordinates, brushing and linking.

*Next: Qin Yuhong (7:20, Close the planning path)*

---

## 2. Wang Chenyu

**Module:** Historical evolution · **Total time:** 1:45  
**Be ready to explain:** Timeline brush, event background and fixed windows, horizon graph, denominators, nation and agency network

### 0:40–1:25 · Historical background for a planner

**Do:**
1. Drag across the top chart from about 2005 to the end, then click **All years**.
2. On card **H1**, click **Show the evidence**.

**Say:**
> "Before comparing choices, we need to understand the historical baseline. Expedition success rose from about 30% before 1990 to about 89% recently, while support and oxygen also changed. But the rise is not universal across peaks: Lhotse improved from 32% to 85%, whereas Baruntse went from 40% to 33% on only 24 recent expeditions. So history is not one simple trend that can be applied uncritically to every plan."

**Technique to name:** overview + detail, horizon graph.

### 1:25–2:00 · Events as one part of the background

**Do:**
1. Scroll to **Events and turning points**.
2. Select **2014**, point to the three fixed windows, then select **2015**.
3. Click **See how expeditions ended** and point to **Season closure**.

**Say:**
> "One part of that background is the events behind unusual seasons. In 2014, 11 of 68 expeditions had a summit, compared with 206 of 282 in the previous three years. In 2015, none of 81 did. The cards link these records to the avalanche, strike and earthquake, and the black segments show the closures in our data. These comparisons help a viewer read particular seasons; they do not attempt to prove what caused the long-term rise."

**Technique to name:** event annotation, fixed-window comparison, coordinated views.

### 2:00–2:25 · Reading risk before comparing plans

**Do:**
1. Return to card **H2** and click **Show the evidence**. This restores all years and opens **Per 100 summiters**.
2. Click **Per 1,000 members**.

**Say:**
> "The historical background also includes risk, but its meaning depends on the denominator. Deaths per 100 summiters fell from about 39 to about 1, while member deaths per 1,000 members fell only from about 20 to about 12. Before using history in a plan, we need to know not just the trend, but exactly what each rate measures."

**Technique to name:** data transformation.

*Next: Su Chuanzhou (2:25, Compare the route choices)*

---

## 3. Su Chuanzhou

**Module:** Routes and map · **Total time:** 1:30  
**Be ready to explain:** Filter linking, funnel, contours, treemap, why the route line is schematic

> **Updated app:** in the 14 Nov app, the altitude chart is titled **"Where do expeditions stop?"** and sits inside the collapsed **Further exploration** section. A detailed figure-by-figure version of this part is in `../Part2_Routes_Script_Two_Speakers.md` (also as `../Part2_Routes_Script.html`).

### 2:25–3:35 · Compare the route choices

**Transition:** "With that context in place, we can now compare the actual choices: side, season and route."

**Do:**
1. Click tab **02 Routes**, then **H6 → Show the evidence**.
2. Move slowly along **How far up expeditions got**; point to the linked camp profile, map and 3D terrain.
3. Change the season filter and watch the camp percentages.
4. On card **H4**, click **Show the evidence**.

**Say:**
> "This is the first core module: comparing the choices. One set of filters recomputes every view, including the terrain. Hovering an altitude links the funnel, camp profile, map and 3D view, so we can connect outcomes to the route rather than reading a table alone.
> Fewer expeditions now stop high on the standard routes: reaching 8,840 metres went from 63% to 87% on the south, and from 44% to 91% on the north. But we should not turn a small recent north-side sample into a recommendation. The intervals and sample sizes stay visible precisely because this is a planning comparison, not a league table."

**Technique to name:** coordinated multiple views, contour plot, horizon strip.

### 3:35–3:55 · Add the timing choice

**Do:** On card **H5**, click **Show the evidence**. Point to the bars and the **Summit calendar**.

**Say:**
> "Timing is another choice in the plan. Arriving early at base camp shows little difference: success stays between 71% and 75% across arrival windows. But summit days cluster tightly in mid to late May. The comparison separates what a planner can choose from the environmental window visible in past records."

**Technique to name:** heat map.

*Next: Cheng Jionghao (3:55, Turn the choices into a plan. H7)*

---

## 4. Cheng Jionghao

**Module:** Profile estimator · **Total time:** 2:35  
**Be ready to explain:** Baselines, calibration, the retrain, why time isn't a model term

### 3:55–5:15 · Turn the choices into a plan. H7

**Transition:** "We have compared the choices. What would a combination of them have meant for people like us?"

**Do:**
1. Click **Use this as my plan →**, then **Reset** the form.
2. Point to the estimate and the observed comparable group.
3. Open **Over time**; point to the observed line, model line and recent period.

**Say:**
> "Here is a default plan: 30s, male, spring, south, standard route, with oxygen. The model gives about 75%, next to what comparable historical members actually did. This is the point where the background and route comparison become a particular planning scenario.
> But one number is not enough. The same plan's group moved from 54% in 1990–94 to 82% in 2010–14, then 71% in 2020–24. The estimate averages across different periods and is slightly high for the most recent one. Sparse evidence is marked, and an exact plan with fewer than ten records returns insufficient evidence instead of a confident number."

**Technique to name:** time series with interval band, heat map with a diverging scale.

### 5:15–6:30 · Understand the choices and the model's limits. H8

**Do:**
1. Open **Connections**, hover **No oxygen**, then toggle **Matrix** and back.
2. Move the period between about 1990–2004 and 2005–2024.
3. Open **Trust** and point to **Why the 2014–15 closures are excluded**.

**Say:**
> "The network shows which planning choices occur together more often than chance. Autumn, non-standard routes and no oxygen form one distinct cluster; the matrix provides the same evidence without edge clutter.
> The historical events return here only because they affect interpretation. Of 1,295 no-oxygen members, 794 belonged to expeditions abandoned in 2014–15; many stopped before oxygen would have been used. Treating them as ordinary no-oxygen attempts inflated the apparent oxygen factor to about 69 times the odds. After excluding those closures, it is about 22, while held-out accuracy barely changes. Historical context therefore helps us avoid misreading one of the plan inputs."

**Technique to name:** force-directed layout, filtering, ego network, adjacency matrix.

> **Be accurate here:** the network didn't reveal the closures by itself. The no-oxygen records clustered in 2014–15, and the expedition notes explained why. The event view supplies background, not causal proof.

*Next: Lin Huaizhong (6:30, Inspect the records behind the plan)*

---

## 5. Qin Yuhong

**Module:** Data and provenance · **Total time:** 0:40  
**Be ready to explain:** Composite keys, the `myear` problem, the closure rule, the self-test

### 7:20–8:00 · Close the planning path

**Do:** Switch to the self-test tab, then return to **Data & methods** if time allows.

**Say:**
> "Our story is therefore the original planning path: understand the historical background, compare route and timing choices, and examine a particular plan through comparable records and an uncertainty-aware estimate. The events strengthen the background; they do not turn the tool into a causal explanation. We checked the numbers with 59 browser-versus-Python tests and a 28-check data audit. The tool exposes evidence and its limits—it does not make the climbing decision for you."

---

## Delivery reminders (from the guide)

- Speak to the audience, not the screen. Learn the key numbers rather than reading word for word.
- Move the mouse slowly and pause after each click.
- Name the visualization technique each time you use it.
- Avoid "predicts", "causes" and "proves". Say "historical association", "estimate" and "the records suggest".
