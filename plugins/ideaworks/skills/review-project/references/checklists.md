# Checklists

Skip what the project level does not need, and say so.

## Design gate

- [ ] It is clear what is being built, for whom and why
- [ ] Languages, tools and platforms are chosen, with reasons
- [ ] Features have priorities, and the MVP says what is out of scope
- [ ] The form of the result, its outputs and any API are described
- [ ] A mockup exists and was approved, if there is a UI; icon and logo are ready, if it has its own brand
- [ ] The measurement is planned, and the baseline is measured or scheduled
- [ ] Target users, distribution and installation are described
- [ ] Third-party tools are listed with their licences, which allow the intended use
- [ ] Updates, vulnerability reports and end of support are thought through
- [ ] Personal and sensitive data are listed: what, why, where, how long
- [ ] The build prompt matches the other files

## Report

```markdown
# Review: <project> <version>

| | |
|---|---|
| **Gate** | Design / Release |
| **Date** | YYYY-MM-DD |
| **Level** | Personal / Public / Commercial |
| **Reviewed** | <path, commit> |
| **Compared with** | <definition, or the documentation> |
| **Recommendation** | <one of three> |

## Summary
Two or three sentences.

## Findings
| ID | Priority | Area | Finding | Where | Verified | Recommended fix |
|---|---|---|---|---|---|---|

## Automatic checks
| Check | Result |
|---|---|

## Not reviewed
## User's decision
```

**Priorities:** P1 = fix before release (security hole, loss or leak of data, a broken promise users rely on for safety, breach of a licence, main function does not work) · P2 = fix soon · P3 = improvement.
