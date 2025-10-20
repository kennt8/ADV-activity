export default function Home() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md text-center max-w-xs w-full">

        <img src="Curry.jpg" className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"/>

        <h2 className="text-xl font-semibold text-purple-800">Kennt Gabriel B. Arguelles</h2>
        <p className="text-black-600 text-sm mb-4"> Studyante sa Holy Cross. </p>

         <div className = "flex justify-center gap-4">
          <a href="https://web.facebook.com/arguelleskennt" className="text-blue-600 hover:underline text-sm">Facebook</a>
          <a href="https://www.instagram.com/crzy.kennt//" className="text-red-500 hover:underline text-sm">Instagram</a>
        </div>
      </div>
    </div>
  );
}
