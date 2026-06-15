import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { User } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { supabase } from "../../lib/supabase";

export default function AboutPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState("");
  const [yearOfBirth, setYearOfBirth] = useState("");
  const [city, setCity] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePhoto = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    const userId =
      user?.id ??
      (await supabase.auth.getSession()).data.session?.user
        .id ??
      sessionStorage.getItem("onboarding_user_id");
    if (!file || !userId) return;
    setUploading(true);
    setError("");
    try {
      const fileExt = file.name.split(".").pop();
      const filePath = `${userId}/${Date.now()}.${fileExt}`;
      const { error: upErr } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, { upsert: true });
      if (upErr) {
        setError(
          `Photo upload failed: ${upErr.message}. You can skip adding a photo for now.`,
        );
      } else {
        const {
          data: { publicUrl },
        } = supabase.storage
          .from("avatars")
          .getPublicUrl(filePath);
        setAvatarUrl(publicUrl);
      }
    } catch {
      setError(
        "Photo upload failed. You can skip adding a photo for now.",
      );
    }
    setUploading(false);
  };

  const handleContinue = async () => {
    if (!fullName.trim()) {
      setError("Your full name is required.");
      return;
    }
    setLoading(true);
    setError("");
    const {
      data: { session },
    } = await supabase.auth.getSession();
    const freshUser = session?.user;
    if (!freshUser?.id) {
      // Try getUser as fallback
      const {
        data: { user: u },
      } = await supabase.auth.getUser();
      if (!u?.id) {
        setError("Session expired. Please sign in again.");
        setLoading(false);
        return;
      }
    }
    const { error: err } = await supabase
      .from("users")
      .update({
        full_name: fullName.trim(),
        year_of_birth: yearOfBirth
          ? parseInt(yearOfBirth)
          : null,
        city: city.trim() || null,
        avatar_url: avatarUrl || null,
      })
      .eq("id", freshUser.id);
    if (err) {
      console.error("About update failed:", err.message);
      setError(err.message);
      setLoading(false);
      return;
    }
    console.log("About data saved successfully");
    setLoading(false);
    navigate("/onboarding/trusted");
  };

  return (
    <div className="size-full bg-canvas flex flex-col items-start overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-mist">
        <div className="bg-deep-blue h-full w-[40%]" />
      </div>

      <div className="flex-1 min-h-0 w-full overflow-y-auto pb-[100px]">
        <div className="flex flex-col items-start pt-[16px] px-[24px]">
          <button
            onClick={() => navigate(-1)}
            className="w-[24px] h-[24px] flex items-center justify-center mb-0 py-[8px]"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="#111111"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="flex flex-col gap-[8px] py-[24px] w-full">
            <p className="font-scholar italic text-[32px] text-night leading-[1.1]">
              A little about you
            </p>
            <p className="text-mid-grey text-[14px]">
              This is what makes your story yours.
            </p>
          </div>

          <div className="flex flex-col gap-[8px] items-center py-[20px] w-full">
            <button
              onClick={() => fileRef.current?.click()}
              className="w-[88px] h-[88px] rounded-full bg-white border-2 border-dashed border-mist flex items-center justify-center overflow-hidden"
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : uploading ? (
                <span className="w-5 h-5 border-2 border-mist border-t-deep-blue rounded-full animate-spin" />
              ) : (
                <User size={28} className="text-mist" />
              )}
            </button>
            <p className="text-mid-grey text-[11px]">
              Add photo
            </p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhoto}
            />
          </div>

          <div className="flex flex-col gap-[24px] pt-[20px] w-full">
            <div className="flex flex-col gap-[4px]">
              <div className="bg-white h-[56px] rounded-[14px] border border-mist flex items-center px-[16px]">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="flex-1 bg-transparent outline-none text-night text-[14px] placeholder:text-mid-grey"
                />
              </div>
              <p className="text-mid-grey text-[11px] pl-[4px]">
                This is how your story begins
              </p>
            </div>

            <div className="flex flex-col gap-[4px]">
              <div className="bg-white h-[56px] rounded-[14px] border border-mist flex items-center px-[16px]">
                <input
                  type="number"
                  value={yearOfBirth}
                  onChange={(e) =>
                    setYearOfBirth(e.target.value)
                  }
                  placeholder="Year of birth"
                  className="flex-1 bg-transparent outline-none text-night text-[14px] placeholder:text-mid-grey"
                />
              </div>
              <p className="text-mid-grey text-[11px] pl-[4px]">
                Used to personalize your story timeline
              </p>
            </div>

            <div className="flex flex-col gap-[4px]">
              <div className="bg-white h-[56px] rounded-[14px] border border-mist flex items-center px-[16px]">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Your city"
                  className="flex-1 bg-transparent outline-none text-night text-[14px] placeholder:text-mid-grey"
                />
              </div>
              <p className="text-mid-grey text-[11px] pl-[4px]">
                Optional
              </p>
            </div>

            {error && (
              <p className="text-coral text-[13px]">{error}</p>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex items-start pb-[24px] pt-[16px] px-[24px] bg-canvas">
        <button
          onClick={handleContinue}
          disabled={loading}
          className="flex-1 h-[56px] bg-night rounded-[28px] text-canvas text-[16px] font-medium flex items-center justify-center disabled:opacity-60"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
          ) : (
            "Continue"
          )}
        </button>
      </div>
    </div>
  );
}