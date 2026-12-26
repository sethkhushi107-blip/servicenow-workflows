# Guest Wi-Fi Access

A host requests Wi-Fi for a visitor. Network Operations gets a task with the visitor's name and dates.

**Flow name:** wifi access
**Trigger:** Service Catalog
**Status:** Working

![Guest Wi-Fi flow](../media/wifi-flow.png)

## Flow steps

| Stage | Step |
| --- | --- |
| Request received | **Get Catalog Variables** reads the visitor details, dates and justification |
| Request received | **If** access is needed for more than 7 days, add the justification to the work notes |
| Fulfillment | **Create Catalog Task** for Network Operations and wait for it to close |
| Completed | **Update Record** sets the requested item to Closed Complete |

## Catalog form

| Question | Type | Mandatory |
| --- | --- | --- |
| Host | Reference (User) | No |
| Visitor full name | Text | Yes |
| Visitor company | Text | Yes |
| Visitor email | Email | Yes |
| Access start, Access end | Date | No |
| Access needed for more than 7 days | Checkbox | No |
| Justification | Multi-line text | Only when the checkbox is ticked |

A catalog UI policy shows the justification and makes it mandatory when the checkbox is ticked.

## Test result

One request ran from start to finish. The Network Operations task and the requested item both ended as Closed Complete.

## Next improvements

- Work out the 7 days from the dates instead of using a checkbox
- Make the access dates mandatory and check that the end is after the start
- Add an approval for longer access
