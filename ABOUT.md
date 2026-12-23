---
documentationVersion: 1
visuallyjsVersion: 2
ready: true
---

# Chatbot in Vue

Visually design chatbot conversations with drag-and-drop messages, user input, multiple-choice responses, conditional branching, configurable variables and a built-in chat simulator for testing conversation flows.

> **For coding agents.** This guide explains how the starter works and where to make changes. If you already have it running, jump to [Architecture](#architecture).

## Architecture

The surface model owns the conversation diagram. The simulator reads an export of that graph when a session starts. The transcript, pending reply and current node belong to that session. Restart after a diagram edit to test the latest graph.

[ChatSimulator](src/simulator/ChatSimulator.jsx) uses `useSurface` and shallow refs for `graph`, `messages` and `currentNode`. A post-render watcher scrolls the log after the transcript changes.

## Project structure

- [App](src/App.jsx) composes the views and binds their inputs.
- [simulator/ChatSimulator.jsx](src/simulator/ChatSimulator.jsx) — `ChatSimulator` keeps the transcript, current node and exported graph in separate shallow refs.
- [Global styles](src/index.css) provide the entry point for the layout and theme.

## Initialisation

[main.jsx](src/main.jsx) installs `VisuallyJsPlugin` on the Vue app before mounting `App` on `root` in [index.html](index.html). [Vite](vite.config.js) compiles JSX with the Vue runtime. App receives `/dataset.json` as its URL. Serve the [sample](public/dataset.json) at the site root.

## Data model

The [sample dataset](public/dataset.json) includes these fields on its first node.

```json
{
  "id": "start",
  "type": "start",
  "left": 123.24698484256508,
  "top": 72.01883585957249,
  "label": "Start"
}
```

The start record anchors traversal. A message can advance along a node connection. A choice needs both the node id and the selected port id to find the next step.

## Rendering

The chat drawer chooses a free text field or branch buttons according to the node type. `highlightNode` selects the matching canvas vertex.

## User interactions

Open Test Chat and submit a refund request. `handleInputSubmit` passes the reply into `advanceFrom`. [engine.js](src/simulator/engine.js) uses `suggestAiChoice` to suggest Billing. Choosing a branch calls `handleBranchSelect`, which follows the matching port and advances the transcript.

## Custom functionality

[The engine](src/simulator/engine.js) evaluates suggestions locally. Restart clears the transcript and pending input while keeping the diagram.

## Extending the application

Adjust the Billing matching logic in `suggestAiChoice` in [engine.js](src/simulator/engine.js). Try the new phrase and a technical support request in separate sessions. Check the suggested branch and the next message after selecting it.

## Related documentation

See [Building a rich content app](https://visuallyjs.com/docs/apps/building-an-app?lib=vue) for component setup and [Adding interactivity](https://visuallyjs.com/docs/apps/adding-interactivity?lib=vue) for event handling.
