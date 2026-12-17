# System health monitor

The health monitor checks that AI Answers can reach the services it depends on. It
emails the team when one of them stops working, and can take the site offline until it
works again. This page explains what it does and what each email means.

Code: `services/SystemHealthMonitor.js`. Settings: **Settings → Health checks** (the
page also has a short "How health checks work" summary).

## What it checks

- **Database** (DocumentDB)
- **Search** (Canada.ca search and the fallback provider). This fails only when every
  provider fails, because failover keeps answers working while one is down. Each check
  sends one real search to each provider, and Canada.ca checks count toward the daily
  limit.
- **AI model** (Azure OpenAI)

Each check can be turned off on its own. The whole monitor is off by default
(`systemHealth.enabled`).

## How it decides there's a problem

1. **Normal:** it checks everything once every **check interval** (production: 30 minutes).
2. **A check fails:** it checks again every **fast interval** (production: 60 seconds) to
   find out whether the failure is real.
3. **The check passes again:** that failure is forgotten and it goes back to the normal
   interval. A single blip never sends an email.
4. **The same check fails as many times in a row as the failure threshold** (production: 5),
   all within the **failure window** (production: 10 minutes): that's an outage. With the
   production values, a service has to be down for about 4 minutes in a row. If the window
   is too short to fit that many fast checks, the monitor stretches it so an outage can
   still be detected.

A service that fails only some of the time (for example, every other check) never fails
enough checks in a row, so it doesn't trigger an outage. That's deliberate: counting
failures across passing checks is what used to cause long runs of fast checks and alerts
for problems that had already cleared. Watch the dashboards for that kind of problem.

## What happens during an outage

- **If "Automatically disable site on error" is on:** the site is set to unavailable, so
  people see the outage message instead of failed answers. One email goes out, using the
  **outage template**.
- **If it's off:** the site stays up. One email goes out, using the **error template**.
- Either way, it checks every fast interval for the first 30 minutes, then every check
  interval. That keeps a long outage from using up the Canada.ca daily search limit,
  since every search check is a real search.
- It **doesn't send more emails** while the outage lasts, even if another service also
  fails.

## Recovery

When **every** enabled check passes **twice in a row**, the outage is over:

- If the monitor set the site to unavailable, it sets it back to available.
- One "recovered" email goes out, using the error template.

A check that fails between the two passes starts the count again.

### When a person has to turn the site back on

The monitor only turns the site back on if it turned it off itself, and it keeps track of
that in memory. A person has to set **Site status** to available when:

- someone changed the site status during the outage (for example, for maintenance), or
- the server restarted during the outage (for example, a deploy).

If a person sets the site back to available while a service is still failing, the monitor
treats that as their decision and starts counting failures from zero. If the service keeps
failing, a new outage starts after the threshold is reached again.

If a service starts failing while the site is already unavailable (for example, during
maintenance), the monitor sends the error email and leaves the site alone. If a person then
sets the site to available while that service is still failing, and auto-disable is on,
the monitor takes the site down at the next check.

## The emails

All emails go to **Alert recipients**. If no template ID is set, that email isn't sent.

| Email | Template | When |
|---|---|---|
| Outage | Outage template | Site set to unavailable |
| Error | Error template | Outage detected, site left up (auto-disable off, or the site was already unavailable) |
| Recovered | Error template | Every check passed twice in a row after an outage |

The error template is also used for two other alerts: the anonymous chat budget running
out, and the Canada.ca daily search limit being reached.

### GC Notify template fields

Outage template: `environment`, `service`, `serviceName`, `cause`, `errorMessage`,
`count`, `windowSeconds`, `siteStatus`.

Error template: `environment`, `service`, `serviceName`, `cause`, `errorMessage`,
`count`, `interval`, `status`.

- `status` is `error` or `recovered`. Use it in the subject line so a recovered email
  can't be mistaken for a new problem, for example: `AI Answers ((environment)): ((service)) ((status))`.
- `errorMessage` is a full sentence for both kinds of email. For a recovery it says
  whether the site was set back to available.
- `interval` is in seconds. For an error it's the failure window. For a recovery it's
  the fast interval.

## Settings

| Setting | Unit | Default | Production | Allowed |
|---|---|---|---|---|
| Check interval (`systemHealth.intervalMinutes`) | minutes | 30 | 30 | 1–1440 |
| Fast interval (`systemHealth.fastIntervalSeconds`) | seconds | 30 | 60 | 1–3600 |
| Failure window (`systemHealth.failureWindowMinutes`) | minutes | 5 | 10 | 1–1440 |
| Failure threshold (`systemHealth.failureThreshold`) | failed checks in a row | 5 | 5 | 1 or more |

To watch a problem more closely, lower the check interval for a while, then set it back.
