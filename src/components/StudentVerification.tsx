import { useState } from "react";
import StudentCard from "./StudentCard";

interface StudentData {
  fullName: string;
  identifiantNationalEleve: string;
  programme: string;
  institution: string;
  niveau: string;
  anneeUniversitaire: string;
  startYear: number;
  endYear: number;
  isValid: boolean;
}

export default function StudentVerification() {
  const [ine, setIne] = useState("");
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState<StudentData | null>(null);
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ine.trim()) {
      setMessage("🔍 Veuillez fournir un INE valide !");
      setStudent(null);
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setStudent(null);

      const res = await fetch(
        `https://api.parcoursupguinee.org/api/Student/GetStudentCardInfo/${ine}`
      );

      if (!res.ok) throw new Error();

      const data: StudentData = await res.json();

      if (data && data.identifiantNationalEleve) {
        setStudent(data);
        setMessage(data.isValid ? "✅ Carte valide" : "❌ Carte invalide");
      } else {
        setMessage("❌ Carte invalide");
      }
    } catch {
      setMessage("❌ Erreur lors de la vérification");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
      <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
        Vérification de Carte Étudiant
      </h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={ine}
          onChange={(e) => setIne(e.target.value)}
          placeholder="Entrez votre INE"
          className="w-full border-2 border-blue-500 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition"
        >
          Vérifier
        </button>
      </form>

      <div className="mt-6 text-center text-gray-800 font-medium">
        {loading && <p>⌛ Chargement...</p>}
        {!loading && message && <p>{message}</p>}
      </div>

      {student && <StudentCard student={student} />}
    </div>
  );
}
