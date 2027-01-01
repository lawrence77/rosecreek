# Rose Creek documentation

Before changing code, check `documentation/` for relevant decisions, setup instructions, and runbooks. Follow existing procedures when they apply. Update affected documentation in the same pull request as the change.

## Where to write

- **[Architecture decision records](documentation/adrs/)** explain why we chose a design. For significant decisions, record the status, context, alternatives, choice, and trade-offs. Mark proposals as proposed until agreed. Link replacement decisions to the ADRs they supersede. Include diagrams or descriptions of components, interfaces, and data flow when they help explain the decision.
- **[Infrastructure](documentation/infrastructure/)** records what Rose Creek uses and where it is managed. Keep one file per resource or external service, such as a domain, hosting provider, database or email service. Record confirmed status, public identifiers, ownership and renewal details when known. Link to related decisions and runbooks. Keep credentials, payment details and private contact information out of the repository.
- **[Setup](documentation/setup/)** explains how to prepare an environment. Cover local development, running Nx locally, and CI configuration. Include prerequisites, commands, and a check that confirms the environment works. Identify any planned steps.
- **[Runbooks](documentation/runbooks/)** explain how to repeat a task. When establishing a process such as adding a unit test or lint check, creating a folder, or generating an Angular component, write or update a runbook another contributor can follow.

## Make procedures repeatable

Give each runbook a task-based title. State when to use it, link to required setup, and specify the working directory. List the steps in order, explain placeholders, and show how to verify the result. Include recovery steps for known failures.

Check commands against the current workspace and run them when safe. Flag unverified steps. Link to shared instructions instead of duplicating them.
