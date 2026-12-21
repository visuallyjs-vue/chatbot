import { defineComponent } from 'vue';
const InputComponent = defineComponent({
  name: "InputComponent",
  inheritAttrs: false,
  props: ["ctx"],
  setup(props) {
    return () => {
      const {
        obj,
        model
      } = props.ctx;
      function deleteNode(e) {
        e.stopPropagation();
        model.removeNode(obj);
      }
      return <div class="vjs-chatbot-input" data-vjs-target="true">
            <div class="vjs-delete" onClick={deleteNode}></div>
            {obj.data.message}
            <textarea rows="4" cols="10" placeholder={obj.data.prompt} readOnly tabIndex={-1}></textarea>
            <div class="vjs-chatbot-connect" data-vjs-source="true"></div>
        </div>;
    };
  }
});
export default InputComponent;
