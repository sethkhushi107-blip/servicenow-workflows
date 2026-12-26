# Office Supplies Request

An employee orders stationery. The flow creates a delivery task and waits until the delivery is done.

**Flow name:** supplies
**Trigger:** Service Catalog
**Status:** Working, with a known issue

![Office supplies form](../media/office-supplies-form.png)
![Office supplies flow](../media/office-supplies-flow.png)

## Flow steps

1. **Create Record:** a request.
2. **Create Record:** a requested item under that request.
3. **Create Record:** a "Deliver office supplies" catalog task.
4. **Wait For Condition:** the task is Closed Complete.
5. **Update Record:** close the requested item and add the work note "supplies delivered".
6. **Update Record:** close the request.

## Catalog form

| Question | Type | Notes |
| --- | --- | --- |
| Item needed | Multiple choice | Notebook, Pen, Stapler, Whiteboard markers, Other |
| Quantity | Text | Mandatory |
| Specify other item | Text | Shown and mandatory when Item needed is Other |
| Delivery floor and desk | Text | Mandatory |
| Additional notes | Multi-line text | |

## Test result

Two orders ran to the end, and the records created by the flow were closed.

## Known issue

ServiceNow already creates a request and requested item when someone orders. This flow creates a second pair and closes those, so the original request stays open. The fix is to use the requested item from the trigger and remove steps 1 and 2. I used that approach in the Guest Wi-Fi and Software Installation flows.

## Next improvements

- Fix the duplicate request
- Assign the task to the group only, not to a fixed person
- Show the item, quantity and desk on the delivery task
