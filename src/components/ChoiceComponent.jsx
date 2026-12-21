import { defineComponent } from 'vue';
import { uuid } from "@visuallyjs/browser-ui";
const ChoiceComponent = defineComponent({
  name: "ChoiceComponent",
  inheritAttrs: false,
  props: ["ctx"],
  setup(props) {
    return () => {
      const {
        obj,
        model
      } = props.ctx;
      function addChoice(e) {
        e.stopPropagation();
        const p = model.addPort(obj, {
          id: uuid(),
          label: "Option"
        });
        setTimeout(() => model.setSelection(p));
      }
      function removeChoice(e, id) {
        e.stopPropagation();
        model.removePort(obj, id);
      }
      function inspectChoice(e, id) {
        e.stopPropagation();
        model.setSelection(obj.getPort(id));
      }
      function deleteNode(e) {
        e.stopPropagation();
        model.removeNode(obj);
      }
      return <div class="vjs-chatbot-choice" data-vjs-target="true">
            <div class="vjs-delete" onClick={deleteNode}></div>
            <span style={{
          padding: "0.5rem"
        }}>{obj.data.message}</span>
            <div class="vjs-choice-add" onClick={addChoice}></div>
            {(obj.data.choices || []).map(c => <div key={c.id} class="vjs-chatbot-choice-option" data-vjs-source="true" data-vjs-port-type="choice" data-vjs-port={c.id} onClick={e => inspectChoice(e, c.id)}>
                    {c.label}
                    <div class="vjs-choice-delete" onClick={e => removeChoice(e, c.id)}></div>
                </div>)}
        </div>;
    };
  }
});
export default ChoiceComponent;
