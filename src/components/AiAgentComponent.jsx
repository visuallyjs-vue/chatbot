import { defineComponent } from 'vue';
const AiAgentComponent = defineComponent({
  name: "AiAgentComponent",
  inheritAttrs: false,
  props: ["ctx"],
  setup(props) {
    return () => {
      const {
        obj,
        model
      } = props.ctx;
      function inspectChoice(e, id) {
        e.stopPropagation();
        model.setSelection(obj.getPort(id));
      }
      function deleteNode(e) {
        e.stopPropagation();
        model.removeNode(obj);
      }
      return <div class="vjs-chatbot-ai" data-vjs-target="true">
            <div class="vjs-delete" onClick={deleteNode}></div>
            <div class="vjs-chatbot-ai-header">
                <span class="vjs-chatbot-ai-icon">✨</span>
                <span class="vjs-chatbot-ai-title">{obj.data.label || 'AI Prompt / Agent'}</span>
            </div>
            <div class="vjs-chatbot-ai-body">
                {(obj.data.choices || []).map(c => <div key={c.id} class="vjs-chatbot-choice-option" data-vjs-source="true" data-vjs-port-type="choice" data-vjs-port={c.id} onClick={e => inspectChoice(e, c.id)}>
                        {c.label}
                    </div>)}
            </div>
        </div>;
    };
  }
});
export default AiAgentComponent;
