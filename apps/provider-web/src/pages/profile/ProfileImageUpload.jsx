import { useState } from "react";
import API from "../../services/axios";
import toast from "react-hot-toast";
import { Image as ImageIcon, UploadCloud } from "lucide-react";

const ProfileImageUpload = () => {
  const [image, setImage] = useState(null);

  const uploadImage = async () => {
    if (!image) {
      toast.error("Please select an image first");
      return;
    }
    
    try {
      const formData = new FormData();
      formData.append("image", image);
      await API.post("/providers/profile-image", formData);
      toast.success("Profile image successfully uploaded");
    } catch {
      toast.error("Upload failed");
    }
  };

  return (
    <div className="profile-card">
      <h2 className="profile-title">
        <ImageIcon size={24} />
        Profile Photo
      </h2>

      <div className="file-input-wrapper">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
      </div>

      <button onClick={uploadImage} className="profile-action-btn btn-teal">
        <UploadCloud size={18} />
        Upload Photo
      </button>
    </div>
  );
};

export default ProfileImageUpload;