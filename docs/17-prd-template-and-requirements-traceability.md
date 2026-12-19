# PRD Template and Requirements Traceability
Use this template for each distinct product or major capability.

## PRD header
Product/capability; owner; version; status; date; target release; approvers.

## Sections
1. Executive summary and problem.
2. Evidence and source links.
3. Target users, exclusions, and jobs-to-be-done.
4. Goals and measurable outcomes.
5. Non-goals.
6. User journeys and service blueprint.
7. Functional requirements with IDs and priority.
8. Non-functional requirements.
9. Content, source, rights, and review requirements.
10. Data classification and privacy impact.
11. Security and abuse cases.
12. Accessibility and localization.
13. Analytics and metric definitions.
14. Dependencies and integrations.
15. Rollout, support, rollback, and incident response.
16. Risks and open questions.
17. Acceptance criteria and test plan.
18. Approval record.

## Priority definitions
P0: required for safe core use; P1: important but deferrable; P2: future enhancement; Not in scope: explicitly excluded.

## Traceability matrix
| Requirement ID | User need/evidence | Design | API/data | Test | Release gate |
|---|---|---|---|---|---|
| FR-01 | research reference | screen/flow ID | endpoint/entity | test ID | gate |
| NFR-01 | risk/compliance | design token/pattern | control | test ID | gate |

Every P0 requirement must trace to evidence or a documented safety/compliance need, a design, implementation component, and passing test. Untraced requirements are not silently added to scope.
