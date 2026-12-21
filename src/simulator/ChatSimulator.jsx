import { defineComponent, shallowRef, watch, onMounted } from 'vue';
import { useSurface } from "@visuallyjs/browser-ui-vue";
import { ACTION_AI, ACTION_CHOICE, ACTION_INPUT, ACTION_MESSAGE, ACTION_TEST, END, START } from "../constants.js";
import { findStartNode, getNextNodeFromNode, getNextNodeFromPort, suggestAiChoice } from "./engine.js";
import "./simulator.css";
const ChatSimulator = defineComponent({
  name: "ChatSimulator",
  inheritAttrs: false,
  props: [],
  setup() {
    const surface = useSurface();
    const open = shallowRef(false);
    const graph = shallowRef(null);
    const currentNode = shallowRef(null);
    const messages = shallowRef([]);
    const inputValue = shallowRef("");
    const lastUserInput = shallowRef("");
    const ended = shallowRef(false);
    const error = shallowRef(null);
    const logRef = shallowRef(null);
    onMounted(() => watch([() => messages.value, () => currentNode.value, () => ended.value], () => {
      if (logRef.value) {
        logRef.value.scrollTop = logRef.value.scrollHeight;
      }
    }, {
      immediate: true,
      flush: "post"
    }));
    function highlightNode(nodeId) {
      const model = surface.value?.model;
      if (!model || !nodeId) return;
      const vertex = model.getNode(nodeId);
      if (vertex) {
        model.setSelection(vertex);
      }
    }
    function advanceFrom(activeGraph, startFromNode, existingMessages, latestInput) {
      const nextMessages = [...existingMessages];
      let cursor = startFromNode;
      const visited = new Set();
      while (cursor && !visited.has(cursor.id)) {
        visited.add(cursor.id);
        if (cursor.type === START) {
          const next = getNextNodeFromNode(activeGraph, cursor.id);
          if (!next) {
            currentNode.value = cursor;
            highlightNode(cursor.id);
            messages.value = nextMessages;
            ended.value = true;
            return;
          }
          cursor = next;
          continue;
        }
        if (cursor.type === ACTION_MESSAGE) {
          nextMessages.push({
            role: "bot",
            text: cursor.message || cursor.label || "(empty message)"
          });
          const next = getNextNodeFromNode(activeGraph, cursor.id);
          if (!next) {
            currentNode.value = cursor;
            highlightNode(cursor.id);
            messages.value = nextMessages;
            ended.value = true;
            return;
          }
          cursor = next;
          continue;
        }
        if (cursor.type === ACTION_INPUT) {
          const promptText = cursor.message || cursor.prompt || cursor.label || "Enter a response:";
          nextMessages.push({
            role: "bot",
            text: promptText
          });
          currentNode.value = cursor;
          highlightNode(cursor.id);
          messages.value = nextMessages;
          ended.value = false;
          return;
        }
        if (cursor.type === ACTION_CHOICE || cursor.type === ACTION_TEST) {
          if (cursor.message) {
            nextMessages.push({
              role: "bot",
              text: cursor.message
            });
          }
          currentNode.value = cursor;
          highlightNode(cursor.id);
          messages.value = nextMessages;
          ended.value = false;
          return;
        }
        if (cursor.type === ACTION_AI) {
          const suggested = suggestAiChoice(cursor.choices || [], latestInput);
          nextMessages.push({
            role: "system",
            text: `${cursor.label || "AI Agent"} (${cursor.model || "llm"})${suggested ? ` — suggested branch: ${suggested.label}` : ""}`
          });
          currentNode.value = cursor;
          highlightNode(cursor.id);
          messages.value = nextMessages;
          ended.value = false;
          return;
        }
        if (cursor.type === END) {
          currentNode.value = cursor;
          highlightNode(cursor.id);
          messages.value = nextMessages;
          ended.value = true;
          return;
        }
        break;
      }
      messages.value = nextMessages;
      ended.value = true;
    }
    function startSimulation() {
      const exported = surface.value?.model?.exportData();
      if (!exported) {
        error.value = "Flow is not loaded yet.";
        return;
      }
      const startNode = findStartNode(exported);
      if (!startNode) {
        error.value = "Add a Start node to test this chatbot flow.";
        graph.value = exported;
        messages.value = [];
        currentNode.value = null;
        ended.value = true;
        return;
      }
      error.value = null;
      graph.value = exported;
      inputValue.value = "";
      lastUserInput.value = "";
      ended.value = false;
      advanceFrom(exported, startNode, [], "");
    }
    function handleToggle() {
      if (!open.value) {
        open.value = true;
        startSimulation();
      } else {
        open.value = false;
      }
    }
    function handleInputSubmit(e) {
      e.preventDefault();
      const trimmed = inputValue.value.trim();
      if (!trimmed || !graph.value || !currentNode.value) return;
      const updatedMessages = [...messages.value, {
        role: "user",
        text: trimmed
      }];
      inputValue.value = "";
      lastUserInput.value = trimmed;
      const next = getNextNodeFromNode(graph.value, currentNode.value.id);
      if (!next) {
        messages.value = updatedMessages;
        ended.value = true;
        return;
      }
      advanceFrom(graph.value, next, updatedMessages, trimmed);
    }
    function handleBranchSelect(choice) {
      if (!graph.value || !currentNode.value) return;
      const isAi = currentNode.value.type === ACTION_AI;
      const updatedMessages = [...messages.value, {
        role: isAi ? "system" : "user",
        text: isAi ? `Routed → ${choice.label}` : choice.label
      }];
      const next = getNextNodeFromPort(graph.value, currentNode.value.id, choice.id);
      if (!next) {
        messages.value = [...updatedMessages, {
          role: "system",
          text: `No connection from "${choice.label}".`
        }];
        ended.value = true;
        return;
      }
      advanceFrom(graph.value, next, updatedMessages, lastUserInput.value);
    }
    return () => {
      const choices = currentNode.value?.choices || [];
      const suggestedChoice = currentNode.value?.type === ACTION_AI ? suggestAiChoice(choices, lastUserInput.value) : null;
      return <>
            <button type="button" class={`vjs-chat-sim-trigger ${open.value ? "vjs-chat-sim-trigger-active" : ""}`} onClick={handleToggle} title="Test this chatbot flow interactively">
                {open.value ? "Close Test Chat" : "Test Chat"}
            </button>

            {open.value && <div class="vjs-chat-sim-drawer" onWheel={e => e.stopPropagation()}>
                    <div class="vjs-chat-sim-header">
                        <span class="vjs-chat-sim-title">Test Chat</span>
                        <div class="vjs-chat-sim-header-actions">
                            <button type="button" class="vjs-chat-sim-btn" onClick={startSimulation}>
                                Restart
                            </button>
                            <button type="button" class="vjs-chat-sim-close" onClick={() => open.value = false} aria-label="Close test chat">
                                ×
                            </button>
                        </div>
                    </div>

                    <div class="vjs-chat-sim-log" ref={logRef}>
                        {error.value && <div class="vjs-chat-sim-error">{error.value}</div>}
                        {messages.value.map((m, idx) => <div key={idx} class={`vjs-chat-sim-msg vjs-chat-sim-msg-${m.role}`}>
                                {m.text}
                            </div>)}
                        {ended.value && !error.value && <div class="vjs-chat-sim-ended">Conversation ended</div>}
                    </div>

                    {!ended.value && currentNode.value?.type === ACTION_INPUT && <form class="vjs-chat-sim-input-row" onSubmit={handleInputSubmit}>
                            <input type="text" value={inputValue.value} onInput={e => inputValue.value = e.target.value} placeholder={currentNode.value.prompt || "Type a reply..."} autoFocus />
                            <button type="submit">Send</button>
                        </form>}

                    {!ended.value && (currentNode.value?.type === ACTION_CHOICE || currentNode.value?.type === ACTION_TEST || currentNode.value?.type === ACTION_AI) && <div class="vjs-chat-sim-choices">
                            {choices.map(c => {
              const isSuggested = suggestedChoice && suggestedChoice.id === c.id;
              return <button key={c.id} type="button" class={`vjs-chat-sim-choice-btn ${isSuggested ? "vjs-chat-sim-choice-suggested" : ""}`} onClick={() => handleBranchSelect(c)}>
                                        {c.label || "Option"}
                                    </button>;
            })}
                        </div>}
                </div>}
        </>;
    };
  }
});
export default ChatSimulator;
