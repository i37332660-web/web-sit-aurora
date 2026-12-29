import { onScopeDispose, ref, watch } from "vue";
import { toApiError } from "../api/bridgeError";

export function useAvailabilityCheck(opts) {
  const delay = opts.delay ?? 1500;
  const state = ref("unknown");
  let timer = null;
  let token = 0;
  function clearTimer() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }
  watch(
    [opts.value, opts.ready],
    ([value, ready]) => {
      clearTimer();
      token += 1;
      if (!ready) {
        state.value = "unknown";
        return;
      }
      state.value = "checking";
      const myToken = token;
      timer = setTimeout(() => {
        void opts.query(value).then((result) => {
          if (myToken !== token) return;
          state.value = result === true ? "free" : result === false ? "taken" : result === "invalid" ? "invalid" : "unknown";
        });
      }, delay);
    },
    { immediate: true }
  );
  onScopeDispose(() => {
    clearTimer();
    token += 1;
  });
  return { state };
}

export const EMAIL_REJECTED_CODES = [1003, 4009];

export async function checkEmailAvailability(fetch2, email) {
  try {
    return (await fetch2(email)).emailAvailable;
  } catch (e) {
    const code = toApiError(e).body?.error;
    return code !== void 0 && EMAIL_REJECTED_CODES.includes(code) ? "invalid" : null;
  }
}

export function availabilityItems(state, labels) {
  switch (state) {
    case "free":
      return [{ key: "avail", label: labels.free, tone: "met" }];
    case "taken":
      return [{ key: "avail", label: labels.taken, tone: "warn" }];
    case "invalid":
      return labels.invalid === void 0 ? [] : [{ key: "avail", label: labels.invalid, tone: "warn" }];
    case "checking":
      return [{ key: "avail", label: labels.checking, tone: "checking" }];
    default:
      return [];
  }
}
