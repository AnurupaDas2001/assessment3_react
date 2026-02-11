export default function UploadArea({ onUpload }) {
  const handleFiles = (files) => {
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith("audio/")) return;

      const reader = new FileReader();
      reader.readAsDataURL(file); // convert to base64
      reader.onload = () => {
        const song = {
          id: Date.now() + file.name,
          name: file.name.replace(/\.[^/.]+$/, ""),
          url: reader.result, // base64
          cover: null, // optional cover
        };
        onUpload([song]);
      };
    });
  };

  return (
    <div
      className="upload-box"
      onClick={() => document.getElementById("fileInput").click()}
      onDrop={(e) => {
        e.preventDefault();
        handleFiles(e.dataTransfer.files);
      }}
      onDragOver={(e) => e.preventDefault()}
      style={{ border: "2px dashed #ccc", padding: "20px", textAlign: "center", cursor: "pointer" }}
    >
      <h3>🎵 Drag & Drop Audio Files</h3>
      <p>or Click to Upload</p>

      <input
        id="fileInput"
        type="file"
        multiple
        accept="audio/*"
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
