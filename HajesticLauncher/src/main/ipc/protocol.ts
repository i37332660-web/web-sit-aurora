import { ProtocolContract } from "../../shared/api/protocol";
import { emitEventToAll, registerInvoke } from "./bus";

export function registerProtocolHandlers(container, opts = {}) {
  const protocolHandler = container.resolve("protocolHandler");
  const windowManager = container.resolve("windowManager");
  const auth = container.resolve("authService");
  const logger = container.resolve("loggerFactory").createLogger("protocol");
  let pendingJoin = null;
  let pendingHandoffCode = null;
  const handleJoin = (serverId) => {
    if (windowManager.getByRole("main")) {
      logger.info("protocol: forwarding join to main window", { serverId });
      emitEventToAll(ProtocolContract.onJoin, { serverId });
      windowManager.focusActive();
    } else {
      logger.info("protocol: main window not ready, holding join", { serverId });
      pendingJoin = serverId;
    }
  };
  const handleHandoff = (code) => {
    const snapshot = auth.getSnapshot();
    if (snapshot.state === "restoring") {
      logger.info("protocol: session restoring, holding handoff code");
      pendingHandoffCode = code;
      return;
    }
    windowManager.focusActive();
    if (snapshot.state === "signed-in") {
      logger.info("protocol: handoff code ignored — already signed in");
      return;
    }
    logger.info("protocol: exchanging handoff code for session");
    auth.exchangeHandoff(code).then((res) => {
      if (res.ok) {
        logger.info("protocol: handoff sign-in complete");
      } else {
        logger.warn("protocol: handoff exchange failed", {
          code: res.error.code,
          status: res.error.status,
          message: res.error.message
        });
      }
    }).catch((err) => {
      logger.warn("protocol: handoff exchange threw", {
        error: err instanceof Error ? err.message : String(err)
      });
    });
  };
  const dispatch = (event) => {
    if (event.action.kind === "join") {
      handleJoin(event.action.serverId);
    } else {
      handleHandoff(event.action.code);
    }
  };
  protocolHandler.onDeepLink(() => {
    for (const event of protocolHandler.drain()) {
      dispatch(event);
    }
  });
  auth.onChange((snapshot) => {
    if (snapshot.state === "restoring") return;
    if (pendingHandoffCode === null) return;
    const code = pendingHandoffCode;
    pendingHandoffCode = null;
    handleHandoff(code);
  });
  registerInvoke(
    ProtocolContract.consumePendingJoin,
    () => {
      let backlogJoin = null;
      for (const event of protocolHandler.drain()) {
        if (event.action.kind === "join") {
          backlogJoin = event.action.serverId;
        } else {
          handleHandoff(event.action.code);
        }
      }
      const result = backlogJoin ?? pendingJoin;
      pendingJoin = null;
      if (result !== null) {
        logger.info("protocol: pending join consumed", { serverId: result });
      }
      return result;
    },
    opts
  );
  for (const event of protocolHandler.drain()) {
    dispatch(event);
  }
}
