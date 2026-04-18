import { v2 as cloudinary } from "cloudinary";
cloudinary.config({
  cloud_name: 'do7pgyyky',
  api_key: '259847939337438',
  api_secret: 'kEMSYAX5hznPJ_SJLHNiqBPgBA8'
});
cloudinary.uploader.upload("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=", {folder: "test"})
  .then(res => console.log("Success:", res.secure_url))
  .catch(err => console.error("Error:", err));
