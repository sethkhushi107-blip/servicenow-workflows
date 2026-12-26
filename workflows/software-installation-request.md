# Software Installation Request

An employee asks for software. The right person approves it, Desktop Support installs it, and the request closes by itself.

**Flow name:** Software Installation Request Fulfillment
**Trigger:** Service Catalog
**Status:** Working

![First half of the flow](../media/software-flow-1.png)
![Second half of the flow](../media/software-flow-2.png)

## Flow steps

1. **Get Catalog Variables:** reads `requested_for`.
2. **If the person has a manager:** ask the manager for approval.
3. **Else:** ask the Service Desk group for approval, so the request does not get stuck.
4. **If approved:** create a catalog task for Desktop Support, wait for it to close, then set the requested item to Closed Complete.
5. **Else if rejected:** set the requested item to Closed Incomplete and add the comment "Your software installation request was rejected."

## Catalog form

| Question | Type | Notes |
| --- | --- | --- |
| Requested for | Reference (User) | |
| Device type | Select box | Laptop, Desktop, Virtual desktop |
| Software | Select box | VS Code, Notepad++, Adobe Acrobat Pro, Microsoft Visio, Other |
| Software name, Vendor website | Text and URL | Shown and mandatory when Software is Other |
| Version | Text | Shown when Software is Other |
| Licence required | Yes / No | |
| Business justification | Multi-line text | Mandatory |

**UI policies**

- Choosing **Other** shows the extra software fields.
- Choosing **Acrobat Pro** or **Visio** shows a paid software notice and locks the licence question to Yes.

## Test results

| Case | Approval | Result |
| --- | --- | --- |
| Approved and installed | Approved | Closed Complete |
| Rejected | Rejected | Closed Incomplete |
| Approved, install not finished | Approved | Stays open and waits for the task |

## Next improvements

- Add a due date or reminder for approvals that nobody answers
- Include the software name and version in the install task
