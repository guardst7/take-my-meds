# Scheduling semantics

Schedules describe planned occurrences; actual administration is a separate event. Passing a planned time does not mark it taken. Missing data is not evidence of either use or non-use. A late administration does not silently shift a fixed schedule. Schedule changes are explicit revisions and do not rewrite history.

Store actual event instants in UTC. Preserve the intended local wall-clock time and time-zone context for schedules. Define behavior for daylight-saving gaps/folds, date boundaries, travel, interval schedules, and as-needed records before implementing schedule generation. An actual event may be recorded even when it conflicts with the plan. Do not calculate doses.
