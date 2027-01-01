---
name: measure-project
description: "Design how a project's success will be measured, or evaluate the finished result against that plan. Use before development to plan the measurement, and after it to find out whether the tool helped. Triggers: 'how do we measure it', 'design the measurement', 'did it help', 'evaluate the result', 'navrhni měření', 'jak změříme přínos', 'vyhodnoť výsledek'."
---

# Measure a project

There is no fixed set of measures. An agent **always designs them from the definition: what is being built and why**. Find the project as described in `../idea-backlog/references/locating-the-backlog.md`. Without a saved project, work from the discussion and answer in the conversation.

## Design, before development

1. Check that `01-definition.md` says what is built, for whom and why. If the "why" is missing, ask for it first; nothing useful can be measured without it.
2. Run the `measurement-designer` role (see `../idea-backlog/references/running-roles.md`) with the definition and the project level. Do not suggest measures to it.
3. Show the user its proposal with the reasons, and let them change it.
4. Save the agreed plan to `06-measurement.md`. Add to the build prompt whatever the program must record. Measuring must not collect more personal data than it needs.
5. If the plan needs a **baseline**, remind the user to measure the present state **before** the tool is used, because it cannot be done afterwards.

## Evaluation, after development

1. Read `06-measurement.md`. If there is no plan, design one now and say that a baseline may be missing.
2. Gather results by the planned method. Run what can be run; ask the user for the rest. **Never estimate or invent a value**; write "not measured".
3. Compare with the target and the baseline. Keep to the original targets. If one has changed, show both.
4. Write the results with the date and version to `06-measurement.md`, and a verdict: **helped / partly helped / did not help / cannot be decided**. State the limits, such as a small sample.
5. Propose what to do next: release, adjust, or stop. The user decides.
