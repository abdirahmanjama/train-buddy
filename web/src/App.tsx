import { ApiStatus } from "./ApiStatus.tsx";

export function App() {
  return (
    <main className="page">
      <header>
        <h1>Train Buddy</h1>
        <ApiStatus />
      </header>

      {/* Your components go here. Start with UI Level 1 in the README. */}
      <p className="message">Nothing here yet. Start with UI Level 1 in the README.</p>
    </main>
  );
}
