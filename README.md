# ServiceNow Workflows

Six automations I built in Workflow Studio on a personal ServiceNow developer instance. Everything is on this page: the video, how each flow works, and real screens from ServiceNow.

https://github.com/user-attachments/assets/83aa4fcf-2563-4e74-896b-96743489cba7

| Workflow | What it does | Status |
| :-- | :-- | :-- |
| **[Software Installation Request](#software-installation-request)** | Gets the right approval first, then creates the install task. | ✅ Working |
| **[Guest Wi-Fi Access](#guest-wi-fi-access)** | Tracks visitor Wi-Fi access from request to close. | ✅ Working |
| **[Office Supplies Request](#office-supplies-request)** | Creates a delivery task and waits until it is done. | ⚠️ Known issue |
| **[Incident Task Routing](#incident-task-routing)** | Uses a decision table to pick the support group. | ✅ Working |
| **[Date Format Action](#date-format-action)** | A reusable script step that changes the date format in any flow. | ✅ Working |
| **[Shared Drive Access](#shared-drive-access)** | Requests access to a department drive. Full Control needs a second approval. | 🚧 In progress |

---

## Software Installation Request

Gets the right approval first, then creates the install task.

<img src="images/software-installation-request.png" alt="Flow: an employee requests software. The manager decides, or the Service Desk if there is no manager. If approved, Desktop Support installs it and the request closes. If rejected, the request closes and the requester is told. Below the diagram are two screens from ServiceNow." width="100%">

### How it works

- **No request gets stuck.** If the person has no manager, the Service Desk group approves instead.
- **The flow waits for the work.** The request closes only after Desktop Support finishes the task.
- **Rejections are explained.** The requester gets a comment and the request closes.

### Tested

| Case | Result |
| :-- | :-- |
| Approved and installed | ✅ Closed Complete |
| Rejected | ✅ Closed Incomplete |
| Approved, not installed yet | ✅ Stays open and waits |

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
<summary><b>Next improvements</b></summary>
<br>

- Remind approvers who have not answered
- Show the software name and version on the install task

</details>

---

## Guest Wi-Fi Access

Tracks visitor Wi-Fi access from request to close.

<img src="images/guest-wifi-access.png" alt="Flow: a host requests visitor Wi-Fi. If access is needed for more than 7 days, the reason is added to the work notes. Network Operations sets up access, then the request closes. Below the diagram are two screens from ServiceNow." width="100%">

### How it works

- **Longer access needs a reason.** Ticking "more than 7 days" makes the justification mandatory, and the flow copies it to the work notes.
- **The right team gets the job.** Network Operations receives a task with the visitor's name and dates.
- **Progress is visible.** The request moves through three stages: Request received, Fulfillment and Completed.

### Tested

| Case | Result |
| :-- | :-- |
| One request from start to finish | ✅ Task and requested item closed |

<details>
<summary><b>Form questions</b></summary>
<br>

| Question | Mandatory |
| :-- | :-- |
| Host | No |
| Visitor full name | Yes |
| Visitor company | Yes |
| Visitor email | Yes |
| Access start, Access end | No |
| Access needed for more than 7 days | No |
| Justification | When more than 7 days is ticked |

</details>

<details>
<summary><b>Next improvements</b></summary>
<br>

- Work out the 7 days from the dates
- Make the dates mandatory and check their order

</details>

---

## Office Supplies Request

Creates a delivery task and waits until it is done.

<img src="images/office-supplies-request.png" alt="Flow: an employee orders supplies. The flow creates a request and item, creates a delivery task, waits for delivery, then closes the request and item it created. Below the diagram are two screens from ServiceNow." width="100%">

### How it works

- **Delivery is tracked.** The flow creates a "Deliver office supplies" task and waits until it is closed.
- **Records close by themselves.** After delivery, the flow closes the item and request it created.

> [!WARNING]
> **Known issue:** ServiceNow already creates a request for every order, but this flow makes a second one and closes that. The original stays open. The fix is to use the item from the trigger, as the Wi-Fi and Software flows do.

### Tested

| Case | Result |
| :-- | :-- |
| Two orders from start to finish | ✅ Records made by the flow closed |
| Original request | ❌ Stays open |

<details>
<summary><b>Form questions</b></summary>
<br>

| Question | Notes |
| :-- | :-- |
| Item needed | Notebook, Pen, Stapler, Whiteboard markers or Other |
| Specify other item | Shown and mandatory for Other |
| Quantity | Mandatory |
| Delivery floor and desk | Mandatory |
| Additional notes | Optional |

</details>

<details>
<summary><b>Next improvements</b></summary>
<br>

- Fix the duplicate request
- Show the item, quantity and desk on the delivery task

</details>

---

## Incident Task Routing

Uses a decision table to pick the support group.

<img src="images/incident-task-routing.png" alt="Flow: an incident task is created or updated. Its category and region go into a decision table. America goes to the America Support Group and EMEA goes to the UK Support Group. The task is assigned and a work note is added. Below the diagram are two screens from ServiceNow." width="100%">

### How it works

- **Rules live outside the flow.** A new region or group is a new row in the table, not another branch.
- **The first matching rule wins,** and the flow sets the assignment group from it.

| Category | America | EMEA |
| :-- | :-- | :-- |
| **Software** | America Support Group | UK Support Group |
| **Hardware** | America Support Group | UK Support Group |

### Tested

| Case | Result |
| :-- | :-- |
| Software, America | ✅ America Support Group |
| Software, EMEA | ✅ UK Support Group |
| Hardware rules | Not tested yet |

**Known limit:** the flow runs once per task, so later changes to the category or region do not move it.


<details>
<summary><b>Next improvements</b></summary>
<br>

- Add a default group for tasks that match no rule
- Route again when the category or region changes

</details>

---

## Date Format Action

A reusable script step that changes the date format in any flow.

<img src="images/date-format-action.png" alt="Flow: a new incident triggers the flow. Its created date is read. If it has three date parts, they are reordered and written to the log. If not, the flow stops with a clear error. Below the diagram are two screens from ServiceNow." width="100%">

### How it works

| Goes in | Comes out |
| :-- | :-- |
| `2026-12-16 07:50:02` | `16-12-2026 07:50:02` |

```javascript
var raw = String(inputs.source_date || '').trim();
var parts = raw.split(' ');
var d = parts[0].split('-');
```

See the full script in [`format-date.js`](scripts/format-date.js).

### What I learned

My first version rejected a valid date and ended quietly. The flow showed Complete, but the log had no date. Now the script cleans the input first and throws an error when the date is wrong, so failures are easy to see.


<details>
<summary><b>Next improvements</b></summary>
<br>

- Convert the time to the user's time zone
- Check that the day and month are real values

</details>

---

## Shared Drive Access

Requests access to a department drive. Full Control needs a second approval.

<img src="images/shared-drive-access.png" alt="Flow: an employee picks a drive, which is built. Still to do: the manager decides, Full Control also needs the owner group, then access is given and the request closes. Below the diagram are two screens from ServiceNow." width="100%">

### Built so far

- **A drive list** in a custom table with name, path, owner group and department. The form shows active drives only.
- **A smart form.** Temporary access asks for an end date and a justification. Full Control shows a warning and asks for a justification.
- **The first approval step** has been added to the flow.

### Still to do

- [ ] Finish the manager approval, including rejection
- [ ] Add owner group approval for Full Control
- [ ] Create the access task and close the request
- [ ] Connect the flow to the form and test it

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

---

## More of my work

**[Restore User Access](https://github.com/sethkhushi107-blip/servicenow-restore-user-access)** gives a user's removed roles back in one click.
