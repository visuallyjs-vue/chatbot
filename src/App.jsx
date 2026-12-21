import { defineComponent } from 'vue';
import { SurfaceProvider, SurfaceComponent, ControlsComponent, MiniviewComponent } from "@visuallyjs/browser-ui-vue";
import renderOptions from './render-options';
import modelOptions from './model-options';
import Palette from "./Palette.jsx";
import Inspector from './Inspector.jsx';
import { ChatSimulator } from "./simulator";
const App = defineComponent({
  name: "App",
  inheritAttrs: false,
  props: ["url", "hidePaletteAndInspector"],
  setup(props) {
    return () => <div class="vjs-chatbot">
            <SurfaceProvider>{() => <>
                <div class="vjs-chatbot-canvas">
                    <SurfaceComponent options={renderOptions} modelOptions={modelOptions} url={props.url}>{() => <>
                        <ControlsComponent />
                        <MiniviewComponent typeFunction={v => v.type} />
                    </>}</SurfaceComponent>
                    <ChatSimulator />
                </div>
                {props.hidePaletteAndInspector !== true && <div class="vjs-chatbot-rhs">
                        <Palette />
                        <Inspector />
                    </div>}
            </>}</SurfaceProvider>
        </div>;
  }
});
export default App;
