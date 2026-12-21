import { defineComponent } from 'vue';
const StartComponent = defineComponent({
  name: "StartComponent",
  inheritAttrs: false,
  props: ["ctx"],
  setup(props) {
    return () => {
      const {
        obj,
        model
      } = props.ctx;
      return <div class="vjs-chatbot-start">
        <div class="vjs-delete" onClick={() => model.removeNode(obj)}></div>
        <div class="vjs-chatbot-connect" data-vjs-source="true"></div>
        </div>;
    };
  }
});
export default StartComponent;
