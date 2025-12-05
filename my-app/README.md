# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.


#Nicht ganz, lass uns das Bild etwas korrigieren, damit es perfekt passt:

1. Die Tabs (Navbar unten) Da liegst du fast richtig!

Die gesamte Leiste unten (die Navbar) ist der Tab Navigator.
Die einzelnen Buttons darin (z.B. Haus, Lupe, Profil) sind die Tabs.
Bild: Stell dir das vor wie verschiedene Zimmer in einem Haus. Du gehst vom Wohnzimmer (Home) in die Küche (Suche). Du bist immer auf der "gleichen Ebene".
2. Der Stack (Der Stapel) Der Stack ist keine einzelne Seite, sondern der Mechanismus, um innerhalb eines Zimmers tiefer zu gehen.

Bild: Du bist im Zimmer "Profil" (Tab). Jetzt nimmst du ein Buch aus dem Regal ("Details ansehen"). Du legst das Buch auf den Tisch.
Wenn du jetzt auf "Zurück" drückst, legst du das Buch weg und siehst wieder das Zimmer.
Der Stack ist also das "Übereinanderlegen" von Seiten.
Zusammengefasst:

Tabs: Du wechselst seitwärts zwischen Hauptbereichen (Navbar).
Stack: Du tauchst tiefer in ein Thema ein (und hast einen "Zurück"-Pfeil oben links).
In den meisten Apps hast du Tabs als Basis, und in jedem Tab steckt ein eigener Stack, damit man dort tiefer navigieren kann.

Good
Bad



Add context
Images
Mentions
Workflows

