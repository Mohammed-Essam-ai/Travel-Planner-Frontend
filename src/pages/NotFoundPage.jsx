import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { EmptyState } from "../components/common/Common";
import PageContainer from "../components/common/PageContainer";

export default function NotFoundPage() {
  return <PageContainer size="narrow"><EmptyState icon={Compass} title="404 – Page not found" text="Looks like this route took a wrong turn." action={<Link to="/" className="btn-primary">Back home</Link>} /></PageContainer>;
}
