// Curated beginner exercises for the workouts tracker.
// Text (names, muscles, level, equipment) from free-exercise-db (Unlicense / public domain):
// https://github.com/yuhonas/free-exercise-db. Steps are shortened; ids are the dataset ids.
// Glyphs are hand-drawn SVG (start -> end, orange = working area). glyph: null = not drawn yet.
const WORKOUT_PARTS = [
  {
    "id": "core",
    "label": "Core",
    "note": "Abs, front of the torso"
  },
  {
    "id": "sides",
    "label": "Sides",
    "note": "Obliques, the sides of the torso"
  },
  {
    "id": "chest",
    "label": "Chest",
    "note": ""
  },
  {
    "id": "back",
    "label": "Back",
    "note": "Upper, mid and lower back"
  },
  {
    "id": "shoulders",
    "label": "Shoulders",
    "note": ""
  },
  {
    "id": "arms",
    "label": "Arms",
    "note": "Biceps and triceps"
  },
  {
    "id": "glutes",
    "label": "Glutes",
    "note": ""
  },
  {
    "id": "legs",
    "label": "Legs",
    "note": "Thighs and calves"
  }
];

const WORKOUT_EXERCISES = [
  {
    id: "Crunches",
    name: "Crunches",
    part: "core",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["abdominals"],
    secondary: [],
    steps: ["Lie on your back, knees bent, feet flat.", "Hands lightly beside your head, elbows in.", "Press your lower back down and roll your shoulders up a few inches.", "Pause a second, then lower slowly."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Crunch: lying on your back with knees bent, then curling your shoulders off the floor\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"110,93 150,55 185,93\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"34\" y1=\"90\" x2=\"54\" y2=\"68\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"50\" y1=\"93\" x2=\"110\" y2=\"93\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"34\" cy=\"90\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><line x1=\"50\" y1=\"93\" x2=\"110\" y2=\"93\" stroke=\"#d4d4d8\" stroke-width=\"3\" stroke-dasharray=\"2 7\"/><polyline points=\"110,93 150,55 185,93\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"50\" y1=\"51\" x2=\"68\" y2=\"33\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"61\" y1=\"59\" x2=\"110\" y2=\"93\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"50\" cy=\"51\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Plank",
    name: "Plank",
    part: "core",
    mode: "hold",
    level: "beginner",
    equipment: "body only",
    primary: ["abdominals"],
    secondary: [],
    steps: ["Lie face down, supported on your toes and forearms.", "Elbows directly under your shoulders.", "Keep your body in one straight line and hold.", "Raise an arm or leg to make it harder."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Plank: body in one straight line, resting on forearms and toes\"><g transform=\"translate(110,0)\"><line x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><polyline points=\"104,87 142,92 180,98\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"46,78 48,98 26,99\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"46\" y1=\"78\" x2=\"104\" y2=\"87\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"30\" cy=\"72\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Reverse_Crunch",
    name: "Reverse crunch",
    part: "core",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["abdominals"],
    secondary: [],
    steps: ["Lie flat, arms by your sides, palms down.", "Raise your legs until your thighs point at the ceiling.", "Curl your knees toward your chest, lifting your hips off the floor.", "Pause, then lower your legs under control."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Reverse crunch: legs up over the hips, then curl the hips off the floor\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"100,93 100,41 148,41\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"100\" y1=\"93\" x2=\"40\" y2=\"93\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"100\" y1=\"93\" x2=\"40\" y2=\"93\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"24.1\" cy=\"91.6\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"100,93 100,41 148,41\" stroke=\"#d4d4d8\" stroke-width=\"3\" stroke-dasharray=\"2 7\"/><polyline points=\"100,83 86.5,32.8 133.8,24.4\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"100\" y1=\"83\" x2=\"40.8\" y2=\"92.9\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"100\" y1=\"83\" x2=\"40.8\" y2=\"92.9\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"24.9\" cy=\"94.3\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Side_Bridge",
    name: "Side plank",
    part: "sides",
    mode: "hold",
    level: "beginner",
    equipment: "body only",
    primary: ["abdominals"],
    secondary: ["shoulders"],
    steps: ["Lie on one side, legs straight, feet stacked or staggered.", "Forearm on the floor, elbow under your shoulder.", "Lift your hips until your body is one straight line and hold.", "Don't let your hips sag. Lower, then switch sides."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Side plank: lying on your side on one forearm, then lifting the hips into a straight line\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"104,96 142,97 180,98\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"46\" y1=\"76\" x2=\"46\" y2=\"98\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"46\" y1=\"98\" x2=\"60\" y2=\"99\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"46\" y1=\"76\" x2=\"104\" y2=\"96\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"32\" cy=\"71\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"46,76 104,96 142,97 180,98\" stroke=\"#d4d4d8\" stroke-width=\"3\" stroke-dasharray=\"2 7\"/><polyline points=\"104,82 142,90 180,98\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"46\" y1=\"70\" x2=\"46\" y2=\"98\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"46\" y1=\"98\" x2=\"60\" y2=\"99\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"46\" y1=\"70\" x2=\"104\" y2=\"82\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"32\" cy=\"65\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Cross-Body_Crunch",
    name: "Cross-body crunch",
    part: "sides",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["abdominals"],
    secondary: [],
    steps: ["Lie on your back, knees bent about 60°, hands loosely behind your head.", "Curl up, bringing one elbow across toward the opposite knee.", "Lower slowly, then switch sides.", "Alternate until you finish."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Cross-body crunch: curl up and bring one elbow toward the opposite knee\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"110,93 150,55 185,93\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"34\" y1=\"90\" x2=\"54\" y2=\"68\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"50\" y1=\"93\" x2=\"110\" y2=\"93\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"34\" cy=\"90\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><line x1=\"50\" y1=\"93\" x2=\"110\" y2=\"93\" stroke=\"#d4d4d8\" stroke-width=\"3\" stroke-dasharray=\"2 7\"/><polyline points=\"110,93 123.5,42.8 170.7,51.1\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"47.7\" y1=\"49.4\" x2=\"65.8\" y2=\"36.8\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"110\" y1=\"93\" x2=\"60.9\" y2=\"58.6\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"47.7\" cy=\"49.4\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Dumbbell_Side_Bend",
    name: "Dumbbell side bend",
    part: "sides",
    mode: "reps",
    level: "beginner",
    equipment: "dumbbell",
    primary: ["abdominals"],
    secondary: [],
    steps: ["Stand tall, dumbbell in one hand, other hand at your waist.", "Back straight, bend sideways at the waist as far as you can.", "Hold a second, come back up, then bend the other way.", "Finish the reps, then switch hands."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Dumbbell side bend: standing tall, then bending sideways at the waist\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"95,56 91.7,79.8 89.7,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"105,56 108.3,79.8 110.3,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"95\" y1=\"56\" x2=\"105\" y2=\"56\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"88,28 88,45 88,61\" stroke=\"#52525b\" stroke-width=\"5\"/><polyline points=\"112,28 112.6,45 112.6,61\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"112.6\" cy=\"61\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"56\" x2=\"100\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"56\" x2=\"100\" y2=\"28\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"14\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"95,56 91.7,79.8 89.7,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"105,56 108.3,79.8 110.3,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"95\" y1=\"56\" x2=\"105\" y2=\"56\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"100.4,25.5 91.9,40.3 99.9,54.1\" stroke=\"#52525b\" stroke-width=\"5\"/><polyline points=\"122.4,35.3 122.4,52.3 122.4,68.3\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"122.4\" cy=\"68.3\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"56\" x2=\"111.4\" y2=\"30.4\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"100.4\" y1=\"25.5\" x2=\"122.4\" y2=\"35.3\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"56\" x2=\"111.4\" y2=\"30.4\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"117.1\" cy=\"17.6\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Pushups",
    name: "Push-ups",
    part: "chest",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["chest"],
    secondary: ["shoulders", "triceps"],
    steps: ["Face down, hands a little wider than your shoulders, arms straight.", "Lower until your chest nearly touches the floor, breathing in.", "Press back up, squeezing your chest."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Push-up: arms straight in a plank, then lowering the chest toward the floor\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"95,68 140.2,83.6 182,98\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"42.8,50.1 45,75.7 46,99.6\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"95\" y1=\"68\" x2=\"42.8\" y2=\"50.1\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"28.9\" cy=\"45.3\" r=\"9\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"90.5,88.4 138.1,93.4 182,98\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"35.6,82.6 61.3,81.7 46,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"90.5\" y1=\"88.4\" x2=\"35.6\" y2=\"82.6\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"21\" cy=\"81.1\" r=\"9\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Incline_Push-Up",
    name: "Incline push-up",
    part: "chest",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["chest"],
    secondary: ["shoulders", "triceps"],
    steps: ["Hands on the edge of a bench, slightly wider than your shoulders.", "Step your feet back so your body is one straight line.", "Lower your chest to the edge of the bench.", "Push back up until your arms are straight."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Incline push-up: hands on a bench, arms straight, then lowering the chest to the bench\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><rect x=\"26\" y=\"79\" width=\"52\" height=\"25\" rx=\"2\" fill=\"#e4e4e7\" stroke=\"none\"/><polyline points=\"100.8,54.8 143,77.3 182,98\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"52,28.9 54.6,54.5 56,78.4\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100.8\" y1=\"54.8\" x2=\"52\" y2=\"28.9\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"39\" cy=\"22\" r=\"9\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><rect x=\"26\" y=\"79\" width=\"52\" height=\"25\" rx=\"2\" fill=\"#e4e4e7\" stroke=\"none\"/><polyline points=\"95,68 140.2,83.6 182,98\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"42.8,50.1 67.3,57.9 56,79\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"95\" y1=\"68\" x2=\"42.8\" y2=\"50.1\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"28.9\" cy=\"45.3\" r=\"9\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Dumbbell_Bench_Press",
    name: "Dumbbell bench press",
    part: "chest",
    mode: "reps",
    level: "beginner",
    equipment: "dumbbell",
    primary: ["chest"],
    secondary: ["shoulders", "triceps"],
    steps: ["Lie on a flat bench, a dumbbell in each hand at chest level, palms facing away.", "Press up until your arms are straight, squeezing your chest.", "Pause a second, then lower slowly."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Dumbbell bench press: dumbbells at the chest, then pressing them up\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><rect x=\"16\" y=\"80\" width=\"124\" height=\"7\" rx=\"2\" fill=\"#e4e4e7\" stroke=\"none\"/><line x1=\"28\" y1=\"87\" x2=\"28\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><line x1=\"128\" y1=\"87\" x2=\"128\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><polyline points=\"108,74 155.6,53.1 152,101\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"48,74 76,73.9 62,52\" stroke=\"#52525b\" stroke-width=\"6\"/><circle cx=\"62\" cy=\"52\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"108\" y1=\"74\" x2=\"48\" y2=\"74\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"108\" y1=\"74\" x2=\"48\" y2=\"74\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"32\" cy=\"74\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><rect x=\"16\" y=\"80\" width=\"124\" height=\"7\" rx=\"2\" fill=\"#e4e4e7\" stroke=\"none\"/><line x1=\"28\" y1=\"87\" x2=\"28\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><line x1=\"128\" y1=\"87\" x2=\"128\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><polyline points=\"108,74 155.6,53.1 152,101\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"48,74 51.6,46.2 54,20.3\" stroke=\"#52525b\" stroke-width=\"6\"/><circle cx=\"54\" cy=\"20.3\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"108\" y1=\"74\" x2=\"48\" y2=\"74\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"108\" y1=\"74\" x2=\"48\" y2=\"74\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"32\" cy=\"74\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Superman",
    name: "Superman",
    part: "back",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["lower back"],
    secondary: ["glutes", "hamstrings"],
    steps: ["Lie face down, arms stretched out in front.", "Lift your arms, legs and chest off the floor together and hold 2 seconds.", "Squeeze your lower back.", "Lower slowly."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Superman: lying face down, then lifting arms, chest and legs off the floor\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"107,93 151.2,93 192,93\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"56,93 32.2,93 10.1,93\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"107\" y1=\"93\" x2=\"56\" y2=\"93\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"107\" y1=\"93\" x2=\"56\" y2=\"93\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"42.4\" cy=\"93\" r=\"8.5\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"107,93 150.5,85.3 190.4,76.8\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"56.9,83.3 34.6,75.1 14.5,65.8\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"107\" y1=\"93\" x2=\"56.9\" y2=\"83.3\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"107\" y1=\"93\" x2=\"56.9\" y2=\"83.3\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"43.9\" cy=\"79.5\" r=\"8.5\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "One-Arm_Dumbbell_Row",
    name: "One-arm dumbbell row",
    part: "back",
    mode: "reps",
    level: "beginner",
    equipment: "dumbbell",
    primary: ["middle back"],
    secondary: ["biceps", "lats", "shoulders"],
    steps: ["One hand and knee on a flat bench, back flat, torso parallel to the floor.", "Hold a dumbbell in the other hand, palm facing your torso.", "Pull it up to the side of your chest, upper arm close to your side.", "Lower slowly, then switch sides."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"One-arm dumbbell row: leaning on a bench, pulling the dumbbell up to your side\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><rect x=\"54\" y=\"84\" width=\"56\" height=\"7\" rx=\"2\" fill=\"#e4e4e7\" stroke=\"none\"/><line x1=\"60\" y1=\"91\" x2=\"60\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><line x1=\"104\" y1=\"91\" x2=\"104\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><polyline points=\"124,56 102.5,82.1 128,100\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"85.6,49.2 83.2,67.3 85.6,84\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"85.6,49.2 85.5,67.4 97.6,79.2\" stroke=\"#52525b\" stroke-width=\"6\"/><circle cx=\"97.6\" cy=\"79.2\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"124\" y1=\"56\" x2=\"85.6\" y2=\"49.2\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"124\" y1=\"56\" x2=\"85.6\" y2=\"49.2\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"75.2\" cy=\"48.3\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><rect x=\"54\" y=\"84\" width=\"56\" height=\"7\" rx=\"2\" fill=\"#e4e4e7\" stroke=\"none\"/><line x1=\"60\" y1=\"91\" x2=\"60\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><line x1=\"104\" y1=\"91\" x2=\"104\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><polyline points=\"124,56 102.5,82.1 128,100\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"85.6,49.2 83.2,67.3 85.6,84\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"85.6,49.2 103.2,53.9 100.2,70.6\" stroke=\"#52525b\" stroke-width=\"6\"/><circle cx=\"100.2\" cy=\"70.6\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"124\" y1=\"56\" x2=\"85.6\" y2=\"49.2\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"124\" y1=\"56\" x2=\"85.6\" y2=\"49.2\" stroke=\"#ea580c\" stroke-width=\"9\"/><circle cx=\"75.2\" cy=\"48.3\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Dumbbell_Shrug",
    name: "Dumbbell shrug",
    part: "back",
    mode: "reps",
    level: "beginner",
    equipment: "dumbbell",
    primary: ["traps"],
    secondary: [],
    steps: ["Stand tall, a dumbbell in each hand, arms at your sides.", "Lift your shoulders as high as you can and hold a second.", "Keep your arms straight.", "Lower slowly."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Dumbbell shrug: arms straight at your sides, then lifting the shoulders toward your ears\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"100,54 99.5,78 100,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"100\" x2=\"92\" y2=\"100\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"100,26 100,43 100,59\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"100\" cy=\"59\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"54\" x2=\"100\" y2=\"26\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"100\" y1=\"37.2\" x2=\"100\" y2=\"26\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"14\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"100,54 99.5,78 100,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"100\" x2=\"92\" y2=\"100\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"100,16 100,33 100,49\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"100\" cy=\"49\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"54\" x2=\"100\" y2=\"16\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"100\" y1=\"31.2\" x2=\"100\" y2=\"16\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"14\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Side_Lateral_Raise",
    name: "Side lateral raise",
    part: "shoulders",
    mode: "reps",
    level: "beginner",
    equipment: "dumbbell",
    primary: ["shoulders"],
    secondary: [],
    steps: ["Stand tall, dumbbells at your sides, palms facing in.", "Raise them out to the sides with a slight elbow bend. No swinging.", "Lower slowly."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Side lateral raise: dumbbells at your sides, then raising them out to shoulder height\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"95,56 91.7,79.8 89.7,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"105,56 108.3,79.8 110.3,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"95\" y1=\"56\" x2=\"105\" y2=\"56\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"88,28 85.6,44.8 84.2,60.8\" stroke=\"#52525b\" stroke-width=\"5\"/><polyline points=\"112,28 114.4,44.8 115.8,60.8\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"84.2\" cy=\"60.8\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><circle cx=\"115.8\" cy=\"60.8\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"56\" x2=\"100\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"14\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"95,56 91.7,79.8 89.7,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"105,56 108.3,79.8 110.3,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"95\" y1=\"56\" x2=\"105\" y2=\"56\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"88,28 71.1,26.5 55.1,26\" stroke=\"#52525b\" stroke-width=\"5\"/><polyline points=\"112,28 128.9,26.5 144.9,26\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"55.1\" cy=\"26\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><circle cx=\"144.9\" cy=\"26\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"56\" x2=\"100\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"14\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Standing_Dumbbell_Press",
    name: "Standing dumbbell press",
    part: "shoulders",
    mode: "reps",
    level: "beginner",
    equipment: "dumbbell",
    primary: ["shoulders"],
    secondary: ["triceps"],
    steps: ["Feet shoulder-width, dumbbells at head height, elbows out at about 90°.", "Press both overhead. No leg drive, no leaning back.", "Pause, then lower slowly."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Standing dumbbell press: dumbbells at head height, then pressing them overhead\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"95,56 91.7,79.8 89.7,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"105,56 108.3,79.8 110.3,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"95\" y1=\"56\" x2=\"105\" y2=\"56\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"88,28 72,33.8 72,17.8\" stroke=\"#52525b\" stroke-width=\"5\"/><polyline points=\"112,28 128,33.8 128,17.8\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"72\" cy=\"17.8\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><circle cx=\"128\" cy=\"17.8\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"56\" x2=\"100\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"14\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"95,56 91.7,79.8 89.7,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"105,56 108.3,79.8 110.3,101.7\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"95\" y1=\"56\" x2=\"105\" y2=\"56\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"88,28 85,11.3 84.5,-4.7\" stroke=\"#52525b\" stroke-width=\"5\"/><polyline points=\"112,28 115,11.3 115.5,-4.7\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"84.5\" cy=\"-4.7\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><circle cx=\"115.5\" cy=\"-4.7\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"56\" x2=\"100\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"14\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Front_Dumbbell_Raise",
    name: "Front dumbbell raise",
    part: "shoulders",
    mode: "reps",
    level: "beginner",
    equipment: "dumbbell",
    primary: ["shoulders"],
    secondary: [],
    steps: ["Stand tall, dumbbells in front of your thighs.", "Raise one to the front to shoulder height, palm down. No swinging.", "Lower it as you lift the other, alternating."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Front dumbbell raise: dumbbell by your thigh, then raising it in front to shoulder height\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"100,54 99.5,78 100,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"100\" x2=\"92\" y2=\"100\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"100,26 100,43 100,59\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"100\" cy=\"59\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"54\" x2=\"100\" y2=\"26\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"100\" y1=\"38.6\" x2=\"100\" y2=\"26\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"12\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"100,54 99.5,78 100,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"100\" x2=\"92\" y2=\"100\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"100,26 83,25.4 67,25.4\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"67\" cy=\"25.4\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"54\" x2=\"100\" y2=\"26\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"100\" y1=\"38.6\" x2=\"100\" y2=\"26\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"12\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Dumbbell_Bicep_Curl",
    name: "Dumbbell bicep curl",
    part: "arms",
    mode: "reps",
    level: "beginner",
    equipment: "dumbbell",
    primary: ["biceps"],
    secondary: ["forearms"],
    steps: ["Stand tall, dumbbells at arm's length, elbows close to your torso.", "Keep your upper arms still and curl the weights up, exhaling.", "Lower slowly, inhaling."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Dumbbell bicep curl: arm straight at your side, then curling the weight up\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"100,54 99.5,78 100,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"100\" x2=\"92\" y2=\"100\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"100,26 99.4,43 99.4,59\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"99.4\" cy=\"59\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"54\" x2=\"100\" y2=\"26\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"100\" y1=\"26\" x2=\"99.4\" y2=\"43\" stroke=\"#ea580c\" stroke-width=\"7\"/><circle cx=\"100\" cy=\"12\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"100,54 99.5,78 100,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"100\" x2=\"92\" y2=\"100\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"100,26 98.5,42.9 86.3,32.7\" stroke=\"#52525b\" stroke-width=\"5\"/><circle cx=\"86.3\" cy=\"32.7\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"100\" y1=\"54\" x2=\"100\" y2=\"26\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"100\" y1=\"26\" x2=\"98.5\" y2=\"42.9\" stroke=\"#ea580c\" stroke-width=\"7\"/><circle cx=\"100\" cy=\"12\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Bench_Dips",
    name: "Bench dips",
    part: "arms",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["triceps"],
    secondary: ["chest", "shoulders"],
    steps: ["Hands on the edge of a bench behind you, legs out in front.", "Bend your elbows to lower your body, to just under 90°.", "Press back up using your triceps."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Bench dips: arms straight with hands on a bench, then lowering your body by bending the elbows\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><rect x=\"6\" y=\"70\" width=\"46\" height=\"8\" rx=\"2\" fill=\"#e4e4e7\" stroke=\"none\"/><line x1=\"12\" y1=\"78\" x2=\"12\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><line x1=\"46\" y1=\"78\" x2=\"46\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><polyline points=\"58,68 107.8,82.9 153.4,97.9\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"56,26 46.4,48.1 48,70\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"58\" y1=\"68\" x2=\"56\" y2=\"26\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"56\" y1=\"26\" x2=\"46.4\" y2=\"48.1\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"56\" cy=\"8\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><rect x=\"6\" y=\"70\" width=\"46\" height=\"8\" rx=\"2\" fill=\"#e4e4e7\" stroke=\"none\"/><line x1=\"12\" y1=\"78\" x2=\"12\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><line x1=\"46\" y1=\"78\" x2=\"46\" y2=\"104\" stroke=\"#e4e4e7\" stroke-width=\"5\"/><polyline points=\"58,88 109.7,93.4 157.3,99.7\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"56,46 33.2,53.7 48,70\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"58\" y1=\"88\" x2=\"56\" y2=\"46\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"56\" y1=\"46\" x2=\"33.2\" y2=\"53.7\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"56\" cy=\"28\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Tricep_Dumbbell_Kickback",
    name: "Tricep kickback",
    part: "arms",
    mode: "reps",
    level: "beginner",
    equipment: "dumbbell",
    primary: ["triceps"],
    secondary: [],
    steps: ["Dumbbell in each hand, bend forward at the waist, back straight.", "Keep your upper arms still, tight to your sides.", "Extend your forearms back until your arms are straight.", "Pause, then lower slowly."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Tricep kickback: bent over with the elbow tucked, then extending the forearm back\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"124,56 102.5,82.1 128,100\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"87.4,42.7 104.2,49.5 102.8,66.3\" stroke=\"#52525b\" stroke-width=\"6\"/><circle cx=\"102.8\" cy=\"66.3\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"124\" y1=\"56\" x2=\"87.4\" y2=\"42.7\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"87.4\" y1=\"42.7\" x2=\"104.2\" y2=\"49.5\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"77.3\" cy=\"40\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"124,56 102.5,82.1 128,100\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"87.4,42.7 105.4,45.2 122.1,47.5\" stroke=\"#52525b\" stroke-width=\"6\"/><circle cx=\"122.1\" cy=\"47.5\" r=\"5\" fill=\"#3f3f46\" stroke=\"none\"/><line x1=\"124\" y1=\"56\" x2=\"87.4\" y2=\"42.7\" stroke=\"#52525b\" stroke-width=\"9\"/><line x1=\"87.4\" y1=\"42.7\" x2=\"105.4\" y2=\"45.2\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"77.3\" cy=\"40\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Butt_Lift_Bridge",
    name: "Glute bridge",
    part: "glutes",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["glutes"],
    secondary: ["hamstrings"],
    steps: ["Lie on your back, hands at your sides, knees bent, feet about shoulder-width.", "Push through your heels and lift your hips, back straight. Hold briefly.", "Lower slowly."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Glute bridge: lying with knees bent, then lifting the hips\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"104,93 132.6,49.6 153,93\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"104\" y1=\"93\" x2=\"44\" y2=\"93\" stroke=\"#52525b\" stroke-width=\"9\"/><circle cx=\"104\" cy=\"93\" r=\"8\" fill=\"#ea580c\" stroke=\"#ea580c\" stroke-width=\"1\"/><circle cx=\"28\" cy=\"93\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"44,93 104,93\" stroke=\"#d4d4d8\" stroke-width=\"3\" stroke-dasharray=\"2 7\"/><polyline points=\"100,72 144.9,45.7 153,93\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"100\" y1=\"72\" x2=\"43.8\" y2=\"93\" stroke=\"#52525b\" stroke-width=\"9\"/><circle cx=\"100\" cy=\"72\" r=\"8\" fill=\"#ea580c\" stroke=\"#ea580c\" stroke-width=\"1\"/><circle cx=\"28.6\" cy=\"98\" r=\"10\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Glute_Kickback",
    name: "Glute kickback",
    part: "glutes",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["glutes"],
    secondary: ["hamstrings"],
    steps: ["On hands and knees, like a kneeling push-up.", "Lift one leg back, keeping the 90° knee bend, until your thigh is in line with your back.", "Squeeze your glutes, lower, then alternate legs."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Glute kickback: on hands and knees, then lifting one bent leg up behind you\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"104,58 104,99.6 142.4,99.6\" stroke=\"#a1a1aa\" stroke-width=\"7\"/><polyline points=\"104,58 104,99.6 142.4,99.6\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"56.1,60.5 56.1,82.9 56.1,103.7\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"104\" y1=\"58\" x2=\"56.1\" y2=\"60.5\" stroke=\"#52525b\" stroke-width=\"9\"/><circle cx=\"104\" cy=\"58\" r=\"8\" fill=\"#ea580c\" stroke=\"#ea580c\" stroke-width=\"1\"/><circle cx=\"43.3\" cy=\"61.2\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"104,58 104,99.6 142.4,99.6\" stroke=\"#a1a1aa\" stroke-width=\"7\"/><polyline points=\"104,58 145.4,54.4 142.1,16.1\" stroke=\"#52525b\" stroke-width=\"7\"/><polyline points=\"56.1,60.5 56.1,82.9 56.1,103.7\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"104\" y1=\"58\" x2=\"56.1\" y2=\"60.5\" stroke=\"#52525b\" stroke-width=\"9\"/><circle cx=\"104\" cy=\"58\" r=\"8\" fill=\"#ea580c\" stroke=\"#ea580c\" stroke-width=\"1\"/><circle cx=\"43.3\" cy=\"61.2\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Single_Leg_Glute_Bridge",
    name: "Single-leg glute bridge",
    part: "glutes",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["glutes"],
    secondary: ["hamstrings"],
    steps: ["Lie on your back, knees bent, feet flat.", "Pull one knee toward your chest.", "Drive through the other heel and lift your hips.", "Pause at the top, lower, then switch legs."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Single-leg glute bridge: one knee pulled in, lifting the hips with the other foot\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"104,93 91.6,46.8 129.9,24.7\" stroke=\"#a1a1aa\" stroke-width=\"7\"/><polyline points=\"104,93 131.5,53.9 152,93\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"104\" y1=\"93\" x2=\"48.8\" y2=\"93\" stroke=\"#52525b\" stroke-width=\"9\"/><circle cx=\"104\" cy=\"93\" r=\"8\" fill=\"#ea580c\" stroke=\"#ea580c\" stroke-width=\"1\"/><circle cx=\"34.1\" cy=\"93\" r=\"9.2\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"100,72 87.6,25.8 125.9,3.7\" stroke=\"#a1a1aa\" stroke-width=\"7\"/><polyline points=\"100,72 142.2,49.5 150,93\" stroke=\"#52525b\" stroke-width=\"7\"/><line x1=\"100\" y1=\"72\" x2=\"48.3\" y2=\"91.3\" stroke=\"#52525b\" stroke-width=\"9\"/><circle cx=\"100\" cy=\"72\" r=\"8\" fill=\"#ea580c\" stroke=\"#ea580c\" stroke-width=\"1\"/><circle cx=\"34.3\" cy=\"95.9\" r=\"9.2\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Bodyweight_Squat",
    name: "Bodyweight squat",
    part: "legs",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["quadriceps"],
    secondary: ["glutes", "hamstrings"],
    steps: ["Feet shoulder-width apart, hands behind your head or in front.", "Sit your hips back and bend your knees.", "Go as deep as you can, head and chest up, then push back up through your heels."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Bodyweight squat: standing tall, then sitting the hips back and down\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"100,54 99.5,78 100,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"100\" x2=\"92\" y2=\"100\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"100,26 100,43 100,59\" stroke=\"#52525b\" stroke-width=\"5\"/><line x1=\"100\" y1=\"54\" x2=\"100\" y2=\"26\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"100\" y1=\"54\" x2=\"99.5\" y2=\"78\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"12\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"118,78 94,78.8 100,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"100\" x2=\"92\" y2=\"100\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"101.9,55.1 84.9,55.1 68.9,55.1\" stroke=\"#52525b\" stroke-width=\"5\"/><line x1=\"118\" y1=\"78\" x2=\"101.9\" y2=\"55.1\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"118\" y1=\"78\" x2=\"94\" y2=\"78.8\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"92\" cy=\"45.2\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Bodyweight_Walking_Lunge",
    name: "Walking lunge",
    part: "legs",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["quadriceps"],
    secondary: ["calves", "glutes", "hamstrings"],
    steps: ["Feet shoulder-width apart, hands on your hips.", "Step forward and drop your hips until the back knee nearly touches the floor.", "Drive through your front heel to stand.", "Step through with the other leg."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Walking lunge: standing, then stepping forward and dropping the hips\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"100,54 99.5,78 100,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"100\" y1=\"100\" x2=\"92\" y2=\"100\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"100,26 100,43 100,59\" stroke=\"#52525b\" stroke-width=\"5\"/><line x1=\"100\" y1=\"54\" x2=\"100\" y2=\"26\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"100\" y1=\"54\" x2=\"99.5\" y2=\"78\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"12\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"104,72 112.1,94.6 134,97\" stroke=\"#a1a1aa\" stroke-width=\"6\"/><line x1=\"134\" y1=\"97\" x2=\"126\" y2=\"97\" stroke=\"#a1a1aa\" stroke-width=\"6\"/><polyline points=\"104,72 81.4,80.1 72,100\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"72\" y1=\"100\" x2=\"64\" y2=\"100\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"104,44 104,61 104,77\" stroke=\"#52525b\" stroke-width=\"5\"/><line x1=\"104\" y1=\"72\" x2=\"104\" y2=\"44\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"104\" y1=\"72\" x2=\"81.4\" y2=\"80.1\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"104\" cy=\"30\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
  {
    id: "Side_Leg_Raises",
    name: "Side leg raise",
    part: "legs",
    mode: "reps",
    level: "beginner",
    equipment: "body only",
    primary: ["adductors"],
    secondary: [],
    steps: ["Stand beside a chair for support, balanced on one leg.", "Keep your leg straight and raise it out to the side.", "Swing it back down, letting it cross the other leg.", "Repeat 5-10 times, widening the range."],
    glyph: "<svg viewBox=\"0 -10 420 140\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Side leg raise: standing on one leg, raising the other out to the side\"><line class=\"gf\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><line class=\"gf2\" transform=\"translate(220,0)\" x1=\"10\" y1=\"104\" x2=\"195\" y2=\"104\" stroke=\"#d4d4d8\" stroke-width=\"2\"/><g class=\"pose-start\"><polyline points=\"95,56 95,80 95,102\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"105,56 105,80 105,102\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"95\" y1=\"56\" x2=\"105\" y2=\"56\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"88,28 85,44.7 82.3,60.5\" stroke=\"#52525b\" stroke-width=\"5\"/><polyline points=\"112,28 115,44.7 117.7,60.5\" stroke=\"#52525b\" stroke-width=\"5\"/><line x1=\"100\" y1=\"56\" x2=\"100\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"105\" y1=\"56\" x2=\"105\" y2=\"80\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"14\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g><polyline class=\"ga\" points=\"204,60 216,70 204,80\" stroke=\"#a1a1aa\" stroke-width=\"3\"/><g class=\"pose-end\" transform=\"translate(220,0)\"><polyline points=\"95,56 95,80 95,102\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"105,56 120.4,74.4 134.6,91.2\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"95\" y1=\"56\" x2=\"105\" y2=\"56\" stroke=\"#52525b\" stroke-width=\"6\"/><polyline points=\"88,28 85,44.7 82.3,60.5\" stroke=\"#52525b\" stroke-width=\"5\"/><polyline points=\"112,28 115,44.7 117.7,60.5\" stroke=\"#52525b\" stroke-width=\"5\"/><line x1=\"100\" y1=\"56\" x2=\"100\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"8\"/><line x1=\"88\" y1=\"28\" x2=\"112\" y2=\"28\" stroke=\"#52525b\" stroke-width=\"6\"/><line x1=\"105\" y1=\"56\" x2=\"120.4\" y2=\"74.4\" stroke=\"#ea580c\" stroke-width=\"8\"/><circle cx=\"100\" cy=\"14\" r=\"8\" fill=\"#fff\" stroke=\"#52525b\" stroke-width=\"5\"/></g></svg>"
  },
];
