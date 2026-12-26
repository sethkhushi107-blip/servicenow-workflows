# Incident Task Routing

Uses a decision table to pick the support group.

**Status:** Working

<img src="../visuals/flow-routing.png" alt="Flow: an incident task is created or updated. Its category and region go into a decision table. America goes to the America Support Group and EMEA goes to the UK Support Group. The task is assigned and a work note is added." width="100%">

## How it works

- **Rules live outside the flow.** A new region or group is a new row in the table, not another branch.
- **The first matching rule wins,** and the flow sets the assignment group from it.

| Category | America | EMEA |
| :-- | :-- | :-- |
| **Software** | America Support Group | UK Support Group |
| **Hardware** | America Support Group | UK Support Group |

## Tested

| Case | Result |
| :-- | :-- |
| Software, America | ✅ America Support Group |
| Software, EMEA | ✅ UK Support Group |
| Hardware rules | Not tested yet |

**Known limit:** the flow runs once per task, so later changes to the category or region do not move it.

## Next

- Add a default group for tasks that match no rule
- Route again when the category or region changes

## Look closer

<details>
<summary><b>Screens from ServiceNow</b></summary>
<br>

<img src="../media/routing-flow.png" alt="Routing flow in Workflow Studio" width="100%">

<img src="../media/routing-decision-table.png" alt="The four decision table rules" width="100%">

</details>

---

<p align="center"><a href="office-supplies-request.md">← Office Supplies Request</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="../README.md">All workflows</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="date-format-action.md">Date Format Action →</a></p>
