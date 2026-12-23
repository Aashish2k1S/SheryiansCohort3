const fileUpload = (req, res) => {
    try {
        // let { file, body } = req;
        let { files, body } = req;
        
        console.log(body);
        // console.log(file);
        console.log(files);

        // if (!req.file) {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        else {
            // return res.status(200).json({ message: 'File uploaded successfully', file: req.file });
            return res.status(200).json({ message: 'File uploaded successfully', files: req.files });
        }
    } catch (error) {
        return res.status(500).json({ error: 'File upload failed' });
    }
};

module.exports = { fileUpload };