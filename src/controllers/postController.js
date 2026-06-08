let posts = [];

const getPosts = (req, res) => {
  res.json(posts);
};

const getPostById = (req, res) => {
  const post = posts.find(p => p.id == req.params.id);

  if (!post) {
    return res.status(404).json({
      message: 'Post not found'
    });
  }

  res.json(post);
};

const createPost = (req, res) => {
  const { title, content } = req.body;

  const post = {
    id: Date.now(),
    title,
    content,
    createdAt: new Date()
  };

  posts.push(post);

  res.status(201).json(post);
};

const updatePost = (req, res) => {
  const post = posts.find(p => p.id == req.params.id);

  if (!post) {
    return res.status(404).json({
      message: 'Post not found'
    });
  }

  post.title = req.body.title || post.title;
  post.content = req.body.content || post.content;

  res.json(post);
};

const deletePost = (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);

  res.json({
    message: 'Post deleted successfully'
  });
};

module.exports = {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};

