import { motion } from "framer-motion";
import { Users, Heart, UserCheck } from "lucide-react";
import type { TwitterUser } from "@/lib/twitter-api";

interface ProfileCardProps {
  user: TwitterUser;
}

const StatItem = ({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) => (
  <div className="flex flex-col items-center gap-1.5 p-4 rounded-2xl bg-muted/40 border border-border">
    <Icon className="w-5 h-5 text-primary" />
    <span className="text-2xl font-display font-bold text-foreground">{value}</span>
    <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">{label}</span>
  </div>
);

const ProfileCard = ({ user }: ProfileCardProps) => {
  return (
    <div className="w-full" aria-label="Twitter Profile Information">
      <div className="relative flex flex-col items-center pb-4">
        {user.avatar && (
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            src={user.avatar}
            alt={`${user.username} Twitter profile picture`}
            className="w-24 h-24 rounded-full border-4 border-primary shadow-lg object-cover"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.username)}&size=200&background=1d9bf0&color=fff&bold=true`;
            }}
          />
        )}
        <h2 className="mt-4 text-2xl font-display font-bold text-foreground">
          @{user.username}
        </h2>
        <span className={`mt-2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
          user.accountType?.toLowerCase().includes('private')
            ? 'bg-destructive/15 text-destructive'
            : 'bg-secondary/15 text-secondary'
        }`}>
          {user.accountType}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4">
        <StatItem icon={UserCheck} label="Following" value={user.following} />
        <StatItem icon={Users} label="Followers" value={user.followers} />
        <StatItem icon={Heart} label="Likes" value={user.likes} />
      </div>
    </div>
  );
};

export default ProfileCard;
