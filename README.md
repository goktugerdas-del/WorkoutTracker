# WorkoutTracker

A single-page workout tracker I built for personal use. It shows the workout of the day, teaches each exercise with a 3D model you can rotate, and keeps track of sets, weights and progress. The interface is in Turkish.

Live page: https://goktugerdas-del.github.io/WorkoutTracker/

The page is only for a few people I know, so without an account you will only see the login screen.

## Features

- Daily workout list with sets, reps, weights and a rest timer
- 78 exercises drawn in 3D with WebGL that you can rotate 360 degrees
- Swipe an exercise to use an equivalent one for that day, mark it as not done with a reason, or add extra exercises
- Build your own workout for the day, drag to reorder it, or go back to the main program
- Barbell progress bar that gets a new plate for every finished exercise
- Progress charts, workout calendar and a monthly report
- Suggests a small weight increase when the last workouts went well
- Works offline and can be added to the phone's home screen
- Pure HTML, CSS and JavaScript, no libraries and no build step

## Privacy and security

- There is no server. Workout records stay on the device and are encrypted with AES-GCM.
- Workout programs are stored encrypted in the page. Codes and passwords are not in this repo.
- Login is a username and password that only unlock the key saved on that device (PBKDF2).
- Backup files and shared reports are encrypted too.
- A Content Security Policy blocks every outside connection.

## Project layout

```
index.html   the whole app: styles, encrypted data, 3D engine and logic
sw.js        service worker for offline use
```
