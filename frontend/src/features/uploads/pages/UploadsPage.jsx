import UploadComponent from "../components/Uploads.jsx";
const UploadPage = () => {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-gray-950 text-white px-4 pb-10 pt-28 sm:px-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Your Files</h1>
      <UploadComponent />
    </main>
  );
};
export default UploadPage;
