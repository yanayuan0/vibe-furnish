import { useState, useCallback } from "react";

export function useImageUpload() {
  const [imageUrl, setImageUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setImageUrl(url);
  }, []);

  const dragHandlers = {
    onDragOver(e) {
      e.preventDefault();
      setIsDragging(true);
    },
    onDragLeave() {
      setIsDragging(false);
    },
    onDrop(e) {
      e.preventDefault();
      setIsDragging(false);
      handleFile(e.dataTransfer.files[0]);
    },
  };

  return { imageUrl, handleFile, isDragging, dragHandlers };
}
