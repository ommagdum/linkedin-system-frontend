import { useParams } from "react-router-dom";
import { PageHeader } from "@/components/shared/PageHeader";

export default function ProfilePage() {
  const { userId } = useParams();
  return (
    <div>
      <PageHeader title="Profile" />
      <p className="p-6 text-sm text-muted-text">
        Profile placeholder for <span className="font-mono">{userId}</span>.
      </p>
    </div>
  );
}
