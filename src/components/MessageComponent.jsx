import { defineComponent } from 'vue';
const MessageComponent = defineComponent({
  name: "MessageComponent",
  inheritAttrs: false,
  props: ["ctx"],
  setup(props) {
    return () => {
      const {
        obj,
        model
      } = props.ctx;
      return <div class="vjs-chatbot-message" data-vjs-target="true">
        <div class="vjs-delete" onClick={() => model.removeNode(obj)}></div>
    {obj.data.message}
        <div class="vjs-chatbot-connect" data-vjs-source="true"></div>
        </div>;
    };
  }
});
export default MessageComponent;
