# Shared Drive Access

Requests access to a department drive. Full Control needs a second approval.

**Status:** In progress

<img src="../visuals/flow-drive.png" alt="Flow: an employee picks a drive, which is built. Still to do: the manager decides, Full Control also needs the owner group, then access is given and the request closes." width="100%">

## Built so far

- **A drive list** in a custom table with name, path, owner group and department. The form shows active drives only.
- **A smart form.** Temporary access asks for an end date and a justification. Full Control shows a warning and asks for a justification.
- **The first approval step** has been added to the flow.

## Still to do

- [ ] Finish the manager approval, including rejection
- [ ] Add owner group approval for Full Control
- [ ] Create the access task and close the request
- [ ] Connect the flow to the form and test it

## Look closer

<details>
<summary><b>Form questions</b></summary>
<br>

| Question | Notes |
| :-- | :-- |
| Requester details | Requested for, Manager, Department, Location and Cost center |
| Network share | Active drives only |
| Access level | Read, Read/Write or Full Control |
| Access type | Permanent or Temporary |
| End date | For Temporary access |
| Justification | For Temporary access or Full Control |

</details>

<details>
<summary><b>Screens from ServiceNow</b></summary>
<br>

<img src="../media/shared-drive-form.png" alt="Shared drive catalog form" width="100%">

<img src="../media/shared-drive-flow.png" alt="Draft flow in Workflow Studio" width="100%">

</details>

---

<p align="center"><a href="date-format-action.md">← Date Format Action</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="../README.md">All workflows</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="software-installation-request.md">Software Installation Request →</a></p>
