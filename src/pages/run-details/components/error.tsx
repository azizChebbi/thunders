import { useNavigate } from "react-router-dom";

export default function Error() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <p className="text-destructive mb-4">Failed to load run data</p>
        <button onClick={() => navigate("/")} className="text-primary hover:underline">
          Go back
        </button>
      </div>
    </div>
  );
}
