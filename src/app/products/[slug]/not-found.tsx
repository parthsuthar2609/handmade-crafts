import { PackageX } from "lucide-react";
import { ButtonLink } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";

export default function ProductNotFound() {
  return (
    <Container className="py-20 md:py-28">
      <EmptyState
        icon={PackageX}
        title="Product not found"
        description="This piece may have sold out for good or moved. Explore the rest of the collection instead."
        action={<ButtonLink href="/products">Browse products</ButtonLink>}
      />
    </Container>
  );
}
