# Meme Reactions

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

**A lightweight app for browsing and reacting with meme images — copy images, fuzzy search, favourites, and like/dislike reactions. Admin uploads only.**

## Tech Stack

This project is built with:

- **[Next.js](https://nextjs.org)** - React framework with App Router
- **[Firebase](https://firebase.google.com)** - Authentication, Firestore Database, and Storage
- **[Zod](https://zod.dev)** - TypeScript-first schema validation
- **[shadcn/ui](https://ui.shadcn.com)** - Re-usable UI components
- **[@hello-pangea/dnd](https://github.com/hello-pangea/dnd)** - Drag and drop functionality

## Next.js App Router Setup

This project uses the latest Next.js App Router architecture with:

- **App Directory** - File-system based routing with `app/` directory
- **Server Components** - React Server Components by default
- **Server Actions** - Server-side data mutations
- **Layouts** - Shared UI across routes with `layout.tsx`
- **Pages** - Route segments with `page.tsx`
- **Loading States** - Streaming UI with `loading.tsx`
- **Error Handling** - Error boundaries with `error.tsx`

## Firebase Setup

### Prerequisites

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication, Firestore Database, and Storage

### Web App Setup (Project Overview -> Add App)

1. In Firebase Console, open your project `Project Overview`.
2. Click `Add app` and choose `Web` (`</>`).
3. Register the app and copy the Firebase web config values.
4. In this project, create your local env file:

```bash
cp env.example .env.local
```

5. Paste the Firebase config values into `.env.local` with this mapping:

- `apiKey` -> `NEXT_PUBLIC_FIREBASE_API_KEY`
- `projectId` -> `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `messagingSenderId` -> `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `appId` -> `NEXT_PUBLIC_FIREBASE_APP_ID`

`authDomain` and `storageBucket` are derived from `NEXT_PUBLIC_FIREBASE_PROJECT_ID` in `firebase/client.ts`, so you do not need separate env vars for those.

### Server Setup (Project Overview -> Service Accounts)

1. In Firebase Console, open your project `Project Overview`.
2. Click the gear icon -> `Project settings`.
3. Open the `Service accounts` tab.
4. Click `Generate new private key` and download the JSON file.
5. Copy values from that JSON into `.env.local` with this mapping:

- `project_id` -> `FIREBASE_PROJECT_ID`
- `private_key_id` -> `FIREBASE_PRIVATE_KEY_ID`
- `private_key` -> `FIREBASE_PRIVATE_KEY`
- `client_email` -> `FIREBASE_CLIENT_EMAIL`
- `client_id` -> `FIREBASE_CLIENT_ID`

`FIREBASE_PRIVATE_KEY` should stay quoted and preserve escaped newlines (`\n`) inside `.env.local`.

### Firebase Configuration

This project has a `firebase` folder located at the root of the repository.

- `firebase/client.ts` – Client-side Firebase initialization for Auth and Storage.
- `firebase/server.ts` – Server-side Firebase Admin SDK initialization for Firestore and Auth.

All Firebase configuration and initialization logic is organized within this root-level `firebase` directory for clear separation of client and server concerns.

### Authentication Setup

This project uses a custom authentication context located in the root-level `context` folder.

- `context/auth.tsx` provides an `AuthProvider` React context and a `useAuth` hook.
- The `AuthProvider` manages the current user, Google login, logout, and custom claims.
- It uses Firebase Authentication (client SDK) for sign-in and sign-out, and synchronizes tokens with secure HTTP-only cookies via server actions (`context/actions.ts`).
- To use authentication in any component, wrap your app with `AuthProvider` and call `const auth = useAuth()` to access the current user and auth actions.

**Example usage:**

```tsx
const auth = useAuth();
auth.loginWithGoogle();
```

### Firestore Database Setup

1. Go to Firestore Database in Firebase Console
2. Create database (start in test mode for development)
3. Set up security rules

### Storage Setup

1. Go to Storage in Firebase Console
2. Get started with default settings
3. Configure storage rules

## Drag and Drop with @hello-pangea/dnd

This project uses [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) for implementing drag and drop functionality. It's a performant, accessible React library (a maintained fork of react-beautiful-dnd).

### How It Works

The library uses three main components:

- **DragDropContext** - Wraps the part of your app where drag and drop happens
- **Droppable** - Defines areas where items can be dropped
- **Draggable** - Wraps individual items that can be dragged

### Implementation in This Project

We use drag and drop for reordering items in lists:

```tsx
<DragDropContext onDragEnd={handleDragEnd}>
  <Droppable droppableId="list">
    {(provided) => (
      <div ref={provided.innerRef} {...provided.droppableProps}>
        {items.map((item, index) => (
          <Draggable key={item.id} draggableId={item.id} index={index}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
              >
                {item.content}
              </div>
            )}
          </Draggable>
        ))}
        {provided.placeholder}
      </div>
    )}
  </Droppable>
</DragDropContext>
```

The `onDragEnd` callback handles reordering logic and persists changes to Firestore.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Firebase Documentation](https://firebase.google.com/docs) - learn about Firebase services
- [Zod Documentation](https://zod.dev) - learn about schema validation
- [shadcn/ui Documentation](https://ui.shadcn.com) - learn about the UI components
- [Hello Pangea DND Documentation](https://github.com/hello-pangea/dnd) - learn about drag and drop

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
