import { CustomerProfileCard } from "@/components/dashboard/customer-profile-card";
import { profileInfo } from "@/lib/api/customer";
import { getLoggedInUserId } from "@/lib/user";

const ProfilePage = async() => {
  const userId =await getLoggedInUserId()

  const myProfile = await profileInfo(userId)
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-muted-foreground">
          Manage your account details and session.
        </p>
      </div>

      <CustomerProfileCard profile={myProfile} />
    </div>
  );
};

export default ProfilePage;
