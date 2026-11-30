import { useState, useEffect } from "react";

function ChampionForm({ initial, onSubmit, submitLabel }) {
  const [nom, setNom] = useState("");
  const [image, setImage] = useState("");
  const [age, setAge] = useState("");
  const [qualif, setQualif] = useState("");
  const [actif, setActif] = useState(true);
  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ nom, image, age: Number(age), qualif, actif });
  }

  useEffect(() => {
    if (initial) {
      setNom(initial.nom || "");
      setImage(initial.image || "");
      setAge(initial.age || "");
      setQualif(initial.qualif || "");
      setActif(initial.actif ?? true);
    }
  }, [initial]);

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label fw-semibold">Nom du champion</label>
        <input
          type="text"
          className="form-control"
          placeholder="Ex: Ons Jabeur"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold">Nom du fichier image</label>
        <input
          type="text"
          className="form-control"
          placeholder="Ex: ons.jpg"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
      </div>

      <div className="row">
        <div className="col-md-4 mb-3">
          <label className="form-label fw-semibold">Âge</label>
          <input
            type="number"
            className="form-control"
            placeholder="Ex: 31"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
        </div>

        <div className="col-md-8 mb-3">
          <label className="form-label fw-semibold">Qualification / Sport</label>
          <input
            type="text"
            className="form-control"
            placeholder="Ex: Tennis"
            value={qualif}
            onChange={(e) => setQualif(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="form-check form-switch mb-4">
        <input
          type="checkbox"
          className="form-check-input"
          id="actifSwitch"
          checked={actif}
          onChange={(e) => setActif(e.target.checked)}
        />
        <label className="form-check-label" htmlFor="actifSwitch">
          Encore actif en compétition
        </label>
      </div>

      <button type="submit" className="btn btn-primary w-100">
        {submitLabel}
      </button>
    </form>
  );
}

export default ChampionForm;
