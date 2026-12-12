import { useEffect } from "react";
import { Box, Group, Paper, Stack, Text, Title } from "@mantine/core";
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
    try { await deleteUserRecommendation(id, currentUserId); list.setData((previous) => previous.filter((item) => item.key !== `user-${id}`)); toast.success("Study tip deleted."); return true; }
    catch (error) { toast.error(requestError(error, "Your study tip could not be deleted. Try again.")); return false; }
  };
  return <ListFeedback {...list} empty={!list.data.length} title="No study tips yet" description="Share a tip about what helps you learn."><Paper py={0}><Stack gap={0}>{list.data.map(item => <Box component="article" key={item.key} py="lg" style={{ borderBottom: '1px solid var(--le-border)' }}><Group justify="space-between" align="flex-start" gap="md"><Stack gap="sm" style={{ minWidth: 0, flex: 1 }}><Title order={2} style={{ overflowWrap: 'anywhere' }}>{item.subject}</Title><Text c="dimmed" style={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{item.comment}</Text>{item.isDeletable && <Text size="xs" c="dimmed">Your tip</Text>}</Stack>{item.isDeletable && <DeleteAction name={item.subject} actionLabel="Delete study tip" onDelete={() => remove(item._id)} />}</Group></Box>)}</Stack></Paper></ListFeedback>;
}