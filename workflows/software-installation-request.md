# Software Installation Request

Gets the right approval first, then creates the install task.

**Status:** Working

<img src="../visuals/flow-software.png" alt="Flow: an employee requests software. The manager decides, or the Service Desk if there is no manager. If approved, Desktop Support installs it and the request closes. If rejected, the request closes and the requester is told." width="100%">

## How it works

- **No request gets stuck.** If the person has no manager, the Service Desk group approves instead.
- **The flow waits for the work.** The request closes only after Desktop Support finishes the task.
- **Rejections are explained.** The requester gets a comment and the request closes.

## Tested

| Case | Result |
| :-- | :-- |
| Approved and installed | ✅ Closed Complete |
| Rejected | ✅ Closed Incomplete |
| Approved, not installed yet | ✅ Stays open and waits |

## Next

- Remind approvers who have not answered
- Show the software name and version on the install task

## Look closer

<details>
<summary><b>Form questions and rules</b></summary>
<br>

| Question | Type |
| :-- | :-- |
| Requested for | Reference (User) |
| Device type | Laptop, Desktop or Virtual desktop |
| Software | VS Code, Notepad++, Adobe Acrobat Pro, Microsoft Visio or Other |
| Software name, Vendor website | Shown and mandatory for Other |
| Version | Shown for Other |
| Licence required | Yes or No |
| Business justification | Mandatory |

Choosing **Acrobat Pro** or **Visio** shows a paid software notice and locks the licence answer to Yes.

</details>

<details>
<summary><b>Screens from ServiceNow</b></summary>
<br>

<img src="../media/software-flow-1.png" alt="First half of the flow in Workflow Studio" width="100%">

<img src="../media/software-flow-2.png" alt="Second half of the flow in Workflow Studio" width="100%">

</details>

---

<p align="center"><a href="shared-drive-access.md">← Shared Drive Access</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="../README.md">All workflows</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="guest-wifi-access.md">Guest Wi-Fi Access →</a></p>
