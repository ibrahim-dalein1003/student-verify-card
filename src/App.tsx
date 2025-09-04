import StudentVerification from "./components/StudentVerification";
export default function App() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/logoMesrsi.jpg')" }}
    >
      <div className="bg-black/60 w-full min-h-screen flex items-center justify-center p-4">
        <StudentVerification />
      </div>
    </div>
  );
}
