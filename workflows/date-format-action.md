# Date Format Action

A reusable script step that changes the date format in any flow.

**Status:** Working

<img src="../visuals/flow-date.png" alt="Flow: a new incident triggers the flow. Its created date is read. If it has three date parts, they are reordered and written to the log. If not, the flow stops with a clear error." width="100%">

## How it works

| Goes in | Comes out |
| :-- | :-- |
| `2026-12-16 07:50:02` | `16-12-2026 07:50:02` |

```javascript
var raw = String(inputs.source_date || '').trim();
var parts = raw.split(' ');
var d = parts[0].split('-');
```

See the full script in [`format-date.js`](../scripts/format-date.js).

## What I learned

My first version rejected a valid date and ended quietly. The flow showed Complete, but the log had no date. Now the script cleans the input first and throws an error when the date is wrong, so failures are easy to see.

## Next

- Convert the time to the user's time zone
- Check that the day and month are real values

## Look closer

<details>
<summary><b>Screens from ServiceNow</b></summary>
<br>

<img src="../media/date-format-script.png" alt="Script step of the custom action" width="100%">

<img src="../media/date-format-flow.png" alt="Test flow in Workflow Studio" width="100%">

</details>

---

<p align="center"><a href="incident-task-routing.md">← Incident Task Routing</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="../README.md">All workflows</a> &nbsp;&nbsp;|&nbsp;&nbsp; <a href="shared-drive-access.md">Shared Drive Access →</a></p>
