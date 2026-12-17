
# ADR-002: Application Architecture Style

- **Status:** Approved
- **Date:** 2026-11-24
- **Issue:** #25 — M2-04: Research and Develop Architecture Decision Records
- **Decision owners:** Project team
- **Reviewers:** Kwame Mensah Anni, Michael Anarfo, Matthew Cecil

## Context

The portal has distinct areas of responsibility, including authentication and access control, companies and opportunities, applications, placements, logbooks, supervision, reporting, and notifications. The README calls for a modular application architecture and separation of concerns. The repository is a monorepo, but no production application structure or deployment topology has been established yet.

The project needs clear boundaries that help contributors work independently and test business workflows. It also needs to remain practical for a capstone team to build, run, and deploy. This ADR evaluates architectural styles; it does not prescribe a final directory layout or claim that the application has already been implemented.

### Decision drivers

- Clear ownership and boundaries for business capabilities.
- Low coupling and high cohesion.
- Straightforward local development, testing, and deployment.
- Support for transactions and workflows spanning related capabilities.
- Ability to evolve without premature infrastructure complexity.
- Suitability for a small team and the project’s current scope.
- Safe handling of authentication and role-based access control.

## Alternatives considered

| Alternative                                                                                                                                         | Advantages                                                                                                                                                                                                                                           | Disadvantages and risks                                                                                                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Modular monolith**: one API application organised into business modules with explicit boundaries; web client remains a separate application | Simple to run and deploy compared with a distributed service system. Modules can be tested independently and may be extracted later if evidence justifies it. A single API can handle workflows and transactions without inter-service coordination. | Requires discipline to maintain module boundaries. A monolith can become tightly coupled if modules directly depend on one another’s internals. Scaling individual modules independently is limited.                                                            |
| **Layered monolith**: one application organised mainly by technical layers, such as routes/controllers, services, and data access             | Familiar and easy to explain. Shared technical patterns can be introduced early. The number of deployable units remains small.                                                                                                                       | Business logic for one capability can become spread across many technical layers. Without business boundaries, changes to one workflow may affect unrelated areas.                                                                                               |
| **Microservices**: independently deployable services organised around business capabilities                                                   | Services can be deployed and scaled independently. Teams can make some service-level technology choices independently. Failure and ownership boundaries can be explicit when the system and organisation justify them.                               | Adds network communication, service discovery, distributed tracing, deployment coordination, and cross-service failure modes. Data consistency and transactions become more complex. These costs may be disproportionate for the current team and project scope. |

## Comparison

| Criterion                               | Modular monolith             | Layered monolith | Microservices |
| --------------------------------------- | ---------------------------- | ---------------- | ------------- |
| Initial implementation and operations   | Low to moderate              | Low              | High          |
| Explicit business capability boundaries | High, if enforced            | Low to moderate  | High          |
| Cross-workflow transaction simplicity   | High                         | High             | Low           |
| Independent deployment and scaling      | Low                          | Low              | High          |
| Infrastructure and debugging burden     | Low to moderate              | Low              | High          |
| Fit for current team and project stage  | High, subject to team review | Moderate         | Low           |

The comparison is based on the project’s current stated scope and team context, not on production measurements. A future change in scale, independent team ownership, or operational requirements could justify revisiting it.

## Decision

**Recommend a modular monolith for the API, with business-capability modules and explicit dependency boundaries. Keep the web client as a separate application in the repository.**

Initial API modules may correspond to capabilities already identified in the README, such as authentication, opportunities, applications, placements, logbooks, supervision, reporting, and notifications. These are candidate boundaries, not a commitment to create a separate deployment for every module.

Modules should expose intentional interfaces and should not reach into other modules’ internal implementation. Cross-module workflows should use documented application-level interfaces and be covered by tests. The team should choose the concrete folder structure and dependency rules during implementation planning.

## Consequences

### Positive

- The team can maintain one deployable API while keeping business responsibilities understandable.
- Related workflows can use direct application calls and database transactions where appropriate.
- Modules can be tested in isolation and through integration tests.
- The architecture can evolve without taking on distributed-system operations from the outset.

### Negative and trade-offs

- Module boundaries depend on team discipline and review; the style does not enforce them automatically.
- The API is deployed as a unit, so a change to one module may require redeploying the API.
- Scaling individual capabilities independently is not an initial option.
- A modular monolith is not automatically easy to split into services later; extraction would require deliberate interface and data-boundary work.

## Risks and mitigations

| Risk                                                                      | Mitigation                                                                                                                        |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Modules become coupled through direct access to one another’s internals. | Define module interfaces and include dependency-boundary checks in code review.                                                   |
| Shared code becomes a catch-all dependency.                               | Keep shared utilities small and require a clear reason before adding cross-module abstractions.                                   |
| Authentication or authorisation rules are implemented inconsistently.     | Centralise shared security mechanisms while requiring each capability to enforce its own resource-level authorisation.            |
| The architecture is split into services prematurely.                      | Reconsider service extraction only when independent deployment, scaling, ownership, or reliability needs are demonstrated.        |
| A single API becomes difficult to change as the project grows.            | Review module cohesion and coupling during implementation; revise this ADR if evidence shows the structure is no longer suitable. |

## Validation and review

The team run this checklist before changing the status to **Accepted**, 

- [ ] Discuss the options and operational trade-offs with the team.
- [ ] Confirm that the proposed module boundaries reflect the approved requirements.
- [ ] Agree how module dependencies and cross-module workflows will be reviewed.
- [ ] Record reviewers, the discussion date, and any requested changes.
- [ ] Revisit the decision if independent deployment or scaling becomes a demonstrated requirement.
