export const CHANNEL_PATTERN = /^[a-z][a-z0-9]*:[a-z][a-z0-9-]*$/;

export function assertChannel(channel) {
  if (!CHANNEL_PATTERN.test(channel)) {
    throw new Error(
      `IPC bus: invalid channel "${channel}". Must match ${CHANNEL_PATTERN.toString()}.`
    );
  }
}

export function defineInvoke(spec) {
  assertChannel(spec.channel);
  return Object.freeze({
    kind: "invoke",
    channel: spec.channel,
    input: spec.input,
    output: spec.output
  });
}

export function defineEvent(spec) {
  assertChannel(spec.channel);
  return Object.freeze({
    kind: "event",
    channel: spec.channel,
    payload: spec.payload
  });
}
