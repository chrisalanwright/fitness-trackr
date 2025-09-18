import { useQuery } from "../api/useQuery";
import { useAuth } from "../auth/AuthContext";
import { useMutation } from "../api/useMutation";

export default function ActivitiesPage() {
  const { data: activities, loading, error } = useQuery("/activities");
  const { token } = useAuth();

  const {
    mutate: deleteActivity,
    error: deleteError,
    loading: deleteLoading,
  } = useMutation();

  const handleDelete = (id) => {
    deleteActivity(id);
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
      {token && <form>{}</form>}
    </>
  );
}
