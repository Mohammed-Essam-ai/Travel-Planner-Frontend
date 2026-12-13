import Button from "../../components/common/Button";
import { EmptyState } from "../../components/common/Feedback";
import PageShell from "../../components/layout/PageShell";

export default function NotFoundPage() {
  return <PageShell size="narrow"><EmptyState icon="compass" title="404 – Page not found" text="Looks like this route took a wrong turn." action={<Button to="/">Back home</Button>} /></PageShell>;
}
