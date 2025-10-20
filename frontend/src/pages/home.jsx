import { useState, useEffect } from "react";
import api from "../api";
import Note from "../components/Note"
import "../styles/Home.css"
import '../styles/loadingindicator.css'

function Home() {
    const [notes, setNotes] = useState([]);
    const [content, setContent] = useState("");
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        getNotes();
    }, []);

    const getNotes = async () => {
        setLoading(true)
        try {
            const res = await api.get('/api/notes/')
            setNotes(res.data)
        } catch (err) {
            alert(err?.response?.data?.detail || err.message || 'Failed to load notes')
        } finally {
            setLoading(false)
        }
    }

    const deleteNote = (id) => {
        api
            .delete(`/api/notes/delete/${id}/`)
            .then((res) => {
                if (res.status === 204) alert("Note deleted!");
                else alert("Failed to delete note.");
                getNotes();
            })
            .catch((error) => alert(error));
    };

    const createNote = (e) => {
        e.preventDefault();
        api
            .post("/api/notes/", { content, title })
            .then((res) => {
                if (res.status === 201) alert("Note created!");
                else alert("Failed to make note.");
                getNotes();
            })
            .catch((err) => alert(err));
    };

    return (
        <div>
            <div>
                <h2>Notes</h2>
                <ul className="notes-list">
                    {notes.map((note) => (
                        <li key={note.id}>
                            <Note
                                note={note}
                                onDelete={() => deleteNote(note.id)}
                            />
                        </li>
                    ))}
                </ul>
            </div>
            <h2>Create a Note</h2>
            <form onSubmit={createNote}>
                <label htmlFor="title">Title:</label>
                <br />
                <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    onChange={(e) => setTitle(e.target.value)}
                    value={title}
                />
                <label htmlFor="content">Content:</label>
                <br />
                <textarea
                    id="content"
                    name="content"
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                ></textarea>
                <br />
                <input type="submit" value="Submit"></input>
            </form>
            {loading && (
                <div className="loader-container">
                    <div className="loader"></div>
                </div>
            )}
        </div>
    );
}

export default Home;