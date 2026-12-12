import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: (req, file) => ({
    folder: "uploads",
    resource_type: "auto",
    access_mode: "public",
    public_id: `${file.originalname.split(".")[0]}-${Date.now()}`,
  }),
});

export const uploadFile = multer({ storage }).single("file");
