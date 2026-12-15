# Add it to your application

Three places to change, and then one step where each action ends.

## 1. Add the dependency

{{dep}}

Until 1.0.0 is released, add this inside `<repositories>` too:

{{repo}}

The `<mule>` element needs the namespace too. If you write the XML by hand, add it, and add the pair to the `xsi:schemaLocation` that is already there:

```text
xmlns:tenavu-audit="http://tenavu.com/schema/mule/tenavu-audit"

http://tenavu.com/schema/mule/tenavu-audit http://tenavu.com/schema/mule/tenavu-audit/current/mule-tenavu-audit.xsd
```

## 2. Configure the connector

Once, with your other global elements:

{{config-small}}

## 3. Say which environment it is

In the properties file of each environment:

{{env-local}}

tenavu-logger and tenavu-errors read the same property, so you set it only once.

> **Do not forget this one.** Without it the application does not deploy.

On CloudHub, set it in the properties file of that environment or [in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props). The connector asks for nothing else: deploy the application as you do today, with MuleSoft's guide, [in Runtime Manager](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-shared-space) or [with Maven](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2).

## 4. Keep who asked

At the start of the flow, right after the listener:

{{keep-client}}

After a call to another system, the headers can be of another answer. [Why this matters](who-did-it.md#keep-it-at-the-start).

## 5. Record the action

Right after the action is done:

{{success}}

| Field | What to put |
|---|---|
| `action` | What was done, such as `authorise` or `cancel` |
| `resourceType` | The kind of record, such as `payment` |
| `outcome` | `success`, `failure` or `denied` |
| `resourceId` | The number of the record |
| `businessKey` | The order that everything else is about. Often the same number |
| `clientId` | The variable of step 4 |

The first three are required. The step returns nothing, and your payload stays as it was.

This one records only what worked. [Record the three outcomes](three-outcomes.md) shows the rest.
