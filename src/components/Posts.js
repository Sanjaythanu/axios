import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch posts
  useEffect(() => {
    axios.get(API_URL)
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  }, []);

  // Add post
  const addPost = () => {
    if (!title || !body) {
      alert("Field should not be empty!");
      return;
    }

    axios.post(API_URL, {
      title,
      body,
      userId: 1
    }).then(res => {
      setPosts([...posts, res.data]);
      setTitle("");
      setBody("");
    });
  };

  // Start edit
  const startEdit = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  };

  // Update post
  const updatePost = () => {
    axios.put(`${API_URL}/${editId}`, {
      title,
      body
    }).then(() => {
      setPosts(
        posts.map(post =>
          post.id === editId ? { ...post, title, body } : post
        )
      );
      cancelEdit();
    });
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditId(null);
    setTitle("");
    setBody("");
  };

  // Delete post
  const deletePost = (id) => {
    axios.delete(`${API_URL}/${id}`).then(() => {
      setPosts(posts.filter(post => post.id !== id));
    });
  };


  
  return (
    <div style={{ padding: '20px' }}>
      <h3>Post List</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>TITLE</th>
            <th>BODY</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button
                  className="btn btn-warning"
                  onClick={() => startEdit(post)}
                >
                  Edit
                </button>{" "}
                <button
                  className="btn btn-danger"
                  onClick={() => deletePost(post.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td></td>
            <td>
              <input
                className="form-control"
                placeholder="Enter title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </td>
            <td>
              <input
                className="form-control"
                placeholder="Enter body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </td>
            <td>
              {editId ? (
                <>
                  <button className="btn btn-success" onClick={updatePost}>
                    Update
                  </button>{" "}
                  <button className="btn btn-secondary" onClick={cancelEdit}>
                    Cancel
                  </button>
                </>
              ) : (
                <button className="btn btn-primary" onClick={addPost}>
                  Add
                </button>
              )}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default Posts;
