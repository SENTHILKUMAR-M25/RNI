"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteFromCloudinary = exports.uploadMultiple = exports.uploadSingle = exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const multer_storage_cloudinary_1 = require("multer-storage-cloudinary");
const cloudinary_1 = require("cloudinary");
const constants_1 = require("../config/constants");
const errors_1 = require("../utils/errors");
cloudinary_1.v2.config({
    cloud_name: constants_1.CLOUDINARY_CLOUD_NAME,
    api_key: constants_1.CLOUDINARY_API_KEY,
    api_secret: constants_1.CLOUDINARY_API_SECRET,
});
const storage = new multer_storage_cloudinary_1.CloudinaryStorage({
    cloudinary: cloudinary_1.v2,
    params: (_req, file) => {
        const folder = _req.baseUrl.split("/").pop() || "uploads";
        return {
            folder: `rni/${folder}`,
            allowed_formats: ["jpg", "jpeg", "png", "gif", "webp", "pdf", "doc", "docx"],
            public_id: `${Date.now()}-${file.originalname.split(".")[0]}`,
        };
    },
});
const fileFilter = (_req, file, cb) => {
    const allowedMimes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
    }
    else {
        cb(new errors_1.BadRequestError("Invalid file type. Allowed: JPG, PNG, GIF, WebP, PDF, DOC, DOCX"));
    }
};
exports.upload = (0, multer_1.default)({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 },
});
const uploadSingle = (fieldName) => exports.upload.single(fieldName);
exports.uploadSingle = uploadSingle;
const uploadMultiple = (fieldName, maxCount = 10) => exports.upload.array(fieldName, maxCount);
exports.uploadMultiple = uploadMultiple;
const deleteFromCloudinary = async (url) => {
    try {
        const parts = url.split("/");
        const publicIdWithExt = parts.slice(parts.indexOf("upload") + 1).join("/");
        const publicId = publicIdWithExt.replace(/\.[^/.]+$/, "");
        await cloudinary_1.v2.uploader.destroy(publicId);
    }
    catch (error) {
        // silently fail
    }
};
exports.deleteFromCloudinary = deleteFromCloudinary;
//# sourceMappingURL=upload.js.map