# Antrenmanim (Workout Tracker)

A single-page workout tracker I built for personal use. It shows the workout of the day, teaches each exercise with a 3D model you can rotate, and keeps track of sets, weights and progress. The interface is in Turkish.

Live page: https://goktugerdas-del.github.io/antrenman/

The page opens with a personal access code, so without one you will only see the login screen.

## Features

- Daily workout list with sets, reps, weights and a rest timer
- 16 exercises drawn in 3D with WebGL: rotate 360 degrees, switch between front, side, back and top views, or freeze the start and end positions
- Barbell progress bar that gets a new plate for every finished exercise
- Progress charts, workout calendar and a monthly report
- Suggests a small weight increase when the last workouts went well
- Works offline and can be added to the phone's home screen
- Pure HTML, CSS and JavaScript, no libraries and no build step

## Privacy and security

- Workout programs are stored encrypted in the page (AES-GCM). The key is derived from the access code with PBKDF2, and the codes are not in this repo.
- Workout records are encrypted on the device before they are saved or backed up.
- A Content Security Policy allows only the page's own script and one backup address.

## Usage

Open the live page and enter your access code. On iPhone, open it in Safari and choose Share > Add to Home Screen.

## Project layout

```
index.html   the whole app: styles, encrypted data, 3D engine and logic
sw.js        service worker for offline use
```
