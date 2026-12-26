# Incident Task Routing

Assigns an incident task to the right support group using a decision table.

**Flow name:** Decision Table FD
**Trigger:** Incident Task created or updated
**Status:** Working

![Routing flow](../media/routing-flow.png)

## Flow steps

1. **Make a decision:** sends the task's category and region to the `Demo` decision table and uses the first rule that matches.
2. **Update Record:** sets the assignment group from the answer and adds a work note.

## Decision table

| Category | Region | Assignment group |
| --- | --- | --- |
| Software | America | America Support Group |
| Software | EMEA | UK Support Group |
| Hardware | America | America Support Group |
| Hardware | EMEA | UK Support Group |

![Decision table rules](../media/routing-decision-table.png)

## Why a decision table

The rules stay outside the flow. A new region or group means adding a row, not another If branch.

## Test result

| Category | Region | Assigned to |
| --- | --- | --- |
| Software | America | America Support Group |
| Software | EMEA | UK Support Group |

Both results match the decision table. The two hardware rules have not been tested yet.

## Known limit

The trigger is set to run once per task. If someone changes the category or region later, the task is not routed again.

## Next improvements

- Set a default group for tasks that match no rule
- Route the task again when its category or region changes
- Test the hardware rules
