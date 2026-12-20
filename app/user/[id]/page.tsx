import { UserProfileContent } from "@/components/pages/user-profile/user-profile-content";

export default async function UserProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <UserProfileContent id={id} />;
}
