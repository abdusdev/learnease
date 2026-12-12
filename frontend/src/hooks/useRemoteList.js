import { useCallback, useEffect, useRef, useState } from "react";
import { readList, requestError, validateList } from "../lib/api.js";

const NO_FIELDS = [];
export default function useRemoteList(load, ownerId, fields = NO_FIELDS) {
  const [state, setState] = useState({ ownerId, data: [], loading: Boolean(ownerId), error: "" });
  const [attempt, setAttempt] = useState(0);
  const revision = useRef(0);
  const owner = useRef(ownerId);
  owner.current = ownerId;
  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  useEffect(() => {
    if (!ownerId) return;
    let active = true;
    const controller = new AbortController();
    const startedAt = revision.current;
    setState((previous) => ({ ownerId, data: previous.ownerId === ownerId ? previous.data : [], loading: true, error: "" }));
    Promise.resolve().then(() => load(ownerId, { signal: controller.signal }))
      .then((response) => Array.isArray(response) ? validateList(response, fields) : readList(response, fields))
      .then((data) => {
        if (!active) return;
        if (revision.current !== startedAt) { retry(); return; }
        setState({ ownerId, data, loading: false, error: "" });
      })
      .catch((error) => { if (active) setState((previous) => ({ ...previous, loading: false, error: requestError(error) })); });
    return () => { active = false; controller.abort(); };
  }, [load, ownerId, fields, attempt, retry]);
  const setData = useCallback((update) => {
    if (owner.current !== ownerId) return;
    revision.current++;
    setState((previous) => previous.ownerId !== ownerId ? previous : { ...previous, data: typeof update === "function" ? update(previous.data) : update });
  }, [ownerId]);
  return { ...(state.ownerId === ownerId ? state : { data: [], loading: Boolean(ownerId), error: "" }), retry, setData };
}
