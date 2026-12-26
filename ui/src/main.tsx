// The Profile page: see page.ts. Which hooks it has is the build's choice.
import { hooks } from "./hooks-live";

import { mount } from "./page";

mount(document, hooks);
