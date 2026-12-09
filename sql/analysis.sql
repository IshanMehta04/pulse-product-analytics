-- SQLite: import sample JSON with SQLite JSON1 where available, or insert rows into events.
CREATE TABLE IF NOT EXISTS events(user TEXT NOT NULL, segment TEXT NOT NULL, event TEXT NOT NULL, date TEXT NOT NULL);
-- Event frequency
SELECT event, COUNT(*) AS events, COUNT(DISTINCT user) AS distinct_users FROM events GROUP BY event ORDER BY events DESC;
-- Ordered day-level funnel; duplicate events do not duplicate people.
WITH signup AS (SELECT user, MIN(date) AS d FROM events WHERE event='signup' GROUP BY user),
activation AS (SELECT s.user, MIN(e.date) d FROM signup s JOIN events e ON e.user=s.user AND e.event='activated' AND e.date>=s.d GROUP BY s.user),
project AS (SELECT a.user, MIN(e.date) d FROM activation a JOIN events e ON e.user=a.user AND e.event='created_project' AND e.date>=a.d GROUP BY a.user),
paid AS (SELECT p.user FROM project p JOIN events e ON e.user=p.user AND e.event='paid' AND e.date>=p.d GROUP BY p.user)
SELECT 'signup' stage, COUNT(*) users FROM signup UNION ALL SELECT 'activated',COUNT(*) FROM activation UNION ALL SELECT 'created_project',COUNT(*) FROM project UNION ALL SELECT 'paid',COUNT(*) FROM paid;
