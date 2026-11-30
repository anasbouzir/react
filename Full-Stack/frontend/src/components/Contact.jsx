import { useState, useEffect } from "react";
import { useAuth } from "../AuthContext";
import { api } from "../api";

function Contact() {
  const { isAdmin } = useAuth();
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [ok, setOk] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (isAdmin) {
      api("/messages")
        .then(setMessages)
        .catch((err) => console.error(err));
    }
  }, [isAdmin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await api("/messages", {
        method: "POST",
        body: { nom, email, message },
      });
      setOk(data.message);
      setNom("");
      setEmail("");
      setMessage("");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    await api(`/messages/${id}`, { method: "DELETE" });
    setMessages(messages.filter((m) => m.id !== id));
  };

  if (isAdmin) {
    return (
      <div className="container mt-4" style={{ maxWidth: "700px" }}>
        <h2 className="mb-3">Messages reçus ({messages.length})</h2>
        {messages.map((m) => (
          <div key={m.id} className="card mb-2 p-3 text-start shadow-sm">
            <h5>
              {m.nom} <small className="text-muted">({m.email})</small>
            </h5>
            <p className="my-2">{m.message}</p>
            <button
              className="btn btn-danger btn-sm align-self-start"
              onClick={() => handleDelete(m.id)}
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="container mt-4" style={{ maxWidth: "500px" }}>
      <h2>Contacter l'admin</h2>
      {ok && <div className="alert alert-success">{ok}</div>}
      <form onSubmit={handleSubmit} className="text-start">
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Votre nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <input
          className="form-control mb-2"
          type="email"
          placeholder="Votre email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <textarea
          className="form-control mb-3"
          rows="3"
          placeholder="Votre message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        ></textarea>
        <button className="btn btn-primary w-100" type="submit">
          Envoyer
        </button>
      </form>
    </div>
  );
}

export default Contact;
