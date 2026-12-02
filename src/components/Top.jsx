

const Top = () => {
  return (
    <div className="main-container h-full">
      <h2>Top Component</h2>
      <p>Bura programin ustunde yerlesir</p>
      <p className={import.meta.env.VITE_TEST_MESSAGE ? "text-green-700" : "text-red-700"}>
        {import.meta.env.VITE_TEST_MESSAGE ?? "Mesaj yoxdur"}
      </p>
      <p className={import.meta.env.VITE_TEST_INFO ? "text-blue-700" : "text-gray-700"}>
        {import.meta.env.VITE_TEST_INFO ?? "Məlumat yoxdur"}
      </p>
    </div>
  );
}

export default Top;
