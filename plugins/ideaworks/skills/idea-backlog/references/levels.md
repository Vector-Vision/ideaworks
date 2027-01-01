# Project levels

The level keeps the process in proportion. Propose the lowest one that fits; the user decides and can change it later.

- **Personal**: for the user alone, or a few people they know.
- **Public**: published for others free of charge, or used inside an organization.
- **Commercial**: sold, or part of paid work or a paid service.

| Area | Personal | Public | Commercial |
|---|---|---|---|
| Definition, technology, result | Short | Full | Full |
| Mockup, if there is a UI | Optional | Yes | Yes |
| Measurement | 1-3 measures | Yes | Yes, with a baseline |
| Target users and distribution | No | Yes | Yes |
| Installer and updates | Optional | Yes | Yes |
| Code signing | No | Consider | Yes, if it is installed |
| Maintenance, licences, life cycle | Licences of dependencies | Yes | Yes, with end of support |
| Design gate | Offer | Recommend | Recommend strongly |
| Code review | Recommend | Recommend | Recommend strongly |
| Security review | Recommend if it handles secrets, personal data or the network | Recommend | Recommend strongly |
| Review of the app as a whole | If it handles other people's data | Recommend | Recommend strongly |

If a Personal project processes other people's personal data, or is published, say that a higher level fits better.

## Topics for `07-distribution.md`

- **Code signing.** Decide by how the app is distributed, not only by whether it is sold: systems may warn about or block unsigned downloaded apps. Look up the current rules, prices and availability in the user's country. Signing costs money, so it can wait until release.
- **Law.** Selling or publishing software can bring duties on product security, personal data, consumers or AI. In the EU check at least the Cyber Resilience Act, GDPR and the AI Act. Look up the current state, cite the source, and say that this is not legal advice.
- **Maintenance.** Third-party tools and their licences, who updates them and how often, how users get updates, how vulnerabilities are reported, and what happens to users' data when support ends.
