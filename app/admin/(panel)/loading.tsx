import { CardsSkeleton, TableSkeleton } from "@/components/admin/skeletons";

export default function AdminLoading() {
  return (
    <>
      <CardsSkeleton count={6} />
      <TableSkeleton rows={5} cols={4} />
    </>
  );
}
