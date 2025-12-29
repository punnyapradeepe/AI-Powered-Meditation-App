import { ClerkProvider, useAuth } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { Stack } from "expo-router";

function RootlayoutwithAuth() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return null;
  }

  return (
    <Stack>
      {isSignedIn ? (
        <Stack.Screen name="(protected)" />
      ) : (
        <Stack.Screen name="(public)" />
      )}
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <ClerkProvider
      tokenCache={tokenCache}
      publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY}
    >
      <RootlayoutwithAuth />
    </ClerkProvider>
  );
}



/////////////////npx create-expo-app
// npm run reset-project

// npm run reset-project
// This will run node ./scripts/reset-project.js exactly as defined.

// 2️⃣ npx <command>
// npx is for running packages that aren’t installed globally.

// Example: if you want to run expo commands without installing Expo CLI globally:

// bash
// Copy code
// npx expo start
//  npx expo start

// integrating clerk - for auth - a company that offer authentication as service

// https://github.com/bmorrisondev/clerk-expo-ui --- clerk ui buy expo staff brian


// install dev npx expo install expo-dev-client
// eas login


// added cleck auth 
// with brains ui
// then added two folsers inise app flder m public and protected ... index.js for ech and  deleted app / index.js 

// install expo secure store
// npm install expo-secure-store

