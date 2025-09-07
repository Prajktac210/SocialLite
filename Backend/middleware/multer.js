
import multer from "multer"

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, "./uploads")  // ✅ saves in uploads folder
    },
    filename: (req, file, callback) => {
        let filename = `Sociallite_${Date.now()}_${file?.originalname}`
        callback(null, filename) // ✅ unique filename
    }
})

const upload = multer({ storage: storage })

export default upload;
