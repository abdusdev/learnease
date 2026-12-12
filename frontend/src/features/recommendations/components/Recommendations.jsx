import { useEffect } from "react";
import { toast } from "react-toastify";
import { getRecommendations } from "../../../services/recommendation.service.js";
import { getUserRecommendations, deleteUserRecommendation } from "../../../services/userRecommendation.service.js";
import { readList, requestError } from "../../../lib/api.js";
import useRemoteList from "../../../hooks/useRemoteList.js";
import ListFeedback from "../../../components/ui/ListFeedback.jsx";
import DeleteAction from "../../../components/ui/DeleteAction.jsx";
const FIELDS = ["_id", "subject", "comment"];
async function loadRecommendations(userId, options) {
  const [defaults, users] = await Promise.all([getRecommendations(options).then((response) => readList(response, FIELDS)), getUserRecommendations(options).then((response) => readList(response, FIELDS))]);
  return [...defaults.map((item) => ({ ...item, key: `default-${item._id}`, isDeletable: false })), ...users.map((item) => ({ ...item, key: `user-${item._id}`, isDeletable: item.userId === userId }))];
}
export default function Recommendations({ currentUserId, version }) {
  const list = useRemoteList(loadRecommendations, currentUserId, FIELDS);
  const { retry } = list;
  useEffect(() => { if (version) retry(); }, [version, retry]);
  const remove = async (id) => {
    try { await deleteUserRecommendation(id, currentUserId); list.setData((previous) => previous.filter((item) => item.key !== `user-${id}`)); toast.success("Recommendation deleted."); return true; }
    catch (error) { toast.error(requestError(error, "Recommendation could not be deleted. Try again.")); return false; }
  };
  return <ListFeedback {...list} empty={!list.data.length} title="No recommendations yet" description="Add a study tip to share what helps you learn."><div className="mx-auto max-w-2xl space-y-4">{list.data.map((item) => <section key={item.key} className="flex min-w-0 flex-wrap items-start gap-4 rounded-panel bg-white p-5 text-slate-900 shadow">
    <div className="min-w-0 flex-1"><h2 className="text-xl font-bold text-blue-800 [overflow-wrap:anywhere]">{item.subject}</h2><p className="mt-2 whitespace-pre-line text-slate-700 [overflow-wrap:anywhere]">{item.comment}</p></div>
    {item.isDeletable && <DeleteAction name={item.subject} actionLabel="Delete recommendation" onDelete={() => remove(item._id)} />}
  </section>)}</div></ListFeedback>;
}
