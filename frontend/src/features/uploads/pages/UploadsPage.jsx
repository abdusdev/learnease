import UploadComponent from "../components/Uploads.jsx";
const UploadPage = ({ embedded = false }) => {
  const Container = embedded ? "section" : "main";
  const Heading = embedded ? "h2" : "h1";
  return (
    <Container id={embedded ? undefined : "main-content"} tabIndex={embedded ? undefined : -1} className={embedded ? "min-w-0" : "min-h-screen bg-gray-950 text-white px-4 pb-10 pt-28 sm:px-6"}>
      <Heading className={embedded ? "mb-6 text-2xl font-bold" : "text-4xl font-bold mb-6 text-center"}>Notes and files</Heading>
      <UploadComponent />
    </Container>
  );
};
export default UploadPage;
