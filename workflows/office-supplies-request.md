# Office Supplies Request

Creates a delivery task and waits until it is done.

**Status:** Known issue

<img src="../visuals/flow-supplies.png" alt="Flow: an employee orders supplies. The flow creates a request and item, creates a delivery task, waits for delivery, then closes the request and item it created." width="100%">

## How it works

- **Delivery is tracked.** The flow creates a "Deliver office supplies" task and waits until it is closed.
- **Records close by themselves.** After delivery, the flow closes the item and request it created.

> [!WARNING]
> **Known issue:** ServiceNow already creates a request for every order, but this flow makes a second one and closes that. The original stays open. The fix is to use the item from the trigger, as the Wi-Fi and Software flows do.

## Tested

| Case | Result |
| :-- | :-- |
| Two orders from start to finish | ✅ Records made by the flow closed |
| Original request | ❌ Stays open |

## Next

- Fix the duplicate request
- Show the item, quantity and desk on the delivery task

## Look closer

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
<summary><b>Screens from ServiceNow</b></summary>
<br>

<img src="../media/office-supplies-form.png" alt="Office supplies catalog form" width="100%">

<img src="../media/office-supplies-flow.png" alt="Office supplies flow in Workflow Studio" width="100%">

</details>

---

<p align="center"><a href="guest-wifi-access.md">← Guest Wi-Fi Access</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="../README.md">All workflows</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="incident-task-routing.md">Incident Task Routing →</a></p>
