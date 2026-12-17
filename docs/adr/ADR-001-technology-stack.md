
# ADR-001: Web Application Technology Stack

- **Status:** Approved
- **Date:** 2026-11-24
- **Issue:** #25 — M2-04: Research and Develop Architecture Decision Records
- **Decision owners:** Project team
- **Reviewers** Kwame Mensah Anni, Michael Anarfo

The portal will support students, companies, academic and workplace supervisors, and department administrators. Its workflows include authentication and role-based access, opportunity publishing, applications, placements, document handling, logbooks, evaluations, notifications, and reporting.

The project needs a stack that the team can learn and maintain within the capstone schedule, supports a responsive web interface and a well-defined API, and can be tested and containerised. The repository README identifies React with TypeScript, Node.js with Express, REST, and Docker as the proposed starting direction. It also says the final stack is not yet approved. This ADR records a recommendation for team consideration; it does not represent an implementation or stakeholder approval.

### Decision drivers

- Fit with the team’s existing skills and available development time.
- Maintainability, testability, and separation of concerns.
- Support for browser-based interfaces and documented API contracts.
- Compatibility with the project’s planned Docker-based development workflow.
- Suitability for role-based workflows and handling sensitive personal information.
- Availability of documentation and community support.
- Avoiding unnecessary infrastructure and operational complexity.

## Alternatives considered

| Alternative                                                                     | Advantages                                                                                                                                                                                                                                                                   | Disadvantages and risks                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **React + TypeScript frontend; Node.js + Express + TypeScript API; REST** | Aligns with the repository’s proposed stack. TypeScript can be used across client and server, reducing language switching. The ecosystem supports web interfaces, API testing, and containerised deployment. REST is broadly understood and can be documented with OpenAPI. | The team must agree on project structure, validation, authentication, error handling, and API conventions; Express does not impose these choices. Shared language does not automatically ensure shared types or correct access control. Dependency selection and maintenance require care. |
| **Vue + TypeScript frontend; Django + Python API; REST**                  | Django provides an established, integrated web framework and administrative capabilities. Python has a broad ecosystem and can be approachable for some team members.                                                                                                        | Requires the team to work across TypeScript and Python. Django’s conventions and built-in capabilities may add learning or setup work if the team has little Django experience.                                                                                                           |
| **Angular + TypeScript frontend; Spring Boot + Java API; REST**           | Strong conventions, mature tooling, and established patterns for larger applications. TypeScript is used in the client, while Java has a mature server ecosystem.                                                                                                            | More framework and language concepts to learn if the team lacks experience. The additional structure may increase initial setup and implementation effort for a capstone-sized project.                                                                                                    |

## Comparison

| Criterion                                  | React + Node/Express       | Vue + Django               | Angular + Spring Boot      |
| ------------------------------------------ | -------------------------- | -------------------------- | -------------------------- |
| Fit with current repository proposal       | High                       | Low                        | Low                        |
| One primary language across client and API | High (TypeScript)          | Low                        | Low                        |
| Framework conventions out of the box       | Moderate                   | High                       | High                       |
| Team learning and setup risk               | Depends on team experience | Depends on team experience | Depends on team experience |
| API and testing ecosystem                  | Suitable                   | Suitable                   | Suitable                   |
| Operational complexity for this project    | Moderate                   | Moderate                   | Moderate to high           |

This comparison is qualitative. The project has not yet established team skill levels or benchmarked these alternatives. The team should review the assessment against its actual experience before confirming a decision.

## Decision

**Recommend React with TypeScript for the web client and Node.js with Express and TypeScript for the API, using REST and documenting the API contract with OpenAPI.**

This recommendation is based primarily on alignment with the repository’s stated starting direction and the potential to use TypeScript across the client and API. It avoids introducing a second application language while leaving implementation details—such as the specific validation, logging, authentication, and testing libraries—to separately reviewed technical decisions.

## Consequences

### Positive

- The team can use TypeScript in both the client and API codebases.
- The API can be developed and tested independently from the user interface.
- REST and OpenAPI provide a shared contract that can be reviewed and tested.
- The recommendation is consistent with the direction already described in the README.

### Negative and trade-offs

- Express leaves important conventions to the team; undocumented or inconsistent choices could reduce maintainability.
- Using TypeScript in both applications does not by itself prevent API contract drift.
- The team will need to establish agreed standards for input validation, error responses, authentication, logging, and dependency updates.
- The recommendation may not be the best fit if team skills, course requirements, or deployment constraints favour another stack.

## Risks and mitigations

| Risk                                                                        | Mitigation                                                                                               |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| The team chooses libraries without agreeing on conventions.                 | Record and review implementation conventions before adding cross-cutting infrastructure.                 |
| API types or documentation drift from actual behaviour.                     | Maintain an OpenAPI contract and validate it through review and automated checks where practical.        |
| Sensitive information is exposed through application or API errors.         | Apply role-based authorisation, avoid returning unnecessary personal data, and test unauthorised access. |
| The recommended stack conflicts with team capability or course constraints. | Confirm team experience and project constraints during ADR review; revise this ADR if needed.            |
| Dependencies become outdated or vulnerable.                                 | Use dependency auditing and update dependencies through reviewed changes.                                |

## Validation and review

This checklist leads the team to **Accept:**

- [ ] Confirm the recommendation against team skills and course constraints.
- [ ] Discuss the alternatives and trade-offs with the team.
- [ ] Record reviewers, the discussion date, and any requested changes.
- [ ] Confirm the API documentation and testing approach are appropriate.
- [ ] Update this ADR if the team selects a different stack.
