# Guest Wi-Fi Access

Tracks visitor Wi-Fi access from request to close.

**Status:** Working

<img src="../visuals/flow-wifi.png" alt="Flow: a host requests visitor Wi-Fi. If access is needed for more than 7 days, the reason is added to the work notes. Network Operations sets up access, then the request closes." width="100%">

## How it works

- **Longer access needs a reason.** Ticking "more than 7 days" makes the justification mandatory, and the flow copies it to the work notes.
- **The right team gets the job.** Network Operations receives a task with the visitor's name and dates.
- **Progress is visible.** The request moves through three stages: Request received, Fulfillment and Completed.

## Tested

| Case | Result |
| :-- | :-- |
| One request from start to finish | ✅ Task and requested item closed |

## Next

- Work out the 7 days from the dates
- Make the dates mandatory and check their order

## Look closer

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
<summary><b>Screen from ServiceNow</b></summary>
<br>

<img src="../media/wifi-flow.png" alt="Guest Wi-Fi flow in Workflow Studio" width="100%">

</details>

---

<p align="center"><a href="software-installation-request.md">← Software Installation Request</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="../README.md">All workflows</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="office-supplies-request.md">Office Supplies Request →</a></p>
