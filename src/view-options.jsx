import { PlainArrowOverlay, EVENT_TAP, AnchorLocations } from "@visuallyjs/browser-ui";
import StartComponent from "./components/StartComponent.jsx";
import EndComponent from "./components/EndComponent.jsx";
import MessageComponent from "./components/MessageComponent.jsx";
import InputComponent from "./components/InputComponent.jsx";
import ChoiceComponent from "./components/ChoiceComponent.jsx";
import TestComponent from "./components/TestComponent.jsx";
import AiAgentComponent from "./components/AiAgentComponent.jsx";
import { ACTION_AI, ACTION_CHOICE, ACTION_INPUT, ACTION_MESSAGE, ACTION_TEST, END, SELECTABLE, START } from "./constants.js";

/**
 * View options map node/group types to the JSX used to render them and to various aspects of the given vertex type's
 * behaviour. They also allow you to map edge types to edge appearance and behaviour, although for simple config
 * you can use the `edges` render option in place of an edge mapping a view (see code above).
 */
const viewOptions = {
  nodeTypes: {
    [SELECTABLE]: {
      events: {
        [EVENT_TAP]: p => {
          p.model.setSelection(p.obj);
        }
      }
    },
    [START]: {
      parent: SELECTABLE,
      component: {
        inheritAttrs: false,
        setup(ctx) {
          return () => <StartComponent ctx={{...ctx}} />;
        }
      }
    },
    [END]: {
      parent: SELECTABLE,
      component: {
        inheritAttrs: false,
        setup(ctx) {
          return () => <EndComponent ctx={{...ctx}} />;
        }
      }
    },
    [ACTION_MESSAGE]: {
      parent: SELECTABLE,
      component: {
        inheritAttrs: false,
        setup(ctx) {
          return () => <MessageComponent ctx={{...ctx}} />;
        }
      }
    },
    [ACTION_INPUT]: {
      parent: SELECTABLE,
      component: {
        inheritAttrs: false,
        setup(ctx) {
          return () => <InputComponent ctx={{...ctx}} />;
        }
      }
    },
    [ACTION_CHOICE]: {
      parent: SELECTABLE,
      component: {
        inheritAttrs: false,
        setup(ctx) {
          return () => <ChoiceComponent ctx={{...ctx}} />;
        }
      }
    },
    [ACTION_TEST]: {
      parent: SELECTABLE,
      component: {
        inheritAttrs: false,
        setup(ctx) {
          return () => <TestComponent ctx={{...ctx}} />;
        }
      }
    },
    [ACTION_AI]: {
      parent: SELECTABLE,
      component: {
        inheritAttrs: false,
        setup(ctx) {
          return () => <AiAgentComponent ctx={{...ctx}} />;
        }
      }
    }
  },
  portTypes: {
    choice: {
      anchor: [AnchorLocations.Left, AnchorLocations.Right],
      events: {
        [EVENT_TAP]: p => {
          p.model.setSelection(p.obj);
        }
      }
    }
  }
};
export const edgeTypes = {
  default: {
    deleteButton: "hover",
    overlays: [{
      type: PlainArrowOverlay.type,
      options: {
        location: 1,
        width: 10,
        length: 10
      }
    }],
    label: "{{label}}",
    useHTMLLabel: true,
    events: {
      [EVENT_TAP]: p => {
        p.model.setSelection(p.obj);
      }
    }
  }
};
export default viewOptions;
