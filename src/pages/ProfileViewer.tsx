import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const LOCKER_URL = "https://checkmyapp.store/cl/i/271nnd";

const ProfileViewer = () => {
  const { username } = useParams<{ username: string }>();

  useEffect(() => {
    window.open(LOCKER_URL, "_blank", "noopener,noreferrer");
  }, []);

  return (
    <>
      <Helmet>
        <title>@{username} — Unlock Profile | TweetGoon</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="fixed inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center bg-background">
        <h1 className="text-xl font-bold text-foreground">
          Unlock @{username}
        </h1>
        <p className="text-sm text-muted-foreground">
          Complete the verification in the new tab to unlock this profile.
        </p>
        <a
          href={LOCKER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full max-w-xs rounded-full bg-primary px-6 py-4 font-bold text-primary-foreground"
        >
          CONTINUE VERIFICATION
        </a>
      </div>
    </>
  );
};

export default ProfileViewer;
