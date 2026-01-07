import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/comments";

function Comments() {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch comments
  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => setComments(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Add comment
  const addComment = () => {
    if (!name || !email || !body) {
      alert("All fields are required!");
      return;
    }

    axios
      .post(API_URL, { name, email, body })
      .then((res) => {
        setComments([...comments, res.data]);
        clearForm();
      });
  };

  // Start edit
  const startEdit = (comment) => {
    setEditId(comment.id);
    setName(comment.name);
    setEmail(comment.email);
    setBody(comment.body);
  };

  // Update comment
  const updateComment = () => {
    axios
      .put(`${API_URL}/${editId}`, { name, email, body })
      .then(() => {
        setComments(
          comments.map((c) =>
            c.id === editId ? { ...c, name, email, body } : c
          )
        );
        clearForm();
      });
  };

  // Delete comment
  const deleteComment = (id) => {
    axios.delete(`${API_URL}/${id}`).then(() => {
      setComments(comments.filter((c) => c.id !== id));
    });
  };

  // Clear form
  const clearForm = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setBody("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Comment List</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>EMAIL</th>
            <th>BODY</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {comments.map((comment) => (
            <tr key={comment.id}>
              <td>{comment.id}</td>
              <td>{comment.name}</td>
              <td>{comment.email}</td>
              <td>{comment.body}</td>
              <td>
                <button
                  className="btn btn-warning"
                  onClick={() => startEdit(comment)}
                >
                  Edit
                </button>{" "}
                <button
                  className="btn btn-danger"
                  onClick={() => deleteComment(comment.id)}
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
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </td>
            <td>
              <input
                className="form-control"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                  <button
                    className="btn btn-success"
                    onClick={updateComment}
                  >
                    Update
                  </button>{" "}
                  <button
                    className="btn btn-secondary"
                    onClick={clearForm}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button className="btn btn-primary" onClick={addComment}>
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

export default Comments;
