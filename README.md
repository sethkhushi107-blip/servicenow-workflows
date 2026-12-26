# ServiceNow Workflows

Six workflows I built in ServiceNow Workflow Studio on a personal developer instance. They cover catalog forms, approvals, fulfilment tasks, decision tables and a custom scripted action.

**[Watch the walkthrough video (MP4)](media/servicenow-workflows-walkthrough.mp4?raw=true)** (about 70 seconds, captions, no sound)



https://github.com/user-attachments/assets/83aa4fcf-2563-4e74-896b-96743489cba7



![Software installation flow](media/software-flow-1.png)

## Workflows

| Workflow | What it does | Status |
| --- | --- | --- |
| [Software Installation Request](workflows/software-installation-request.md) | Gets approval from the manager, or from the Service Desk if there is no manager, then creates an install task | Working |
| [Guest Wi-Fi Access](workflows/guest-wifi-access.md) | Sends visitor Wi-Fi requests to Network Operations and records why longer access is needed | Working |
| [Office Supplies Request](workflows/office-supplies-request.md) | Creates a delivery task and waits until it is done | Working, with a known issue |
| [Incident Task Routing](workflows/incident-task-routing.md) | Uses a decision table to pick the support group from category and region | Working |
| [Date Format Action](workflows/date-format-action.md) | Reusable action that changes `yyyy-MM-dd` to `dd-MM-yyyy` | Working |
| [Shared Drive Access](workflows/shared-drive-access.md) | Requests access to a department drive, with stricter rules for Full Control | In progress |

I have another project in its own repository: [Restore User Access](https://github.com/sethkhushi107-blip/servicenow-restore-user-access), which gives a user's removed roles back in one click.

## What I used

- Workflow Studio flows and a custom action with a script step
- Service Catalog items, variables, variable sets and catalog UI policies
- Approvals, catalog tasks and flow stages
- Decision tables
- A custom table with a reference qualifier

## About this repository

Flows are built in the ServiceNow designer, so each page describes the trigger, steps and conditions needed to rebuild one. The repository does not contain an importable update set. The script is in [`scripts`](scripts/format-date.js).
