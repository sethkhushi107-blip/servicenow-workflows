# Date Format Action

A reusable custom action that changes a date from `yyyy-MM-dd` to `dd-MM-yyyy` and keeps the time if there is one.

**Action name:** Custom Action Demo STP
**Test flow:** test my custom action
**Status:** Working

![Script step](../media/date-format-script.png)

## Input and output

| | Name | Type | Example |
| --- | --- | --- | --- |
| Input | `input_date` | String | `2026-12-16 07:50:02` |
| Output | `result_date` | String | `16-12-2026 07:50:02` |

The script is in [`scripts/format-date.js`](../scripts/format-date.js).

## Test flow

![Test flow](../media/date-format-flow.png)

1. **Trigger:** an incident is created.
2. **Custom Action Demo STP:** receives the incident's created date.
3. **Log:** writes the new date to the log.

## What I learned

In the first version, the date check rejected a valid date and the script returned without an error. The flow showed Complete, but the log had no date. The script now turns the input into a clean string and throws an error if the date is wrong, so a failure is easy to see.

## Next improvements

- Convert the time from UTC to the user's time zone
- Check that the day and month are real values
