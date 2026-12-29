import { AuthContract } from "../../shared/api/auth";
import { isErr } from "../../shared/core/result";
import { IpcError, IpcErrorCode } from "../../shared/ipc/errors";
import { emitEventToAll, registerInvoke } from "./bus";

export function registerAuthHandlers(container, opts = {}) {
  const auth = container.resolve("authService");
  auth.onChange((snapshot) => {
    emitEventToAll(AuthContract.onAuthState, snapshot);
    void driveWindowTransitions(container, snapshot);
  });
  registerInvoke(
    AuthContract.logout,
    async () => {
      await auth.logout();
    },
    opts
  );
  registerInvoke(AuthContract.login, async (payload) => unwrap(await auth.login(payload)), opts);
  registerInvoke(
    AuthContract.confirm2FA,
    async (payload) => unwrap(await auth.confirm2FA(payload)),
    opts
  );
  registerInvoke(
    AuthContract.cancelTwoFa,
    () => {
      auth.cancelTwoFa();
    },
    opts
  );
  registerInvoke(
    AuthContract.register,
    async (payload) => unwrap(await auth.register(payload)),
    opts
  );
  registerInvoke(
    AuthContract.registerCheckAvailability,
    async ({ email, nickname }) => unwrap(await auth.registerCheckAvailability({ email, nickname })),
    opts
  );
  registerInvoke(
    AuthContract.registerConfirmEmail,
    async (payload) => unwrap(await auth.registerConfirmEmail(payload)),
    opts
  );
  registerInvoke(
    AuthContract.registerResendEmailCode,
    async () => unwrap(await auth.registerResendEmailCode()),
    opts
  );
  registerInvoke(
    AuthContract.loginResendCode,
    async () => unwrap(await auth.loginResendCode()),
    opts
  );
  registerInvoke(
    AuthContract.requestPasswordReset,
    async (payload) => {
      unwrap(await auth.requestPasswordReset(payload));
    },
    opts
  );
  registerInvoke(
    AuthContract.confirmPasswordReset,
    async (payload) => {
      unwrap(await auth.confirmPasswordReset(payload));
    },
    opts
  );
  registerInvoke(AuthContract.getCurrentUser, async () => unwrap(await auth.getCurrentUser()), opts);
  registerInvoke(AuthContract.getAuthState, () => auth.getSnapshot(), opts);
  registerInvoke(
    AuthContract.getCaptchaType,
    async ({ action }) => unwrap(await auth.getCaptchaType(action)),
    opts
  );
  registerInvoke(
    AuthContract.changeEmailRequest,
    async (payload) => {
      unwrap(await auth.changeEmailRequest(payload));
    },
    opts
  );
  registerInvoke(
    AuthContract.changeEmailConfirm,
    async (payload) => {
      unwrap(await auth.changeEmailConfirm(payload));
    },
    opts
  );
  registerInvoke(
    AuthContract.requestPasswordChange,
    async () => unwrap(await auth.requestPasswordChange()),
    opts
  );
  registerInvoke(
    AuthContract.confirmPasswordChange,
    async (payload) => {
      unwrap(await auth.confirmPasswordChange(payload));
    },
    opts
  );
  registerInvoke(AuthContract.totpEnable, async () => unwrap(await auth.totpEnable()), opts);
  registerInvoke(
    AuthContract.totpConfirm,
    async (payload) => unwrap(await auth.totpConfirm(payload)),
    opts
  );
  registerInvoke(
    AuthContract.totpDisable,
    async (payload) => {
      unwrap(await auth.totpDisable(payload));
    },
    opts
  );
  registerInvoke(AuthContract.getSessions, async () => unwrap(await auth.getSessions()), opts);
  registerInvoke(
    AuthContract.deleteSession,
    async (payload) => {
      unwrap(await auth.deleteSession(payload));
    },
    opts
  );
  registerInvoke(
    AuthContract.deleteOtherSessions,
    async () => unwrap(await auth.deleteOtherSessions()),
    opts
  );
  registerInvoke(
    AuthContract.getLoginHistory,
    async (payload) => unwrap(await auth.getLoginHistory(payload)),
    opts
  );
  registerInvoke(
    AuthContract.uploadAvatar,
    async ({ image }) => {
      unwrap(await auth.uploadAvatar(image));
    },
    opts
  );
  registerInvoke(
    AuthContract.createHandoff,
    async (payload) => unwrap(await auth.createHandoff(payload)),
    opts
  );
}

async function driveWindowTransitions(container, snapshot) {
  if (snapshot.state === "restoring") return;
  const wm = container.resolve("windowManager");
  const masterlist = container.resolve("masterlistService");
  if (snapshot.state === "signed-in") {
    masterlist.start();
    if (wm.getByRole("auth")) {
      await wm.transitionAuthToMain();
    }
    return;
  }
  if (snapshot.state === "signed-out") {
    masterlist.stop();
    if (wm.getByRole("main")) {
      await wm.transitionMainToAuth();
    }
  }
}

function unwrap(result) {
  if (isErr(result)) {
    throw apiErrorToIpc(result.error);
  }
  return result.value;
}

function apiErrorToIpc(err) {
  const code = mapErrorCode(err);
  return new IpcError(code, err.message, { apiError: err });
}

function mapErrorCode(err) {
  if (err.code !== "HTTP_ERROR") return IpcErrorCode.Internal;
  if (err.status === 401 || err.status === 403) return IpcErrorCode.Unauthorized;
  if (err.status === 404) return IpcErrorCode.NotFound;
  if (err.status && err.status >= 400 && err.status < 500) return IpcErrorCode.Validation;
  return IpcErrorCode.Internal;
}
