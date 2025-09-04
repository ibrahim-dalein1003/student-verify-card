import { QRCodeCanvas } from "qrcode.react";

interface StudentProps {
  student: {
    fullName: string;
    identifiantNationalEleve: string;
    programme: string;
    institution: string;
    niveau: string;
    anneeUniversitaire: string;
    startYear: number;
    endYear: number;
    isValid: boolean;
    photoUrl?: string; // URL de la photo si disponible
  };
}

export default function StudentCard({ student }: StudentProps) {
  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-gray-300 overflow-hidden">
      {/* Titre en haut */}
      <div className="bg-white p-4 text-center border-b border-gray-300">
        <h1 className="text-xl font-bold text-gray-800 font-semibold">
          CARTE UNIQUE DE l'ETUDIANT
        </h1>
      </div>

      {/* Bande verticale bleue contenant toutes les infos */}
      <div className="flex bg-blue-600 text-white h-[220px]">
        {/* Partie gauche : photo + validité */}
        <div className="w-1/3 flex flex-col items-center justify-center p-4 border-r border-blue-600">
          {/* Avatar temporaire */}
          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-blue-700 font-bold text-xl mb-2 border-2 border-white">
            {student.fullName
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <p className="text-sm font-semibold mt-2 text-center">
            Validité : {student.startYear}-{student.endYear}{" "}
            {/* {student.isValid ? "✅" : "❌"} */}
          </p>
        </div>

        {/* Partie droite : infos principales + QR Code */}
        <div className="w-2/3 p-4 relative flex flex-col justify-center text-white ">
          <h2 className="text-xl font-bold mb-2 border-b border-white pb-1 mt-2">
            {student.fullName}
          </h2>

          <div className="mt-2 space-y-1">
            <p>
              <span className="font-semibold">INE :</span>{" "}
              {student.identifiantNationalEleve}
            </p>
            <p>
              <span className="font-semibold">Programme :</span>{" "}
              {student.programme}
            </p>
            <p>
              <span className="font-semibold">Niveau :</span> {student.niveau}
            </p>
            <p>
              <span className="font-semibold">Année Universitaire :</span>{" "}
              {student.anneeUniversitaire}
            </p>
          </div>

          {/* QR Code en bas à droite */}
          <div className="absolute bottom-4 right-4 ml-">
            <QRCodeCanvas
              value={student.identifiantNationalEleve}
              size={60}
              bgColor="white"
              fgColor="black"
              level="H"
            />
          </div>
        </div>
      </div>

      {/* Nom de l'établissement en bas */}
      <div className="bg-white p-3 text-center border-t border-gray-300 text-gray-800 font-semibold">
        {student.institution}
      </div>
    </div>
  );
}
