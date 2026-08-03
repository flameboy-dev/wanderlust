const cloudinary = require("../cloudConfig");
const streamifier = require("streamifier");

const uploadImage = (file) => {
    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "wanderlust_DEV",
                transformation: [
                    {
                        width: 1000,
                        crop: "limit",
                        quality: "auto"
                    }
                ]
            },
            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }
        );

        streamifier
            .createReadStream(file.buffer)
            .pipe(stream);

    });
};

module.exports = uploadImage;