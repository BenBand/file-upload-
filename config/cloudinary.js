const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config( {
    cloud_name: 'dmwyri1xf',
    api_key: '862943996974876',
    api_secret: 'kpf7k-_eeUs1kPeaAdjjdwpefF8'
} );

//console.log(cloudinary.config())

// Instance of cloudinary storage

const storage = new CloudinaryStorage( {
    cloudinary,
    allowedFormats: ['jpg', 'png'],
    params: {
        folder: 'nodejs',
        transformation: [{width: 500, height: 500, crop: 'limit'}]
    },
} );

module.exports = storage;