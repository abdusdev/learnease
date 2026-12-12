import { useContext, useMemo } from "react";
import useRemoteList from "./useRemoteList.js";
import { DeletionContext } from "../lib/deletionContext.js";
import { deletionRows } from "../lib/deletionQueue.js";

export default function useUndoableList(load, ownerId, fields, resource) {
  const remote = useRemoteList(load, ownerId, fields);
  const { queue, entries } = useContext(DeletionContext);
  const data = useMemo(() => deletionRows(remote.data, entries, ownerId, resource), [remote.data, entries, ownerId, resource]);
  return { ...remote, data, queueDelete: (record, label, triggerLabel) => queue.stage({ ownerId, resource, record, label, triggerLabel, index: remote.data.findIndex((item) => item._id === record._id) }) };
}
