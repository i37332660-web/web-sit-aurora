export function createStatedPromise(promise) {
  let isPending = true;
  const wrapped = promise.then(
    (result) => {
      isPending = false;
      return result;
    },
    (err) => {
      isPending = false;
      throw err;
    }
  );
  return Object.assign(wrapped, { getIsPending: () => isPending });
}
