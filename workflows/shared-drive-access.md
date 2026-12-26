# Shared Drive Access

An employee requests access to a department's shared drive. Full Control needs an extra approval.

**Flow name:** Shared Drive Access Flow
**Trigger:** Service Catalog
**Status:** In progress. The form is ready, but the flow is a draft and is not connected to the form yet.

![Shared drive form](../media/shared-drive-form.png)

## Built so far

**Custom table:** `u_network_shareable`

| Field | Type |
| --- | --- |
| Name | String |
| Path | String |
| Owner group | Reference (Group) |
| Department | Reference (Department) |
| Active | True/False, true by default |

**Catalog form**

| Question | Type | Notes |
| --- | --- | --- |
| Requester details | Variable set | Requested for, Manager, Department, Location, Cost center |
| Network share | Reference | Shows active drives only |
| Access level | Select box | Read, Read/Write, Full Control |
| Access type | Select box | Permanent, Temporary |
| End date | Date | Shown and mandatory for Temporary access |
| Justification | Multi-line text | Shown and mandatory for Temporary access or Full Control |

Choosing Full Control also shows a warning about what it allows.

**Flow**

![Shared drive flow](../media/shared-drive-flow.png)

The manager approval step has been added but is not finished.

## Still to do

- [ ] Finish the manager approval, including the rejected path
- [ ] Add owner group approval for Full Control
- [ ] Create the task to give access and close the request
- [ ] Connect the flow to the catalog item and test it
