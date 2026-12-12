import { getRecommendations } from "../../../services/recommendation.service.js";
import { getUserRecommendations, deleteUserRecommendation } from "../../../services/userRecommendation.service.js";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DeleteAction from "../../../components/ui/DeleteAction.jsx";

const Recommendations = ({ currentUserId, version }) => {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const resDefault = await getRecommendations();
      const defaultData = (await resDefault.json()).map(r => ({
        ...r,
        isDeletable: false,
      }));

      const resUser = await getUserRecommendations();
      const userData = (await resUser.json()).map(r => ({
        ...r,
        isDeletable: r.userId === currentUserId,
      }));

      setData([...defaultData, ...userData]);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (currentUserId) getData();
  }, [currentUserId, version]);

  const handleDelete = async (id) => {
    try {
      const res = await deleteUserRecommendation(id, currentUserId);
      if (!res.ok) throw new Error("Delete failed");
      setData(prev => prev.filter(item => item._id !== id));
      toast.success("Recommendation deleted.");
      return true;
    } catch (error) {
      console.error(error);
      toast.error("Recommendation could not be deleted. Try again.");
      return false;
    }
  };

  return (
    <div className="p-6">
      <div className="space-y-4 max-w-2xl mx-auto">
        {data.map(item => (
          <div
            key={item._id}
            className="flex items-start gap-4 bg-white p-5 rounded-xl shadow relative"
          >
            {/* User Icon */}
            <img
              src="/userimage.png"
              alt="user"
              className="w-14 h-14 rounded-full object-cover"
            />

            {/* Content */}
            <div className="flex-1">
              <h2 className="text-xl font-bold text-blue-700">
                {item.subject}
              </h2>
              <p className="mt-1 text-gray-700 whitespace-pre-line">
                {item.comment}
              </p>
            </div>

            {/* Delete Button */}
            {item.isDeletable && (
              <DeleteAction name={item.subject} actionLabel="Delete recommendation" onDelete={() => handleDelete(item._id)} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
