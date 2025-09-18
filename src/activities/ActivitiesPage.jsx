import { useQuery } from "../api/useQuery";

export default function ActivitiesPage() {
  const { data: activities, loading, error } = useQuery("/activities");

  return (
    <>
      <h1>Activities</h1>
      {loading && <p>Loading activities...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {activities &&
          activities.map((activity) => (
            <li key={activity.id}>
              <strong>{activity.name}</strong> : {activity.description}
            </li>
          ))}
      </ul>
    </>
  );
}
