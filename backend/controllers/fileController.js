// const File =require("../models/file");

// // UPLOAD FILE
// const uploadFile =async(req,res)=>{

// try{

// const file =await File.create({

// subject:req.body.subject,

// filename:req.file.filename,

// filepath:req.file.path

// });
// res.status(201).json(file);
// }

// catch(err){
// res.status(500).json({
// msg:err.message
// });
// }
// };


// // GET FILES

// const getFiles =async(req,res)=>{

// try{
// const files =await File.find();
// res.status(200).json(files);
// }

// catch(err){
// res.status(500).json({
// msg:err.message
// });
// }
// };

// // DELETE FILE

// const deleteFile = async(req,res)=>{

//   try{

//     await File.findByIdAndDelete(
//       req.params.id
//     );

//     res.json({
//       msg:"File deleted"
//     });

//   }

//   catch(err){

//     res.status(500).json({
//       msg:err.message
//     });

//   }

// };

// module.exports = {uploadFile,getFiles,deleteFile};


const File = require("../models/file");
const fs = require("fs");
const path = require("path");

// UPLOAD FILE
const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ msg: "Please select a file" });
        }

        if (!req.body.subject || !req.body.subject.trim()) {
            return res.status(400).json({ msg: "Subject is required" });
        }

        const file = await File.create({
            subject: req.body.subject.trim(),
            filename: req.file.filename,
            filepath: req.file.path
        });

        res.status(201).json(file);
    } catch (err) {
        res.status(500).json({ msg: "File upload failed" });
    }
};

// GET FILES
const getFiles = async (req, res) => {
    try {
        const files = await File.find();
        res.status(200).json(files);
    } catch (err) {
        res.status(500).json({ msg: "Failed to fetch files" });
    }
};

// DELETE FILE
const deleteFile = async (req, res) => {
    try {
        const file = await File.findById(req.params.id);

        console.log("UPDATED DELETE CONTROLLER RUNNING");
console.log("FILE PATH:", file?.filepath);

        if (!file) {
            return res.status(404).json({ msg: "File not found" });
        }

        const filePath = path.join(
            __dirname,
            "..",
            "uploads",
            path.basename(file.filepath)
        );

        try {
            await fs.promises.unlink(filePath);
        } catch (err) {
            if (err.code !== "ENOENT") {
                throw err;
            }
        }

        await File.findByIdAndDelete(req.params.id);

        res.json({ msg: "File deleted successfully" });
    } catch (err) {
        console.error("FILE DELETE ERROR:", err);
        res.status(500).json({ msg: "File deletion failed" });
    }
};

module.exports = { uploadFile, getFiles, deleteFile };
