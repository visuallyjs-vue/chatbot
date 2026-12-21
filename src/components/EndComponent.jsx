import { defineComponent } from 'vue';
const EndComponent = defineComponent({
  name: "EndComponent",
  inheritAttrs: false,
  props: ["ctx"],
  setup(props) {
    return () => {
      const {
        obj,
        model
      } = props.ctx;
      return <div class="vjs-chatbot-end" data-vjs-target="true">
        <div class="vjs-delete" onClick={() => model.removeNode(obj)}></div>
        </div>;
    };
  }
});
export default EndComponent;
