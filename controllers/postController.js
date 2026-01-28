const postModel = require("../models/postModel");
const cloudinary = require("../utils/cloudinary");

exports.createPost = async (req, res) => {
  const { title, description } = req.body;

  const { file } = req;

  let imageUrl;
  let publicId;

  const post = new postModel({
    title,
    description,
  });

  try {
    if (file) {
      const cloudinaryResponse = await cloudinary.uploader.upload(file.path, {
        folder: "post_preset",
      });
      imageUrl = cloudinaryResponse.secure_url;
      publicId = cloudinaryResponse.public_id;
      post.image = { url: imageUrl, public_id: publicId };
    }

    await post.save();

    res.json({
      message: "Post created successfully",
    });
  } catch (error) {
    if (publicId) {
      await cloudinary.uploader.destroy(publicId);
    }
    console.error("Error creating group:", error);
    res.json({ message: "Internal server error" });
  }
};

exports.getPosts = async (req, res) => {
  try {
    const posts = await postModel.find({});
    res.json(posts);
  } catch (error) {
    console.log(error);
  }
};

exports.getSinglePost = async (req, res) => {
  try {
    const post = await postModel.findById({ _id: req.params.id });
    res.json(post);
  } catch (error) {
    console.log(error);
  }
};

exports.updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  const { file } = req;

  try {
    const post = await postModel.findById(id);

    post.title = title;
    post.description = description;

    if (file) {
      const oldImage = post.image;
      if (oldImage && oldImage.public_id) {
        await cloudinary.uploader.destroy(oldImage.public_id);
      }
      const cloudinaryResponse = await cloudinary.uploader.upload(file.path, {
        folder: "post_preset",
      });

      post.image = {
        url: cloudinaryResponse.secure_url,
        public_id: cloudinaryResponse.public_id,
      };
    }

    await post.save();

    res.json({
      message: "Post updated successfully",
    });
  } catch (error) {
    console.error("Error updating ministry:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.deletePost = async (req, res) => {
  const { id } = req.params;

  try {
    const post = await postModel.findById(id);

    if (post.image && post.image.public_id) {
      await cloudinary.uploader.destroy(post.image.public_id);
    }

    await postModel.findByIdAndDelete(id);

    res.json({ message: "Post is deleted successfully" });
  } catch (error) {
    res.json({ message: "Internal server error" });
  }
};
