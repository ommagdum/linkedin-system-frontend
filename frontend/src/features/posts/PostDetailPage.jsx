import { useParams } from "react-router-dom";
import { PageHeader } from "@/components/shared/PageHeader";

export default function PostDetailPage() {
  const { postId } = useParams();
  return (
    <div>
      <PageHeader title="Post" />
      <p className="p-6 text-sm text-muted-text">
        Post detail placeholder for <span className="font-mono">{postId}</span>.
      </p>
    </div>
  );
}
