import { useState } from "react";
import useQuery from "../api/useQuery";
import { useAuth } from "../auth/AuthContext";
import useMutation from "../api/useMutation";

export default function ActivitiesPage() {
  const { data: activities, loading, error } = useQuery("/activities");
  const { token } = useAuth();

  const {
    mutate: deleteActivity,
    error: deleteError,
    loading: deleteLoading,
  } = useMutation("DELETE", "/activities", ["activities"]);

  const handleDelete = (id) => {
    deleteActivity(null, `/activities/${id}`);
  };

  const {
    mutate: addActivity,
    error: addError,
    loading: addLoading,
  } = useMutation("POST", "/activities", ["activities"]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleAddActivity = (e) => {
    e.preventDefault();
    addActivity({ name, description });
    setName("");
    setDescription("");
  };

  return (
    <>
      <h1>Activities</h1>
      {loading && <p>Loading activities...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {deleteError && <p style={{ color: "red" }}>{deleteError}</p>}
      <ul>
        {activities &&
          activities.map((activity) => (
            <li key={activity.id}>
              <strong>{activity.name}</strong> : {activity.description}
              {token && (
                <button
                  onClick={() => handleDelete(activity.id)}
                  disabled={deleteLoading}
                >
                  Delete
                </button>
              )}
            </li>
          ))}
      </ul>
      {token && (
        <form onSubmit={handleAddActivity}>
          <h2>Add Activity</h2>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            required
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            required
          />
          <button type="submit" disabled={addLoading}>
            Add
          </button>
          {addError && <p style={{ color: "red" }}>{addError}</p>}
        </form>
      )}
    </>
  );
}
