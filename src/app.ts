import { runObserver } from "./observer/index";
import { runAdapter } from "./adapter/index";
import { runSingleton } from "./singleton/index";
import { runFactory } from "./factory/index";


(
  async () => {
    await runObserver();
    await runAdapter();
    await runSingleton();
    await runFactory();
  }
)();