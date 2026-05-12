# FlowBoard PM: Build Plan

High-level steps for building the FlowBoard project across Section 1, Part 5. Each part has a clear deliverable and gets sign-off before the next one begins. The agent should treat this as a checklist: enrich it in Part 1, then execute one part at a time with user approval gates between each.

---

## Part 1: Plan Enrichment

Take this 10-part outline and enrich each part into a detailed checklist of substeps, tests, and success criteria the agent can check off. Also create an `AGENTS.md` file inside the `frontend/` directory that describes the existing React code there (components, state management, styling conventions, dummy data structure). Get user approval on the enriched plan before any other work begins. No code changes in Part 1.

## Part 2: Scaffolding

Set up the backend in `backend/` with FastAPI, managed with `uv`. Write start scripts in `scripts/` for both the backend (port `8000`) and the frontend (port `3000`). The backend should expose two routes to confirm it's running: `GET /health` (returns `{"status": "ok"}`) and `GET /api/hello` (returns a simple "Hello from FastAPI" message). Configure CORS so the frontend on `localhost:3000` can call the backend on `localhost:8000`. Verify by running both servers in two terminals and hitting the routes in the browser.

## Part 3: Wire Up the Frontend

The frontend continues to run separately on `localhost:3000` (Next.js dev server). It should load the existing FlowBoard Kanban UI and make a verifiable API call to the backend at `localhost:8000` (e.g., calling `/api/hello` on page load and rendering the response somewhere visible). Comprehensive unit and integration tests.

## Part 4: Add a Fake Sign-In Experience

On first hitting the app, the user must log in with hard-coded credentials (`user` / `password`) before the Kanban becomes visible. Add a logout button that returns the user to the login screen. The session should persist across browser refreshes so the user doesn't have to re-log-in constantly while testing. Comprehensive tests for the login and logout flows.

## Part 5: Database Design

Propose a SQLite schema for the Kanban (users, boards, columns, cards, ordering, timestamps). Document the proposal in `docs/database.md` with rationale for each table, the relationships between them, and the indexing strategy. Get user sign-off on the schema before implementing it. No code changes in Part 5.

## Part 6: Backend API

Implement the schema from Part 5 and add REST endpoints to read and modify Kanban state for the logged-in user. At minimum: `GET /api/board`, `POST /api/cards`, `PATCH /api/cards/:id`, `DELETE /api/cards/:id`, `PATCH /api/columns/:id`. The database file is created on first run if it doesn't exist. Comprehensive backend unit tests covering each route, including error cases.

## Part 7: Frontend + Backend Integration

Wire the frontend up to the backend API so the app is a fully persistent Kanban board: adding, editing, moving, and deleting cards all hit the backend and persist in the database. Confirm persistence by making changes, refreshing the page, and seeing the same state. Test thoroughly, including the drag-and-drop flow.

## Part 8: AI Connectivity

Add a backend route that calls OpenRouter with a trivial prompt (e.g., "what is 2+2?") and returns the response. This is a connectivity smoke test, with no Kanban context yet. Confirm the API key (read from a `.env` file at the project root) works, OpenRouter responds, and the response shape is what the next steps will need.

## Part 9: AI With Board Context and Structured Outputs

Extend the AI route so it always calls OpenRouter with: (a) the JSON of the user's current Kanban board, (b) the user's question, and (c) conversation history. The AI must respond using Structured Outputs that include both a text response for the user *and* an optional update instruction for the Kanban (e.g., "move card X to column Y", "create card with title Z in column W"). Test thoroughly with prompts that should and shouldn't trigger board updates.

## Part 10: AI Chat in the UI

Add the AI chat to the frontend in three pieces:

(a) A sidebar chat widget that lives alongside the Kanban board. Styled to match the FlowBoard palette.

(b) Wire the chat input to the backend route from Part 9. Display the AI's text response in the chat.

(c) When the AI's Structured Output includes a Kanban update, apply it to the backend (DB) and have the frontend refresh automatically so the change is visible without a manual page reload.

The user can now move, create, and edit cards via natural language. Test the full loop end to end: type a request, see the AI respond, see the board update, refresh the page, confirm the change persisted.
