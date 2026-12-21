import { defineComponent, shallowRef, triggerRef } from 'vue';
import { isNode, isPort } from "@visuallyjs/browser-ui";
import { InspectorComponent } from "@visuallyjs/browser-ui-vue";
import { ACTION_TEST, ACTION_MESSAGE, ACTION_CHOICE, ACTION_INPUT, ACTION_AI, START, END } from "./constants";
const CHOICE_PORT = "choicePort";
const EDGE = "edge";
const ChatbotInspector = defineComponent({
  name: "ChatbotInspector",
  inheritAttrs: false,
  props: [],
  setup() {
    function getType(obj) {
      return obj == null ? '' : isNode(obj) ? obj.data.type : isPort(obj) ? CHOICE_PORT : EDGE;
    }
    function isBaseAction(obj) {
      const t = getType(obj);
      return t === ACTION_MESSAGE || t === ACTION_CHOICE || t === ACTION_TEST;
    }
    function baseActionTemplate() {
      return <div class="vjs-chatbot-inspector">
                <label>Message</label>
                <textarea vjs-att="message" rows="3" placeholder="Enter message..." vjs-focus="true"></textarea>
            </div>;
    }
    const selection = shallowRef(null);
    function updateSelection(value) {
      selection.value = value;
      triggerRef(selection);
    }
    const renderSelection = current => {
      const currentType = getType(current);
      if (!current) {
        return <div class="vjs-chatbot-inspector vjs-chatbot-inspector-empty">
                            Select a node, choice, or connection to edit its properties.
                        </div>;
      }
      if (currentType === START || currentType === END) {
        return <div class="vjs-chatbot-inspector vjs-chatbot-inspector-empty">
                            {currentType === START ? "Start node — entry point of the flow." : "End node — terminates the conversation."}
                        </div>;
      }
      return <>
                        {isBaseAction(current) && baseActionTemplate()}

                        {currentType === ACTION_INPUT && <div class="vjs-chatbot-inspector">
                                <label>Message</label>
                                <input type="text" vjs-att="message" placeholder="message" vjs-focus="true" />
                                <label>Prompt</label>
                                <input type="text" vjs-att="prompt" placeholder="prompt" />
                            </div>}

                        {currentType === ACTION_AI && <div class="vjs-chatbot-inspector">
                                <label>Node Label</label>
                                <input type="text" vjs-att="label" placeholder="Analyze & Respond" />
                                <label>Model Selection</label>
                                <select vjs-att="model">
                                    <option value="gpt-4o">gpt-4o</option>
                                    <option value="gpt-4o-mini">gpt-4o-mini</option>
                                    <option value="claude-3-5-sonnet">claude-3-5-sonnet</option>
                                    <option value="custom-llm-api">custom-llm-api</option>
                                </select>
                                <label>System Prompt</label>
                                <textarea vjs-att="systemPrompt" rows="3"></textarea>
                                <label>User Prompt / Input Binding</label>
                                <textarea vjs-att="userPrompt" rows="3"></textarea>
                                <div class="vjs-chatbot-temp-row">
                                    <label>Temperature</label>
                                    <span class="vjs-chatbot-temp-value">{current.data.temperature ?? 0.7}</span>
                                </div>
                                <input type="range" vjs-att="temperature" min="0" max="1" step="0.1" />
                                <label>Max Tokens</label>
                                <input type="number" vjs-att="maxTokens" />
                                <label>Output Variable</label>
                                <input type="text" vjs-att="outputVariable" />
                            </div>}

                        {currentType === CHOICE_PORT && <div class="vjs-chatbot-inspector">
                                <label>Label</label>
                                <input type="text" vjs-att="label" vjs-focus="true" placeholder="enter label..." />
                            </div>}

                        {currentType === EDGE && <div class="vjs-chatbot-inspector">
                                <label>Label</label>
                                <input type="text" vjs-att="label" vjs-focus="true" />
                            </div>}
                    </>;
    };
    return () => <InspectorComponent onUpdate:modelValue={updateSelection}>{() => selection.value != null ? renderSelection(selection.value) : null}</InspectorComponent>;
  }
});
export default ChatbotInspector;
